// dsh-memo — 浏览器半侧（client bundle）
//
// 格式是 DSH 客户端模块系统的入口协议：执行本文件只注册 factory，
// 模块副作用（样式注入等）都在 factory 物化时才发生。
// 对外导出的是 cordis 插件形态：{ inject: ['slots'], apply(ctx) }。
// 注册容错：DSH 的 client-modules 在 queue 阶段只入队、不去重；若本次页面启动中
// 本 bundle 被执行两次（例如 client-hmr 在启动窗口内换 rev，旧/新 URL 并发加载），
// 第二次 load() 会抛 "duplicate factory registration"。此时已有一份注册存在，忽略即可；
// 其它错误照常抛出，热重载路径（先 invalidate 再注册）不受影响。
try {
  window.__ModuleLoader__.load({
  id: 'dsh-memo-plus',
  factory: (require) => {
    var module = { exports: {} }
    var exports = module.exports

    // React 从平台模块表取；动态半边另有全局 React 兜底。
    var React = null
    try { React = require('react') } catch (e) { /* 回退到全局 */ }
    if (!React) React = globalThis.React
    if (!React) throw new Error('dsh-memo: React runtime unavailable')
    var h = React.createElement
    var useState = React.useState
    var useEffect = React.useEffect
    var useRef = React.useRef
    var useCallback = React.useCallback
    var useMemo = React.useMemo

    /* ------------------------------------------------------------------ *
     * SortableJS 1.15.7 — MIT — https://github.com/SortableJS/Sortable
     * 原样内联：本 bundle 刻意保持零构建（改完刷新即生效），第三方库只能这样带进来。
     * 用局部 module/exports 命中 UMD 的 CommonJS 分支，不往 window 上挂全局。
     * ------------------------------------------------------------------ */
    var SortableLib = null
    // SortableJS 在求值阶段就会探测 DOM（pointer events 支持检测），
    // 所以懒加载：只有真的要建拖拽实例时才实例化，SSR / 非浏览器环境不受影响。
    function getSortable() {
      if (SortableLib) return SortableLib
      var mod = { exports: {} }
      ;(function (module, exports) {
      /*! Sortable 1.15.7 - MIT | git://github.com/SortableJS/Sortable.git */
!function(t,e){"object"==typeof exports&&"undefined"!=typeof module?module.exports=e():"function"==typeof define&&define.amd?define(e):(t=t||self).Sortable=e()}(this,function(){"use strict";function o(t,e){(null==e||e>t.length)&&(e=t.length);for(var n=0,o=Array(e);n<e;n++)o[n]=t[n];return o}function i(t,e,n){return(e=function(t){t=function(t,e){if("object"!=typeof t||!t)return t;var n=t[Symbol.toPrimitive];if(void 0===n)return("string"===e?String:Number)(t);e=n.call(t,e||"default");if("object"!=typeof e)return e;throw new TypeError("@@toPrimitive must return a primitive value.")}(t,"string");return"symbol"==typeof t?t:t+""}(e))in t?Object.defineProperty(t,e,{value:n,enumerable:!0,configurable:!0,writable:!0}):t[e]=n,t}function a(){return(a=Object.assign?Object.assign.bind():function(t){for(var e=1;e<arguments.length;e++){var n,o=arguments[e];for(n in o)!{}.hasOwnProperty.call(o,n)||(t[n]=o[n])}return t}).apply(null,arguments)}function r(e,t){var n,o=Object.keys(e);return Object.getOwnPropertySymbols&&(n=Object.getOwnPropertySymbols(e),t&&(n=n.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),o.push.apply(o,n)),o}function I(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?r(Object(n),!0).forEach(function(t){i(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):r(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}function l(t,e){if(null==t)return{};var n,o=function(t,e){if(null==t)return{};var n,o={};for(n in t)if({}.hasOwnProperty.call(t,n)){if(-1!==e.indexOf(n))continue;o[n]=t[n]}return o}(t,e);if(Object.getOwnPropertySymbols)for(var i=Object.getOwnPropertySymbols(t),r=0;r<i.length;r++)n=i[r],-1===e.indexOf(n)&&{}.propertyIsEnumerable.call(t,n)&&(o[n]=t[n]);return o}function e(t){return function(t){if(Array.isArray(t))return o(t)}(t)||function(t){if("undefined"!=typeof Symbol&&null!=t[Symbol.iterator]||null!=t["@@iterator"])return Array.from(t)}(t)||function(t,e){if(t){if("string"==typeof t)return o(t,e);var n={}.toString.call(t).slice(8,-1);return"Map"===(n="Object"===n&&t.constructor?t.constructor.name:n)||"Set"===n?Array.from(t):"Arguments"===n||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?o(t,e):void 0}}(t)||function(){throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function s(t){return(s="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t})(t)}function t(t){if("undefined"!=typeof window&&window.navigator)return!!navigator.userAgent.match(t)}var y=t(/(?:Trident.*rv[ :]?11\.|msie|iemobile|Windows Phone)/i),w=t(/Edge/i),c=t(/firefox/i),u=t(/safari/i)&&!t(/chrome/i)&&!t(/android/i),d=t(/iP(ad|od|hone)/i),n=t(/chrome/i)&&t(/android/i),h={capture:!1,passive:!1};function f(t,e,n){t.addEventListener(e,n,!y&&h)}function p(t,e,n){t.removeEventListener(e,n,!y&&h)}function g(t,e){if(e&&(">"===e[0]&&(e=e.substring(1)),t))try{if(t.matches)return t.matches(e);if(t.msMatchesSelector)return t.msMatchesSelector(e);if(t.webkitMatchesSelector)return t.webkitMatchesSelector(e)}catch(t){return}}function m(t){return t.host&&t!==document&&t.host.nodeType&&t.host!==t?t.host:t.parentNode}function P(t,e,n,o){if(t){n=n||document;do{if(null!=e&&(">"!==e[0]||t.parentNode===n)&&g(t,e)||o&&t===n)return t}while(t!==n&&(t=m(t)))}return null}var v,b=/\s+/g;function k(t,e,n){var o;t&&e&&(t.classList?t.classList[n?"add":"remove"](e):(o=(" "+t.className+" ").replace(b," ").replace(" "+e+" "," "),t.className=(o+(n?" "+e:"")).replace(b," ")))}function R(t,e,n){var o=t&&t.style;if(o){if(void 0===n)return document.defaultView&&document.defaultView.getComputedStyle?n=document.defaultView.getComputedStyle(t,""):t.currentStyle&&(n=t.currentStyle),void 0===e?n:n[e];o[e=!(e in o||-1!==e.indexOf("webkit"))?"-webkit-"+e:e]=n+("string"==typeof n?"":"px")}}function D(t,e){var n="";if("string"==typeof t)n=t;else do{var o=R(t,"transform")}while(o&&"none"!==o&&(n=o+" "+n),!e&&(t=t.parentNode));var i=window.DOMMatrix||window.WebKitCSSMatrix||window.CSSMatrix||window.MSCSSMatrix;return i&&new i(n)}function E(t,e,n){if(t){var o=t.getElementsByTagName(e),i=0,r=o.length;if(n)for(;i<r;i++)n(o[i],i);return o}return[]}function O(){var t=document.scrollingElement;return t||document.documentElement}function X(t,e,n,o,i){if(t.getBoundingClientRect||t===window){var r,a,l,s,c,u,d=t!==window&&t.parentNode&&t!==O()?(a=(r=t.getBoundingClientRect()).top,l=r.left,s=r.bottom,c=r.right,u=r.height,r.width):(l=a=0,s=window.innerHeight,c=window.innerWidth,u=window.innerHeight,window.innerWidth);if((e||n)&&t!==window&&(i=i||t.parentNode,!y))do{if(i&&i.getBoundingClientRect&&("none"!==R(i,"transform")||n&&"static"!==R(i,"position"))){var h=i.getBoundingClientRect();a-=h.top+parseInt(R(i,"border-top-width")),l-=h.left+parseInt(R(i,"border-left-width")),s=a+r.height,c=l+r.width;break}}while(i=i.parentNode);return o&&t!==window&&(o=(e=D(i||t))&&e.a,t=e&&e.d,e&&(s=(a/=t)+(u/=t),c=(l/=o)+(d/=o))),{top:a,left:l,bottom:s,right:c,width:d,height:u}}}function Y(t,e,n){for(var o=M(t,!0),i=X(t)[e];o;){var r=X(o)[n];if(!("top"===n||"left"===n?r<=i:i<=r))return o;if(o===O())break;o=M(o,!1)}return!1}function B(t,e,n,o){for(var i=0,r=0,a=t.children;r<a.length;){if("none"!==a[r].style.display&&a[r]!==Ht.ghost&&(o||a[r]!==Ht.dragged)&&P(a[r],n.draggable,t,!1)){if(i===e)return a[r];i++}r++}return null}function F(t,e){for(var n=t.lastElementChild;n&&(n===Ht.ghost||"none"===R(n,"display")||e&&!g(n,e));)n=n.previousElementSibling;return n||null}function j(t,e){var n=0;if(!t||!t.parentNode)return-1;for(;t=t.previousElementSibling;)"TEMPLATE"===t.nodeName.toUpperCase()||t===Ht.clone||e&&!g(t,e)||n++;return n}function S(t){var e=0,n=0,o=O();if(t)do{var i=D(t),r=i.a,i=i.d}while(e+=t.scrollLeft*r,n+=t.scrollTop*i,t!==o&&(t=t.parentNode));return[e,n]}function M(t,e){if(!t||!t.getBoundingClientRect)return O();var n=t,o=!1;do{if(n.clientWidth<n.scrollWidth||n.clientHeight<n.scrollHeight){var i=R(n);if(n.clientWidth<n.scrollWidth&&("auto"==i.overflowX||"scroll"==i.overflowX)||n.clientHeight<n.scrollHeight&&("auto"==i.overflowY||"scroll"==i.overflowY)){if(!n.getBoundingClientRect||n===document.body)return O();if(o||e)return n;o=!0}}}while(n=n.parentNode);return O()}function _(t,e){return Math.round(t.top)===Math.round(e.top)&&Math.round(t.left)===Math.round(e.left)&&Math.round(t.height)===Math.round(e.height)&&Math.round(t.width)===Math.round(e.width)}function C(e,n){return function(){var t;v||(1===(t=arguments).length?e.call(this,t[0]):e.apply(this,t),v=setTimeout(function(){v=void 0},n))}}function H(t,e,n){t.scrollLeft+=e,t.scrollTop+=n}function T(t){var e=window.Polymer,n=window.jQuery||window.Zepto;return e&&e.dom?e.dom(t).cloneNode(!0):n?n(t).clone(!0)[0]:t.cloneNode(!0)}function x(t,e){R(t,"position","absolute"),R(t,"top",e.top),R(t,"left",e.left),R(t,"width",e.width),R(t,"height",e.height)}function A(t){R(t,"position",""),R(t,"top",""),R(t,"left",""),R(t,"width",""),R(t,"height","")}function L(n,o,i){var r={};return Array.from(n.children).forEach(function(t){var e;P(t,o.draggable,n,!1)&&!t.animated&&t!==i&&(e=X(t),r.left=Math.min(null!==(t=r.left)&&void 0!==t?t:1/0,e.left),r.top=Math.min(null!==(t=r.top)&&void 0!==t?t:1/0,e.top),r.right=Math.max(null!==(t=r.right)&&void 0!==t?t:-1/0,e.right),r.bottom=Math.max(null!==(t=r.bottom)&&void 0!==t?t:-1/0,e.bottom))}),r.width=r.right-r.left,r.height=r.bottom-r.top,r.x=r.left,r.y=r.top,r}var K="Sortable"+(new Date).getTime();function N(){var e,o=[];return{captureAnimationState:function(){o=[],this.options.animation&&[].slice.call(this.el.children).forEach(function(t){var e,n;"none"!==R(t,"display")&&t!==Ht.ghost&&(o.push({target:t,rect:X(t)}),e=I({},o[o.length-1].rect),!t.thisAnimationDuration||(n=D(t,!0))&&(e.top-=n.f,e.left-=n.e),t.fromRect=e)})},addAnimationState:function(t){o.push(t)},removeAnimationState:function(t){o.splice(function(t,e){for(var n in t)if(t.hasOwnProperty(n))for(var o in e)if(e.hasOwnProperty(o)&&e[o]===t[n][o])return Number(n);return-1}(o,{target:t}),1)},animateAll:function(t){var c=this;if(!this.options.animation)return clearTimeout(e),void("function"==typeof t&&t());var u=!1,d=0;o.forEach(function(t){var e=0,n=t.target,o=n.fromRect,i=X(n),r=n.prevFromRect,a=n.prevToRect,l=t.rect,s=D(n,!0);s&&(i.top-=s.f,i.left-=s.e),n.toRect=i,n.thisAnimationDuration&&_(r,i)&&!_(o,i)&&(l.top-i.top)/(l.left-i.left)==(o.top-i.top)/(o.left-i.left)&&(t=l,s=r,r=a,a=c.options,e=Math.sqrt(Math.pow(s.top-t.top,2)+Math.pow(s.left-t.left,2))/Math.sqrt(Math.pow(s.top-r.top,2)+Math.pow(s.left-r.left,2))*a.animation),_(i,o)||(n.prevFromRect=o,n.prevToRect=i,e=e||c.options.animation,c.animate(n,l,i,e)),e&&(u=!0,d=Math.max(d,e),clearTimeout(n.animationResetTimer),n.animationResetTimer=setTimeout(function(){n.animationTime=0,n.prevFromRect=null,n.fromRect=null,n.prevToRect=null,n.thisAnimationDuration=null},e),n.thisAnimationDuration=e)}),clearTimeout(e),u?e=setTimeout(function(){"function"==typeof t&&t()},d):"function"==typeof t&&t(),o=[]},animate:function(t,e,n,o){var i,r;o&&(R(t,"transition",""),R(t,"transform",""),i=(r=D(this.el))&&r.a,r=r&&r.d,i=(e.left-n.left)/(i||1),r=(e.top-n.top)/(r||1),t.animatingX=!!i,t.animatingY=!!r,R(t,"transform","translate3d("+i+"px,"+r+"px,0)"),this.forRepaintDummy=t.offsetWidth,R(t,"transition","transform "+o+"ms"+(this.options.easing?" "+this.options.easing:"")),R(t,"transform","translate3d(0,0,0)"),"number"==typeof t.animated&&clearTimeout(t.animated),t.animated=setTimeout(function(){R(t,"transition",""),R(t,"transform",""),t.animated=!1,t.animatingX=!1,t.animatingY=!1},o))}}}var W=[],z={initializeByDefault:!0},G={mount:function(e){for(var t in z)!z.hasOwnProperty(t)||t in e||(e[t]=z[t]);W.forEach(function(t){if(t.pluginName===e.pluginName)throw"Sortable: Cannot mount plugin ".concat(e.pluginName," more than once")}),W.push(e)},pluginEvent:function(e,n,o){var t=this;this.eventCanceled=!1,o.cancel=function(){t.eventCanceled=!0};var i=e+"Global";W.forEach(function(t){n[t.pluginName]&&(n[t.pluginName][i]&&n[t.pluginName][i](I({sortable:n},o)),n.options[t.pluginName]&&n[t.pluginName][e]&&n[t.pluginName][e](I({sortable:n},o)))})},initializePlugins:function(n,o,i,t){for(var e in W.forEach(function(t){var e=t.pluginName;(n.options[e]||t.initializeByDefault)&&((t=new t(n,o,n.options)).sortable=n,t.options=n.options,n[e]=t,a(i,t.defaults))}),n.options){var r;n.options.hasOwnProperty(e)&&(void 0!==(r=this.modifyOption(n,e,n.options[e]))&&(n.options[e]=r))}},getEventProperties:function(e,n){var o={};return W.forEach(function(t){"function"==typeof t.eventProperties&&a(o,t.eventProperties.call(n[t.pluginName],e))}),o},modifyOption:function(e,n,o){var i;return W.forEach(function(t){e[t.pluginName]&&t.optionListeners&&"function"==typeof t.optionListeners[n]&&(i=t.optionListeners[n].call(e[t.pluginName],o))}),i}};function U(t){var e=t.sortable,n=t.rootEl,o=t.name,i=t.targetEl,r=t.cloneEl,a=t.toEl,l=t.fromEl,s=t.oldIndex,c=t.newIndex,u=t.oldDraggableIndex,d=t.newDraggableIndex,h=t.originalEvent,f=t.putSortable,p=t.extraEventProperties;if(e=e||n&&n[K]){var g,m=e.options,t="on"+o.charAt(0).toUpperCase()+o.substr(1);!window.CustomEvent||y||w?(g=document.createEvent("Event")).initEvent(o,!0,!0):g=new CustomEvent(o,{bubbles:!0,cancelable:!0}),g.to=a||n,g.from=l||n,g.item=i||n,g.clone=r,g.oldIndex=s,g.newIndex=c,g.oldDraggableIndex=u,g.newDraggableIndex=d,g.originalEvent=h,g.pullMode=f?f.lastPutMode:void 0;var v,b=I(I({},p),G.getEventProperties(o,e));for(v in b)g[v]=b[v];n&&n.dispatchEvent(g),m[t]&&m[t].call(e,g)}}function q(t,e){var n=(o=2<arguments.length&&void 0!==arguments[2]?arguments[2]:{}).evt,o=l(o,V);G.pluginEvent.bind(Ht)(t,e,I({dragEl:$,parentEl:Q,ghostEl:J,rootEl:tt,nextEl:et,lastDownEl:nt,cloneEl:ot,cloneHidden:it,dragStarted:vt,putSortable:ut,activeSortable:Ht.active,originalEvent:n,oldIndex:rt,oldDraggableIndex:lt,newIndex:at,newDraggableIndex:st,hideGhostForTarget:Yt,unhideGhostForTarget:Bt,cloneNowHidden:function(){it=!0},cloneNowShown:function(){it=!1},dispatchSortableEvent:function(t){Z({sortable:e,name:t,originalEvent:n})}},o))}var V=["evt"];function Z(t){U(I({putSortable:ut,cloneEl:ot,targetEl:$,rootEl:tt,oldIndex:rt,oldDraggableIndex:lt,newIndex:at,newDraggableIndex:st},t))}var $,Q,J,tt,et,nt,ot,it,rt,at,lt,st,ct,ut,dt,ht,ft,pt,gt,mt,vt,bt,yt,wt,Dt,Et=!1,St=!1,_t=[],Ct=!1,Tt=!1,xt=[],Ot=!1,Mt=[],At="undefined"!=typeof document,Nt=d,It=w||y?"cssFloat":"float",Pt=At&&!n&&!d&&"draggable"in document.createElement("div"),kt=function(){if(At){if(y)return!1;var t=document.createElement("x");return t.style.cssText="pointer-events:auto","auto"===t.style.pointerEvents}}(),Rt=function(t,e){var n=R(t),o=parseInt(n.width)-parseInt(n.paddingLeft)-parseInt(n.paddingRight)-parseInt(n.borderLeftWidth)-parseInt(n.borderRightWidth),i=B(t,0,e),r=B(t,1,e),a=i&&R(i),l=r&&R(r),s=a&&parseInt(a.marginLeft)+parseInt(a.marginRight)+X(i).width,t=l&&parseInt(l.marginLeft)+parseInt(l.marginRight)+X(r).width;if("flex"===n.display)return"column"===n.flexDirection||"column-reverse"===n.flexDirection?"vertical":"horizontal";if("grid"===n.display)return n.gridTemplateColumns.split(" ").length<=1?"vertical":"horizontal";if(i&&a.float&&"none"!==a.float){e="left"===a.float?"left":"right";return!r||"both"!==l.clear&&l.clear!==e?"horizontal":"vertical"}return i&&("block"===a.display||"flex"===a.display||"table"===a.display||"grid"===a.display||o<=s&&"none"===n[It]||r&&"none"===n[It]&&o<s+t)?"vertical":"horizontal"},Xt=function(t){function l(r,a){return function(t,e,n,o){var i=t.options.group.name&&e.options.group.name&&t.options.group.name===e.options.group.name;if(null==r&&(a||i))return!0;if(null==r||!1===r)return!1;if(a&&"clone"===r)return r;if("function"==typeof r)return l(r(t,e,n,o),a)(t,e,n,o);e=(a?t:e).options.group.name;return!0===r||"string"==typeof r&&r===e||r.join&&-1<r.indexOf(e)}}var e={},n=t.group;n&&"object"==s(n)||(n={name:n}),e.name=n.name,e.checkPull=l(n.pull,!0),e.checkPut=l(n.put),e.revertClone=n.revertClone,t.group=e},Yt=function(){!kt&&J&&R(J,"display","none")},Bt=function(){!kt&&J&&R(J,"display","")};At&&!n&&document.addEventListener("click",function(t){if(St)return t.preventDefault(),t.stopPropagation&&t.stopPropagation(),t.stopImmediatePropagation&&t.stopImmediatePropagation(),St=!1},!0);function Ft(t){if($){t=t.touches?t.touches[0]:t;var e=(i=t.clientX,r=t.clientY,_t.some(function(t){var e=t[K].options.emptyInsertThreshold;if(e&&!F(t)){var n=X(t),o=i>=n.left-e&&i<=n.right+e,e=r>=n.top-e&&r<=n.bottom+e;return o&&e?a=t:void 0}}),a);if(e){var n,o={};for(n in t)t.hasOwnProperty(n)&&(o[n]=t[n]);o.target=o.rootEl=e,o.preventDefault=void 0,o.stopPropagation=void 0,e[K]._onDragOver(o)}}var i,r,a}function jt(t){$&&$.parentNode[K]._isOutsideThisEl(t.target)}function Ht(t,e){if(!t||!t.nodeType||1!==t.nodeType)throw"Sortable: `el` must be an HTMLElement, not ".concat({}.toString.call(t));this.el=t,this.options=e=a({},e),t[K]=this;var n,o,i={group:null,sort:!0,disabled:!1,store:null,handle:null,draggable:/^[uo]l$/i.test(t.nodeName)?">li":">*",swapThreshold:1,invertSwap:!1,invertedSwapThreshold:null,removeCloneOnHide:!0,direction:function(){return Rt(t,this.options)},ghostClass:"sortable-ghost",chosenClass:"sortable-chosen",dragClass:"sortable-drag",ignore:"a, img",filter:null,preventOnFilter:!0,animation:0,easing:null,setData:function(t,e){t.setData("Text",e.textContent)},dropBubble:!1,dragoverBubble:!1,dataIdAttr:"data-id",delay:0,delayOnTouchOnly:!1,touchStartThreshold:(Number.parseInt?Number:window).parseInt(window.devicePixelRatio,10)||1,forceFallback:!1,fallbackClass:"sortable-fallback",fallbackOnBody:!1,fallbackTolerance:0,fallbackOffset:{x:0,y:0},supportPointer:!1!==Ht.supportPointer&&"PointerEvent"in window&&(!u||d),emptyInsertThreshold:5};for(n in G.initializePlugins(this,t,i),i)n in e||(e[n]=i[n]);for(o in Xt(e),this)"_"===o.charAt(0)&&"function"==typeof this[o]&&(this[o]=this[o].bind(this));this.nativeDraggable=!e.forceFallback&&Pt,this.nativeDraggable&&(this.options.touchStartThreshold=1),e.supportPointer?f(t,"pointerdown",this._onTapStart):(f(t,"mousedown",this._onTapStart),f(t,"touchstart",this._onTapStart)),this.nativeDraggable&&(f(t,"dragover",this),f(t,"dragenter",this)),_t.push(this.el),e.store&&e.store.get&&this.sort(e.store.get(this)||[]),a(this,N())}function Lt(t,e,n,o,i,r,a,l){var s,c,u=t[K],d=u.options.onMove;return!window.CustomEvent||y||w?(s=document.createEvent("Event")).initEvent("move",!0,!0):s=new CustomEvent("move",{bubbles:!0,cancelable:!0}),s.to=e,s.from=t,s.dragged=n,s.draggedRect=o,s.related=i||e,s.relatedRect=r||X(e),s.willInsertAfter=l,s.originalEvent=a,t.dispatchEvent(s),c=d?d.call(u,s,a):c}function Kt(t){t.draggable=!1}function Wt(){Ot=!1}function zt(t){return setTimeout(t,0)}function Gt(t){return clearTimeout(t)}Ht.prototype={constructor:Ht,_isOutsideThisEl:function(t){this.el.contains(t)||t===this.el||(bt=null)},_getDirection:function(t,e){return"function"==typeof this.options.direction?this.options.direction.call(this,t,e,$):this.options.direction},_onTapStart:function(e){if(e.cancelable){var n=this,o=this.el,t=this.options,i=t.preventOnFilter,r=e.type,a=e.touches&&e.touches[0]||e.pointerType&&"touch"===e.pointerType&&e,l=(a||e).target,s=e.target.shadowRoot&&(e.path&&e.path[0]||e.composedPath&&e.composedPath()[0])||l,c=t.filter;if(!function(t){Mt.length=0;var e=t.getElementsByTagName("input"),n=e.length;for(;n--;){var o=e[n];o.checked&&Mt.push(o)}}(o),!$&&!(/mousedown|pointerdown/.test(r)&&0!==e.button||t.disabled)&&!s.isContentEditable&&(this.nativeDraggable||!u||!l||"SELECT"!==l.tagName.toUpperCase())&&!((l=P(l,t.draggable,o,!1))&&l.animated||nt===l)){if(rt=j(l),lt=j(l,t.draggable),"function"==typeof c){if(c.call(this,e,l,this))return Z({sortable:n,rootEl:s,name:"filter",targetEl:l,toEl:o,fromEl:o}),q("filter",n,{evt:e}),void(i&&e.preventDefault())}else if(c=c&&c.split(",").some(function(t){if(t=P(s,t.trim(),o,!1))return Z({sortable:n,rootEl:t,name:"filter",targetEl:l,fromEl:o,toEl:o}),q("filter",n,{evt:e}),!0}))return void(i&&e.preventDefault());t.handle&&!P(s,t.handle,o,!1)||this._prepareDragStart(e,a,l)}}},_prepareDragStart:function(t,e,n){var o,i=this,r=i.el,a=i.options,l=r.ownerDocument;n&&!$&&n.parentNode===r&&(o=X(n),tt=r,Q=($=n).parentNode,et=$.nextSibling,nt=n,ct=a.group,dt={target:Ht.dragged=$,clientX:(e||t).clientX,clientY:(e||t).clientY},gt=dt.clientX-o.left,mt=dt.clientY-o.top,this._lastX=(e||t).clientX,this._lastY=(e||t).clientY,$.style["will-change"]="all",o=function(){q("delayEnded",i,{evt:t}),Ht.eventCanceled?i._onDrop():(i._disableDelayedDragEvents(),!c&&i.nativeDraggable&&($.draggable=!0),i._triggerDragStart(t,e),Z({sortable:i,name:"choose",originalEvent:t}),k($,a.chosenClass,!0))},a.ignore.split(",").forEach(function(t){E($,t.trim(),Kt)}),f(l,"dragover",Ft),f(l,"mousemove",Ft),f(l,"touchmove",Ft),a.supportPointer?(f(l,"pointerup",i._onDrop),this.nativeDraggable||f(l,"pointercancel",i._onDrop)):(f(l,"mouseup",i._onDrop),f(l,"touchend",i._onDrop),f(l,"touchcancel",i._onDrop)),c&&this.nativeDraggable&&(this.options.touchStartThreshold=4,$.draggable=!0),q("delayStart",this,{evt:t}),!a.delay||a.delayOnTouchOnly&&!e||this.nativeDraggable&&(w||y)?o():Ht.eventCanceled?this._onDrop():(a.supportPointer?(f(l,"pointerup",i._disableDelayedDrag),f(l,"pointercancel",i._disableDelayedDrag)):(f(l,"mouseup",i._disableDelayedDrag),f(l,"touchend",i._disableDelayedDrag),f(l,"touchcancel",i._disableDelayedDrag)),f(l,"mousemove",i._delayedDragTouchMoveHandler),f(l,"touchmove",i._delayedDragTouchMoveHandler),a.supportPointer&&f(l,"pointermove",i._delayedDragTouchMoveHandler),i._dragStartTimer=setTimeout(o,a.delay)))},_delayedDragTouchMoveHandler:function(t){t=t.touches?t.touches[0]:t;Math.max(Math.abs(t.clientX-this._lastX),Math.abs(t.clientY-this._lastY))>=Math.floor(this.options.touchStartThreshold/(this.nativeDraggable&&window.devicePixelRatio||1))&&this._disableDelayedDrag()},_disableDelayedDrag:function(){$&&Kt($),clearTimeout(this._dragStartTimer),this._disableDelayedDragEvents()},_disableDelayedDragEvents:function(){var t=this.el.ownerDocument;p(t,"mouseup",this._disableDelayedDrag),p(t,"touchend",this._disableDelayedDrag),p(t,"touchcancel",this._disableDelayedDrag),p(t,"pointerup",this._disableDelayedDrag),p(t,"pointercancel",this._disableDelayedDrag),p(t,"mousemove",this._delayedDragTouchMoveHandler),p(t,"touchmove",this._delayedDragTouchMoveHandler),p(t,"pointermove",this._delayedDragTouchMoveHandler)},_triggerDragStart:function(t,e){e=e||"touch"==t.pointerType&&t,!this.nativeDraggable||e?this.options.supportPointer?f(document,"pointermove",this._onTouchMove):f(document,e?"touchmove":"mousemove",this._onTouchMove):(f($,"dragend",this),f(tt,"dragstart",this._onDragStart));try{document.selection?zt(function(){document.selection.empty()}):window.getSelection().removeAllRanges()}catch(t){}},_dragStarted:function(t,e){var n;Et=!1,tt&&$?(q("dragStarted",this,{evt:e}),this.nativeDraggable&&f(document,"dragover",jt),n=this.options,t||k($,n.dragClass,!1),k($,n.ghostClass,!0),Ht.active=this,t&&this._appendGhost(),Z({sortable:this,name:"start",originalEvent:e})):this._nulling()},_emulateDragOver:function(){if(ht){this._lastX=ht.clientX,this._lastY=ht.clientY,Yt();for(var t=document.elementFromPoint(ht.clientX,ht.clientY),e=t;t&&t.shadowRoot&&(t=t.shadowRoot.elementFromPoint(ht.clientX,ht.clientY))!==e;)e=t;if($.parentNode[K]._isOutsideThisEl(t),e)do{if(e[K])if(e[K]._onDragOver({clientX:ht.clientX,clientY:ht.clientY,target:t,rootEl:e})&&!this.options.dragoverBubble)break}while(e=m(t=e));Bt()}},_onTouchMove:function(t){if(dt){var e=this.options,n=e.fallbackTolerance,o=e.fallbackOffset,i=t.touches?t.touches[0]:t,r=J&&D(J,!0),a=J&&r&&r.a,l=J&&r&&r.d,e=Nt&&Dt&&S(Dt),a=(i.clientX-dt.clientX+o.x)/(a||1)+(e?e[0]-xt[0]:0)/(a||1),l=(i.clientY-dt.clientY+o.y)/(l||1)+(e?e[1]-xt[1]:0)/(l||1);if(!Ht.active&&!Et){if(n&&Math.max(Math.abs(i.clientX-this._lastX),Math.abs(i.clientY-this._lastY))<n)return;this._onDragStart(t,!0)}J&&(r?(r.e+=a-(ft||0),r.f+=l-(pt||0)):r={a:1,b:0,c:0,d:1,e:a,f:l},r="matrix(".concat(r.a,",").concat(r.b,",").concat(r.c,",").concat(r.d,",").concat(r.e,",").concat(r.f,")"),R(J,"webkitTransform",r),R(J,"mozTransform",r),R(J,"msTransform",r),R(J,"transform",r),ft=a,pt=l,ht=i),t.cancelable&&t.preventDefault()}},_appendGhost:function(){if(!J){var t=this.options.fallbackOnBody?document.body:tt,e=X($,!0,Nt,!0,t),n=this.options;if(Nt){for(Dt=t;"static"===R(Dt,"position")&&"none"===R(Dt,"transform")&&Dt!==document;)Dt=Dt.parentNode;Dt!==document.body&&Dt!==document.documentElement?(Dt===document&&(Dt=O()),e.top+=Dt.scrollTop,e.left+=Dt.scrollLeft):Dt=O(),xt=S(Dt)}k(J=$.cloneNode(!0),n.ghostClass,!1),k(J,n.fallbackClass,!0),k(J,n.dragClass,!0),R(J,"transition",""),R(J,"transform",""),R(J,"box-sizing","border-box"),R(J,"margin",0),R(J,"top",e.top),R(J,"left",e.left),R(J,"width",e.width),R(J,"height",e.height),R(J,"opacity","0.8"),R(J,"position",Nt?"absolute":"fixed"),R(J,"zIndex","100000"),R(J,"pointerEvents","none"),Ht.ghost=J,t.appendChild(J),R(J,"transform-origin",gt/parseInt(J.style.width)*100+"% "+mt/parseInt(J.style.height)*100+"%")}},_onDragStart:function(t,e){var n=this,o=t.dataTransfer,i=n.options;q("dragStart",this,{evt:t}),Ht.eventCanceled?this._onDrop():(q("setupClone",this),Ht.eventCanceled||((ot=T($)).removeAttribute("id"),ot.draggable=!1,ot.style["will-change"]="",this._hideClone(),k(ot,this.options.chosenClass,!1),Ht.clone=ot),n.cloneId=zt(function(){q("clone",n),Ht.eventCanceled||(n.options.removeCloneOnHide||tt.insertBefore(ot,$),n._hideClone(),Z({sortable:n,name:"clone"}))}),e||k($,i.dragClass,!0),e?(St=!0,n._loopId=setInterval(n._emulateDragOver,50)):(p(document,"mouseup",n._onDrop),p(document,"touchend",n._onDrop),p(document,"touchcancel",n._onDrop),o&&(o.effectAllowed="move",i.setData&&i.setData.call(n,o,$)),f(document,"drop",n),R($,"transform","translateZ(0)")),Et=!0,n._dragStartId=zt(n._dragStarted.bind(n,e,t)),f(document,"selectstart",n),vt=!0,window.getSelection().removeAllRanges(),u&&R(document.body,"user-select","none"))},_onDragOver:function(n){var o,i,r,t,e,a=this.el,l=n.target,s=this.options,c=s.group,u=Ht.active,d=ct===c,h=s.sort,f=ut||u,p=this,g=!1;if(!Ot){if(void 0!==n.preventDefault&&n.cancelable&&n.preventDefault(),l=P(l,s.draggable,a,!0),O("dragOver"),Ht.eventCanceled)return g;if($.contains(n.target)||l.animated&&l.animatingX&&l.animatingY||p._ignoreWhileAnimating===l)return A(!1);if(St=!1,u&&!s.disabled&&(d?h||(i=Q!==tt):ut===this||(this.lastPutMode=ct.checkPull(this,u,$,n))&&c.checkPut(this,u,$,n))){if(r="vertical"===this._getDirection(n,l),o=X($),O("dragOverValid"),Ht.eventCanceled)return g;if(i)return Q=tt,M(),this._hideClone(),O("revert"),Ht.eventCanceled||(et?tt.insertBefore($,et):tt.appendChild($)),A(!0);var m=F(a,s.draggable);if(m&&(S=n,c=r,x=X(F((E=this).el,E.options.draggable)),E=L(E.el,E.options,J),!(c?S.clientX>E.right+10||S.clientY>x.bottom&&S.clientX>x.left:S.clientY>E.bottom+10||S.clientX>x.right&&S.clientY>x.top)||m.animated)){if(m&&(t=n,e=r,C=X(B((_=this).el,0,_.options,!0)),_=L(_.el,_.options,J),e?t.clientX<_.left-10||t.clientY<C.top&&t.clientX<C.right:t.clientY<_.top-10||t.clientY<C.bottom&&t.clientX<C.left)){var v=B(a,0,s,!0);if(v===$)return A(!1);if(D=X(l=v),!1!==Lt(tt,a,$,o,l,D,n,!1))return M(),a.insertBefore($,v),Q=a,N(),A(!0)}else if(l.parentNode===a){var b,y,w,D=X(l),E=$.parentNode!==a,S=(S=$.animated&&$.toRect||o,x=l.animated&&l.toRect||D,_=(e=r)?S.left:S.top,t=e?S.right:S.bottom,C=e?S.width:S.height,v=e?x.left:x.top,S=e?x.right:x.bottom,x=e?x.width:x.height,!(_===v||t===S||_+C/2===v+x/2)),_=r?"top":"left",C=Y(l,"top","top")||Y($,"top","top"),v=C?C.scrollTop:void 0;if(bt!==l&&(y=D[_],Ct=!1,Tt=!S&&s.invertSwap||E),0!==(b=function(t,e,n,o,i,r,a,l){var s=o?t.clientY:t.clientX,c=o?n.height:n.width,t=o?n.top:n.left,o=o?n.bottom:n.right,n=!1;if(!a)if(l&&wt<c*i){if(Ct=!Ct&&(1===yt?t+c*r/2<s:s<o-c*r/2)?!0:Ct)n=!0;else if(1===yt?s<t+wt:o-wt<s)return-yt}else if(t+c*(1-i)/2<s&&s<o-c*(1-i)/2)return function(t){return j($)<j(t)?1:-1}(e);if((n=n||a)&&(s<t+c*r/2||o-c*r/2<s))return t+c/2<s?1:-1;return 0}(n,l,D,r,S?1:s.swapThreshold,null==s.invertedSwapThreshold?s.swapThreshold:s.invertedSwapThreshold,Tt,bt===l)))for(var T=j($);(w=Q.children[T-=b])&&("none"===R(w,"display")||w===J););if(0===b||w===l)return A(!1);yt=b;var x=(bt=l).nextElementSibling,E=!1,S=Lt(tt,a,$,o,l,D,n,E=1===b);if(!1!==S)return 1!==S&&-1!==S||(E=1===S),Ot=!0,setTimeout(Wt,30),M(),E&&!x?a.appendChild($):l.parentNode.insertBefore($,E?x:l),C&&H(C,0,v-C.scrollTop),Q=$.parentNode,void 0===y||Tt||(wt=Math.abs(y-X(l)[_])),N(),A(!0)}}else{if(m===$)return A(!1);if((l=m&&a===n.target?m:l)&&(D=X(l)),!1!==Lt(tt,a,$,o,l,D,n,!!l))return M(),m&&m.nextSibling?a.insertBefore($,m.nextSibling):a.appendChild($),Q=a,N(),A(!0)}if(a.contains($))return A(!1)}return!1}function O(t,e){q(t,p,I({evt:n,isOwner:d,axis:r?"vertical":"horizontal",revert:i,dragRect:o,targetRect:D,canSort:h,fromSortable:f,target:l,completed:A,onMove:function(t,e){return Lt(tt,a,$,o,t,X(t),n,e)},changed:N},e))}function M(){O("dragOverAnimationCapture"),p.captureAnimationState(),p!==f&&f.captureAnimationState()}function A(t){return O("dragOverCompleted",{insertion:t}),t&&(d?u._hideClone():u._showClone(p),p!==f&&(k($,(ut||u).options.ghostClass,!1),k($,s.ghostClass,!0)),ut!==p&&p!==Ht.active?ut=p:p===Ht.active&&ut&&(ut=null),f===p&&(p._ignoreWhileAnimating=l),p.animateAll(function(){O("dragOverAnimationComplete"),p._ignoreWhileAnimating=null}),p!==f&&(f.animateAll(),f._ignoreWhileAnimating=null)),(l===$&&!$.animated||l===a&&!l.animated)&&(bt=null),s.dragoverBubble||n.rootEl||l===document||($.parentNode[K]._isOutsideThisEl(n.target),t||Ft(n)),!s.dragoverBubble&&n.stopPropagation&&n.stopPropagation(),g=!0}function N(){at=j($),st=j($,s.draggable),Z({sortable:p,name:"change",toEl:a,newIndex:at,newDraggableIndex:st,originalEvent:n})}},_ignoreWhileAnimating:null,_offMoveEvents:function(){p(document,"mousemove",this._onTouchMove),p(document,"touchmove",this._onTouchMove),p(document,"pointermove",this._onTouchMove),p(document,"dragover",Ft),p(document,"mousemove",Ft),p(document,"touchmove",Ft)},_offUpEvents:function(){var t=this.el.ownerDocument;p(t,"mouseup",this._onDrop),p(t,"touchend",this._onDrop),p(t,"pointerup",this._onDrop),p(t,"pointercancel",this._onDrop),p(t,"touchcancel",this._onDrop),p(document,"selectstart",this)},_onDrop:function(t){var e=this.el,n=this.options;at=j($),st=j($,n.draggable),q("drop",this,{evt:t}),Q=$&&$.parentNode,at=j($),st=j($,n.draggable),Ht.eventCanceled||(Ct=Tt=Et=!1,clearInterval(this._loopId),clearTimeout(this._dragStartTimer),Gt(this.cloneId),Gt(this._dragStartId),this.nativeDraggable&&(p(document,"drop",this),p(e,"dragstart",this._onDragStart)),this._offMoveEvents(),this._offUpEvents(),u&&R(document.body,"user-select",""),R($,"transform",""),t&&(vt&&(t.cancelable&&t.preventDefault(),n.dropBubble||t.stopPropagation()),J&&J.parentNode&&J.parentNode.removeChild(J),(tt===Q||ut&&"clone"!==ut.lastPutMode)&&ot&&ot.parentNode&&ot.parentNode.removeChild(ot),$&&(this.nativeDraggable&&p($,"dragend",this),Kt($),$.style["will-change"]="",vt&&!Et&&k($,(ut||this).options.ghostClass,!1),k($,this.options.chosenClass,!1),Z({sortable:this,name:"unchoose",toEl:Q,newIndex:null,newDraggableIndex:null,originalEvent:t}),tt!==Q?(0<=at&&(Z({rootEl:Q,name:"add",toEl:Q,fromEl:tt,originalEvent:t}),Z({sortable:this,name:"remove",toEl:Q,originalEvent:t}),Z({rootEl:Q,name:"sort",toEl:Q,fromEl:tt,originalEvent:t}),Z({sortable:this,name:"sort",toEl:Q,originalEvent:t})),ut&&ut.save()):at!==rt&&0<=at&&(Z({sortable:this,name:"update",toEl:Q,originalEvent:t}),Z({sortable:this,name:"sort",toEl:Q,originalEvent:t})),Ht.active&&(null!=at&&-1!==at||(at=rt,st=lt),Z({sortable:this,name:"end",toEl:Q,originalEvent:t}),this.save())))),this._nulling()},_nulling:function(){q("nulling",this),tt=$=Q=J=et=ot=nt=it=dt=ht=vt=at=st=rt=lt=bt=yt=ut=ct=Ht.dragged=Ht.ghost=Ht.clone=Ht.active=null;var e=this.el;Mt.forEach(function(t){e.contains(t)&&(t.checked=!0)}),Mt.length=ft=pt=0},handleEvent:function(t){switch(t.type){case"drop":case"dragend":this._onDrop(t);break;case"dragenter":case"dragover":$&&(this._onDragOver(t),function(t){t.dataTransfer&&(t.dataTransfer.dropEffect="move");t.cancelable&&t.preventDefault()}(t));break;case"selectstart":t.preventDefault()}},toArray:function(){for(var t,e=[],n=this.el.children,o=0,i=n.length,r=this.options;o<i;o++)P(t=n[o],r.draggable,this.el,!1)&&e.push(t.getAttribute(r.dataIdAttr)||function(t){var e=t.tagName+t.className+t.src+t.href+t.textContent,n=e.length,o=0;for(;n--;)o+=e.charCodeAt(n);return o.toString(36)}(t));return e},sort:function(t,e){var n={},o=this.el;this.toArray().forEach(function(t,e){e=o.children[e];P(e,this.options.draggable,o,!1)&&(n[t]=e)},this),e&&this.captureAnimationState(),t.forEach(function(t){n[t]&&(o.removeChild(n[t]),o.appendChild(n[t]))}),e&&this.animateAll()},save:function(){var t=this.options.store;t&&t.set&&t.set(this)},closest:function(t,e){return P(t,e||this.options.draggable,this.el,!1)},option:function(t,e){var n=this.options;if(void 0===e)return n[t];var o=G.modifyOption(this,t,e);n[t]=void 0!==o?o:e,"group"===t&&Xt(n)},destroy:function(){q("destroy",this);var t=this.el;t[K]=null,p(t,"mousedown",this._onTapStart),p(t,"touchstart",this._onTapStart),p(t,"pointerdown",this._onTapStart),this.nativeDraggable&&(p(t,"dragover",this),p(t,"dragenter",this)),Array.prototype.forEach.call(t.querySelectorAll("[draggable]"),function(t){t.removeAttribute("draggable")}),this._onDrop(),this._disableDelayedDragEvents(),_t.splice(_t.indexOf(this.el),1),this.el=t=null},_hideClone:function(){it||(q("hideClone",this),Ht.eventCanceled||(R(ot,"display","none"),this.options.removeCloneOnHide&&ot.parentNode&&ot.parentNode.removeChild(ot),it=!0))},_showClone:function(t){"clone"===t.lastPutMode?it&&(q("showClone",this),Ht.eventCanceled||($.parentNode!=tt||this.options.group.revertClone?et?tt.insertBefore(ot,et):tt.appendChild(ot):tt.insertBefore(ot,$),this.options.group.revertClone&&this.animate($,ot),R(ot,"display",""),it=!1)):this._hideClone()}},At&&f(document,"touchmove",function(t){(Ht.active||Et)&&t.cancelable&&t.preventDefault()}),Ht.utils={on:f,off:p,css:R,find:E,is:function(t,e){return!!P(t,e,t,!1)},extend:function(t,e){if(t&&e)for(var n in e)e.hasOwnProperty(n)&&(t[n]=e[n]);return t},throttle:C,closest:P,toggleClass:k,clone:T,index:j,nextTick:zt,cancelNextTick:Gt,detectDirection:Rt,getChild:B,expando:K},Ht.get=function(t){return t[K]},Ht.mount=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];(e=e[0].constructor===Array?e[0]:e).forEach(function(t){if(!t.prototype||!t.prototype.constructor)throw"Sortable: Mounted plugin must be a constructor function, not ".concat({}.toString.call(t));t.utils&&(Ht.utils=I(I({},Ht.utils),t.utils)),G.mount(t)})},Ht.create=function(t,e){return new Ht(t,e)};var Ut,qt,Vt,Zt,$t,Qt,Jt=[],te=!(Ht.version="1.15.7");function ee(){Jt.forEach(function(t){clearInterval(t.pid)}),Jt=[]}function ne(){clearInterval(Qt)}var oe,ie=C(function(n,t,e,o){if(t.scroll){var i,r=(n.touches?n.touches[0]:n).clientX,a=(n.touches?n.touches[0]:n).clientY,l=t.scrollSensitivity,s=t.scrollSpeed,c=O(),u=!1;qt!==e&&(qt=e,ee(),Ut=t.scroll,i=t.scrollFn,!0===Ut&&(Ut=M(e,!0)));var d=0,h=Ut;do{var f=h,p=X(f),g=p.top,m=p.bottom,v=p.left,b=p.right,y=p.width,w=p.height,D=void 0,E=void 0,S=f.scrollWidth,_=f.scrollHeight,C=R(f),T=f.scrollLeft,p=f.scrollTop,E=f===c?(D=y<S&&("auto"===C.overflowX||"scroll"===C.overflowX||"visible"===C.overflowX),w<_&&("auto"===C.overflowY||"scroll"===C.overflowY||"visible"===C.overflowY)):(D=y<S&&("auto"===C.overflowX||"scroll"===C.overflowX),w<_&&("auto"===C.overflowY||"scroll"===C.overflowY)),T=D&&(Math.abs(b-r)<=l&&T+y<S)-(Math.abs(v-r)<=l&&!!T),p=E&&(Math.abs(m-a)<=l&&p+w<_)-(Math.abs(g-a)<=l&&!!p);if(!Jt[d])for(var x=0;x<=d;x++)Jt[x]||(Jt[x]={});Jt[d].vx==T&&Jt[d].vy==p&&Jt[d].el===f||(Jt[d].el=f,Jt[d].vx=T,Jt[d].vy=p,clearInterval(Jt[d].pid),0==T&&0==p||(u=!0,Jt[d].pid=setInterval(function(){o&&0===this.layer&&Ht.active._onTouchMove($t);var t=Jt[this.layer].vy?Jt[this.layer].vy*s:0,e=Jt[this.layer].vx?Jt[this.layer].vx*s:0;"function"==typeof i&&"continue"!==i.call(Ht.dragged.parentNode[K],e,t,n,$t,Jt[this.layer].el)||H(Jt[this.layer].el,e,t)}.bind({layer:d}),24))),d++}while(t.bubbleScroll&&h!==c&&(h=M(h,!1)));te=u}},30),n=function(t){var e=t.originalEvent,n=t.putSortable,o=t.dragEl,i=t.activeSortable,r=t.dispatchSortableEvent,a=t.hideGhostForTarget,t=t.unhideGhostForTarget;e&&(i=n||i,a(),e=e.changedTouches&&e.changedTouches.length?e.changedTouches[0]:e,e=document.elementFromPoint(e.clientX,e.clientY),t(),i&&!i.el.contains(e)&&(r("spill"),this.onSpill({dragEl:o,putSortable:n})))};function re(){}function ae(){}re.prototype={startIndex:null,dragStart:function(t){t=t.oldDraggableIndex;this.startIndex=t},onSpill:function(t){var e=t.dragEl,n=t.putSortable;this.sortable.captureAnimationState(),n&&n.captureAnimationState();t=B(this.sortable.el,this.startIndex,this.options);t?this.sortable.el.insertBefore(e,t):this.sortable.el.appendChild(e),this.sortable.animateAll(),n&&n.animateAll()},drop:n},a(re,{pluginName:"revertOnSpill"}),ae.prototype={onSpill:function(t){var e=t.dragEl,t=t.putSortable||this.sortable;t.captureAnimationState(),e.parentNode&&e.parentNode.removeChild(e),t.animateAll()},drop:n},a(ae,{pluginName:"removeOnSpill"});var le,se,ce,ue,de,he=[],fe=[],pe=!1,ge=!1,me=!1;function ve(n,o){fe.forEach(function(t,e){e=o.children[t.sortableIndex+(n?Number(e):0)];e?o.insertBefore(t,e):o.appendChild(t)})}function be(){he.forEach(function(t){t!==ce&&t.parentNode&&t.parentNode.removeChild(t)})}return Ht.mount(new function(){function t(){for(var t in this.defaults={scroll:!0,forceAutoScrollFallback:!1,scrollSensitivity:30,scrollSpeed:10,bubbleScroll:!0},this)"_"===t.charAt(0)&&"function"==typeof this[t]&&(this[t]=this[t].bind(this))}return t.prototype={dragStarted:function(t){t=t.originalEvent;this.sortable.nativeDraggable?f(document,"dragover",this._handleAutoScroll):this.options.supportPointer?f(document,"pointermove",this._handleFallbackAutoScroll):t.touches?f(document,"touchmove",this._handleFallbackAutoScroll):f(document,"mousemove",this._handleFallbackAutoScroll)},dragOverCompleted:function(t){t=t.originalEvent;this.options.dragOverBubble||t.rootEl||this._handleAutoScroll(t)},drop:function(){this.sortable.nativeDraggable?p(document,"dragover",this._handleAutoScroll):(p(document,"pointermove",this._handleFallbackAutoScroll),p(document,"touchmove",this._handleFallbackAutoScroll),p(document,"mousemove",this._handleFallbackAutoScroll)),ne(),ee(),clearTimeout(v),v=void 0},nulling:function(){$t=qt=Ut=te=Qt=Vt=Zt=null,Jt.length=0},_handleFallbackAutoScroll:function(t){this._handleAutoScroll(t,!0)},_handleAutoScroll:function(e,n){var o,i=this,r=(e.touches?e.touches[0]:e).clientX,a=(e.touches?e.touches[0]:e).clientY,t=document.elementFromPoint(r,a);$t=e,n||this.options.forceAutoScrollFallback||w||y||u?(ie(e,this.options,t,n),o=M(t,!0),!te||Qt&&r===Vt&&a===Zt||(Qt&&ne(),Qt=setInterval(function(){var t=M(document.elementFromPoint(r,a),!0);t!==o&&(o=t,ee()),ie(e,i.options,t,n)},10),Vt=r,Zt=a)):this.options.bubbleScroll&&M(t,!0)!==O()?ie(e,this.options,M(t,!1),!1):ee()}},a(t,{pluginName:"scroll",initializeByDefault:!0})}),Ht.mount(ae,re),Ht.mount(new function(){function t(){this.defaults={swapClass:"sortable-swap-highlight"}}return t.prototype={dragStart:function(t){t=t.dragEl;oe=t},dragOverValid:function(t){var e=t.completed,n=t.target,o=t.onMove,i=t.activeSortable,r=t.changed,a=t.cancel;i.options.swap&&(t=this.sortable.el,i=this.options,n&&n!==t&&(t=oe,oe=!1!==o(n)?(k(n,i.swapClass,!0),n):null,t&&t!==oe&&k(t,i.swapClass,!1)),r(),e(!0),a())},drop:function(t){var e,n,o=t.activeSortable,i=t.putSortable,r=t.dragEl,a=i||this.sortable,l=this.options;oe&&k(oe,l.swapClass,!1),oe&&(l.swap||i&&i.options.swap)&&r!==oe&&(a.captureAnimationState(),a!==o&&o.captureAnimationState(),n=oe,t=(e=r).parentNode,l=n.parentNode,t&&l&&!t.isEqualNode(n)&&!l.isEqualNode(e)&&(i=j(e),r=j(n),t.isEqualNode(l)&&i<r&&r++,t.insertBefore(n,t.children[i]),l.insertBefore(e,l.children[r])),a.animateAll(),a!==o&&o.animateAll())},nulling:function(){oe=null}},a(t,{pluginName:"swap",eventProperties:function(){return{swapItem:oe}}})}),Ht.mount(new function(){function t(o){for(var t in this)"_"===t.charAt(0)&&"function"==typeof this[t]&&(this[t]=this[t].bind(this));o.options.avoidImplicitDeselect||(o.options.supportPointer?f(document,"pointerup",this._deselectMultiDrag):(f(document,"mouseup",this._deselectMultiDrag),f(document,"touchend",this._deselectMultiDrag))),f(document,"keydown",this._checkKeyDown),f(document,"keyup",this._checkKeyUp),this.defaults={selectedClass:"sortable-selected",multiDragKey:null,avoidImplicitDeselect:!1,setData:function(t,e){var n="";he.length&&se===o?he.forEach(function(t,e){n+=(e?", ":"")+t.textContent}):n=e.textContent,t.setData("Text",n)}}}return t.prototype={multiDragKeyDown:!1,isMultiDrag:!1,delayStartGlobal:function(t){t=t.dragEl;ce=t},delayEnded:function(){this.isMultiDrag=~he.indexOf(ce)},setupClone:function(t){var e=t.sortable,t=t.cancel;if(this.isMultiDrag){for(var n=0;n<he.length;n++)fe.push(T(he[n])),fe[n].sortableIndex=he[n].sortableIndex,fe[n].draggable=!1,fe[n].style["will-change"]="",k(fe[n],this.options.selectedClass,!1),he[n]===ce&&k(fe[n],this.options.chosenClass,!1);e._hideClone(),t()}},clone:function(t){var e=t.sortable,n=t.rootEl,o=t.dispatchSortableEvent,t=t.cancel;this.isMultiDrag&&(this.options.removeCloneOnHide||he.length&&se===e&&(ve(!0,n),o("clone"),t()))},showClone:function(t){var e=t.cloneNowShown,n=t.rootEl,t=t.cancel;this.isMultiDrag&&(ve(!1,n),fe.forEach(function(t){R(t,"display","")}),e(),de=!1,t())},hideClone:function(t){var e=this,n=(t.sortable,t.cloneNowHidden),t=t.cancel;this.isMultiDrag&&(fe.forEach(function(t){R(t,"display","none"),e.options.removeCloneOnHide&&t.parentNode&&t.parentNode.removeChild(t)}),n(),de=!0,t())},dragStartGlobal:function(t){t.sortable;!this.isMultiDrag&&se&&se.multiDrag._deselectMultiDrag(),he.forEach(function(t){t.sortableIndex=j(t)}),he=he.sort(function(t,e){return t.sortableIndex-e.sortableIndex}),me=!0},dragStarted:function(t){var e,n=this,t=t.sortable;this.isMultiDrag&&(this.options.sort&&(t.captureAnimationState(),this.options.animation&&(he.forEach(function(t){t!==ce&&R(t,"position","absolute")}),e=X(ce,!1,!0,!0),he.forEach(function(t){t!==ce&&x(t,e)}),pe=ge=!0)),t.animateAll(function(){pe=ge=!1,n.options.animation&&he.forEach(function(t){A(t)}),n.options.sort&&be()}))},dragOver:function(t){var e=t.target,n=t.completed,t=t.cancel;ge&&~he.indexOf(e)&&(n(!1),t())},revert:function(t){var n,o,e=t.fromSortable,i=t.rootEl,r=t.sortable,a=t.dragRect;1<he.length&&(he.forEach(function(t){r.addAnimationState({target:t,rect:ge?X(t):a}),A(t),t.fromRect=a,e.removeAnimationState(t)}),ge=!1,n=!this.options.removeCloneOnHide,o=i,he.forEach(function(t,e){e=o.children[t.sortableIndex+(n?Number(e):0)];e?o.insertBefore(t,e):o.appendChild(t)}))},dragOverCompleted:function(t){var e,n=t.sortable,o=t.isOwner,i=t.insertion,r=t.activeSortable,a=t.parentEl,l=t.putSortable,t=this.options;i&&(o&&r._hideClone(),pe=!1,t.animation&&1<he.length&&(ge||!o&&!r.options.sort&&!l)&&(e=X(ce,!1,!0,!0),he.forEach(function(t){t!==ce&&(x(t,e),a.appendChild(t))}),ge=!0),o||(ge||be(),1<he.length?(o=de,r._showClone(n),r.options.animation&&!de&&o&&fe.forEach(function(t){r.addAnimationState({target:t,rect:ue}),t.fromRect=ue,t.thisAnimationDuration=null})):r._showClone(n)))},dragOverAnimationCapture:function(t){var e=t.dragRect,n=t.isOwner,t=t.activeSortable;he.forEach(function(t){t.thisAnimationDuration=null}),t.options.animation&&!n&&t.multiDrag.isMultiDrag&&(ue=a({},e),e=D(ce,!0),ue.top-=e.f,ue.left-=e.e)},dragOverAnimationComplete:function(){ge&&(ge=!1,be())},drop:function(t){var o,i,r,a,n,e,l,s=t.originalEvent,c=t.rootEl,u=t.parentEl,d=t.sortable,h=t.dispatchSortableEvent,f=t.oldIndex,t=t.putSortable,p=t||this.sortable;s&&(o=this.options,i=u.children,me||(o.multiDragKey&&!this.multiDragKeyDown&&this._deselectMultiDrag(),k(ce,o.selectedClass,!~he.indexOf(ce)),~he.indexOf(ce)?(he.splice(he.indexOf(ce),1),le=null,U({sortable:d,rootEl:c,name:"deselect",targetEl:ce,originalEvent:s})):(he.push(ce),U({sortable:d,rootEl:c,name:"select",targetEl:ce,originalEvent:s}),s.shiftKey&&le&&d.el.contains(le)?(r=j(le),a=j(ce),~r&&~a&&r!==a&&function(){for(var e,t=r<a?(e=r,a):(e=a,r+1),n=o.filter;e<t;e++)~he.indexOf(i[e])||P(i[e],o.draggable,u,!1)&&(n&&("function"==typeof n?n.call(d,s,i[e],d):n.split(",").some(function(t){return P(i[e],t.trim(),u,!1)}))||(k(i[e],o.selectedClass,!0),he.push(i[e]),U({sortable:d,rootEl:c,name:"select",targetEl:i[e],originalEvent:s})))}()):le=ce,se=p)),me&&this.isMultiDrag&&(ge=!1,(u[K].options.sort||u!==c)&&1<he.length&&(n=X(ce),e=j(ce,":not(."+this.options.selectedClass+")"),!pe&&o.animation&&(ce.thisAnimationDuration=null),p.captureAnimationState(),pe||(o.animation&&(ce.fromRect=n,he.forEach(function(t){var e;t.thisAnimationDuration=null,t!==ce&&(e=ge?X(t):n,t.fromRect=e,p.addAnimationState({target:t,rect:e}))})),be(),he.forEach(function(t){i[e]?u.insertBefore(t,i[e]):u.appendChild(t),e++}),f===j(ce)&&(l=!1,he.forEach(function(t){t.sortableIndex!==j(t)&&(l=!0)}),l&&(h("update"),h("sort")))),he.forEach(function(t){A(t)}),p.animateAll()),se=p),(c===u||t&&"clone"!==t.lastPutMode)&&fe.forEach(function(t){t.parentNode&&t.parentNode.removeChild(t)}))},nullingGlobal:function(){this.isMultiDrag=me=!1,fe.length=0},destroyGlobal:function(){this._deselectMultiDrag(),p(document,"pointerup",this._deselectMultiDrag),p(document,"mouseup",this._deselectMultiDrag),p(document,"touchend",this._deselectMultiDrag),p(document,"keydown",this._checkKeyDown),p(document,"keyup",this._checkKeyUp)},_deselectMultiDrag:function(t){if(!(void 0!==me&&me||se!==this.sortable||t&&P(t.target,this.options.draggable,this.sortable.el,!1)||t&&0!==t.button))for(;he.length;){var e=he[0];k(e,this.options.selectedClass,!1),he.shift(),U({sortable:this.sortable,rootEl:this.sortable.el,name:"deselect",targetEl:e,originalEvent:t})}},_checkKeyDown:function(t){t.key===this.options.multiDragKey&&(this.multiDragKeyDown=!0)},_checkKeyUp:function(t){t.key===this.options.multiDragKey&&(this.multiDragKeyDown=!1)}},a(t,{pluginName:"multiDrag",utils:{select:function(t){var e=t.parentNode[K];e&&e.options.multiDrag&&!~he.indexOf(t)&&(se&&se!==e&&(se.multiDrag._deselectMultiDrag(),se=e),k(t,e.options.selectedClass,!0),he.push(t))},deselect:function(t){var e=t.parentNode[K],n=he.indexOf(t);e&&e.options.multiDrag&&~n&&(k(t,e.options.selectedClass,!1),he.splice(n,1))}},eventProperties:function(){var n=this,o=[],i=[];return he.forEach(function(t){var e;o.push({multiDragElement:t,index:t.sortableIndex}),e=ge&&t!==ce?-1:ge?j(t,":not(."+n.options.selectedClass+")"):j(t),i.push({multiDragElement:t,index:e})}),{items:e(he),clones:[].concat(fe),oldIndicies:o,newIndicies:i}},optionListeners:{multiDragKey:function(t){return"ctrl"===(t=t.toLowerCase())?t="Control":1<t.length&&(t=t.charAt(0).toUpperCase()+t.substr(1)),t}}})}),Ht});
      })(mod, mod.exports)
      SortableLib = mod.exports
      return SortableLib
    }
    var PANEL_ID = 'memo'
    var API = '/memo/api/'
    // fork 新增：host 半侧原样吐出的 marked UMD（复用 profile 里已有的 marked，不新增依赖）
    var VENDOR = '/memo/vendor/'

    /* ---------------- fork 新增：Markdown 渲染 ---------------- */

  /** /kb-api 调用：同源 GET，返回 JSON；错误统一成可读中文。timeout 毫秒到了就掐断。 */
  function kbCall(route, params, timeout) {
    var url = new URL('/kb-api/' + route, window.location.origin)
    if (params) {
      Object.keys(params).forEach(function (key) {
        var value = params[key]
        if (value !== undefined && value !== null && value !== '') url.searchParams.set(key, String(value))
      })
    }
    var controller = typeof AbortController === 'function' && timeout ? new AbortController() : null
    var alarm = controller
      ? setTimeout(function () {
          controller.abort()
        }, timeout)
      : null
    function clear() {
      if (alarm) clearTimeout(alarm)
    }
    return fetch(url.toString(), {
      method: 'GET',
      credentials: 'same-origin',
      headers: { accept: 'application/json' },
      signal: controller ? controller.signal : undefined
    }).then(function (res) {
      clear()
      if (res.status === 404) throw new Error('知识库接口不存在（/kb-api/' + route + '）——知识库插件可能已停用')
      if (!res.ok) throw new Error('接口返回 ' + res.status)
      return res.json()
    }).catch(function (err) {
      clear()
      if (err && (err.name === 'AbortError' || /aborted/i.test(String(err.message)))) {
        throw new Error('接口超时（' + Math.round(timeout / 1000) + ' 秒没响应）')
      }
      throw err
    })
  }

  /** 写接口：/kb-api 的 POST 路由（update/delete/restore…），kbCall 只发 GET。 */
  function kbPost(route, payload, timeout) {
    var controller = typeof AbortController === 'function' && timeout ? new AbortController() : null
    var alarm = controller
      ? setTimeout(function () {
          controller.abort()
        }, timeout)
      : null
    function clear() {
      if (alarm) clearTimeout(alarm)
    }
    return fetch('/kb-api/' + route, {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify(payload || {}),
      signal: controller ? controller.signal : undefined
    }).then(function (res) {
      clear()
      if (res.status === 404) throw new Error('知识库接口不存在（/kb-api/' + route + '）——知识库插件可能已停用')
      return res.json().then(
        function (data) {
          if (!res.ok) throw new Error((data && data.error) || '接口返回 ' + res.status)
          return data
        },
        function () {
          if (!res.ok) throw new Error('接口返回 ' + res.status)
          return {}
        }
      )
    }).catch(function (err) {
      clear()
      if (err && (err.name === 'AbortError' || /aborted/i.test(String(err.message)))) {
        throw new Error('接口超时（' + Math.round(timeout / 1000) + ' 秒没响应）')
      }
      throw err
    })
  }

  /** 分页拉全某个集合/标签下的全部文档（/kb-api/docs 单页上限 200），再交前端按自然序排。 */
  function fetchAllDocs(collection, tag, timeout) {
    var pageSize = 200
    var maxPages = 10
    var all = []
    var total = 0
    function step(page) {
      var params = { collection: collection || '', tag: tag || '', limit: pageSize, offset: page * pageSize, sort: 'title' }
      return kbCall('docs', params, timeout || 15000).then(function (data) {
        var batch = (data && data.docs) || []
        if (page === 0) total = (data && typeof data.total === 'number') ? data.total : batch.length
        for (var i = 0; i < batch.length; i++) all.push(batch[i])
        if (batch.length < pageSize || all.length >= total || page + 1 >= maxPages) {
          return { total: Math.max(total, all.length), docs: all }
        }
        return step(page + 1)
      })
    }
    return step(0)
  }

  /** 拉全整篇文档：超过单次 4000 行上限时自动续拉，避免长文被静默截断（尤其防止编辑保存丢尾）。 */
  function fetchFullDoc(id, timeout) {
    var limit = KB_DOC_LIMIT
    var maxPages = 10
    return kbCall('doc', { id: id, offset: 1, limit: limit }, timeout || 15000).then(function (first) {
      var totalLines = (first && first.totalLines) || 0
      if (totalLines <= limit) return first
      var parts = [String(first.content || '')]
      function more(offset, page) {
        if (offset > totalLines || page >= maxPages) {
          return Object.assign({}, first, { content: parts.join('\n') })
        }
        return kbCall('doc', { id: id, offset: offset, limit: limit }, timeout || 15000).then(function (next) {
          var chunk = String((next && next.content) || '')
          if (!chunk) return Object.assign({}, first, { content: parts.join('\n') })
          parts.push(chunk)
          return more(offset + limit, page + 1)
        })
      }
      return more(limit + 1, 1)
    })
  }

  /** 只剥 YAML frontmatter，保留 <!-- page N --> 页锚点原文（编辑草稿必须用这个）。 */
  function stripFrontmatter(text) {
    var body = String(text || '').replace(/^\uFEFF/, '').replace(/^\s+/, '')
    if (body.slice(0, 3) === '---') {
      var end = body.indexOf('\n---', 3)
      if (end !== -1) body = body.slice(end + 4)
    }
    return body.replace(/^\s*\n/, '')
  }

  /** 去掉 YAML frontmatter，并把分页锚点换成人能读的分隔。 */
  function tidy(text) {
    var body = String(text || '').replace(/^\uFEFF/, '').replace(/^\s+/, '')
    if (body.slice(0, 3) === '---') {
      var end = body.indexOf('\n---', 3)
      if (end !== -1) body = body.slice(end + 4)
    }
    body = body.replace(/<!--\s*page\s+(\d+)\s*-->/g, '\n\n· · 第 $1 页 · ·\n\n')
    return body.replace(/\n{3,}/g, '\n\n').replace(/^\n+/, '')
  }

  /** 正文切成段：空行分段，段内保留原换行（reflow 之后一段就是一段）。 */
  function blocksOf(text) {
    var raw = String(text || '').split(/\n{2,}/)
    var out = []
    for (var i = 0; i < raw.length; i++) {
      var piece = raw[i].replace(/^\n+|\n+$/g, '')
      if (!piece.trim()) continue
      out.push(piece)
    }
    return out
  }

  /** 解析文档正文并保留每段对应的原文 1-based 行号区间，用于配合检索结果的 lineStart/lineEnd 精准落位。 */
  function parseDocBlocks(rawText) {
    var src = String(rawText || '').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n')
    var allLines = src.split('\n')
    var idx = 0
    while (idx < allLines.length && /^\s*$/.test(allLines[idx])) idx++
    if (idx < allLines.length && allLines[idx].trim() === '---') {
      var closeIdx = -1
      for (var k = idx + 1; k < allLines.length; k++) {
        if (allLines[k].trim() === '---') { closeIdx = k; break }
      }
      if (closeIdx !== -1) idx = closeIdx + 1
    }
    var blocks = []
    var blockLines = []
    var buf = []
    var bufStart = -1
    var bufEnd = -1
    function flush() {
      if (!buf.length) return
      var piece = buf.join('\n').replace(/^\n+|\n+$/g, '')
      if (piece.trim()) {
        blocks.push(piece)
        blockLines.push({ start: bufStart, end: bufEnd })
      }
      buf = []
      bufStart = -1
      bufEnd = -1
    }
    var pageRe = /<!--\s*page\s+(\d+)\s*-->/g
    for (var lineIdx = idx; lineIdx < allLines.length; lineIdx++) {
      var lineNo = lineIdx + 1
      var line = allLines[lineIdx]
      if (/^\s*$/.test(line)) {
        flush()
        continue
      }
      if (pageRe.test(line)) {
        pageRe.lastIndex = 0
        var last = 0
        var m
        while ((m = pageRe.exec(line))) {
          var before = line.slice(last, m.index).trim()
          if (before) {
            if (bufStart < 0) bufStart = lineNo
            bufEnd = lineNo
            buf.push(before)
          }
          flush()
          blocks.push('· · 第 ' + m[1] + ' 页 · ·')
          blockLines.push({ start: lineNo, end: lineNo })
          last = m.index + m[0].length
        }
        var after = line.slice(last).trim()
        if (after) {
          if (bufStart < 0) bufStart = lineNo
          bufEnd = lineNo
          buf.push(after)
        }
        continue
      }
      if (bufStart < 0) bufStart = lineNo
      bufEnd = lineNo
      buf.push(line)
    }
    flush()
    var body = tidy(rawText)
    return { body: body, blocks: blocks, blockLines: blockLines }
  }

  var RE_ITEM = /^\s*(?:#{1,6}\s+|第[一二三四五六七八九十百零〇\d]{1,4}[章节]|\d{1,3}\s*[、.．)）]|[（(]\s*\d{1,3}\s*[）)]|[一二三四五六七八九十]{1,3}\s*[、.．]|[•·▪※◇])/
  var RE_VISUAL_HEADING = /^\s*(?:#{1,6}\s+|第[一二三四五六七八九十百零〇\d]{1,4}[章节篇讲回])/
  var RE_PAGELINK = /^· · 第 \d+ 页 · ·$/

  function isHeadingBlock(piece) {
    var first = piece.split('\n')[0]
    if (RE_PAGELINK.test(first.trim())) return false
    if (first.length > 80) return false
    return RE_ITEM.test(first)
  }

  /** 仅真正标题（# 标题或 第X章/节）在纯文本降级态加粗；避免把 1、/2、 编号正文按长度误判加粗。 */
  function isVisualHeading(piece) {
    var first = String(piece || '').split('\n')[0].trim()
    if (!first || RE_PAGELINK.test(first)) return false
    if (first.length > 48) return false
    return RE_VISUAL_HEADING.test(first)
  }

  /** 目录：抽段落首行像标题/条目的那些段，点一下就能跳过去。 */
  function outlineOf(blocks) {
    var out = []
    for (var i = 0; i < blocks.length; i++) {
      if (!isHeadingBlock(blocks[i])) continue
      var label = blocks[i].split('\n')[0].replace(/^#{1,6}\s*/, '').trim()
      if (!label) continue
      out.push({ index: i, label: label.length > 34 ? label.slice(0, 34) + '…' : label })
    }
    return out
  }

  function squash(text) {
    return String(text || '')
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/[\s\u3000]+/g, '')
      .toLowerCase()
  }

  function stripSnippetEdge(text) {
    return String(text || '').replace(/^[….\s]+|[….\s]+$/g, '')
  }

  function squashPlain(text) {
    return squash(text).replace(/[#*`>_~|]/g, '')
  }

  /** 找到要定位的段：先剥掉服务端 snippet 首尾省略号（…），再按非空白子串（不区分大小写）匹配。 */
  function findFocus(blocks, focus) {
    var cleaned = stripSnippetEdge(focus)
    var rawNeedle = squash(cleaned)
    if (!rawNeedle) return -1
    var candidates = [rawNeedle.slice(0, 14)]
    if (rawNeedle.length > 10) candidates.push(rawNeedle.slice(4, 18))
    if (rawNeedle.length > 6) candidates.push(rawNeedle.slice(0, 6))
    for (var c = 0; c < candidates.length; c++) {
      var needle = candidates[c]
      if (!needle) continue
      for (var i = 0; i < blocks.length; i++) {
        if (squash(blocks[i]).indexOf(needle) !== -1) return i
      }
    }
    var plainNeedle = squashPlain(cleaned).slice(0, 12)
    if (plainNeedle.length >= 4) {
      for (var j = 0; j < blocks.length; j++) {
        if (squashPlain(blocks[j]).indexOf(plainNeedle) !== -1) return j
      }
    }
    return -1
  }

  function escapeRe(text) {
    var special = '.*+?^${}()|[]' + String.fromCharCode(92)
    var source = String(text)
    var out = ''
    for (var i = 0; i < source.length; i++) {
      var ch = source.charAt(i)
      out += special.indexOf(ch) === -1 ? ch : String.fromCharCode(92) + ch
    }
    return out
  }

  /** 把搜索词拆成若干可高亮的词：支持单字查询；多词按空白/标点切开，长的优先。 */
  function queryTerms(query) {
    var text = String(query || '').trim()
    if (!text) return []
    if (text.length === 1) return [text]
    var out = []
    function push(piece, minLen) {
      var value = String(piece || '').trim()
      if (value.length >= minLen && out.indexOf(value) === -1) out.push(value)
    }
    push(text, 2)
    var parts = text.split(/[\s,，。；;、：:？?！!()（）\[\]【】"“”'']+/)
    parts.forEach(function (p) { push(p, 2) })
    if (!out.length) parts.forEach(function (p) { push(p, 1) })
    out.sort(function (a, b) {
      return b.length - a.length
    })
    return out.slice(0, 8)
  }

  /** 段落里把查词标成 <mark>，返回可以直接渲染的节点数组；activeOcc>=0 时给该处加当前高亮样式。 */
  function markText(create, text, terms, counter) {
    if (!terms || !terms.length) return text
    var re = new RegExp('(' + terms.map(escapeRe).join('|') + ')', 'gi')
    var out = []
    var last = 0
    var guard = 0
    var match
    while ((match = re.exec(text)) && guard++ < 800) {
      if (match.index > last) out.push(text.slice(last, match.index))
      var isCur = counter && counter.active >= 0 && counter.seen === counter.active
      if (counter) counter.seen += 1
      out.push(create('mark', {
        key: 'mk' + match.index + '_' + guard,
        className: isCur ? 'kbs-mark kbs-mark-cur' : 'kbs-mark'
      }, match[0]))
      last = match.index + match[0].length
      if (match[0].length === 0) re.lastIndex += 1
    }
    if (last < text.length) out.push(text.slice(last))
    return out.length ? out : text
  }

  /**
   * marked 产出的 HTML 上做词级标黄并返回精确命中数：
   * 只替换文本节点，标签本身与 <pre>/<code> 内的内容一律不动。
   * 渲染与计数共用这一个函数，彻底消除 DOM 标黄数与「命中 k/N」漂移。
   */
  function markHtmlWithCount(html, terms) {
    var source = String(html || '')
    if (!source || !terms || !terms.length) return { html: source, count: 0 }
    var re = new RegExp('(' + terms.map(escapeRe).join('|') + ')', 'gi')
    var out = ''
    var pos = 0
    var inCode = 0
    var count = 0
    var tagRe = /<[^>]*>/g
    var m
    function paint(chunk) {
      if (!chunk || inCode > 0) return chunk
      return chunk.replace(re, function (hit) {
        count += 1
        return '<mark class="kbs-mark">' + hit + '</mark>'
      })
    }
    while ((m = tagRe.exec(source))) {
      out += paint(source.slice(pos, m.index))
      var tag = m[0]
      if (/^<(pre|code)[\s>]/i.test(tag)) inCode += 1
      else if (/^<\/(pre|code)>/i.test(tag)) inCode = inCode > 0 ? inCode - 1 : 0
      out += tag
      pos = m.index + tag.length
    }
    out += paint(source.slice(pos))
    return { html: out, count: count }
  }

  function markHtml(html, terms) {
    return markHtmlWithCount(html, terms).html
  }

  /** 给已标黄 HTML 中的第 activeOcc 个 <mark class="kbs-mark"> 加上当前焦点样式。 */
  function highlightActiveMark(html, activeOcc) {
    if (!html || activeOcc < 0) return html
    var seen = 0
    return String(html).replace(/<mark class="kbs-mark">/g, function (tag) {
      var cur = seen++ === activeOcc
      return cur ? '<mark class="kbs-mark kbs-mark-cur">' : tag
    })
  }

  /** 一段文本里出现过多少处查词（保留供单测与纯文本估算）。 */
  function countTermHits(text, terms) {
    if (!text || !terms || !terms.length) return 0
    var re = new RegExp(terms.map(escapeRe).join('|'), 'gi')
    var found = String(text).match(re)
    return found ? found.length : 0
  }

  /** 降级路径（richText）下的精确命中数：与 richText 的分段规则保持完全一致（跳过 $math$ 与 `code`）。 */
  function countRichTextHits(text, terms) {
    if (!text || !terms || !terms.length) return 0
    var raw = String(text || '')
    var total = 0
    var parts = raw.split(/(\$\$[\s\S]*?\$\$|\$[^$\n]*\$)/g)
    for (var i = 0; i < parts.length; i++) {
      var part = parts[i]
      if (!part) continue
      if (part.length > 2 && part.charAt(0) === '$' && part.charAt(part.length - 1) === '$') continue
      var chunks = part.split(/(\*\*[^*]+\*\*|`[^`\n]+`)/g)
      for (var k = 0; k < chunks.length; k++) {
        var chunk = chunks[k]
        if (!chunk) continue
        if (chunk.length > 2 && chunk.charAt(0) === '`' && chunk.charAt(chunk.length - 1) === '`') continue
        if (chunk.length > 4 && chunk.slice(0, 2) === '**' && chunk.slice(-2) === '**') {
          total += countTermHits(chunk.slice(2, -2), terms)
        } else {
          total += countTermHits(chunk, terms)
        }
      }
    }
    return total
  }

  /**
   * 单一事实源：一次性产出所有段落的渲染结果与扁平命中表 hits = [{ blockIndex, occInBlock }]。
   * DOM 中渲染出的第 k 个 .kbs-mark 严格对应 hits[k]，杜绝计数错位与越界。
   */
  function buildDocViewModel(blocks, terms, mdReady) {
    var list = Array.isArray(blocks) ? blocks : []
    var activeTerms = Array.isArray(terms) ? terms : []
    var rendered = []
    var hits = []
    for (var i = 0; i < list.length; i++) {
      var piece = list[i]
      var isPage = RE_PAGELINK.test(String(piece || '').trim())
      var isHeading = isHeadingBlock(piece)
      var html = null
      var count = 0
      if (!isPage) {
        if (mdReady) {
          var mdHtml = renderMarkdown(latexPre(piece))
          if (mdHtml) {
            var marked = markHtmlWithCount(mdHtml, activeTerms)
            html = marked.html
            count = marked.count
          } else {
            count = countRichTextHits(piece, activeTerms)
          }
        } else {
          count = countRichTextHits(piece, activeTerms)
        }
      }
      for (var o = 0; o < count; o++) {
        hits.push({ blockIndex: i, occInBlock: o })
      }
      rendered.push({ isPage: isPage, isHeading: isHeading, html: html, count: count })
    }
    return { rendered: rendered, hits: hits }
  }

  /** 搜索结果按 docId 保序去重，用于跨篇「上一处/下一处」连续查找，彻底杜绝同篇分散出现造成的翻页死循环。 */
  function uniqueSearchDocs(list) {
    if (!Array.isArray(list) || !list.length) return []
    var seen = {}
    var out = []
    for (var i = 0; i < list.length; i++) {
      var item = list[i]
      var id = item && (item.docId || item.id)
      if (!id || seen[id]) continue
      seen[id] = 1
      out.push({ id: id, title: item.title || id, firstAt: i, item: item })
    }
    return out
  }

  /* ---------- 把 OCR 正文里的 LaTeX / 轻量 Markdown 变成人看得懂的样子 ---------- */
  var LATEX_FUNCS = { ln: 1, log: 1, lg: 1, sin: 1, cos: 1, tan: 1, cot: 1, sec: 1, exp: 1, lim: 1, max: 1, min: 1, det: 1, arcsin: 1, arccos: 1, arctan: 1 }

  var LATEX_WORDS = {
    alpha: 'α', beta: 'β', gamma: 'γ', Gamma: 'Γ', delta: 'δ', Delta: 'Δ', epsilon: 'ε', varepsilon: 'ε',
    zeta: 'ζ', eta: 'η', theta: 'θ', Theta: 'Θ', kappa: 'κ', lambda: 'λ', Lambda: 'Λ', mu: 'μ', nu: 'ν',
    xi: 'ξ', pi: 'π', Pi: 'Π', rho: 'ρ', sigma: 'σ', Sigma: 'Σ', tau: 'τ', phi: 'φ', varphi: 'φ', Phi: 'Φ',
    chi: 'χ', psi: 'ψ', Psi: 'Ψ', omega: 'ω', Omega: 'Ω',
    circ: '°', degree: '°', times: '×', div: '÷', pm: '±', mp: '∓', cdot: '·', cdots: '…', ldots: '…', dots: '…',
    leq: '≤', le: '≤', geq: '≥', ge: '≥', neq: '≠', ne: '≠', approx: '≈', equiv: '≡', propto: '∝', sim: '∼',
    rightarrow: '→', to: '→', leftarrow: '←', Rightarrow: '⇒', leftrightarrow: '↔', uparrow: '↑', downarrow: '↓',
    infty: '∞', partial: '∂', nabla: '∇', sum: 'Σ', prod: 'Π', int: '∫', sqrt: '√', angle: '∠', perp: '⊥', parallel: '∥',
    alpha1: 'α', quad: ' ', qquad: '  ', text: '', mathrm: '', mathbf: '', mathit: '', rm: '', it: '', bf: '',
    left: '', right: '', displaystyle: '', limits: '', huge: '', big: '', Big: '',
    langle: '⟨', rangle: '⟩',
    lvert: '|', rvert: '|', lVert: '‖', rVert: '‖', lbrace: '{', rbrace: '}',
    ll: '≪', gg: '≫', ast: '∗', bullet: '•',
    subset: '⊂', supset: '⊃', in: '∈', notin: '∉', cap: '∩', cup: '∪',
    rightleftharpoons: '⇌', longrightarrow: '→', Longrightarrow: '⇒', mapsto: '↦',
    prime: '′', xrightarrow: '→', xrightleftharpoons: '⇌', bot: '⊥', geqslant: '≥', leqslant: '≤',
    Leftrightarrow: '⇔', triangle: '△', bigcirc: '○', bigcup: '∪', bigcap: '∩', oplus: '⊕', ominus: '⊖',
    odot: '⊙', wedge: '∧', cong: '≅', ddagger: '‡', vdots: '⋮',
    begin: '', end: '', operatorname: '', tag: '', mathop: '', mathrel: '',
    '%': '%', '&': '&', '#': '#', '_': '_'
  }

  var SUPER = "0⁰1¹2²3³4⁴5⁵6⁶7⁷8⁸9⁹+⁺-⁻=⁼(⁽)⁾nⁿiⁱaᵃbᵇcᶜdᵈeᵉxˣ"
  var SUB = "0₀1₁2₂3₃4₄5₅6₆7₇8₈9₉+₊-₋=₌(₍)₎nₙiᵢjⱼxₓaₐeₑoₒ"

  function mapChars(text, table) {
    if (!text) return ''
    for (var i = 0; i < text.length; i++) {
      if (table.indexOf(text.charAt(i)) === -1) return text
    }
    var out = ''
    for (var k = 0; k < text.length; k++) {
      var ch = text.charAt(k)
      out += table.charAt(table.indexOf(ch) + 1)
    }
    return out
  }

  function upperChars(text) {
    return mapChars(text, SUPER)
  }

  function lowerChars(text) {
    return mapChars(text, SUB)
  }

  /** LaTeX 片段 → 可读纯文字：希腊字母、°、上下标、常用符号；不做排版只求看懂。 */
  function latexToText(source) {
    var s = String(source || '')
    var out = ''
    var i = 0
    function isLetter(ch) {
      return (ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z')
    }
    function readGroup(at) {
      // 返回 { body, next }：at 指向 { 或单个字符
      if (s.charAt(at) === '{') {
        var depth = 0
        var j = at
        var body = ''
        while (j < s.length) {
          var ch = s.charAt(j)
          if (ch === '{') {
            depth++
            if (depth > 1) body += ch
          } else if (ch === '}') {
            depth--
            if (depth === 0) return { body: body, next: j + 1 }
            body += ch
          } else {
            body += ch
          }
          j++
        }
        return { body: body, next: j }
      }
      return { body: s.charAt(at), next: at + 1 }
    }
    while (i < s.length) {
      var ch = s.charAt(i)
      if (ch === '\\') {
        var j = i + 1
        var name = ''
        while (j < s.length && isLetter(s.charAt(j))) {
          name += s.charAt(j)
          j++
        }
        if (!name) {
          // \, \; \! \{ \} 这种单字符命令：直接丢掉命令符
          i = j + 1
          continue
        }
        if (name === 'frac' || name === 'dfrac' || name === 'tfrac') {
          var top = readGroup(j)
          var bottom = readGroup(top.next)
          out += latexToText(top.body) + '/' + latexToText(bottom.body)
          i = bottom.next
          continue
        }
        if (name === 'bar' || name === 'overline' || name === 'vec' || name === 'hat' || name === 'tilde' || name === 'dot') {
          /* Miller 指数 \bar{0} 该显示成 0 上加一横，不是把 bar 三个字母打出来 */
          var barGroup = readGroup(j)
          var barText = latexToText(barGroup.body)
          var barMark = name === 'bar' || name === 'overline' ? '\u0304' : name === 'vec' ? '\u20d7' : name === 'hat' ? '\u0302' : name === 'tilde' ? '\u0303' : '\u0307'
          var barOut = ''
          for (var bi = 0; bi < barText.length; bi++) {
            barOut += barText.charAt(bi) + barMark
          }
          out += barOut
          i = barGroup.next
          continue
        }
        if (name === 'textcircled') {
          /* OCR 常把序号识别成 \textcircled{2}，还原成 ② */
          var circledGroup = readGroup(j)
          var circledText = String(circledGroup.body).trim()
          var circledNum = parseInt(circledText, 10)
          var CIRCLED = '①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳'
          out += circledNum >= 1 && circledNum <= 20 ? CIRCLED.charAt(circledNum - 1) : circledText
          i = circledGroup.next
          continue
        }
        var mapped = LATEX_WORDS[name]
        if (mapped === undefined) {
          /* ln / log / sin 这类函数名：前一个字符是字母数字时补个空格，免得连成一串。 */
          if (LATEX_FUNCS[name]) {
            var prev = out.charAt(out.length - 1)
            if (prev && /[0-9A-Za-z]/.test(prev)) out += ' '
          }
          out += name
          i = j
          continue
        }
        out += mapped
        i = j
        continue
      }
      if (ch === '^' || ch === '_') {
        var group = readGroup(i + 1)
        var body = latexToText(group.body)
        out += ch === '^' ? upperChars(body) : lowerChars(body)
        i = group.next
        continue
      }
      if (ch === '{' || ch === '}') {
        i++
        continue
      }
      out += ch
      i++
    }
    return out.replace(/\s+/g, ' ').replace(/\s*⟨\s*/g, '⟨').replace(/\s*⟩\s*/g, '⟩').trim()
  }

  /** 送进 marked 之前先把 $…$ / $…$ 简化成可读字符（marked 不认 LaTeX，原样输出会很刺眼）。 */
  function latexPre(text) {
    return String(text || '')
      .replace(/\$\$([\s\S]*?)\$\$/g, function (m, inner) { return latexToText(inner) })
      .replace(/\$([^$\n]+)\$/g, function (m, inner) { return latexToText(inner) })
  }

  /** 正文渲染：$…$ / $…$ 走 LaTeX 简化，**粗体** / `代码` 走轻量 Markdown，其余保留原文（含换行）。 */
  function richText(create, text, terms, activeOcc) {
    var raw = String(text || '')
    var out = []
    var counter = typeof activeOcc === 'number' && activeOcc >= 0 ? { active: activeOcc, seen: 0 } : null
    var parts = raw.split(/(\$\$[\s\S]*?\$\$|\$[^$\n]*\$)/g)
    for (var i = 0; i < parts.length; i++) {
      var part = parts[i]
      if (!part) continue
      if (part.length > 2 && part.charAt(0) === "$" && part.charAt(part.length - 1) === "$") {
        var inner = part.slice(part.charAt(1) === "$" ? 2 : 1, part.charAt(1) === "$" ? -2 : -1)
        out.push(create('span', { key: 'mt' + i, className: 'kbs-math' }, latexToText(inner)))
        continue
      }
      var chunks = part.split(/(\*\*[^*]+\*\*|`[^`\n]+`)/g)
      for (var k = 0; k < chunks.length; k++) {
        var chunk = chunks[k]
        if (!chunk) continue
        if (chunk.length > 4 && chunk.slice(0, 2) === "**" && chunk.slice(-2) === "**") {
          out.push(create('strong', { key: 'bd' + i + '_' + k }, markText(create, chunk.slice(2, -2), terms, counter)))
          continue
        }
        if (chunk.length > 2 && chunk.charAt(0) === "`" && chunk.charAt(chunk.length - 1) === "`") {
          out.push(create('code', { key: 'cd' + i + '_' + k, className: 'kbs-code' }, chunk.slice(1, -1)))
          continue
        }
        out.push(markText(create, chunk, terms, counter))
      }
    }
    return out
  }

  function readFont() {
    try {
      var raw = window.localStorage.getItem(KB_FS_KEY)
      var value = Number(raw)
      if (value >= KB_FS_MIN && value <= KB_FS_MAX) return value
    } catch (error) {
      /* 无 localStorage 时用默认 */
    }
    return KB_FS_DEFAULT
  }

  function saveFont(value) {
    try {
      window.localStorage.setItem(KB_FS_KEY, String(value))
    } catch (error) {
      /* 存不了就算了，本次会话照常生效 */
    }
  }

  function readFocus() {
    try {
      return window.localStorage.getItem(KB_FOCUS_KEY) === '1'
    } catch (error) {
      return false
    }
  }

  function saveFocus(value) {
    try {
      window.localStorage.setItem(KB_FOCUS_KEY, value ? '1' : '0')
    } catch (error) {
      /* 同上 */
    }
  }

  /* 断点记「读到第几段」而不是 scrollTop：换字号、换屏宽、换设备都还能落回原处。 */
  function savePos(id, index) {
    try {
      window.localStorage.setItem(KB_POS_PREFIX + id, JSON.stringify({ i: index, at: Date.now() }))
    } catch (error) {
      /* 同上 */
    }
  }

  function readPos(id) {
    try {
      var stored = window.localStorage.getItem(KB_POS_PREFIX + id)
      if (!stored) return null
      var parsed = JSON.parse(stored)
      if (parsed && typeof parsed.i === 'number' && parsed.i >= 0) return parsed
    } catch (error) {
      /* 脏数据当没有 */
    }
    return null
  }

  function saveLast(item) {
    try {
      window.localStorage.setItem(KB_LAST_KEY, JSON.stringify({ id: item.id, title: item.title || '' }))
    } catch (error) {
      /* 同上 */
    }
  }

  function readLast() {
    try {
      var stored = window.localStorage.getItem(KB_LAST_KEY)
      if (!stored) return null
      var parsed = JSON.parse(stored)
      if (parsed && parsed.id) return parsed
    } catch (error) {
      /* 同上 */
    }
    return null
  }

  function score(value) {
    return typeof value === 'number' ? value.toFixed(3) : ''
  }

  /* 标题自然序：第2章 排在第10章 前面（字符串序会把 10 排到 1 后面）。
     章号支持「第二章」和「第2章」两种写法；真题这种没有章号的按标题里第一个数字（年份）排；前言/目录这类没有数字的排最前。 */
  var CN_DIGIT = { '〇': 0, '零': 0, '一': 1, '二': 2, '三': 3, '四': 4, '五': 5, '六': 6, '七': 7, '八': 8, '九': 9 }

  function cnNumber(input) {
    var text = String(input || '')
    if (!text) return NaN
    if (/^\d+$/.test(text)) return parseInt(text, 10)
    var ten = text.indexOf('十')
    if (ten === -1) return text.length === 1 && CN_DIGIT[text] !== undefined ? CN_DIGIT[text] : NaN
    var high = ten === 0 ? 1 : CN_DIGIT[text.charAt(ten - 1)]
    var low = ten === text.length - 1 ? 0 : CN_DIGIT[text.charAt(ten + 1)]
    if (high === undefined || low === undefined) return NaN
    return high * 10 + low
  }

  function docSortKey(title) {
    var text = String(title || '')
    var CN = '[〇零一二三四五六七八九十\\d]{1,4}'
    var chapter = new RegExp('第\\s*(' + CN + ')\\s*章').exec(text)
    var section = new RegExp('第\\s*(' + CN + ')\\s*节').exec(text)
    var chapterNo = chapter ? cnNumber(chapter[1]) : NaN
    if (isNaN(chapterNo)) {
      var firstNumber = /(\d+)/.exec(text)
      chapterNo = firstNumber ? parseInt(firstNumber[1], 10) : -1
    }
    var sectionNo = section ? cnNumber(section[1]) : NaN
    // 教材的「习题」没有节号，按阅读习惯排在整章最后（否则会被当成 -1 排到第一节前面）
    if (isNaN(sectionNo) && /习题|思考题|复习题/.test(text)) sectionNo = 999
    var part = /[（(]\s*(\d+)\s*\//.exec(text)
    return {
      chapter: chapterNo,
      section: isNaN(sectionNo) ? -1 : sectionNo,
      part: part ? parseInt(part[1], 10) : 0,
      title: text,
    }
  }

  function docCompare(a, b) {
    var ka = docSortKey(a && a.title)
    var kb = docSortKey(b && b.title)
    if (ka.chapter !== kb.chapter) return ka.chapter - kb.chapter
    if (ka.section !== kb.section) return ka.section - kb.section
    if (ka.part !== kb.part) return ka.part - kb.part
    return ka.title.localeCompare(kb.title, 'zh-Hans-CN', { numeric: true })
  }

  function tagText(item) {
    var tags = item && item.tags
    if (!Array.isArray(tags) || !tags.length) return ''
    var skip = { 考研: 1, '北工大875': 1, OCR: 1 }
    var kept = tags.filter(function (t) {
      return !skip[t]
    })
    /* 短的更直观：「背诵本」比「背诵精华295题」更像人话。 */
    kept.sort(function (a, b) {
      return a.length - b.length
    })
    return kept.slice(0, 2).join(' / ')
  }

    var markedPromise = null
    /**
     * 取 marked。失败**不缓存**——早期版本把 rejected promise 存在模块作用域里，
     * 于是"首次加载失败"会永久降级成纯文本、只能整页刷新才能恢复。
     * force=true 时先摘掉旧 script 再重载，用于用户点「重试」。
     */
    function loadMarked(force) {
      if (!force && globalThis.marked && typeof globalThis.marked.parse === 'function') {
        return Promise.resolve(globalThis.marked)
      }
      if (force) {
        var stale = document.querySelector('script[data-dsh-memo-marked]')
        if (stale) stale.remove()
        markedPromise = null
      }
      if (markedPromise) return markedPromise
      markedPromise = new Promise(function (resolve, reject) {
        var s = document.createElement('script')
        s.src = VENDOR + 'marked.js' + (force ? '?t=' + Date.now() : '')   // 重试时绕开浏览器对 404 的缓存
        s.async = true
        s.setAttribute('data-dsh-memo-marked', '1')
        s.onload = function () {
          if (globalThis.marked && typeof globalThis.marked.parse === 'function') resolve(globalThis.marked)
          else reject(new Error('marked 已加载但未挂载全局'))
        }
        s.onerror = function () { reject(new Error('marked 脚本加载失败')) }
        document.head.appendChild(s)
      })
      markedPromise.catch(function () { markedPromise = null })
      return markedPromise
    }

    /**
     * 备忘正文是自己写给自己看的，但仍然只放行安全子集：
     * 去掉 script/iframe/object/embed/link/style 标签、on* 事件属性与 javascript: 协议。
     * 粘贴进来的网页片段里经常带这些，不是防外人，是防自己手滑。
     */
    function sanitizeHtml(html) {
      return String(html)
        .replace(/<\s*(script|iframe|object|embed|link|style)\b[\s\S]*?<\s*\/\s*\1\s*>/gi, '')
        .replace(/<\s*(script|iframe|object|embed|link|style)\b[^>]*>/gi, '')
        .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
        .replace(/javascript\s*:/gi, '')
    }

    // 渲染结果按正文文本缓存：列表滚动/重渲染时不再重复解析
    var mdCache = new Map()
    function renderMarkdown(md) {
      var M = globalThis.marked
      if (!M || typeof M.parse !== 'function') return null
      var key = String(md == null ? '' : md)
      if (mdCache.has(key)) return mdCache.get(key)
      var out = null
      try {
        out = sanitizeHtml(M.parse(key, { gfm: true, breaks: true }))
        // 备忘里的链接一律新窗口打开，免得把面板顶掉
        out = out.replace(/<a href="([^"]*)"/g, '<a href="$1" target="_blank" rel="noopener noreferrer"')
      } catch (e) {
        out = null
      }
      if (mdCache.size > 400) mdCache.clear()
      mdCache.set(key, out)
      return out
    }

    /**
     * fork 新增：笔记本。
     *
     * 不为它单开一张表 —— 用保留标签「笔记本」把长文档和一行条目的备忘分开：
     * 数据仍然落在同一个 notes/*.md 事实源里，GitHub 同步、快照、附件全部照旧，
     * 升级/回滚都不需要迁移。代价是「笔记本」这个标签不再能当普通标签用（已从标签云里隐藏）。
     */
    var NOTE_TAG = '笔记本'

    /* ================================================================== *
     * 知识库区（合并自 dsh-kb-sidebar 0.3.1）
     *   · 数据 100% 来自 dsh-knowledge-base-local 的同源 /kb-api，本包不碰 vault；
     *   · 阅读视图复用上面的 marked 管线 renderMarkdown()，表格/标题/列表都能渲染，
     *     marked 未就绪时自动降级回 richText() 的纯文本排版；
     *   · 只读：不写库、不改配置。
     * ================================================================== */

    var KB_TAB_ID = '@dsh-kb-sidebar/kb'
    var KB_TAB_KIND = 'knowledgeBase'
    var KB_DOC_LIMIT = 4000
    var KB_FS_KEY = 'kbs-font-size'
    var KB_FS_MIN = 13
    var KB_FS_MAX = 21
    var KB_FS_DEFAULT = 16
    var KB_FOCUS_KEY = 'kbs-focus'
    var KB_POS_PREFIX = 'kbs-pos:'
    var KB_LAST_KEY = 'kbs-last'

    function isNoteItem(it) {
      return !!it && Array.isArray(it.tags) && it.tags.indexOf(NOTE_TAG) >= 0
    }

    /** 笔记标题：优先第一个 # 标题行，否则第一行非空文本 */
    /** 笔记搜索的匹配规则：terms 全部命中才算（不区分大小写）。 */
  function noteMatch(body, terms) {
    if (!terms || !terms.length) return true
    var hay = String(body || '').toLowerCase()
    for (var i = 0; i < terms.length; i++) {
      if (hay.indexOf(String(terms[i]).toLowerCase()) === -1) return false
    }
    return true
  }

  function noteTitle(body) {
      var lines = String(body == null ? '' : body).split('\n')
      for (var i = 0; i < lines.length; i++) {
        var m = /^\s*#{1,6}\s+(.+?)\s*$/.exec(lines[i])
        if (m) return m[1].replace(/[#*`]/g, '').trim() || '(无标题)'
      }
      for (var j = 0; j < lines.length; j++) {
        if (lines[j].trim()) return lines[j].trim().slice(0, 60)
      }
      return '(无标题)'
    }

    /** 列表摘要：去掉代码块与 Markdown 记号的纯文本 */
    function notePlain(body) {
      return String(body == null ? '' : body)
        .replace(/```[\s\S]*?```/g, ' ')
        .replace(/^#{1,6}\s+/gm, '')
        .replace(/[*_`>~|]/g, ' ')
        .replace(/^\s*[-+*]\s+/gm, '')
        .replace(/\s+/g, ' ')
        .trim()
    }


    /* ---------------- 与 host 半侧通信 ---------------- */

    async function call(method, payload) {
      var res = await fetch(API + method, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload || {}),
      })
      var data = await res.json().catch(() => ({ ok: false, error: 'invalid response' }))
      if (!data.ok) throw new Error(data.error || '请求失败')
      return data.value
    }

    /* ---------------- 样式（跟随 DSH 主题 token） ---------------- */

    var CSS = [
      // 面板根容器：DSH 的 main 面板是 flex/grid 容器，子元素必须自己声明撑满，
      // 否则只会按内容宽度排（真机上表现为所有内容挤在左上角）
      '.dm-wrap{display:flex;flex-direction:column;flex:1 1 auto;width:100%;height:100%;min-width:0;min-height:0;box-sizing:border-box;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font-size:13px}',
      '.dm-head{display:flex;align-items:center;gap:10px;padding:12px 18px;border-bottom:1px solid var(--dsw-alias-border-l1);flex:none}',
      '.dm-head h2{font-size:14.5px;font-weight:650;margin:0;letter-spacing:-.2px}',
      '.dm-count{color:var(--dsw-alias-label-secondary);font-size:12px;opacity:.85}',
      '.dm-spacer{flex:1}',
      '.dm-chip{padding:4px 10px;border-radius:14px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary);font-size:11.5px;cursor:pointer;white-space:nowrap}',
      '.dm-chip:hover{border-color:var(--dsw-alias-border-l2);color:var(--dsw-alias-label-primary)}',
      '.dm-chip.on{background:color-mix(in srgb, var(--dsw-alias-brand-primary) 16%, transparent);border-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-brand-primary);font-weight:600}',
      // 排序开关：紧跟「置顶」右侧，稍留一点间距把它和筛选 chip 区分开（它是动作，不是筛选）
      '.dm-sortdir{display:inline-flex;align-items:center;gap:4px;margin-left:4px}',
      '.dm-sync{display:inline-flex;align-items:center;gap:6px;padding:4px 9px;border-radius:8px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);font-size:11.5px;color:var(--dsw-alias-label-secondary);cursor:pointer}',
      '.dm-dot{width:6px;height:6px;border-radius:50%;background:var(--dsw-alias-state-success-primary)}',
      '.dm-dot.off{background:var(--dsw-alias-state-idle-primary)}',
      '.dm-dot.err{background:var(--dsw-alias-state-error-primary)}',
      '.dm-compose{margin:14px 18px 0;border:1px solid var(--dsw-alias-border-l1);border-radius:11px;background:var(--dsw-alias-bg-layer-1);overflow:hidden;flex:none}',
      '.dm-compose:focus-within{border-color:var(--dsw-alias-brand-primary);box-shadow:0 0 0 3px color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, transparent)}',
      '.dm-ta{width:100%;box-sizing:border-box;padding:11px 13px 8px;border:none;outline:none;background:transparent;color:inherit;font:inherit;line-height:1.6;resize:vertical;min-height:80px;max-height:340px;display:block}',
      '.dm-ta::placeholder{color:var(--dsw-alias-label-secondary);opacity:.7}',
      '.dm-thumbs{display:flex;gap:7px;padding:0 13px 6px;flex-wrap:wrap}',
      '.dm-thumb{position:relative;width:56px;height:56px;border-radius:7px;overflow:hidden;border:1px solid var(--dsw-alias-border-l2)}',
      '.dm-thumb img{width:100%;height:100%;object-fit:cover;display:block}',
      '.dm-thumb button{position:absolute;top:2px;right:2px;width:16px;height:16px;border-radius:5px;border:none;background:rgba(0,0,0,.6);color:#fff;font-size:11px;line-height:1;cursor:pointer}',
      '.dm-row{display:flex;align-items:center;gap:6px;padding:6px 9px 8px;border-top:1px solid var(--dsw-alias-border-l1);flex-wrap:wrap}',
      '.dm-btn{display:inline-flex;align-items:center;gap:5px;padding:5px 9px;border-radius:7px;border:none;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:12px;cursor:pointer}',
      '.dm-btn:hover{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary)}',
      // 前景色必须跟着主题 token 走：浅色主题品牌色是近黑(#0f1115)、深色主题是近白(#f9fafb)。
      // 早先这里写死白色字，深色主题下白底白字 —— 按钮文案直接消失。
      '.dm-btn.pri{background:var(--dsw-alias-brand-primary);color:var(--dsw-alias-label-primary-inverted);font-weight:560;padding:5px 14px}',
      '.dm-btn.pri:disabled{opacity:.5;cursor:default}',
      '.dm-hint{color:var(--dsw-alias-label-secondary);font-size:11px;opacity:.7;margin-left:2px}',
      '.dm-syncbtn{display:inline-flex;align-items:center;gap:5px;padding:4px 10px;border-radius:8px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary);font:inherit;font-size:11.5px;cursor:pointer}',
      '.dm-syncbtn:hover:not(:disabled){border-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-brand-primary)}',
      '.dm-syncbtn:disabled{opacity:.55;cursor:default}',
      '@keyframes dm-spin{to{transform:rotate(360deg)}}',
      '.dm-spin{animation:dm-spin .9s linear infinite}',
      '.dm-toast{position:fixed;left:50%;top:20px;transform:translateX(-50%);z-index:950;display:flex;align-items:center;gap:9px;padding:10px 15px;border-radius:10px;font-size:12.5px;font-weight:520;background:var(--dsw-alias-bg-overlay);box-shadow:0 12px 34px rgba(0,0,0,.38);border:1px solid;max-width:min(440px,86vw);animation:dm-toast-in .2s ease-out}',
      '.dm-toast.ok{border-color:var(--dsw-alias-state-success-primary);color:var(--dsw-alias-state-success-primary)}',
      '.dm-toast.err{border-color:var(--dsw-alias-state-error-primary);color:var(--dsw-alias-state-error-primary)}',
      '@keyframes dm-toast-in{from{opacity:0;transform:translate(-50%,-10px)}to{opacity:1;transform:translate(-50%,0)}}',
      '.dm-card.editing{background:transparent;border-color:transparent;padding:4px 0}',
      '.dm-edit{flex:1;min-width:0;border:1px solid var(--dsw-alias-brand-primary);border-radius:10px;background:var(--dsw-alias-bg-layer-1);overflow:hidden;box-shadow:0 0 0 3px color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent)}',
      // cursor:text 显式声明：编辑卡片在 .dm-cards 里，会继承 .dm-cards .dm-card{cursor:grab}，
      // 不给文本域单独声明的话鼠标停在正文上是"抓手"，看不出这里能打字。
      '.dm-edit-ta{width:100%;box-sizing:border-box;padding:10px 12px 6px;border:none;outline:none;background:transparent;color:inherit;font:inherit;line-height:1.6;resize:vertical;min-height:74px;max-height:300px;display:block;cursor:text}',
      '.dm-edit-row{display:flex;align-items:center;gap:6px;padding:6px 9px 8px;border-top:1px solid var(--dsw-alias-border-l1);flex-wrap:wrap}',
      '.dm-tagbox{display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding:2px 18px 6px;flex:none}',
      '.dm-tagnew{padding:1px 8px;border-radius:5px;font-size:10.5px;background:transparent;border:1px dashed var(--dsw-alias-border-l2);color:var(--dsw-alias-label-secondary);opacity:.9;white-space:nowrap}',
      '.dm-filters{display:flex;gap:6px;padding:11px 18px 4px;flex-wrap:wrap;flex:none}',
      '.dm-list{flex:1;overflow-y:auto;padding:6px 18px 24px;min-height:0}',
      '.dm-day{display:flex;align-items:center;gap:9px;padding:13px 2px 7px;color:var(--dsw-alias-label-secondary);font-size:11px;font-weight:600;opacity:.75}',
      '.dm-day:after{content:"";flex:1;height:1px;background:var(--dsw-alias-border-l1)}',
      '.dm-card{display:flex;gap:10px;padding:10px 12px;border-radius:10px;border:1px solid transparent;margin-bottom:3px;position:relative}',
      '.dm-card:hover{background:var(--dsw-alias-bg-layer-1);border-color:var(--dsw-alias-border-l1)}',
      '.dm-cb{width:16px;height:16px;border-radius:50%;border:1.6px solid var(--dsw-alias-border-l2);flex:none;margin-top:2px;cursor:pointer;display:grid;place-items:center;color:transparent;background:transparent;padding:0}',
      '.dm-cb:hover{border-color:var(--dsw-alias-brand-primary)}',
      '.dm-card.done .dm-cb{background:var(--dsw-alias-state-success-primary);border-color:var(--dsw-alias-state-success-primary);color:#fff}',
      '.dm-card.done .dm-body{opacity:.45}',
      '.dm-card.done .dm-txt{text-decoration:line-through}',
      '.dm-card.pinned{background:var(--dsw-alias-bg-layer-1)}',
      '.dm-card.pinned:before{content:"";position:absolute;left:0;top:9px;bottom:9px;width:2px;border-radius:2px;background:var(--dsw-alias-brand-primary)}',
      '.dm-pinrow{display:flex;align-items:center;gap:4px;margin-bottom:3px;font-size:10.5px;font-weight:600;color:var(--dsw-alias-brand-primary);opacity:.92}',
      '.dm-cards .dm-card{cursor:grab}',
      '.dm-cards .dm-card:active{cursor:grabbing}',
      // 原位占位：始终显示的空心虚线框。用 .dm-card 前缀压过 .dm-drag-chosen，免得被染成品牌色
      '.dm-card.dm-drag-ghost{border:1px dashed color-mix(in srgb, var(--dsw-alias-border-l2) 55%, transparent);background:transparent;box-shadow:none}',
      '.dm-drag-ghost>*{visibility:hidden}',
      // 跟随指针的克隆（fallback 模式）；写在 ghost 之后，即使它同时被加了 ghost 类也按「浮起」显示
      '.dm-card.dm-drag-fallback{box-shadow:0 14px 34px rgba(0,0,0,.4);border:1px solid var(--dsw-alias-brand-primary);background:var(--dsw-alias-bg-layer-1);opacity:.97}',
      '.dm-card.dm-drag-fallback>*{visibility:visible}',
      '.dm-drag-chosen{cursor:grabbing}',
      '.dm-body{flex:1;min-width:0}',
      '.dm-txt{font-size:13px;line-height:1.62;white-space:pre-wrap;word-break:break-word}',
      '.dm-meta{display:flex;align-items:center;gap:8px;margin-top:4px;flex-wrap:wrap;font-size:11.5px;color:var(--dsw-alias-label-secondary);opacity:.85}',
      '.dm-tag{padding:1px 7px;border-radius:5px;font-size:11px;background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-l1);cursor:pointer}',
      '.dm-tag:hover{border-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-brand-primary)}',
      '.dm-imgs{display:flex;gap:6px;margin-top:7px;flex-wrap:wrap}',
      '.dm-imgs img{width:76px;height:76px;object-fit:cover;border-radius:8px;border:1px solid var(--dsw-alias-border-l1);cursor:zoom-in;display:block}',
      '.dm-act{position:absolute;right:10px;top:9px;display:none;gap:3px}',
      '.dm-card:hover .dm-act{display:flex}',
      '.dm-ib{width:25px;height:25px;border-radius:6px;display:grid;place-items:center;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-secondary);cursor:pointer;padding:0}',
      '.dm-ib:hover{color:var(--dsw-alias-label-primary);border-color:var(--dsw-alias-border-l2)}',
      '.dm-ib.on{color:var(--dsw-alias-brand-primary);border-color:var(--dsw-alias-brand-primary);background:color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent)}',
      '.dm-empty{display:flex;flex-direction:column;align-items:center;gap:8px;padding:60px 20px;color:var(--dsw-alias-label-secondary);text-align:center;opacity:.8}',
      '.dm-err{margin:12px 18px 0;padding:9px 12px;border-radius:9px;font-size:12px;border:1px solid var(--dsw-alias-state-error-primary);color:var(--dsw-alias-state-error-primary);background:color-mix(in srgb, var(--dsw-alias-state-error-primary) 8%, transparent)}',
      '.dm-view{position:fixed;inset:0;z-index:900;background:rgba(0,0,0,.72);display:grid;place-items:center;cursor:zoom-out}',
      '.dm-view img{max-width:92vw;max-height:92vh;border-radius:10px;box-shadow:0 20px 60px rgba(0,0,0,.6)}',
      '.dm-modal{position:fixed;inset:0;z-index:901;background:rgba(0,0,0,.55);display:grid;place-items:center}',
      '.dm-dlg{width:520px;max-width:92vw;background:var(--dsw-alias-bg-overlay);border:1px solid var(--dsw-alias-border-l2);border-radius:14px;padding:18px 20px;box-shadow:0 24px 60px rgba(0,0,0,.5)}',
      '.dm-dlg h3{margin:0 0 4px;font-size:14px;font-weight:650}',
      '.dm-dlg .sub{color:var(--dsw-alias-label-secondary);font-size:11.5px;margin-bottom:14px;line-height:1.6}',
      '.dm-field{margin-bottom:12px}',
      '.dm-field label{display:block;font-size:10.5px;font-weight:650;letter-spacing:.4px;text-transform:uppercase;color:var(--dsw-alias-label-secondary);margin-bottom:5px}',
      '.dm-field input{width:100%;box-sizing:border-box;padding:7px 10px;border-radius:8px;font:inherit;font-size:12.5px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);color:inherit;outline:none}',
      '.dm-field input:focus{border-color:var(--dsw-alias-brand-primary)}',
      '.dm-field .help{font-size:11px;color:var(--dsw-alias-label-secondary);margin-top:4px;line-height:1.5;opacity:.85}',
      '.dm-dlgfoot{display:flex;align-items:center;gap:8px;margin-top:16px}',

      /* ================= fork 追加（以下为本地改动，上游没有） ================= */

      /* Markdown 正文：容器从 pre-wrap 切成正常流，样式贴近 DSH 自身的排版 */
      '.dm-md{white-space:normal}',
      '.dm-md>*:first-child{margin-top:0}',
      '.dm-md>*:last-child{margin-bottom:0}',
      '.dm-md h1,.dm-md h2,.dm-md h3,.dm-md h4,.dm-md h5,.dm-md h6{margin:13px 0 6px;line-height:1.35;font-weight:650;letter-spacing:-.15px}',
      '.dm-md h1{font-size:16px}',
      '.dm-md h2{font-size:15px}',
      '.dm-md h3{font-size:14px}',
      '.dm-md h4,.dm-md h5,.dm-md h6{font-size:13px}',
      '.dm-md p{margin:0 0 8px}',
      '.dm-md ul,.dm-md ol{margin:0 0 8px;padding-left:20px}',
      '.dm-md li{margin:2px 0}',
      '.dm-md li>p{margin:0}',
      '.dm-md blockquote{margin:0 0 8px;padding:2px 0 2px 10px;border-left:2px solid var(--dsw-alias-border-l2);color:var(--dsw-alias-label-secondary)}',
      '.dm-md code{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px;padding:1px 5px;border-radius:4px;background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-l1);word-break:break-all}',
      '.dm-md pre{margin:0 0 8px;padding:9px 11px;border-radius:8px;background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-l1);overflow-x:auto}',
      '.dm-md pre code{padding:0;border:none;background:transparent;font-size:11.5px;line-height:1.55;white-space:pre;word-break:normal}',
      '.dm-md table{border-collapse:collapse;margin:0 0 8px;font-size:12px;display:block;overflow-x:auto;white-space:nowrap;max-width:100%}',
      '.dm-md th,.dm-md td{border:1px solid var(--dsw-alias-border-l1);padding:4px 8px;text-align:left;vertical-align:top}',
      '.dm-md th{background:var(--dsw-alias-bg-layer-2);font-weight:600;white-space:nowrap}',
      '.dm-md a{color:var(--dsw-alias-brand-primary);text-decoration:underline;text-underline-offset:2px}',
      '.dm-md hr{border:none;border-top:1px solid var(--dsw-alias-border-l1);margin:10px 0}',
      '.dm-md img{max-width:100%;border-radius:6px}',
      '.dm-md strong{font-weight:650}',

      /* 触屏：卡片只吃纵向手势，横向/斜向一律交还原生滚动 */
      '.dm-cards .dm-card{touch-action:pan-y}',
      '.dm-list{overscroll-behavior:contain;-webkit-overflow-scrolling:touch}',

      /* 输入区：默认一行，聚焦才长高，把高度让给列表 */
      '.dm-ta{min-height:40px;max-height:120px}',
      '.dm-compose:focus-within .dm-ta{min-height:104px;max-height:340px}',

      /* 筛选：单行横滚，不换行占两排 */
      '.dm-filters{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;padding-bottom:8px}',
      '.dm-filters::-webkit-scrollbar{display:none}',
      '.dm-chip{flex:none}',

      /* 长文折叠：超过 9 行先折叠，避免一条长备忘吃光整屏 */
      '.dm-clamp{max-height:9.6em;overflow:hidden;position:relative}',
      '.dm-clamp:after{content:"";position:absolute;left:0;right:0;bottom:0;height:2.2em;pointer-events:none;background:linear-gradient(to bottom,transparent,var(--dsw-alias-bg-layer-1))}',
      '.dm-more{margin-top:3px;padding:1px 8px;font-size:11px;border-radius:6px;border:1px dashed var(--dsw-alias-border-l2);background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;cursor:pointer}',
      '.dm-more:hover{color:var(--dsw-alias-brand-primary);border-color:var(--dsw-alias-brand-primary)}',

      /* 笔记本：覆盖层 + 列表 + 阅读 + 编辑 */
      '.dm-wrap{position:relative}',
      '.dm-views{display:flex;gap:4px;margin-right:2px}',
      '.dm-vtab{padding:3px 9px;border-radius:999px;border:1px solid var(--dsw-alias-border-l1);background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:11.5px;line-height:1.5;cursor:pointer;flex:none}',
      // 选中态别用 brand-primary 当底色：这个主题下会落到白色 → 白底白字看不见（薯条状空药丸就是这么来的）
      '.dm-vtab.on{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.22));border-color:var(--dsw-alias-label-tertiary,#8a8a8a);color:var(--dsw-alias-label-primary,#e8e8e8);font-weight:600}',
      // 笔记区同理：原来是 position:absolute/inset:0，把三页签一起盖住了，改成正常 flex 子项
      '.dm-note{position:relative;z-index:auto;flex:1 1 auto;min-height:0;min-width:0;display:flex;flex-direction:column;background:var(--dsw-alias-bg-base)}',
      '.dm-wrap.dm-noteview>.dm-compose,.dm-wrap.dm-noteview>.dm-filters,.dm-wrap.dm-noteview>.dm-tagbox,.dm-wrap.dm-noteview>.dm-list,.dm-wrap.dm-noteview>.dm-err{display:none}',
      // 知识库区是正常 flex 子项，切页签时保持挂载仅用 CSS 隐藏，避免搜索词/结果/阅读进度丢失
      '.dm-kb{position:relative;z-index:auto;flex:1 1 auto;min-height:0;min-width:0;display:flex;flex-direction:column;background:var(--dsw-alias-bg-base);overflow:hidden}',
      '.dm-wrap:not(.dm-kbview)>.dm-kb{display:none}',
      // 在「检索」页签时收起备忘专用控件（输入区/筛选/标签框/列表），只留三页签 + 知识库正文
      '.dm-wrap.dm-kbview>.dm-compose,.dm-wrap.dm-kbview>.dm-filters,.dm-wrap.dm-kbview>.dm-tagbox,.dm-wrap.dm-kbview>.dm-list,.dm-wrap.dm-kbview>.dm-err{display:none}',
      // 窄栏（右栏 tab）里把备忘专用的搜索框/计数/同步按钮收掉，只留三页签，给知识库正文腾宽度
      '.dm-wrap.dm-kbview>.dm-head{flex-wrap:wrap}',
      // 三个页签外壳统一：头部一律「标题 + 三页签 + 同步圆点」，只把备忘专用的搜索框/计数/同步按钮收起，
      // 同步状态保留成小圆点（原来是整块 display:none，切页签像换了个软件）
      '.dm-wrap.dm-kbview>.dm-head>input,.dm-wrap.dm-kbview>.dm-head>.dm-count,.dm-wrap.dm-kbview>.dm-head>.dm-syncbtn{display:none}',
      '.dm-wrap.dm-kbview>.dm-head>.dm-sync,.dm-wrap.dm-noteview>.dm-head>.dm-sync{font-size:0;padding:3px 5px;gap:0}',
      '.dm-wrap.dm-kbview>.dm-head>.dm-sync .dm-dot,.dm-wrap.dm-noteview>.dm-head>.dm-sync .dm-dot{width:8px;height:8px}',
      '.dm-wrap.dm-noteview>.dm-head>input,.dm-wrap.dm-noteview>.dm-head>.dm-count,.dm-wrap.dm-noteview>.dm-head>.dm-syncbtn{display:none}',
      '.dm-kb>.kbs{flex:1 1 auto;min-height:0}',
      '.dm-notehead{flex:none;display:flex;align-items:center;gap:6px;padding:9px 12px;border-bottom:1px solid var(--dsw-alias-border-l1)}',
      '.dm-notehead h3{margin:0;font-size:13.5px;line-height:1.45;font-weight:650;flex:1;min-width:0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;word-break:break-word}',
      '.dm-notehead .dm-btn,.dm-notehead .dm-ib{flex:none}',
      '.dm-mdfail{margin-bottom:10px;padding:7px 10px;border-radius:8px;border:1px dashed var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary);font-size:11.5px;line-height:1.6}',
      '.dm-notelist{flex:1;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding:8px 12px 90px}',
      '.dm-newbtn{display:block;width:100%;box-sizing:border-box;margin:0 0 8px;padding:9px 10px;border-radius:10px;border:1px dashed var(--dsw-alias-border-l2);background:transparent;color:var(--dsw-alias-brand-primary);font:inherit;font-size:12.5px;cursor:pointer}',
      '.dm-newbtn:hover{border-color:var(--dsw-alias-brand-primary);border-style:solid}',
      '.dm-noteitem{display:block;width:100%;text-align:left;padding:10px 11px;margin:0 0 6px;border-radius:10px;border:1px solid transparent;background:var(--dsw-alias-bg-layer-1);color:inherit;font:inherit;cursor:pointer}',
      '.dm-noteitem:hover{border-color:var(--dsw-alias-border-l2)}',
      '.dm-noteitem .t{font-size:13px;font-weight:600;line-height:1.5;margin-bottom:3px}',
      '.dm-noteitem .p{font-size:11.5px;color:var(--dsw-alias-label-secondary);line-height:1.55;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}',
      '.dm-noteitem .m{margin-top:5px;font-size:11px;opacity:.6}',
      '.dm-notesearch{position:relative;display:flex;align-items:center;gap:6px;margin:0 0 8px}',
      '.dm-notefind{flex:1;min-width:0;box-sizing:border-box;padding:8px 30px 8px 10px;border-radius:9px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1);color:inherit;font:inherit;font-size:12.5px;-webkit-appearance:none;appearance:none}',
      '.dm-notefind:focus{outline:none;border-color:var(--dsw-alias-label-tertiary)}',
      '.dm-notefind-x{position:absolute;right:4px;top:50%;transform:translateY(-50%);width:24px;height:24px;padding:0;border:none;border-radius:50%;background:transparent;color:var(--dsw-alias-label-secondary);font-size:15px;line-height:1;cursor:pointer}',
      '.dm-notefind-x:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.22))}',
      '.dm-notefind-n{flex:none;font-size:11px;opacity:.65;font-variant-numeric:tabular-nums}',
      '.dm-noteitem mark{background:rgba(255,214,0,.32);color:inherit;border-radius:2px;padding:0 1px}',
      '.dm-notebody{flex:1;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding:14px 16px 90px}',
      '.dm-noteedit{flex:1;min-height:0;width:100%;box-sizing:border-box;border:none;outline:none;resize:none;padding:14px 16px;background:transparent;color:inherit;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12.5px;line-height:1.75}',
      '.dm-empty{padding:44px 14px;text-align:center;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:1.9}',
      '.dm-btn.sm{padding:4px 10px;font-size:11.5px}',
      '.dm-btn.danger{color:#e5484d;border-color:rgba(229,72,77,.45)}',

      /* 紧凑模式：每条只留首行，一屏扫十几条（正文压成单行省略号，附件缩略图隐藏） */
      '.dm-wrap.dm-compact .dm-card{padding:5px 9px;margin-bottom:1px;border-radius:8px}',
      '.dm-wrap.dm-compact .dm-card .dm-txt{font-size:12.5px;line-height:1.5;max-height:1.5em;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;display:block}',
      '.dm-wrap.dm-compact .dm-card .dm-md{white-space:nowrap;overflow:hidden;max-height:1.55em}',
      '.dm-wrap.dm-compact .dm-card .dm-md *{display:inline!important;margin:0!important;padding:0!important;border:none!important;background:none!important;font-size:12.5px!important;font-weight:inherit!important;white-space:nowrap!important;line-height:1.5!important}',
      '.dm-wrap.dm-compact .dm-card .dm-md br{display:none!important}',
      '.dm-wrap.dm-compact .dm-card .dm-md img{display:none!important}',
      '.dm-wrap.dm-compact .dm-card .dm-more{display:none}',
      '.dm-wrap.dm-compact .dm-card .dm-thumbs{display:none}',
      '.dm-wrap.dm-compact .dm-day{padding:7px 2px 3px}',

      /* 窄屏（手机）：压缩头部与留白，列表吃满剩余高度 */
      '@media (max-width:720px){',
      '.dm-head{padding:9px 12px;gap:7px;flex-wrap:wrap}',
      '.dm-head h2{font-size:13.5px}',
      '.dm-count{display:none}',
      '.dm-sync{padding:3px 7px;font-size:11px}',
      '.dm-compose{margin:9px 12px 0}',
      '.dm-filters{padding:8px 12px 6px}',
      '.dm-tagbox{padding:0 12px 6px}',
      '.dm-list{padding:4px 12px 96px}',
      '.dm-day{padding:9px 2px 5px}',
      '.dm-card{padding:8px 9px}',

      /* 手机底部输入条：把输入区挪到面板最下方固定，拇指可及；列表占据剩余全部高度。
         只改 flex 排列顺序（order），不动 DOM 结构与宽高规则。 */
      '.dm-list{order:1;padding:4px 12px 10px}',
      '.dm-compose{order:2;margin:6px 12px 10px;flex:none}',
      '}',

      /* ---------- 知识库区（合并自 dsh-kb-sidebar） ---------- */
        '.dm-wrap:has(.kbs-focus)>.dm-head{display:none}',
        '.kbs{display:flex;flex-direction:column;gap:5px;width:100%;max-width:100%;height:100%;min-height:0;min-width:0;padding:6px 9px 6px;box-sizing:border-box;font-size:var(--kbs-fs,16px);line-height:1.6;color:var(--dsw-alias-label-primary,#e8e8e8)}',
        '.kbs-head{display:flex;align-items:center;gap:4px;flex:none;min-height:26px}',
        '.kbs-title{font-weight:600;font-size:.95em;flex:none}',
        '.kbs-meta{flex:1;min-width:0;color:var(--dsw-alias-label-tertiary,#8a8a8a);font-size:.76em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
        '.kbs-btn{border:0;background:transparent;color:var(--dsw-alias-label-secondary,#b3b3b3);font:inherit;font-size:.82em;padding:3px 6px;border-radius:var(--dsw-radius-sm,6px);cursor:pointer;flex:none;min-height:24px}',
        '.kbs-btn:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover,rgba(255,255,255,.08));color:var(--dsw-alias-label-primary,#fff)}',
        '.kbs-btn:disabled{opacity:.45;cursor:default}',
        '.kbs-btn[data-on="1"]{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.22));color:var(--dsw-alias-label-primary,#fff);box-shadow:inset 0 0 0 1px var(--dsw-alias-label-tertiary,#8a8a8a)}',
        '.kbs-fs{display:flex;align-items:center;gap:0;flex:none;border:1px solid var(--dsw-alias-border-l4,rgba(255,255,255,.14));border-radius:999px;overflow:hidden}',
        '.kbs-fs button{border:0;background:transparent;color:var(--dsw-alias-label-secondary,#b3b3b3);font:inherit;font-size:.76em;padding:1px 7px;cursor:pointer;line-height:1.5}',
        '.kbs-fs button:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(255,255,255,.08))}',
        '.kbs-search{position:relative;flex:none}',
        '.kbs-search input{width:100%;box-sizing:border-box;height:32px;padding:0 30px 0 10px;border-radius:var(--dsw-radius-sm,8px);border:1px solid var(--dsw-alias-border-l4,rgba(255,255,255,.14));background:var(--dsw-alias-bg-layer-3,rgba(255,255,255,.05));color:inherit;font:inherit;font-size:13.5px;outline:none}',
        '.kbs-search input:focus{border-color:var(--dsw-alias-brand-primary,#4d6bfe)}',
        '.kbs-search input::placeholder{color:var(--dsw-alias-label-caption,#777)}',
        '.kbs-clear{position:absolute;right:3px;top:2px;width:28px;height:28px;border:0;border-radius:50%;background:transparent;color:var(--dsw-alias-label-tertiary,#888);cursor:pointer;font-size:15px;line-height:1;padding:0}',
        '.kbs-clear:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(255,255,255,.09))}',
        '.kbs-chips{display:flex;gap:5px;overflow-x:auto;flex:none;min-width:0;max-width:100%;padding-bottom:1px;scrollbar-width:none}',
        '.kbs-chips::-webkit-scrollbar{display:none}',
        '.kbs-chip{flex:none;border:1px solid var(--dsw-alias-border-l3,rgba(255,255,255,.1));background:transparent;color:var(--dsw-alias-label-secondary,#b0b0b0);font:inherit;font-size:12px;line-height:1.5;padding:2px 9px;border-radius:999px;cursor:pointer;white-space:nowrap}',
        '.kbs-chip[data-on="1"]{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.22));border-color:var(--dsw-alias-label-tertiary,#8a8a8a);color:var(--dsw-alias-label-primary,#fff);font-weight:600}',
        '.kbs-chips-tag .kbs-chip{font-size:11.5px;padding:2px 8px}',
        '.kbs-body{flex:1;min-width:0;min-height:0;overflow-y:auto;overscroll-behavior:contain;display:flex;flex-direction:column;align-items:stretch;gap:2px;margin:0 -4px;padding:0 4px;-webkit-overflow-scrolling:touch}',
        // 与备忘卡片（.dm-card）对齐同一套基线：圆角 10px、内边距 9px 10px、卡片底色
        '.kbs-row{display:block;width:100%;max-width:100%;box-sizing:border-box;text-align:left;border:1px solid var(--dsw-alias-border-l1,rgba(255,255,255,.08));background:var(--dsw-alias-bg-layer-1,rgba(255,255,255,.03));color:inherit;font:inherit;padding:9px 10px;margin-bottom:4px;border-radius:10px;cursor:pointer}',
        '.kbs-row:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(255,255,255,.07));border-color:var(--dsw-alias-border-l3,rgba(255,255,255,.12))}',
        '.kbs-row-title{font-size:1.02em;font-weight:600;line-height:1.45;word-break:break-word}',
        '.kbs-row-meta{font-size:.76em;color:var(--dsw-alias-label-tertiary,#8a8a8a);margin-top:3px;display:flex;gap:8px;flex-wrap:wrap}',
        '.kbs-row-snippet{margin-top:5px;font-size:.9em;color:var(--dsw-alias-label-secondary,#b8b8b8);line-height:1.65;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;word-break:break-word}',
        '.kbs-tag{color:var(--dsw-alias-state-business-primary,#7aa2ff)}',
        '.kbs-score{color:var(--dsw-alias-state-business-primary,#7aa2ff)}',
        '.kbs-hint{color:var(--dsw-alias-label-tertiary,#8a8a8a);font-size:.85em;padding:16px 8px;text-align:center;line-height:1.7}',
        '.kbs-math{color:var(--dsw-alias-label-primary,#e8e8e8);font-variant-numeric:tabular-nums}',
        '.kbs-code{font-family:ui-monospace,Consolas,"Courier New",monospace;font-size:.9em;padding:0 .3em;border-radius:4px;background:rgba(255,255,255,.08)}',
        '.kbs-mark{background:rgba(255,205,60,.34);color:inherit;border-radius:3px;padding:0 .08em;box-decoration-break:clone;-webkit-box-decoration-break:clone}',
        '.kbs-mark.kbs-mark-cur,.kbs-p.kbs-hl .kbs-mark.kbs-mark-cur,.kbs-md mark.kbs-mark-cur{background:rgba(255,152,0,.62);box-shadow:0 0 0 2px rgba(255,152,0,.34)}',
        '.kbs-notice{flex:none;font-size:.78em;color:var(--dsw-alias-label-tertiary,#8a8a8a);padding:0 2px 2px}',
        '.kbs-archive-row{display:block;cursor:default}',
        '.kbs-archive-actions{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:7px}',
        '.kbs-archive-confirm{flex:none;font-size:.8em;line-height:1.6;color:var(--dsw-alias-state-error-primary,#ff8080);padding:5px 0}',
        '.kbs-btn.danger{color:var(--dsw-alias-state-error-primary,#ff8080)}',
        '.kbs-err{margin:4px 0;padding:8px 10px;border-radius:var(--dsw-radius-sm,8px);background:var(--dsw-alias-interactive-bg-hover-danger,rgba(255,80,80,.12));color:var(--dsw-alias-state-error-primary,#ff8080);font-size:.85em;word-break:break-word}',
        '.kbs-doc{display:flex;flex-direction:column;gap:6px;min-height:0;flex:1}',
        '.kbs-doc-head{display:flex;align-items:center;gap:6px;flex:none}',
        '.kbs-doc-title{font-size:1.05em;font-weight:600;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
        '.kbs-nav{display:flex;align-items:center;gap:0;flex:none}',
        '.kbs-nav-at{font-size:.76em;color:var(--dsw-alias-label-tertiary,#8a8a8a);padding:0 2px}',
        '.kbs-doc-sub{flex:none;font-size:.76em;color:var(--dsw-alias-label-tertiary,#8a8a8a);margin:0 2px 2px}',
        '.kbs-doc-bar{display:flex;align-items:center;gap:6px;flex:none;flex-wrap:wrap}',
        '.kbs-outline{flex:none;max-height:46%;overflow-y:auto;border-radius:var(--dsw-radius-md,10px);background:var(--dsw-alias-bg-layer-3,rgba(255,255,255,.05));padding:6px 4px;overscroll-behavior:contain}',
        '.kbs-outline button{display:block;width:100%;text-align:left;border:0;background:transparent;color:var(--dsw-alias-label-secondary,#c2c2c2);font:inherit;font-size:.85em;line-height:1.5;padding:6px 8px;border-radius:6px;cursor:pointer}',
        '.kbs-outline button:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(255,255,255,.09));color:var(--dsw-alias-label-primary,#fff)}',
        '.kbs-text{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding-bottom:16px}',
        '.kbs-p{white-space:pre-wrap;word-break:break-word;font-size:1em;line-height:1.95;margin:0 0 .85em;user-select:text;-webkit-user-select:text}',
        '.kbs-p.kbs-h{font-weight:600;color:var(--dsw-alias-label-primary,#fff)}',
        '.kbs-p.kbs-hl{background:transparent;box-shadow:inset 3px 0 0 var(--dsw-alias-brand-primary,#4d6bfe);padding-left:9px;margin-left:-9px;border-radius:0}',
        '.kbs-p.kbs-hl .kbs-mark{background:rgba(255,205,60,.62);box-shadow:0 0 0 2px rgba(255,205,60,.18)}',
        /* 走 marked 的块：外层 .kbs-p 的 pre-wrap 与 .85em 段距会和 marked 输出的 <p> 叠加成双倍空行，
           这里把容器段距归零，块间距交给内部元素各自控制。 */
        '.kbs-p.kbs-md{white-space:normal;margin:0 0 .5em;line-height:1.75}',
        '.kbs-md>*:first-child{margin-top:0}',
        '.kbs-md>*:last-child{margin-bottom:0}',
        '.kbs-md p{margin:0 0 .5em;line-height:1.75}',
        '.kbs-md h1,.kbs-md h2,.kbs-md h3,.kbs-md h4{margin:.85em 0 .35em;line-height:1.35;font-weight:650}',
        '.kbs-md h1{font-size:1.32em}',
        '.kbs-md h2{font-size:1.18em}',
        '.kbs-md h3{font-size:1.06em}',
        '.kbs-md h4{font-size:1em}',
        '.kbs-md ul,.kbs-md ol{margin:0 0 .5em;padding-left:1.4em}',
        '.kbs-md li{margin:.12em 0;line-height:1.75}',
        '.kbs-md li>p{margin:0}',
        '.kbs-md blockquote{margin:0 0 .5em;padding:.1em 0 .1em .7em;border-left:2px solid var(--dsw-alias-border-l2);color:var(--dsw-alias-label-secondary)}',
        '.kbs-md hr{margin:.9em 0;border:0;border-top:1px solid var(--dsw-alias-border-l3)}',
        '.kbs-md table{border-collapse:collapse;margin:.2em 0 .7em;font-size:.86em;display:block;overflow-x:auto;max-width:100%}',
        '.kbs-md th,.kbs-md td{border:1px solid var(--dsw-alias-border-l1);padding:4px 8px;text-align:left;vertical-align:top;line-height:1.5}',
        '.kbs-md th{background:var(--dsw-alias-bg-layer-2);font-weight:600;white-space:nowrap}',
        '.kbs-md code{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:.9em;padding:1px 5px;border-radius:4px;background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-l1)}',
        '.kbs-md pre{margin:0 0 .6em;padding:8px 10px;border-radius:8px;background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-l1);overflow-x:auto}',
        '.kbs-md pre code{padding:0;border:none;background:transparent;white-space:pre}',
        '.kbs-md img{max-width:100%;height:auto;border-radius:6px}',
        '.kbs-md a{color:var(--dsw-alias-brand-primary);text-decoration:underline;text-underline-offset:2px}',
        '.kbs-md mark{background:rgba(255,205,60,.34);color:inherit;border-radius:3px;padding:0 .08em}',
        '.kbs-pagelink{color:var(--dsw-alias-label-caption,#7d7d7d);font-size:.82em;text-align:center;margin:1em 0}',
        '.kbs-focus{padding:2px 9px 0;gap:3px}',
        '.kbs-focusbar{display:flex;align-items:center;gap:2px;flex:none;padding-bottom:2px;min-height:28px;border-bottom:1px solid var(--dsw-alias-border-l3,rgba(255,255,255,.08))}',
        '.kbs-focusbar .kbs-btn{font-size:12px;padding:2px 5px;min-height:24px}',
        '.kbs-focusbar-title{flex:1;min-width:0;font-size:12.5px;font-weight:600;color:var(--dsw-alias-label-secondary,#b3b3b3);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
        '.kbs-focus .kbs-text{padding:2px 0 8px}',
        '.kbs-doc-foot{display:flex;gap:8px;flex:none;padding:2px 0 6px}',
        '.kbs-doc-foot-inline{padding:12px 0 10px;margin-top:8px;border-top:1px solid var(--dsw-alias-border-l1,rgba(255,255,255,.08))}',
        '.kbs-foot-btn{flex:1;min-width:0;border:1px solid var(--dsw-alias-border-l3,rgba(255,255,255,.1));background:transparent;color:var(--dsw-alias-label-secondary,#b3b3b3);font:inherit;font-size:.8em;padding:6px 9px;border-radius:var(--dsw-radius-sm,8px);cursor:pointer;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:left}',
        '.kbs-foot-btn:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(255,255,255,.08));color:var(--dsw-alias-label-primary,#fff)}',
        '.kbs-doc-foot-hits{align-items:center}',
        '.kbs-doc-foot-hits .kbs-foot-btn{flex:0 0 auto}',
        '.kbs-foot-count{flex:1;text-align:center;font-size:.82em;color:var(--dsw-alias-label-tertiary,#8a8a8a);white-space:nowrap}',
        '.kbs-continue{display:block;width:100%;box-sizing:border-box;text-align:left;border:1px solid var(--dsw-alias-border-l3,rgba(255,255,255,.1));background:var(--dsw-alias-bg-layer-3,rgba(255,255,255,.05));color:inherit;font:inherit;padding:9px 10px;border-radius:var(--dsw-radius-sm,8px);cursor:pointer;flex:none}',
        '.kbs-continue:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(255,255,255,.08))}',
        '.kbs-continue-label{font-size:.72em;color:var(--dsw-alias-label-tertiary,#8a8a8a)}',
        '.kbs-continue-title{font-size:.95em;font-weight:600;margin-top:3px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
        '.kbs-edit{display:flex;flex-direction:column;gap:8px;flex:1 1 auto;min-height:0;padding:6px 0}',
        '.kbs-edit-bar{display:flex;align-items:center;gap:6px;flex:0 0 auto}',
        '.kbs-edit-tip{font-size:.85em;opacity:.72}',
        '.kbs-edit-sp{flex:1 1 auto}',
      '.kbs-edit-ta{flex:1 1 auto;min-height:240px;width:100%;box-sizing:border-box;resize:vertical;padding:10px 12px;border-radius:10px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1);color:inherit;font:inherit;font-size:.95em;line-height:1.7;outline:none}',
      '.kbs-new{flex:1 1 auto;min-height:0;overflow-y:auto;display:flex;flex-direction:column;gap:9px;padding:10px 2px 20px}',
      '.kbs-new label{display:flex;flex-direction:column;gap:4px;font-size:.82em;color:var(--dsw-alias-label-secondary,#b3b3b3)}',
      '.kbs-new input,.kbs-new select,.kbs-new textarea{box-sizing:border-box;width:100%;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;background:var(--dsw-alias-bg-layer-1);color:inherit;font:inherit;font-size:max(16px,1em);padding:8px 10px;outline:none}',
      '.kbs-new textarea{min-height:220px;resize:vertical;line-height:1.7}',
      '.kbs-edit-fields{display:flex;flex-wrap:wrap;gap:8px;padding:0 0 8px}',
      '.kbs-edit-fields label{display:flex;flex-direction:column;gap:4px;font-size:.82em;color:var(--dsw-alias-label-secondary,#b3b3b3)}',
      '.kbs-edit-fields input{box-sizing:border-box;min-width:140px;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;background:var(--dsw-alias-bg-layer-1);color:inherit;font:inherit;font-size:max(16px,1em);padding:7px 9px}',
        '.kbs-edit-ta:focus{border-color:var(--dsw-alias-label-tertiary)}',
    ].join('\n')

    /* ---------------- 国际化（跟随 DSH 的 locale） ---------------- */

    var NS = 'dsh-memo'

    var DICT = {
      zh: {
        'panel': '随身书柜',
        'count': '{total} 条 · {todo} 条待处理',
        'sync.synced': '已同步',
        'sync.pending': '待同步',
        'sync.local': '仅本地',
        'sync.error': '同步异常',
        'sync.now': '立即同步',
        'sync.doing': '同步中…',
        'sync.tip': '立即同步到 GitHub',
        'sync.tipLocal': '未配置远程仓库，将只做本地提交',
        'sync.tipRepo': '仓库 {repo}',
        'sync.tipPushed': '仓库 {repo} · 上次推送 {time}',
        'sync.noRepo': '未配置 GitHub 仓库',
        'sync.ok': '已同步到 GitHub',
        'sync.commitOnly': '已提交到本地（未配置远程仓库）',
        'sync.nochange': '没有需要同步的改动',
        'sync.fail': '同步失败：{msg}',
        'sync.autoFail': '自动同步失败：{msg}',
        'sync.autoOk': '已自动同步到 GitHub',
        'search.ph': '搜索…',
        'compose.ph': '记点什么…  例：张总要登录页加微信扫码，下周三前给原型 #需求变更',
        'compose.hint': 'Enter 保存 · ⇧Enter 换行 · 图片可多选 · 打 #标签 自动创建',
        'btn.image': '图片',
        'btn.imageTip': '选择图片（可多选；也可直接拖进来或 ⌘V 粘贴）',
        'btn.save': '保存',
        'btn.saving': '保存中…',
        'filter.all': '全部',
        'filter.todo': '待处理',
        'filter.done': '已完成',
        'filter.today': '今天',
        'filter.pinned': '置顶',
        'sort.asc': '正序',
        'sort.desc': '倒序',
        'sort.tipAsc': '当前正序：最早的日期在上 · 点击切到倒序',
        'sort.tipDesc': '当前倒序：今天在上 · 点击切到正序',
        'tag.lead': '标签',
        'tag.new': '打 #名字 新建',
        'tag.newTip': '标签不是固定的：在正文里打 #任意名字 保存，就会自动创建（标签与前后文字用空格或标点隔开更准确）',
        'tag.none': '还没有标签',
        'tag.usedBy': '{n} 条备忘在用',
        'empty.loading': '加载中…',
        'empty.none': '还没有备忘，上面输入框写一条试试',
        'empty.filtered': '没有匹配的备忘',
        'day.yesterday': '昨天',
        'day.earlier': '更早',
        'time.yesterday': '昨天 {time}',
        'card.source': '来源：{source}',
        'card.due': '截止 {date}',
        'card.markDone': '标记完成',
        'card.markUndone': '标记未完成',
        'card.edit': '编辑',
        'card.pin': '置顶',
        'card.pinned': '已置顶',
        'card.more': '展开全文',
        'card.less': '收起',
        'card.unpin': '取消置顶',
        'card.del': '删除',
        'edit.cancel': '取消',
        'edit.hint': '标签已并回正文（#标签），删掉即取消',
        'edit.newImages': '新增 {n} 张',
        'img.name': '截图.png',
        'cfg.title': 'GitHub 同步设置',
        'cfg.desc': '同步的是文本层（notes/ 每条一个 .md、attachments/ 图片、log/ 事件日志）；SQLite 只作本地索引，不进仓库。令牌保存在数据目录的 .token（权限 0600），已被 .gitignore 忽略，永远不会提交。',
        'cfg.repo': '仓库',
        'cfg.repoPh': '用户名/仓库名',
        'cfg.repoHelp': '私有仓库即可，例：yourname/dsh-memo-data；留空 = 只在本地保存',
        'cfg.token': '访问令牌（Fine-grained PAT）',
        'cfg.tokenHelp': '权限只需 Contents: Read and write。留空表示不改动已保存的令牌。',
        'cfg.save': '保存并同步',
        'cfg.close': '关闭',
        'cfg.savedLocal': '已保存（未配置仓库，仅本地保存）',
        'cfg.savedPushed': '已保存，并已推送一次',
        'cfg.pushFail': '保存了，但推送失败：{msg}',
        'cfg.fail': '失败：{msg}',
        'err.request': '请求失败',
      },
      en: {
        'panel': 'Library',
        'count': '{total} notes · {todo} open',
        'sync.synced': 'Synced',
        'sync.pending': 'Pending',
        'sync.local': 'Local only',
        'sync.error': 'Sync error',
        'sync.now': 'Sync now',
        'sync.doing': 'Syncing…',
        'sync.tip': 'Sync to GitHub now',
        'sync.tipLocal': 'No remote configured — commits locally only',
        'sync.tipRepo': 'Repository {repo}',
        'sync.tipPushed': 'Repository {repo} · last push {time}',
        'sync.noRepo': 'No GitHub repository configured',
        'sync.ok': 'Synced to GitHub',
        'sync.commitOnly': 'Committed locally (no remote configured)',
        'sync.nochange': 'Nothing to sync',
        'sync.fail': 'Sync failed: {msg}',
        'sync.autoFail': 'Auto-sync failed: {msg}',
        'sync.autoOk': 'Auto-synced to GitHub',
        'search.ph': 'Search…',
        'compose.ph': 'Note something…  e.g. WeChat QR login on the login page, prototype due Wednesday #requirement',
        'compose.hint': 'Enter to save · ⇧Enter for newline · images multi-select · type #tag to create',
        'btn.image': 'Image',
        'btn.imageTip': 'Pick images (multi-select; or drag them in, or paste with ⌘V)',
        'btn.save': 'Save',
        'btn.saving': 'Saving…',
        'filter.all': 'All',
        'filter.todo': 'Open',
        'filter.done': 'Done',
        'filter.today': 'Today',
        'filter.pinned': 'Pinned',
        'sort.asc': 'Ascending',
        'sort.desc': 'Descending',
        'sort.tipAsc': 'Oldest first · click for newest first',
        'sort.tipDesc': 'Newest first · click for oldest first',
        'tag.lead': 'Tags',
        'tag.new': 'type #name to create',
        'tag.newTip': 'Tags are not fixed: type #anything in the body and save — it is created automatically (separate it from the text with a space or punctuation for accuracy)',
        'tag.none': 'No tags yet',
        'tag.usedBy': 'used by {n} note(s)',
        'empty.loading': 'Loading…',
        'empty.none': 'No notes yet — write one in the box above',
        'empty.filtered': 'No matching notes',
        'day.yesterday': 'Yesterday',
        'day.earlier': 'Earlier',
        'time.yesterday': 'Yesterday {time}',
        'card.source': 'Source: {source}',
        'card.due': 'Due {date}',
        'card.markDone': 'Mark as done',
        'card.markUndone': 'Mark as open',
        'card.edit': 'Edit',
        'card.pin': 'Pin',
        'card.pinned': 'Pinned',
        'card.more': 'Show all',
        'card.less': 'Collapse',
        'card.unpin': 'Unpin',
        'card.del': 'Delete',
        'edit.cancel': 'Cancel',
        'edit.hint': 'Tags are merged into the body as #tags — delete one to drop it',
        'edit.newImages': '{n} new image(s)',
        'img.name': 'screenshot.png',
        'cfg.title': 'GitHub sync',
        'cfg.desc': 'What syncs is the text layer (one .md per note under notes/, images under attachments/, the event log under log/); SQLite is only a local index and never enters the repository. The token lives in .token inside the data directory (mode 0600), is git-ignored, and is never committed.',
        'cfg.repo': 'Repository',
        'cfg.repoPh': 'owner/repo',
        'cfg.repoHelp': 'A private repo is fine, e.g. yourname/dsh-memo-data; leave empty to keep everything local',
        'cfg.token': 'Access token (fine-grained PAT)',
        'cfg.tokenHelp': 'Only Contents: Read and write is needed. Leave empty to keep the stored token unchanged.',
        'cfg.save': 'Save and sync',
        'cfg.close': 'Close',
        'cfg.savedLocal': 'Saved (no repository configured — local only)',
        'cfg.savedPushed': 'Saved and pushed once',
        'cfg.pushFail': 'Saved, but the push failed: {msg}',
        'cfg.fail': 'Failed: {msg}',
        'err.request': 'request failed',
      },
    }

    /** 取当前语言的文案；第二参做 {name} 插值。 */
    function makeT(bind) {
      return function (key, vars) {
        var s = bind(key)
        if (!vars) return s
        return String(s).replace(/\{(\w+)\}/g, function (_, k) {
          return vars[k] === undefined ? '' : vars[k]
        })
      }
    }

    /* ---------------- 图标 ---------------- */

    function Svg(props) {
      var size = props.size || 15
      return h('svg', {
        width: size, height: size, viewBox: '0 0 24 24', fill: 'none',
        stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round',
        className: props.className,
        style: props.style || { flex: 'none' },
      }, props.children)
    }

    function MemoIcon(props) {
      var size = (props && props.size) || 16
      return h('svg', {
        width: size, height: size, viewBox: '0 0 24 24', fill: 'none',
        stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round',
      }, [
        h('path', { key: 'a', d: 'M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9l-5 5H6a2 2 0 0 1-2-2z' }),
        h('path', { key: 'b', d: 'M15 19v-4a1 1 0 0 1 1-1h4' }),
        h('path', { key: 'c', d: 'M8 8h8M8 12h5' }),
      ])
    }

    /**
     * 拖拽结果落到列表上：把 list 里属于该组的条目按 ids 的新顺序就地重排，
     * 其他条目（别的日期分组 / 当前过滤器下不可见的条目）位置保持不动。
     */
    function applyGroupOrder(list, ids) {
      var order = {}
      ids.forEach(function (id, i) { order[id] = i })
      var picked = list.filter(function (it) { return order[it.id] !== undefined })
      picked.sort(function (a, b) { return order[a.id] - order[b.id] })
      var queue = picked.slice()
      return list.map(function (it) { return order[it.id] !== undefined ? queue.shift() : it })
    }

    /* ---------------- 日期维度排序（正序 / 倒序） ---------------- */

    // 排序偏好只影响「看起来的顺序」，属于纯前端展示偏好，存本地即可，不上交宿主。
    var SORT_KEY = 'dsh-memo.sortDir'

    function readSortDir() {
      try {
        var v = window.localStorage && window.localStorage.getItem(SORT_KEY)
        return v === 'asc' ? 'asc' : 'desc'
      } catch (e) { return 'desc' }   // 无痕模式 / 没有 localStorage 时退回默认
    }

    function writeSortDir(dir) {
      try { if (window.localStorage) window.localStorage.setItem(SORT_KEY, dir) } catch (e) { /* 存不下不影响本次切换 */ }
    }

    /* ---------------- fork：列表密度（紧凑模式） ---------------- */

    // 紧凑模式同样只是展示偏好：每条只留首行，一屏能扫十几条。存本地，不交宿主。
    var COMPACT_KEY = 'dsh-memo.compact'

    function readCompact() {
      try {
        return window.localStorage && window.localStorage.getItem(COMPACT_KEY) === '1'
      } catch (e) { return false }
    }

    function writeCompact(on) {
      try { if (window.localStorage) window.localStorage.setItem(COMPACT_KEY, on ? '1' : '0') } catch (e) { /* 存不下不影响本次切换 */ }
    }

    /**
     * 只调「日期分组」的先后，组内条目一律原样保留 —— 组内顺序是用户自己拖出来的，不属于日期维度。
     * 'desc' = 今天在最上、越往下越久远（默认，与宿主返回的默认顺序一致）；
     * 'asc'  = 最早的日期在最上、越往下越接近今天。
     * dayKey 是 YYYY-MM-DD，字典序即时间序，直接比字符串即可；取不到日期的分组 key 为空串，
     * 正序时落在最前、倒序时落在最后。
     */
    function sortGroups(groups, dir) {
      var out = groups.slice()
      out.sort(function (a, b) { return a.key < b.key ? -1 : (a.key > b.key ? 1 : 0) })
      if (dir !== 'asc') out.reverse()
      return out
    }

    /**
     * 从正文里抽 #标签 —— 规则必须与 host 侧 lib/index.js 的 extractTags 完全一致：
     * 前缀可以是行首 / 空白 / 标点 / 汉字紧贴（`买牛奶#购物` 也算），名字在空白、# 或中英文标点处结束。
     */
    function extractTagsFrom(text) {
      var out = []
      var cut = /[，。！？、；：""''（）()【】\[\]{}《》〈〉「」『』,.!?;:'"·|/\\]/
      var re = /(^|[^A-Za-z0-9_#])#([^\s#]{1,24})/g
      var m
      while ((m = re.exec(String(text == null ? '' : text))) !== null) {
        var t = String(m[2]).split(cut)[0].trim()
        if (t && out.indexOf(t) < 0) out.push(t)
      }
      return out
    }

    /**
     * 编辑态：把已存的标签以 #标签 的形式并回正文。
     * 存储层为了单独建标签索引，会把 #标签 从正文里剥掉；编辑时若直接显示剥离后的正文，
     * 用户既看不到标签，一保存（tags 完全跟随正文）还会把标签清空。
     */
    function withTagsInBody(body, tags) {
      var text = String(body == null ? '' : body)
      var have = extractTagsFrom(text)
      var extra = (tags || []).filter(function (t) { return t && have.indexOf(t) < 0 })
      if (extra.length === 0) return text
      var suffix = extra.map(function (t) { return '#' + t }).join(' ')
      return text.length > 0 ? text + '\n' + suffix : suffix
    }

    /* ---------------- 小组件 ---------------- */

    function Check() {
      return h('svg', { width: 11, height: 11, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 3.2, strokeLinecap: 'round', strokeLinejoin: 'round' }, h('path', { d: 'M20 6L9 17l-5-5' }))
    }

    function fmtTime(iso, t) {
      if (!iso) return ''
      var d = new Date(iso)
      if (isNaN(d.getTime())) return ''
      var now = new Date()
      var pad = function (n) { return String(n).padStart(2, '0') }
      var hm = pad(d.getHours()) + ':' + pad(d.getMinutes())
      var sameDay = d.toDateString() === now.toDateString()
      if (sameDay) return hm
      var yesterday = new Date(now.getTime() - 86400000)
      if (d.toDateString() === yesterday.toDateString()) return t('time.yesterday', { time: hm })
      return (d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + hm
    }

    function dayKey(iso) {
      if (!iso) return ''
      var d = new Date(iso)
      if (isNaN(d.getTime())) return ''
      return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0')
    }

    function dayLabel(iso, t) {
      var k = dayKey(iso)
      if (!k) return t('day.earlier')
      var now = new Date()
      var today = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0')
      var y = new Date(now.getTime() - 86400000)
      var yest = y.getFullYear() + '-' + String(y.getMonth() + 1).padStart(2, '0') + '-' + String(y.getDate()).padStart(2, '0')
      if (k === today) return t('filter.today')
      if (k === yest) return t('day.yesterday')
      return k
    }

    /* ---------------- 主面板 ---------------- */

    /* ---------------- 知识库区（右侧栏 tab 与面板内第三区共用同一个组件） ---------------- */

    function KbPanel(props) {
      /* marked 由外层 MemoPanel 异步加载；独立挂载时也兜底触发一次 loadMarked。 */
      var [localMdVer, setLocalMdVer] = useState(0)
      var extMdVer = props && props.mdVer ? props.mdVer : 0
      var mdReady = !!(typeof globalThis !== 'undefined' && globalThis.marked && typeof globalThis.marked.parse === 'function')

      useEffect(function () {
        if (typeof globalThis !== 'undefined' && globalThis.marked && typeof globalThis.marked.parse === 'function') return
        if (typeof document === 'undefined' || !document.head) return
        var alive = true
        loadMarked(false).then(function () {
          if (alive) setLocalMdVer(function (n) { return n + 1 })
        }).catch(function () { /* 降级回 richText */ })
        return function () { alive = false }
      }, [])

      var [status, setStatus] = useState(null)
      var [q, setQ] = useState('')
      var [collection, setCollection] = useState('')
      var [tag, setTag] = useState('')
      var [tagList, setTagList] = useState([])
      var [results, setResults] = useState(null)
      var [docs, setDocs] = useState(null)
      var [doc, setDoc] = useState(null)
      // 编辑态：null = 不在编辑；字符串 = 正在编辑的原文（含 <!-- page N --> 页锚点）
      var [editing, setEditing] = useState(null)
      var [editBusy, setEditBusy] = useState(false)
      var [outlineOpen, setOutlineOpen] = useState(false)
      // 视觉焦点状态：被动跟随滚动更新，绝不反过来驱动滚动（彻底消除弹回/锁死循环）
      var [activeBlock, setActiveBlock] = useState(-1)
      var [activeHit, setActiveHit] = useState(-1)
      // 显式滚动命令：只有用户主动点击（开篇/上一处/下一处/目录/换页）才派发
      var [scrollCmd, setScrollCmd] = useState(null)
      // 检索态的结果列表与精确下标（原样保留 snippet / heading / lineStart / lineEnd，绝不清空）
      var [searchNav, setSearchNav] = useState(null)
      // 纯阅读态的书本自然序（同集合 + 同资料类型，按 章→节→分片 排，绝不被截断列表劫持）
      var [bookList, setBookList] = useState([])
      var KIND_TAGS = ['背诵本', '真题', '解析', '教材']
      var [fs, setFs] = useState(readFont)
      var [focusMode, setFocusMode] = useState(readFocus)
      var [lastDoc, setLastDoc] = useState(readLast)
      var [busy, setBusy] = useState(false)
      var [notice, setNotice] = useState('')
      var [error, setError] = useState('')
      // 合并后的新建稿独立于阅读编辑态，避免切篇/返回时误覆盖或丢失。
      var [createDraft, setCreateDraft] = useState(null)
      var [createBusy, setCreateBusy] = useState(false)
      var [editTitle, setEditTitle] = useState('')
      var [editTags, setEditTags] = useState('')
      var [archiveOpen, setArchiveOpen] = useState(false)
      var [tagRowOpen, setTagRowOpen] = useState(false)
      var [trashList, setTrashList] = useState(null)
      var [trashBusy, setTrashBusy] = useState(false)
      var [pendingPurge, setPendingPurge] = useState('')
      var unsavedRef = useRef(false)
      unsavedRef.current = editing !== null || !!(createDraft && String(createDraft.text || '').trim())

      var timer = useRef(null)
      var seq = useRef(0)
      var bookSeq = useRef(0)
      var scrollSeq = useRef(0)
      var posTimer = useRef(null)
      var ignoreScrollUntil = useRef(0)
      var textRef = useRef(null)
      var blockRefs = useRef([])
      var listBodyRef = useRef(null)
      var listScrollRef = useRef(0)
      var docRef = useRef({ doc: null, hits: [] })

      /* 单一事实源：渲染结果与扁平命中表同步计算，DOM 中第 k 个 .kbs-mark 严格对应 hits[k]。 */
      var viewModel = useMemo(function () {
        if (!doc) return { rendered: [], hits: [] }
        return buildDocViewModel(doc.blocks, doc.terms, mdReady)
      }, [doc, mdReady, extMdVer, localMdVer])

      docRef.current = { doc: doc, hits: viewModel.hits }

      var issueScroll = useCallback(function (cmd) {
        setScrollCmd(Object.assign({ id: ++scrollSeq.current }, cmd))
      }, [])

      var loadStatus = useCallback(function () {
        kbCall('status').then(function (data) {
          setStatus(data)
        }).catch(function (err) {
          setError(String(err.message || err))
        })
      }, [])

      var loadTrash = useCallback(function () {
        setTrashBusy(true)
        return kbCall('trash').then(function (data) {
          setTrashList(data.items || [])
        }).catch(function (err) {
          setError(String(err.message || err))
        }).then(function () {
          setTrashBusy(false)
        })
      }, [])

      /* 标签不是独立接口，分页拉全当前集合文档后聚合（避免 >200 篇被截断）。 */
      var loadTags = useCallback(function (col) {
        fetchAllDocs(col, '', 15000).then(function (data) {
          var counts = {}
          var list = data.docs || []
          for (var i = 0; i < list.length; i++) {
            var tags = list[i].tags || []
            for (var j = 0; j < tags.length; j++) {
              counts[tags[j]] = (counts[tags[j]] || 0) + 1
            }
          }
          /* 覆盖几乎全部文档的标签（考研 / 北工大875 / OCR 这种 100% 万能标签）筛不出东西，不占位置。 */
          var total = list.length
          var out = Object.keys(counts).filter(function (name) {
            return total ? counts[name] < total * 0.95 : true
          }).map(function (name) {
            return { name: name, count: counts[name] }
          })
          /* 按「区分度」排：一半一半的标签最能筛出东西，一边倒的往后放。 */
          out.sort(function (a, b) {
            var sa = a.count * (total - a.count)
            var sb = b.count * (total - b.count)
            return sb - sa || (a.name < b.name ? -1 : 1)
          })
          /* 真题 / 历年真题 这种包含关系只留短的那个。 */
          out = out.filter(function (item, index) {
            for (var k = 0; k < out.length; k++) {
              if (k === index) continue
              if (out[k].name !== item.name && item.name.indexOf(out[k].name) !== -1) return false
            }
            return true
          })
          setTagList(out.slice(0, 14))
        }).catch(function () {
          setTagList([])
        })
      }, [])

      useEffect(function () {
        loadStatus()
        loadTags('')
        return function () {
          if (timer.current) clearTimeout(timer.current)
          if (posTimer.current) clearTimeout(posTimer.current)
        }
      }, [loadStatus, loadTags])

      /* 检索：向量服务（本地 ollama）超时则自动退回纯文字检索，不让面板卡死。 */
      var searchWithFallback = function (query, col, tg, mine) {
        return kbCall('search', { q: query, collection: col, tags: tg, limit: 24 }, 15000).catch(function (err) {
          if (!/超时/.test(String(err && err.message))) throw err
          if (mine !== seq.current) throw err
          setNotice('向量服务没响应，已退回文字检索')
          return kbCall('search', { q: query, collection: col, tags: tg, limit: 24, mode: 'lexical' }, 10000)
        })
      }

      var run = useCallback(function (query, col, tg) {
        var mine = ++seq.current
        setBusy(true)
        setError('')
        setNotice('')
        var promise = query
          ? searchWithFallback(query, col, tg, mine).then(function (data) {
              if (mine !== seq.current) return
              setResults({ total: data.total, list: data.results || [] })
              setDocs(null)
            })
          : fetchAllDocs(col, tg, 15000).then(function (data) {
              if (mine !== seq.current) return
              setDocs({ total: data.total, list: (data.docs || []).slice().sort(docCompare) })
              setResults(null)
            })
        promise.catch(function (err) {
          if (mine !== seq.current) return
          setError(String(err.message || err))
          setResults({ total: 0, list: [] })
        }).then(function () {
          if (mine === seq.current) setBusy(false)
        })
      }, [])

      /* 注意：故意不把 doc 放进依赖数组——点「← 返回」不再重跑搜索/列表请求，瞬间回到原列表位置。 */
      useEffect(function () {
        if (timer.current) clearTimeout(timer.current)
        timer.current = setTimeout(function () {
          run(q.trim(), collection, tag)
        }, q ? 280 : 0)
      }, [q, collection, tag, run])

      /** 立即把当前可见段落写入断点（用于返回列表、切篇前同步落盘，不再依赖 400ms 延迟）。 */
      var saveCurrentPosNow = useCallback(function () {
        if (posTimer.current) {
          clearTimeout(posTimer.current)
          posTimer.current = null
        }
        var cur = docRef.current.doc
        var box = textRef.current
        if (!cur || !box) return
        var index = 0
        var hasRect = typeof box.getBoundingClientRect === 'function'
        var boxTop = hasRect ? box.getBoundingClientRect().top : 0
        var top = box.scrollTop || 0
        for (var i = 0; i < cur.blocks.length; i++) {
          var node = blockRefs.current[i]
          if (!node) continue
          if (hasRect && typeof node.getBoundingClientRect === 'function') {
            if (node.getBoundingClientRect().top - boxTop <= 48) index = i
            else break
          } else {
            if ((node.offsetTop || 0) - top <= 48) index = i
            else break
          }
        }
        savePos(cur.id, index)
      }, [])

      /** 纯阅读态书本序：分页拉全同集合同资料类型文档，按 章→节→分片 排。 */
      function loadBookList(col, tags) {
        var myBook = ++bookSeq.current
        var kinds = (tags || []).filter(function (t) { return KIND_TAGS.indexOf(t) !== -1 })
        fetchAllDocs(col || '', '', 15000)
          .then(function (v) {
            if (myBook !== bookSeq.current) return
            var all = v.docs || []
            // 资料类型必须全部匹配：解析与纯真题是互斥类型，不能只要有一个同名标签就串线。
            var same = kinds.length
              ? all.filter(function (x) {
                  var other = x.tags || []
                  return kinds.every(function (kind) { return other.indexOf(kind) !== -1 })
                })
              : all
            setBookList(same.slice().sort(docCompare).map(function (x) {
              return { id: x.id, title: x.title || x.id }
            }))
          })
          .catch(function () { /* 保持现有书单 */ })
      }

      /** 根据 lineStart/lineEnd 或 snippet，确定新打开的检索文档应该落到哪一段、哪一处命中。 */
      function resolveSearchLanding(parsed, vm, opts) {
        var hits = vm.hits
        var focusBlock = -1
        var ls = opts && typeof opts.lineStart === 'number' && opts.lineStart > 0 ? opts.lineStart : 0
        var le = opts && typeof opts.lineEnd === 'number' && opts.lineEnd >= ls ? opts.lineEnd : ls
        if (ls > 0 && parsed.blockLines && parsed.blockLines.length) {
          var firstOverlap = -1
          for (var i = 0; i < parsed.blockLines.length; i++) {
            var bl = parsed.blockLines[i]
            if (bl.end >= ls && bl.start <= le) {
              if (firstOverlap < 0) firstOverlap = i
              if (vm.rendered[i] && vm.rendered[i].count > 0) {
                focusBlock = i
                break
              }
            }
          }
          if (focusBlock < 0 && firstOverlap >= 0) focusBlock = firstOverlap
        }
        if (focusBlock < 0 && opts && opts.focus) {
          focusBlock = findFocus(parsed.blocks, opts.focus)
        }
        var targetHit = -1
        if (hits.length > 0) {
          if (opts && opts.initialOcc === 'last') {
            targetHit = hits.length - 1
          } else if (opts && opts.initialOcc === 'first') {
            targetHit = 0
          } else if (focusBlock >= 0) {
            for (var h1 = 0; h1 < hits.length; h1++) {
              if (hits[h1].blockIndex === focusBlock) { targetHit = h1; break }
            }
            if (targetHit < 0) {
              for (var h2 = 0; h2 < hits.length; h2++) {
                if (hits[h2].blockIndex > focusBlock) { targetHit = h2; break }
              }
            }
            if (targetHit < 0) targetHit = 0
          } else {
            targetHit = 0
          }
        }
        var targetBlock = targetHit >= 0 ? hits[targetHit].blockIndex : focusBlock
        return { targetHit: targetHit, targetBlock: targetBlock }
      }

      /**
       * 打开一篇文档（统一入口）。
       * opts = { mode: 'search' | 'read', focus, lineStart, lineEnd, query, nav, initialOcc }
       */
      var openDoc = useCallback(function (id, opts) {
        var o = opts || {}
        if (unsavedRef.current) {
          setError('还有未保存的稿子，请先保存或取消。')
          return
        }
        saveCurrentPosNow()
        if (!docRef.current.doc && listBodyRef.current) {
          listScrollRef.current = listBodyRef.current.scrollTop || 0
        }
        if (timer.current) clearTimeout(timer.current)
        var mine = ++seq.current
        setBusy(true)
        setError('')
        setEditing(null)
        setOutlineOpen(false)
        fetchFullDoc(id, 15000).then(function (data) {
          if (mine !== seq.current) return
          var parsed = parseDocBlocks(data.content)
          var mode = o.mode === 'search' ? 'search' : 'read'
          var queryStr = mode === 'search' ? String(o.query || '').trim() : ''
          var terms = queryStr ? queryTerms(queryStr) : []
          var curMdReady = !!(typeof globalThis !== 'undefined' && globalThis.marked && typeof globalThis.marked.parse === 'function')
          var vm = buildDocViewModel(parsed.blocks, terms, curMdReady)

          blockRefs.current = []
          setDoc({
            id: data.id,
            raw: String(data.content || ''),
            title: data.title,
            collection: data.collection,
            tags: data.tags || [],
            totalLines: data.totalLines || 0,
            chars: parsed.body.length,
            blocks: parsed.blocks,
            blockLines: parsed.blockLines,
            outline: outlineOf(parsed.blocks),
            mode: mode,
            query: queryStr,
            terms: terms,
          })

          if (mode === 'search') {
            var landing = resolveSearchLanding(parsed, vm, o)
            setSearchNav(o.nav || null)
            setActiveHit(landing.targetHit)
            setActiveBlock(landing.targetBlock)
            if (landing.targetHit >= 0) {
              var hItem = vm.hits[landing.targetHit]
              issueScroll({ type: 'hit', blockIndex: hItem.blockIndex, occInBlock: hItem.occInBlock, center: true })
            } else if (landing.targetBlock >= 0) {
              issueScroll({ type: 'block', blockIndex: landing.targetBlock, center: true })
            } else {
              issueScroll({ type: 'top' })
            }
          } else {
            setSearchNav(null)
            setActiveHit(-1)
            setActiveBlock(-1)
            var saved = readPos(data.id)
            if (saved && saved.i > 0 && saved.i < parsed.blocks.length) {
              issueScroll({ type: 'block', blockIndex: saved.i, center: false })
            } else {
              issueScroll({ type: 'top' })
            }
          }

          saveLast({ id: data.id, title: data.title })
          setLastDoc({ id: data.id, title: data.title })
          loadBookList(data.collection, data.tags)
        }).catch(function (err) {
          if (mine !== seq.current) return
          setError(String(err.message || err))
        }).then(function () {
          if (mine === seq.current) setBusy(false)
        })
      }, [saveCurrentPosNow, issueScroll])

      /** 保存正文：store.update 会重算 hash → 重新切块 → 重建向量索引；保存后保留当前检索/阅读上下文。 */
      function saveKbEdit() {
        if (!doc || editing === null) return
        setEditBusy(true)
        setError('')
        setNotice('正在保存并重建索引…')
        var keepMode = doc.mode
        var keepQuery = doc.query
        var keepNav = searchNav
        var keepId = doc.id
        kbPost('update', { id: keepId, text: editing, title: editTitle.trim() || doc.title, tags: parseTagInput(editTags) }, 120000)
          .then(function () {
            unsavedRef.current = false
            setEditing(null)
            setNotice('已保存：正文已写回 vault 原文，分块与向量已重建')
            openDoc(keepId, { mode: keepMode, query: keepQuery, nav: keepNav, initialOcc: 'first' })
          })
          .catch(function (err) {
            setNotice('')
            setError('保存失败：' + String((err && err.message) || err))
          })
          .then(function () { setEditBusy(false) })
      }

      function cancelKbEdit() {
        setEditing(null)
        setError('')
        setNotice('')
      }

      /** 进入编辑：草稿取原文（只剥 frontmatter），页锚点原样保留。 */
      function startKbEdit() {
        if (!doc || typeof doc.raw !== 'string') return
        setEditing(stripFrontmatter(doc.raw))
        setEditTitle(doc.title || '')
        setEditTags((doc.tags || []).join(', '))
        setError('')
        setNotice('')
      }

      function parseTagInput(value) {
        return String(value || '').split(/[,，、\s]+/).map(function (x) { return x.trim().replace(/^#/, '') }).filter(function (x, i, all) { return x && all.indexOf(x) === i })
      }

      function startCreate() {
        if (unsavedRef.current) {
          setError('还有未保存的稿子，请先保存或取消。')
          return
        }
        setDoc(null)
        setSearchNav(null)
        setError('')
        setNotice('')
        setCreateDraft({ title: '', collection: collection || '笔记', tags: '笔记', text: '' })
      }

      function cancelCreate() {
        unsavedRef.current = false
        setCreateBusy(false)
        setCreateDraft(null)
      }

      function saveCreate() {
        if (!createDraft || createBusy) return
        if (!String(createDraft.text || '').trim()) { setError('正文不能为空。'); return }
        var targetCollection = String(createDraft.collection || '').trim() || '笔记'
        var title = String(createDraft.title || '').trim() || noteTitle(createDraft.text)
        var tags = parseTagInput(createDraft.tags)
        setCreateBusy(true)
        setError('')
        setNotice('正在保存并建立索引…')
        kbPost('add', { title: title, text: createDraft.text, collection: targetCollection, tags: tags, dedupe: false }, 120000)
          .then(function (data) {
            var id = data && (data.id || data.docId)
            unsavedRef.current = false
            setCreateDraft(null)
            setNotice('已新建：' + title)
            setCollection(targetCollection)
            setTag('')
            loadStatus()
            loadTags(targetCollection)
            run('', targetCollection, '')
            if (id) openDoc(id, { mode: 'read' })
          })
          .catch(function (err) { setNotice(''); setError('保存失败：' + String((err && err.message) || err)) })
          .then(function () { setCreateBusy(false) })
      }

      /* 统一滚动执行器：只响应显式 scrollCmd，绝不响应被动状态变化；执行期间屏蔽 onScroll 反向同步。 */
      useEffect(function () {
        if (!scrollCmd) return
        var alive = true
        var retryTimer = null
        var tries = 0
        if (posTimer.current) {
          clearTimeout(posTimer.current)
          posTimer.current = null
        }
        var runScroll = function () {
          if (!alive) return
          var box = textRef.current
          if (!box) {
            if (tries++ < 8) retryTimer = setTimeout(runScroll, 50)
            return
          }
          if (scrollCmd.type === 'top') {
            ignoreScrollUntil.current = Date.now() + 450
            box.scrollTop = 0
            return
          }
          var el = blockRefs.current[scrollCmd.blockIndex]
          if (!el || typeof box.getBoundingClientRect !== 'function') {
            if (tries++ < 8) retryTimer = setTimeout(runScroll, 50)
            return
          }
          var target = el
          if (scrollCmd.type === 'hit' && el.querySelectorAll) {
            var marks = el.querySelectorAll('.kbs-mark')
            if (marks && marks.length) {
              var nth = Math.min(Math.max(0, scrollCmd.occInBlock || 0), marks.length - 1)
              target = marks[nth] || el
            }
          }
          var br = box.getBoundingClientRect()
          var tr = target.getBoundingClientRect()
          var want = scrollCmd.center ? (box.clientHeight / 2 - tr.height / 2) : 12
          ignoreScrollUntil.current = Date.now() + 450
          box.scrollTop = Math.max(0, box.scrollTop + (tr.top - br.top) - want)
        }
        runScroll()
        return function () {
          alive = false
          if (retryTimer) clearTimeout(retryTimer)
        }
      }, [scrollCmd])

      /* 用户手动滚动：保存断点 + 仅被动更新「命中 k/N」指示器，绝不触发 scrollCmd。 */
      var handleScroll = function () {
        if (!docRef.current.doc) return
        if (Date.now() < ignoreScrollUntil.current) return
        if (posTimer.current) clearTimeout(posTimer.current)
        posTimer.current = setTimeout(function () {
          posTimer.current = null
          var cur = docRef.current.doc
          var curHits = docRef.current.hits
          var box = textRef.current
          if (!cur || !box) return
          var hasRect = typeof box.getBoundingClientRect === 'function'
          var br = hasRect ? box.getBoundingClientRect() : null
          var top = box.scrollTop || 0
          var index = 0
          for (var i = 0; i < cur.blocks.length; i++) {
            var node = blockRefs.current[i]
            if (!node) continue
            if (br && typeof node.getBoundingClientRect === 'function') {
              if (node.getBoundingClientRect().top - br.top <= 48) index = i
              else break
            } else {
              if ((node.offsetTop || 0) - top <= 48) index = i
              else break
            }
          }
          savePos(cur.id, index)
          if (cur.mode !== 'search' || !curHits.length || !br || !box.querySelectorAll) return
          var marks = box.querySelectorAll('.kbs-mark')
          if (!marks || !marks.length) return
          var centerY = br.top + (box.clientHeight || br.height || 0) * 0.4
          var best = -1
          var bestDist = Infinity
          for (var m = 0; m < marks.length && m < curHits.length; m++) {
            var mr = marks[m].getBoundingClientRect()
            if (mr.bottom < br.top || mr.top > br.bottom) continue
            var dist = Math.abs((mr.top + mr.bottom) / 2 - centerY)
            if (dist < bestDist) {
              bestDist = dist
              best = m
            }
          }
          if (best >= 0) {
            setActiveHit(best)
            setActiveBlock(curHits[best].blockIndex)
          }
        }, 300)
      }

      var hits = viewModel.hits
      var safeActiveHit = hits.length > 0 ? Math.min(Math.max(0, activeHit), hits.length - 1) : -1

      var gotoHit = function (idx) {
        if (!hits.length) return
        var clamped = Math.min(Math.max(0, idx), hits.length - 1)
        var item = hits[clamped]
        setActiveHit(clamped)
        setActiveBlock(item.blockIndex)
        setOutlineOpen(false)
        issueScroll({ type: 'hit', blockIndex: item.blockIndex, occInBlock: item.occInBlock, center: true })
      }

      /* 检索态去重文档序：用于跨篇「上一处/下一处」，杜绝同篇隔开出现时的死循环。 */
      var uniqueDocs = doc && doc.mode === 'search' && searchNav && searchNav.list
        ? uniqueSearchDocs(searchNav.list)
        : []
      var uAt = -1
      if (doc && uniqueDocs.length) {
        for (var ui = 0; ui < uniqueDocs.length; ui++) {
          if (uniqueDocs[ui].id === doc.id) { uAt = ui; break }
        }
      }
      var nextResultDoc = uniqueDocs.length > 1 && uAt >= 0 ? uniqueDocs[(uAt + 1) % uniqueDocs.length] : null
      var prevResultDoc = uniqueDocs.length > 1 && uAt >= 0 ? uniqueDocs[(uAt - 1 + uniqueDocs.length) % uniqueDocs.length] : null

      /* 搜索结果之间按 chunk 切换（保留完整原列表与 snippet/lineStart）。 */
      var goResult = function (delta) {
        if (!searchNav || !searchNav.list || searchNav.list.length < 2) return
        var at = (searchNav.at + delta + searchNav.list.length) % searchNav.list.length
        var hit = searchNav.list[at]
        openDoc(hit.docId, {
          mode: 'search',
          focus: hit.snippet || hit.heading || '',
          lineStart: hit.lineStart,
          lineEnd: hit.lineEnd,
          query: (doc && doc.query) || q.trim(),
          nav: { list: searchNav.list, at: at },
          initialOcc: 'focus',
        })
      }

      /* 下一处命中：同篇逐处走 → 本篇走完跳下一篇命中文档的第一处；仅一篇则篇内回环。 */
      var nextHit = function () {
        if (!doc) return
        if (hits.length > 0) {
          if (safeActiveHit + 1 < hits.length) return gotoHit(safeActiveHit + 1)
          if (nextResultDoc) {
            return openDoc(nextResultDoc.id, {
              mode: 'search',
              focus: nextResultDoc.item.snippet || nextResultDoc.item.heading || '',
              lineStart: nextResultDoc.item.lineStart,
              lineEnd: nextResultDoc.item.lineEnd,
              query: doc.query,
              nav: { list: searchNav.list, at: nextResultDoc.firstAt },
              initialOcc: 'first',
            })
          }
          return gotoHit(0)
        }
        if (searchNav && searchNav.list && searchNav.list.length > 1) return goResult(1)
      }

      /* 上一处命中（与 nextHit 完全对称）：同篇往前走 → 到头跨回上一篇命中文档的最后一处。 */
      var prevHit = function () {
        if (!doc) return
        if (hits.length > 0) {
          if (safeActiveHit > 0) return gotoHit(safeActiveHit - 1)
          if (prevResultDoc) {
            return openDoc(prevResultDoc.id, {
              mode: 'search',
              focus: prevResultDoc.item.snippet || prevResultDoc.item.heading || '',
              lineStart: prevResultDoc.item.lineStart,
              lineEnd: prevResultDoc.item.lineEnd,
              query: doc.query,
              nav: { list: searchNav.list, at: prevResultDoc.firstAt },
              initialOcc: 'last',
            })
          }
          return gotoHit(hits.length - 1)
        }
        if (searchNav && searchNav.list && searchNav.list.length > 1) return goResult(-1)
      }

      /* 目录跳转：直接发显式滚动命令，不再触发旧断点弹回。 */
      var jump = function (index) {
        setActiveBlock(-1)
        setOutlineOpen(false)
        issueScroll({ type: 'block', blockIndex: index, center: false })
      }

      var closeDoc = function () {
        if (unsavedRef.current) {
          setError('还有未保存的稿子，请先保存或取消。')
          return
        }
        saveCurrentPosNow()
        setDoc(null)
        setEditing(null)
        setOutlineOpen(false)
        setActiveBlock(-1)
        setActiveHit(-1)
        setScrollCmd(null)
        setTimeout(function () {
          if (listBodyRef.current) listBodyRef.current.scrollTop = listScrollRef.current || 0
        }, 0)
      }

      function forgetDocLocal(id) {
        try {
          window.localStorage.removeItem('kbs-pos:' + id)
          var last = readLast()
          if (last && last.id === id) {
            window.localStorage.removeItem('kbs-last')
            setLastDoc(null)
          }
        } catch (err) { /* 本地存储不可用时仍可完成归档 */ }
      }

      function refreshAfterArchive() {
        loadStatus()
        loadTags(collection)
        if (archiveOpen) loadTrash()
        else run(q.trim(), collection, tag)
      }

      function archiveDoc(id) {
        if (!id || trashBusy) return
        if (unsavedRef.current) {
          setError('还有未保存的稿子，请先保存或取消。')
          return
        }
        setTrashBusy(true)
        setError('')
        setNotice('正在归档…')
        kbPost('delete', { id: id }, 30000).then(function () {
          unsavedRef.current = false
          setEditing(null)
          setDoc(null)
          setSearchNav(null)
          setBookList([])
          setOutlineOpen(false)
          setScrollCmd(null)
          forgetDocLocal(id)
          setNotice('已归档：书柜与 AI 检索不再显示，可在「归档」中恢复。')
          refreshAfterArchive()
        }).catch(function (err) {
          setNotice('')
          setError('归档失败：' + String((err && err.message) || err))
        }).then(function () { setTrashBusy(false) })
      }

      function restoreDoc(id) {
        if (!id || trashBusy) return
        setTrashBusy(true)
        setError('')
        kbPost('restore', { id: id }, 30000).then(function () {
          setPendingPurge('')
          setNotice('已恢复到书柜，检索与 AI 可见。')
          refreshAfterArchive()
        }).catch(function (err) {
          setError('恢复失败：' + String((err && err.message) || err))
        }).then(function () { setTrashBusy(false) })
      }

      function purgeDoc(id) {
        if (!id || pendingPurge !== id || trashBusy) return
        setTrashBusy(true)
        setError('')
        kbPost('purge', { id: id }, 30000).then(function () {
          setPendingPurge('')
          setNotice('已永久删除，无法恢复。')
          refreshAfterArchive()
        }).catch(function (err) {
          setError('永久删除失败：' + String((err && err.message) || err))
        }).then(function () { setTrashBusy(false) })
      }

      function openArchive() {
        if (unsavedRef.current) {
          setError('还有未保存的稿子，请先保存或取消。')
          return
        }
        setArchiveOpen(true)
        setPendingPurge('')
        setError('')
        setNotice('')
        loadTrash()
      }

      function closeArchive() {
        setArchiveOpen(false)
        setPendingPurge('')
        setError('')
        setNotice('')
        loadStatus()
        loadTags(collection)
        run(q.trim(), collection, tag)
      }

      var changeFont = function (delta) {
        var next = Math.min(KB_FS_MAX, Math.max(KB_FS_MIN, fs + delta))
        setFs(next)
        saveFont(next)
      }

      var collections = (status && status.collections) || []
      var counts = status ? status.docs + ' 篇 / ' + status.chunks + ' 块' : '加载中…'

      var fontBox = h('div', { className: 'kbs-fs' },
        h('button', { title: '小一点', onClick: function () { changeFont(-1) } }, 'A-'),
        h('button', { title: '大一点', onClick: function () { changeFont(1) } }, 'A+')
      )

      var header = h('div', { className: 'kbs-head' },
        h('span', { className: 'kbs-meta' }, counts),
        fontBox,
        h('button', {
          className: 'kbs-btn',
          title: '新建文档或笔记，可指定集合与分类标签',
          onClick: startCreate
        }, '＋ 新建'),
        h('button', {
          className: 'kbs-btn',
          title: '查看已归档文档；可恢复或手动永久删除',
          onClick: openArchive
        }, '归档'),
        h('button', {
          className: 'kbs-btn',
          title: '刷新',
          disabled: busy,
          onClick: function () {
            loadStatus()
            loadTags(collection)
            if (doc) return
            run(q.trim(), collection, tag)
          }
        }, '刷新')
      )

      if (archiveOpen) {
        return h('div', { className: 'kbs', style: { '--kbs-fs': fs + 'px' } }, [
          h('div', { className: 'kbs-head' },
            h('button', { className: 'kbs-btn', onClick: closeArchive }, '← 返回'),
            h('span', { className: 'kbs-title' }, '归档'),
            h('span', { className: 'kbs-meta' }, trashBusy ? '处理中…' : ((trashList || []).length + ' 篇'))
          ),
          h('div', { className: 'kbs-hint' }, '归档后不在书柜和 AI 检索中显示。这里可以恢复；永久删除需二次确认。'),
          error ? h('div', { className: 'kbs-err' }, error) : null,
          notice ? h('div', { className: 'kbs-notice' }, notice) : null,
          h('div', { className: 'kbs-body' },
            trashList === null
              ? h('div', { className: 'kbs-hint' }, '正在读取归档…')
              : trashList.length === 0
                ? h('div', { className: 'kbs-hint' }, '归档是空的。')
                : trashList.map(function (item) {
                    return h('div', { key: item.id, className: 'kbs-row kbs-archive-row' }, [
                      h('div', { className: 'kbs-row-title' }, item.title || item.id),
                      h('div', { className: 'kbs-row-meta' },
                        item.collection ? h('span', null, item.collection) : null,
                        (item.tags || []).length ? h('span', { className: 'kbs-tag' }, item.tags.join(' · ')) : null,
                        item.trashedAt ? h('span', null, '归档于 ' + item.trashedAt.replace('T', ' ').slice(0, 19)) : null
                      ),
                      pendingPurge === item.id
                        ? h('div', { className: 'kbs-archive-actions' }, [
                            h('span', { className: 'kbs-archive-confirm' }, '永久删除后无法恢复，确认删除「' + (item.title || item.id) + '」？'),
                            h('button', { className: 'kbs-btn', disabled: trashBusy, onClick: function () { setPendingPurge('') } }, '取消'),
                            h('button', { className: 'kbs-btn danger', disabled: trashBusy, onClick: function () { purgeDoc(item.id) } }, trashBusy ? '删除中…' : '确认永久删除')
                          ])
                        : h('div', { className: 'kbs-archive-actions' }, [
                            h('button', { className: 'kbs-btn', disabled: trashBusy, onClick: function () { restoreDoc(item.id) } }, '恢复'),
                            h('button', { className: 'kbs-btn danger', disabled: trashBusy, onClick: function () { setPendingPurge(item.id) } }, '永久删除')
                          ])
                    ])
                  })
          )
        ])
      }

      if (doc) {
        var outline = doc.outline || []
        var blocks = doc.blocks || []
        var isSearchMode = doc.mode === 'search'

        /* 纯阅读态书本翻页：严格只走 bookList（同集合+同资料类型自然序），绝不被 docs.list 劫持。 */
        var bookAt = -1
        for (var bi = 0; bi < bookList.length; bi++) {
          if (bookList[bi].id === doc.id) { bookAt = bi; break }
        }
        var prevBook = bookAt > 0 ? bookList[bookAt - 1] : null
        var nextBook = bookAt >= 0 && bookAt + 1 < bookList.length ? bookList[bookAt + 1] : null

        var activeHitItem = safeActiveHit >= 0 ? hits[safeActiveHit] : null

        var navWidget = isSearchMode && searchNav && searchNav.list.length > 1
          ? h('div', { className: 'kbs-nav' },
              h('button', { className: 'kbs-btn', title: '上一个搜索结果', onClick: function () { goResult(-1) } }, '‹'),
              h('span', { className: 'kbs-nav-at' }, (searchNav.at + 1) + '/' + searchNav.list.length),
              h('button', { className: 'kbs-btn', title: '下一个搜索结果', onClick: function () { goResult(1) } }, '›')
            )
          : null

        var hitBadgeBtn = isSearchMode && hits.length > 0
          ? h('button', {
              className: 'kbs-btn',
              title: '跳到下一处命中（篇内逐处走，走完接下一条结果）',
              onClick: nextHit
            }, '命中 ' + (safeActiveHit + 1) + '/' + hits.length)
          : null

        var footer = null
        if (isSearchMode) {
          if (hits.length > 0) {
            footer = h('div', { className: 'kbs-doc-foot kbs-doc-foot-hits' },
              h('button', {
                className: 'kbs-foot-btn',
                title: prevResultDoc ? '上一处命中；到篇首回上一篇：' + prevResultDoc.title : '上一处命中',
                onClick: prevHit
              }, '‹ 上一处'),
              h('span', { className: 'kbs-foot-count' }, '命中 ' + (safeActiveHit + 1) + ' / ' + hits.length),
              h('button', {
                className: 'kbs-foot-btn',
                style: { textAlign: 'right' },
                title: nextResultDoc ? '下一处命中；本篇走完接着看：' + nextResultDoc.title : '下一处命中',
                onClick: nextHit
              }, '下一处 ›')
            )
          } else if (searchNav && searchNav.list.length > 1) {
            footer = h('div', { className: 'kbs-doc-foot kbs-doc-foot-hits' },
              h('button', {
                className: 'kbs-foot-btn',
                title: '上一条搜索结果',
                onClick: function () { goResult(-1) }
              }, '‹ 上一条结果'),
              h('span', { className: 'kbs-foot-count' }, '语义匹配 · ' + (searchNav.at + 1) + ' / ' + searchNav.list.length),
              h('button', {
                className: 'kbs-foot-btn',
                style: { textAlign: 'right' },
                title: '下一条搜索结果',
                onClick: function () { goResult(1) }
              }, '下一条结果 ›')
            )
          }
        } else if (prevBook || nextBook) {
          footer = h('div', { className: 'kbs-doc-foot' + (focusMode ? ' kbs-doc-foot-inline' : '') },
            prevBook
              ? h('button', {
                  className: 'kbs-foot-btn',
                  title: prevBook.title,
                  onClick: function () { openDoc(prevBook.id, { mode: 'read' }) }
                }, '‹ ' + prevBook.title)
              : null,
            nextBook
              ? h('button', {
                  className: 'kbs-foot-btn',
                  style: { textAlign: 'right' },
                  title: nextBook.title,
                  onClick: function () { openDoc(nextBook.id, { mode: 'read' }) }
                }, nextBook.title + ' ›')
              : null
          )
        }
        var inlineFoot = focusMode && !isSearchMode && !!footer

        return h('div', { className: 'kbs' + (focusMode ? ' kbs-focus' : ''), style: { '--kbs-fs': fs + 'px' } },
          focusMode ? null : header,
          h('div', { className: 'kbs-doc' },
            focusMode
              ? h('div', { className: 'kbs-focusbar' },
                  h('button', { className: 'kbs-btn', title: '返回列表', onClick: closeDoc }, '←'),
                  h('span', { className: 'kbs-focusbar-title' }, doc.title),
                  h('button', { className: 'kbs-btn danger', title: '归档：从书柜和 AI 检索中移除，可在归档中恢复', disabled: trashBusy, onClick: function () { archiveDoc(doc.id) } }, '归档'),
                  navWidget,
                  hitBadgeBtn,
                  h('button', { className: 'kbs-btn', title: '小一点', onClick: function () { changeFont(-1) } }, 'A-'),
                  h('button', { className: 'kbs-btn', title: '大一点', onClick: function () { changeFont(1) } }, 'A+'),
                  h('button', {
                    className: 'kbs-btn' + (editing !== null ? ' on' : ''),
                    title: '改正文：修正书里的错别字，保存后自动重建分块与向量',
                    onClick: startKbEdit
                  }, '编辑'),
                  h('button', {
                    className: 'kbs-btn',
                    'data-on': outlineOpen ? '1' : '0',
                    disabled: outline.length === 0,
                    onClick: function () { setOutlineOpen(!outlineOpen) }
                  }, '目录'),
                  h('button', {
                    className: 'kbs-btn',
                    title: '退出专注模式',
                    onClick: function () {
                      setFocusMode(false)
                      saveFocus(false)
                    }
                  }, '退出')
                )
              : null,
            focusMode ? null : h('div', { className: 'kbs-doc-head' },
              h('button', { className: 'kbs-btn', onClick: closeDoc }, '← 返回'),
              h('span', { className: 'kbs-doc-title' }, doc.title),
              h('button', { className: 'kbs-btn danger', title: '归档：从书柜和 AI 检索中移除，可在归档中恢复', disabled: trashBusy, onClick: function () { archiveDoc(doc.id) } }, '归档'),
              navWidget,
              h('button', {
                className: 'kbs-btn',
                'data-on': outlineOpen ? '1' : '0',
                disabled: outline.length === 0,
                onClick: function () { setOutlineOpen(!outlineOpen) }
              }, '目录 ' + outline.length),
              typeof doc.raw === 'string'
                ? h('button', {
                    className: 'kbs-btn' + (editing !== null ? ' on' : ''),
                    title: '改正文：修正书里的错别字，保存后自动重建分块与向量',
                    onClick: startKbEdit
                  }, '编辑')
                : null,
              h('button', {
                className: 'kbs-btn',
                title: '全屏专注阅读：只留正文和字号',
                onClick: function () {
                  setFocusMode(true)
                  saveFocus(true)
                }
              }, '专注'),
              hitBadgeBtn
            ),
            focusMode ? null : h('div', { className: 'kbs-doc-sub' },
              [
                doc.collection,
                tagText(doc),
                blocks.length + ' 段',
                doc.chars + ' 字',
                isSearchMode ? (hits.length > 0 ? '命中 ' + hits.length + ' 处' : '语义匹配') : ''
              ].filter(Boolean).join(' · ')
            ),
            error ? h('div', { className: 'kbs-err' }, error) : null,
            notice ? h('div', { className: 'kbs-notice' }, notice) : null,
            outlineOpen
              ? h('div', { className: 'kbs-outline' },
                  outline.map(function (item) {
                    return h('button', {
                      key: 'o' + item.index,
                      className: 'kbs-oli',
                      onClick: function () { jump(item.index) }
                    }, item.label)
                  }),
                  outline.length === 0 ? h('div', { className: 'kbs-hint' }, '这篇没识别出小标题') : null
                )
              : null,
            editing !== null
              ? h('div', { className: 'kbs-edit' }, [
                  h('div', { className: 'kbs-edit-fields' }, [
                    h('label', { key: 'tl' }, ['标题', h('input', { key: 'ti', value: editTitle, onChange: function (e) { setEditTitle(e.target.value) } })]),
                    h('label', { key: 'gl' }, ['分类标签（逗号分隔）', h('input', { key: 'gi', value: editTags, onChange: function (e) { setEditTags(e.target.value) } })])
                  ]),
                  h('div', { className: 'kbs-edit-bar' }, [
                    h('span', { className: 'kbs-edit-tip' }, '改错别字；保存会重建索引，约几秒'),
                    h('span', { className: 'kbs-edit-sp' }),
                    h('button', { className: 'kbs-btn', disabled: editBusy, onClick: cancelKbEdit }, '取消'),
                    h('button', { className: 'kbs-btn on', disabled: editBusy, onClick: saveKbEdit }, editBusy ? '保存中…' : '保存')
                  ]),
                  h('textarea', {
                    className: 'kbs-edit-ta',
                    spellCheck: false,
                    value: editing,
                    onChange: function (event) { setEditing(event.target.value) }
                  })
                ])
              : null,
            h('div', {
              key: 'txt-' + doc.id,
              className: 'kbs-text',
              ref: textRef,
              onScroll: handleScroll,
              style: editing !== null ? { display: 'none' } : undefined
            },
              blocks.map(function (piece, index) {
                var info = viewModel.rendered[index] || { isPage: RE_PAGELINK.test(piece.trim()), isHeading: isHeadingBlock(piece), html: null, count: 0 }
                // 仅纯文本降级态的真实章节标题加 .kbs-h；走 marked 时由 <h1>-<h4> 控制字重，杜绝 1、/2、 编号正文忽粗忽细
                var visualHead = !info.html && isVisualHeading(piece)
                var cls = 'kbs-p' + (info.isPage ? ' kbs-pagelink' : '') + (visualHead ? ' kbs-h' : '') + (index === activeBlock ? ' kbs-hl' : '')
                var base = {
                  key: 'b' + index,
                  ref: function (el) { blockRefs.current[index] = el },
                  className: cls,
                }
                var curOccInBlock = activeHitItem && activeHitItem.blockIndex === index ? activeHitItem.occInBlock : -1
                if (info.isPage) {
                  return h('div', base, piece)
                }
                if (info.html) {
                  base.className = cls + ' kbs-md'
                  base.dangerouslySetInnerHTML = { __html: curOccInBlock >= 0 ? highlightActiveMark(info.html, curOccInBlock) : info.html }
                  return h('div', base)
                }
                return h('div', base, richText(h, piece, doc.terms, curOccInBlock))
              }),
              inlineFoot ? footer : null
            ),
            inlineFoot ? null : footer
          )
        )
      }

      var chips = h('div', { className: 'kbs-chips' },
        h('button', {
          className: 'kbs-chip',
          'data-on': collection === '' ? '1' : '0',
          onClick: function () {
            setCollection('')
            setTag('')
            loadTags('')
          }
        }, '全部 ' + (status ? status.docs : '')),
        tagList.length
          ? h('button', {
              className: 'kbs-chip',
              'data-on': (tagRowOpen || !!tag) ? '1' : '0',
              title: tagRowOpen ? '收起标签筛选' : '展开标签筛选',
              onClick: function () { setTagRowOpen(!tagRowOpen) }
            }, '标签 ' + tagList.length + (tagRowOpen ? ' ▾' : ' ▸'))
          : null,
        (!tagRowOpen && tag)
          ? h('button', {
              className: 'kbs-chip',
              'data-on': '1',
              title: '清除标签筛选',
              onClick: function () { setTag('') }
            }, '#' + tag + ' ×')
          : null,
        collections.map(function (item) {
          return h('button', {
            key: item.name,
            className: 'kbs-chip',
            'data-on': collection === item.name ? '1' : '0',
            onClick: function () {
              setCollection(item.name)
              setTag('')
              loadTags(item.name)
            }
          }, item.name + ' ' + (item.docs == null ? '' : item.docs))
        })
      )

      var tagChips = tagList.length && tagRowOpen
        ? h('div', { className: 'kbs-chips kbs-chips-tag' },
            h('button', {
              className: 'kbs-chip',
              'data-on': tag === '' ? '1' : '0',
              onClick: function () { setTag('') }
            }, '不限标签'),
            tagList.map(function (item) {
              return h('button', {
                key: item.name,
                className: 'kbs-chip',
                'data-on': tag === item.name ? '1' : '0',
                onClick: function () { setTag(tag === item.name ? '' : item.name) }
              }, '#' + item.name + ' ' + item.count)
            })
          )
        : null

      var list = null
      if (results) {
        list = results.list.length === 0
          ? h('div', { className: 'kbs-hint' }, busy ? '检索中…' : '没有命中。换个说法，或者把集合/标签放宽。')
          : results.list.map(function (hit, index) {
              return h('button', {
                key: hit.docId + ':' + hit.chunk + ':' + index,
                className: 'kbs-row',
                onClick: function () {
                  openDoc(hit.docId, {
                    mode: 'search',
                    focus: hit.snippet || hit.heading || '',
                    lineStart: hit.lineStart,
                    lineEnd: hit.lineEnd,
                    query: q.trim(),
                    nav: { list: results.list, at: index },
                    initialOcc: 'focus',
                  })
                }
              },
                h('div', { className: 'kbs-row-title' }, hit.title || hit.docId),
                h('div', { className: 'kbs-row-meta' },
                  hit.collection ? h('span', null, hit.collection) : null,
                  hit.heading ? h('span', { className: 'kbs-tag' }, hit.heading) : null,
                  hit.score != null ? h('span', { className: 'kbs-score' }, score(hit.score)) : null
                ),
                hit.snippet ? h('div', { className: 'kbs-row-snippet' }, tidy(hit.snippet)) : null
              )
            })
      } else if (docs) {
        list = docs.list.length === 0
          ? h('div', { className: 'kbs-hint' }, busy ? '加载中…' : '这个筛选下没有文档。')
          : docs.list.map(function (item) {
              return h('button', {
                key: item.id,
                className: 'kbs-row',
                onClick: function () {
                  openDoc(item.id, { mode: 'read' })
                }
              },
                h('div', { className: 'kbs-row-title' }, item.title || item.id),
                h('div', { className: 'kbs-row-meta' },
                  item.collection ? h('span', null, item.collection) : null,
                  tagText(item) ? h('span', { className: 'kbs-tag' }, tagText(item)) : null,
                  h('span', null, (item.chunkCount || 0) + ' 块'),
                  item.chars ? h('span', null, item.chars + ' 字') : null
                )
              )
            })
      }

      if (createDraft) {
        return h('div', { className: 'kbs', style: { '--kbs-fs': fs + 'px' } }, [
          h('div', { className: 'kbs-head' },
            h('button', { className: 'kbs-btn', onClick: cancelCreate, disabled: createBusy }, '← 取消'),
            h('span', { className: 'kbs-title' }, '新建笔记'),
            h('span', { className: 'kbs-meta' }, '保存后即可全文检索')
          ),
          error ? h('div', { className: 'kbs-err' }, error) : null,
          notice ? h('div', { className: 'kbs-notice' }, notice) : null,
          h('div', { className: 'kbs-new' }, [
            h('label', { key: 'tl' }, ['标题', h('input', {
              key: 'ti', value: createDraft.title, placeholder: '留空则取正文第一个标题',
              onChange: function (e) { var value = e.target.value; setCreateDraft(function (prev) { return Object.assign({}, prev || {}, { title: value }) }) }
            })]),
            h('label', { key: 'cl' }, ['集合', h('input', {
              key: 'ci', list: 'kbs-collection-options', value: createDraft.collection,
              onChange: function (e) { var value = e.target.value; setCreateDraft(function (prev) { return Object.assign({}, prev || {}, { collection: value }) }) }
            }), h('datalist', { id: 'kbs-collection-options', key: 'dl' }, collections.map(function (item) {
              return h('option', { key: item.name, value: item.name })
            }))]),
            h('label', { key: 'gl' }, ['分类标签（逗号分隔，可新建分类）', h('input', {
              key: 'gi', value: createDraft.tags, placeholder: '例如：学习, 英语',
              onChange: function (e) { var value = e.target.value; setCreateDraft(function (prev) { return Object.assign({}, prev || {}, { tags: value }) }) }
            })]),
            h('label', { key: 'bl' }, ['正文（支持 Markdown）', h('textarea', {
              key: 'bi', value: createDraft.text, placeholder: '# 标题\n\n正文…',
              onChange: function (e) { var value = e.target.value; setCreateDraft(function (prev) { return Object.assign({}, prev || {}, { text: value }) }) }
            })]),
            h('button', { key: 'save', className: 'kbs-btn on', disabled: createBusy, onClick: saveCreate }, createBusy ? '保存中…' : '保存')
          ])
        ])
      }

      return h('div', { className: 'kbs', style: { '--kbs-fs': fs + 'px' } },
        header,
        h('div', { className: 'kbs-search' },
          h('input', {
            value: q,
            placeholder: '搜随身书柜：概念、题目、年份…',
            onChange: function (event) { setQ(event.target.value) },
            onKeyDown: function (event) {
              if (event.key === 'Enter') {
                if (timer.current) clearTimeout(timer.current)
                run(q.trim(), collection, tag)
              }
            }
          }),
          q
            ? h('button', {
                className: 'kbs-clear',
                title: '清空',
                onClick: function () { setQ('') }
              }, '×')
            : null
        ),
        chips,
        tagChips,
        error ? h('div', { className: 'kbs-err' }, error) : null,
        notice ? h('div', { className: 'kbs-notice' }, notice) : null,
        !q && lastDoc
          ? h('button', {
              className: 'kbs-continue',
              onClick: function () {
                openDoc(lastDoc.id, { mode: 'read' })
              }
            },
              h('div', { className: 'kbs-continue-label' }, '继续读上次的位置'),
              h('div', { className: 'kbs-continue-title' }, lastDoc.title || lastDoc.id)
            )
          : null,
        h('div', { className: 'kbs-body', ref: listBodyRef }, list)
      )
    }

    function MemoPanel(props) {
      // 注册时声明了 locale: NS，框架会把绑定好的 t 作为 standard seat 注入 props
      var t = (props && props.t) || makeT(function (k) { return DICT.zh[k] !== undefined ? DICT.zh[k] : k })
      var [loading, setLoading] = useState(true)
      var [items, setItems] = useState([])
      var [tags, setTags] = useState([])
      var [stats, setStats] = useState({ total: 0, todo: 0, done: 0 })
      var [sync, setSync] = useState({})
      var [error, setError] = useState('')
      var [draft, setDraft] = useState('')
      var [pending, setPending] = useState([])
      var [tag, setTag] = useState('')
      var [filter, setFilter] = useState('all')
      // 日期维度排序：desc = 今天在上（默认），asc = 最早在上；偏好存本地，重开面板仍生效
      var [sortDir, setSortDir] = useState(readSortDir)
      // fork：紧凑模式（每条只显示首行）
      var [compact, setCompact] = useState(readCompact)
      var [q, setQ] = useState('')
      var [busy, setBusy] = useState(false)
      var [zoom, setZoom] = useState('')
      var [showCfg, setShowCfg] = useState(false)
      var [cfgRepo, setCfgRepo] = useState('')
      var [cfgToken, setCfgToken] = useState('')
      var [cfgMsg, setCfgMsg] = useState('')
      var [cfgBusy, setCfgBusy] = useState(false)
      var [editId, setEditId] = useState('')
      var [editBody, setEditBody] = useState('')
      var [editKeep, setEditKeep] = useState([])
      var [editNew, setEditNew] = useState([])
      var [editBusy, setEditBusy] = useState(false)
      var editFileRef = useRef(null)
      // 每个日期分组的卡片容器（dayKey → DOM），拖拽实例挂在上面
      var sortRefs = useRef({})
      var [syncing, setSyncing] = useState(false)
      var [toast, setToast] = useState(null)
      var toastTimer = useRef(null)
      var syncCheckRef = useRef(null)
      var lastErrRef = useRef('')
      var taRef = useRef(null)
      var fileRef = useRef(null)
      // fork：标签区默认收起（手机上那两行标签很吃高度）；Markdown 就绪后自增一次触发重渲染
      var [tagOpen, setTagOpen] = useState(false)
      var [mdVer, setMdVer] = useState(0)
      // fork：Markdown 渲染器加载失败时的可见提示（不再静默降级）
      var [mdErr, setMdErr] = useState('')
      // fork：长文折叠状态（memoId → true 表示已展开）
      var [expanded, setExpanded] = useState({})
      // fork：笔记区状态（view=备忘/笔记；noteMode='' 列表 | 'read' 阅读 | 'edit' 编辑）
      var [view, setView] = useState('kb')
      var [noteId, setNoteId] = useState('')
      var [noteMode, setNoteMode] = useState('')
      var [noteDraft, setNoteDraft] = useState('')
      var [noteBusy, setNoteBusy] = useState(false)
      var [noteDelArm, setNoteDelArm] = useState(false)
      // fork：编辑器里「写 / 预览」切换
      var [notePreview, setNotePreview] = useState(false)
      // fork：笔记区搜索（标题 + 正文，空格分词，全部命中才算）
      var [noteQ, setNoteQ] = useState('')

      // fork：按需加载 marked。首次失败会自动重试两次；仍不行才把错误显示出来，
      // 而不是悄悄降级成纯文本让人以为「插件没做完」。
      useEffect(function () {
        var alive = true
        var tries = 0
        function attempt() {
          loadMarked(tries > 0).then(function () {
            if (!alive) return
            mdCache.clear()
            setMdErr('')
            setMdVer(function (n) { return n + 1 })
          }).catch(function (e) {
            if (!alive) return
            tries += 1
            if (tries <= 2) { setTimeout(attempt, 600 * tries); return }
            setMdErr(String((e && e.message) || e || 'marked 加载失败'))
          })
        }
        attempt()
        return function () { alive = false }
      }, [])


      var refresh = useCallback(function (opts) {
        var o = opts || {}
        return call('list', {
          q: o.q !== undefined ? o.q : q,
          tag: o.tag !== undefined ? o.tag : tag,
          filter: o.filter !== undefined ? o.filter : filter,
          limit: 300,
        }).then(function (v) {
          setItems(v.items || [])
          setLoading(false)
        }).catch(function (e) {
          setError(String(e.message || e))
          setLoading(false)
        })
      }, [q, tag, filter])

      useEffect(function () {
        call('bootstrap').then(function (v) {
          setItems(v.items || [])
          setTags(v.tags || [])
          setStats(v.stats || {})
          setSync(v.sync || {})
          setCfgRepo((v.config && v.config.repo) || '')
          setLoading(false)
        }).catch(function (e) {
          setError(String(e.message || e))
          setLoading(false)
        })
      }, [])

      useEffect(function () { if (!loading) refresh() }, [filter, tag])

      // 卸载时清掉挂起的提示/检查定时器，避免面板切走后还在 setState
      useEffect(function () {
        return function () {
          if (toastTimer.current) clearTimeout(toastTimer.current)
          if (syncCheckRef.current) clearTimeout(syncCheckRef.current)
        }
      }, [])


      /** 拖拽结束：先按新顺序乐观更新本地列表（React 重渲染不跳），再把顺序提交给宿主。 */
      function commitGroupOrder(dayK, evt) {
        var container = evt && evt.to
        if (!container) return
        var ids = Array.prototype.slice.call(container.querySelectorAll('.dm-card'))
          .map(function (c) { return c.getAttribute('data-id') })
          .filter(Boolean)
        if (ids.length === 0) return
        setItems(function (list) { return applyGroupOrder(list, ids) })
        setError('')
        call('reorder', { ids: ids })
          .then(function () { return refresh() })
          .then(function () { scheduleSyncCheck() })
          .catch(function (e) { setError(String(e.message || e)); return refresh() })
      }

      function addFiles(files) {
        Array.prototype.slice.call(files || []).forEach(function (f) {
          if (!f || !/^image\//.test(f.type)) return
          var reader = new FileReader()
          reader.onload = function () {
            setPending(function (p) { return p.concat([{ dataUrl: String(reader.result), name: f.name || t('img.name') }]) })
          }
          reader.readAsDataURL(f)
        })
      }

      function onPaste(e) {
        var items = (e.clipboardData && e.clipboardData.items) || []
        var files = []
        for (var i = 0; i < items.length; i++) {
          if (items[i].type && items[i].type.indexOf('image/') === 0) {
            var f = items[i].getAsFile()
            if (f) files.push(f)
          }
        }
        if (files.length > 0) { e.preventDefault(); addFiles(files) }
      }

      function save() {
        var text = draft.trim()
        if (!text && pending.length === 0) return
        setBusy(true)
        setError('')
        call('create', { body: text, attachments: pending })
          .then(function (v) {
            setDraft('')
            setPending([])
            setStats(v.stats || {})
            setLoading(false)
            return refresh()
          })
          .then(function () { return call('tags').then(function (v) { setTags(v.tags || []) }) })
          .then(function () { scheduleSyncCheck() })
          .catch(function (e) { setError(String(e.message || e)) })
          .finally(function () { setBusy(false) })
      }

      function toggleDone(item) {
        call('update', { id: item.id, patch: { done: !item.done } })
          .then(function (v) { setStats(v.stats || {}); return refresh() })
          .then(function () { scheduleSyncCheck() })
          .catch(function (e) { setError(String(e.message || e)) })
      }

      function removeItem(item) {
        call('remove', { id: item.id })
          .then(function (v) { setStats(v.stats || {}); return refresh() })
          .then(function () { scheduleSyncCheck() })
          .catch(function (e) { setError(String(e.message || e)) })
      }

      function startEdit(item) {
        setEditId(item.id)
        // 标签在存储层已从正文剥离：编辑时必须并回正文，否则看不到、一保存就丢
        setEditBody(withTagsInBody(item.body || '', item.tags || []))
        setEditKeep((item.attachments || []).slice())
        setEditNew([])
        setError('')
      }

      function cancelEdit() {
        setEditId(''); setEditBody(''); setEditKeep([]); setEditNew([])
      }

      function addEditFiles(files) {
        Array.prototype.slice.call(files || []).forEach(function (f) {
          if (!f || !/^image\//.test(f.type)) return
          var reader = new FileReader()
          reader.onload = function () {
            setEditNew(function (p) { return p.concat([{ dataUrl: String(reader.result), name: f.name || t('img.name') }]) })
          }
          reader.readAsDataURL(f)
        })
      }

      function saveEdit(item) {
        setEditBusy(true)
        setError('')
        // 保住的是"还留着的旧图"，其余按 id 解除引用
        var removed = (item.attachments || []).filter(function (a) {
          return !editKeep.some(function (k) { return k.id === a.id })
        }).map(function (a) { return a.id })
        call('update', {
          id: item.id,
          patch: {
            body: editBody,
            tags: extractTagsFrom(editBody),   // 显式给出 → 标签完全跟随正文
            attachments: editNew,
            removeAttachments: removed,
          },
        })
          .then(function (v) { setStats(v.stats || {}); cancelEdit(); return refresh() })
          .then(function () { return call('tags').then(function (v) { setTags(v.tags || []) }) })
          .then(function () { scheduleSyncCheck() })
          .catch(function (e) { setError(String(e.message || e)) })
          .finally(function () { setEditBusy(false) })
      }

      function toggleTag(name) { setTag(function (t) { return t === name ? '' : name }) }

      /** 同步结果提示：成功用成功色，失败用失败色。 */
      function notify(kind, text) {
        setToast({ kind: kind, text: text })
        if (toastTimer.current) clearTimeout(toastTimer.current)
        toastTimer.current = setTimeout(function () { setToast(null) }, kind === 'err' ? 7000 : 3200)
      }

      /** 手动同步：无论成功失败都给明确反馈。 */
      function doSync() {
        if (syncing) return
        setSyncing(true)
        call('sync', { action: 'now' })
          .then(function (v) {
            var s = v.sync || {}
            setSync(s)
            var r = v.result || {}
            if (s.lastError) notify('err', t('sync.fail', { msg: s.lastError }))
            else if (r.pushed) notify('ok', t('sync.ok'))
            else if (r.committed) notify('ok', t('sync.commitOnly'))
            else notify('ok', t('sync.nochange'))
            return refresh()
          })
          .catch(function (e) { notify('err', t('sync.fail', { msg: String(e.message || e) })) })
          .finally(function () { setSyncing(false) })
      }

      /** 写操作后顺带看一次同步健康度，好让自动推送的失败也能被看见。 */
      function checkSyncHealth() {
        return call('sync', { action: 'status' }).then(function (v) {
          var s = v.sync || {}
          setSync(s)
          if (s.lastError) {
            if (s.lastError !== lastErrRef.current) {
              lastErrRef.current = s.lastError
              notify('err', t('sync.autoFail', { msg: s.lastError }))
            }
          } else {
            lastErrRef.current = ''
          }
        }).catch(function () { /* 状态查询失败不打扰 */ })
      }

      /** 写操作后 33 秒（防抖窗口之后）再看一眼，捕获自动推送的成功/失败。 */
      function scheduleSyncCheck() {
        if (syncCheckRef.current) clearTimeout(syncCheckRef.current)
        syncCheckRef.current = setTimeout(function () {
          call('sync', { action: 'status' }).then(function (v) {
            var s = v.sync || {}
            setSync(s)
            if (s.lastError) {
              if (s.lastError !== lastErrRef.current) {
                lastErrRef.current = s.lastError
                notify('err', t('sync.autoFail', { msg: s.lastError }))
              }
            } else if (s.lastPushAt && s.lastPushAt !== lastErrRef.current) {
              // 自动推送成功：只在面板开着时给一次轻提示，不重复
              lastErrRef.current = s.lastPushAt
              notify('ok', t('sync.autoOk'))
            }
          }).catch(function () { /* 忽略 */ })
        }, 33000)
      }

      function saveCfg() {
        setCfgBusy(true)
        setCfgMsg('')
        var payload = { action: 'config', repo: cfgRepo }
        if (cfgToken) payload.token = cfgToken
        call('sync', payload)
          .then(function (v) {
            setSync(v.sync || {})
            setCfgToken('')
            if (!cfgRepo) { setCfgMsg(t('cfg.savedLocal')); return null }
            return call('sync', { action: 'now' })
          })
          .then(function (v) {
            if (!v) return
            var s = v.sync || {}
            setSync(s)
            if (s.lastError) { setCfgMsg(t('cfg.pushFail', { msg: s.lastError })); notify('err', t('sync.fail', { msg: s.lastError })) }
            else { setCfgMsg(t('cfg.savedPushed')); notify('ok', t('sync.ok')) }
          })
          .catch(function (e) {
            setCfgMsg(t('cfg.fail', { msg: String(e.message || e) }))
            notify('err', t('sync.fail', { msg: String(e.message || e) }))
          })
          .finally(function () { setCfgBusy(false) })
      }

      function onKeyDown(e) {
        if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); save() }
      }

      var grouped = useMemo(function () {
        var out = []
        var map = {}
        items.forEach(function (it) {
          if (isNoteItem(it)) return                            // 笔记本条目走「笔记」区，不进备忘列表
          var k = dayKey(it.createdAt)
          if (!map[k]) { map[k] = { key: k, label: dayLabel(it.createdAt, t), items: [] }; out.push(map[k]) }
          map[k].items.push(it)
        })
        // 只重排日期分组，组内条目顺序原样带出去（那是用户自己拖的）
        return sortGroups(out, sortDir)
      }, [items, sortDir])

      /**
       * 拖拽排序：每个日期分组一个独立的 Sortable 实例（group 名互不相同 → 天然禁止跨组），
       * 只调整同一天内的先后顺序；跨天的高低继续由「置顶」表达。
       */
      useEffect(function () {
        var Sortable = null
        try { Sortable = getSortable() } catch (e) { return undefined }
        if (!Sortable || !Sortable.create) return undefined
        var instances = []
        Object.keys(sortRefs.current).forEach(function (dayK) {
          var el = sortRefs.current[dayK]
          if (!el) return
          instances.push(Sortable.create(el, {
            animation: 190,                                  // 位移过渡
            easing: 'cubic-bezier(.2,.7,.3,1)',
            draggable: '.dm-card',
            filter: '.dm-cb, .dm-act, .dm-card.editing, .dm-more', // 点按钮、编辑态、展开全文都不触发拖拽
            // preventOnFilter 必须关掉：Chrome 下 Sortable 监听的是 pointerdown，filter 命中时
            // 它 preventDefault 会连带抑制兼容性 mousedown —— 而"点进文本域获得光标"正是
            // mousedown 的默认行为。编辑态整张卡片都在 filter 里，开着它就等于编辑区点不动。
            // 关掉不影响"编辑卡片不参与拖拽"：命中 filter 时 Sortable 直接 return，
            // 根本不会进入 _prepareDragStart。
            preventOnFilter: false,
            // 用 fallback 而不是浏览器原生 HTML5 拖拽：原生模式下「被拖的元素」就是这张卡片
            // 本身，它跟着指针跑，原位没有独立占位 —— 虚线的目标指示会时有时无，还会和浏览器
            // 自绘的 drag image 打架。fallback 模式下 Sortable 会克隆一份跟随指针，原元素留在
            // 原位当占位，虚线指示因此始终可见。
            forceFallback: true,
            fallbackOnBody: true,                             // 克隆挂到 body，免得被列表的 overflow 裁掉
            // fork 修复：手机上滑一下列表就被抓成拖拽、根本没法上下滚动。
            // SortableJS 自带长按门控：触屏必须按住 220ms 才开始拖，期间移动超过 6px 就判成滑动、
            // 放弃拖拽交还给原生滚动；鼠标端不受影响（delayOnTouchOnly）。
            delay: 220,
            delayOnTouchOnly: true,
            touchStartThreshold: 6,
            fallbackTolerance: 4,
            fallbackClass: 'dm-drag-fallback',                // 跟随指针的克隆
            ghostClass: 'dm-drag-ghost',                      // 留在原位的占位（虚线框）
            chosenClass: 'dm-drag-chosen',
            group: { name: 'dm-day-' + dayK, pull: false, put: false },
            onEnd: function (evt) { commitGroupOrder(dayK, evt) },
          }))
        })
        return function () {
          instances.forEach(function (s) { try { s.destroy() } catch (e) { /* 忽略 */ } })
        }
      }, [grouped, editId])

      /** 正序/倒序：只切日期分组的先后，组内顺序不动。 */
      function toggleSortDir() {
        var next = sortDir === 'desc' ? 'asc' : 'desc'
        writeSortDir(next)
        setSortDir(next)
      }

      /**
       * fork：正文渲染 —— 有 marked 就渲染 Markdown，拿不到就退回纯文本（与上游行为一致）。
       * 超过 320 字或 10 行视为"长文"，默认折叠成 9 行 + 「展开全文」，
       * 否则一条长备忘会把整屏吃光、后面的条目都看不见。
       */
      function bodyNode(it) {
        var text = it.body
        var html = renderMarkdown(text)
        var raw = String(text == null ? '' : text)
        var isLong = raw.length > 320 || raw.split('\n').length > 10
        var open = !!expanded[it.id]
        var cls = 'dm-txt' + (html === null ? '' : ' dm-md') + (isLong && !open ? ' dm-clamp' : '')
        var node = html === null
          ? h('div', { className: cls, key: 't' }, text)
          : h('div', { className: cls, key: 't', dangerouslySetInnerHTML: { __html: html } })
        if (!isLong) return node
        return h('div', { className: 'dm-txtwrap', key: 'tw' }, [
          node,
          h('button', {
            key: 'more', className: 'dm-more',
            onClick: function (e) {
              e.stopPropagation()
              setExpanded(function (m) {
                var next = Object.assign({}, m)
                if (next[it.id]) delete next[it.id]
                else next[it.id] = true
                return next
              })
            },
          }, open ? t('card.less') : t('card.more')),
        ])
      }

      /* ---------------- fork：笔记本（长文档区） ---------------- */

      function openNote(id, mode) {
        setNoteId(id || '')
        setNoteMode(mode || 'read')
        setNoteDelArm(false)
        setNotePreview(false)
        if (mode === 'edit') {
          var cur = id ? items.filter(function (x) { return x.id === id })[0] : null
          setNoteDraft(cur ? cur.body : '')
        }
      }

      function cancelNote() {
        setNoteDelArm(false)
        if (noteId) setNoteMode('read')
        else { setNoteMode(''); setNoteDraft('') }
      }

      function saveNote() {
        var body = String(noteDraft || '')
        if (!body.trim()) { notify('err', '笔记内容不能为空'); return }
        if (noteBusy) return
        setNoteBusy(true)
        // 更新时显式带标签：保留「笔记本」这个归类标记，其余标签跟着正文走
        var req = noteId
          ? call('update', { id: noteId, patch: { body: body, tags: [NOTE_TAG].concat(extractTagsFrom(body)) } })
          : call('create', { body: body, tags: [NOTE_TAG] })
        req.then(function (v) {
          var item = v && v.item
          if (item && item.id) setNoteId(item.id)
          setStats((v && v.stats) || {})
          setNoteMode('read')
          return refresh()
        })
          .then(function () { return call('tags').then(function (v) { setTags(v.tags || []) }) })
          .then(function () { scheduleSyncCheck() })
          .catch(function (e) { notify('err', String(e.message || e)) })
          .finally(function () { setNoteBusy(false) })
      }

      function removeNote(id) {
        if (!id) return
        call('remove', { id: id })
          .then(function (v) {
            setStats((v && v.stats) || {})
            setNoteId(''); setNoteMode(''); setNoteDelArm(false); setNoteDraft('')
            notify('ok', '笔记已删除')
            return refresh()
          })
          .then(function () { return call('tags').then(function (v) { setTags(v.tags || []) }) })
          .then(function () { scheduleSyncCheck() })
          .catch(function (e) { notify('err', String(e.message || e)) })
      }

      function notePane() {
        var notes = items.filter(isNoteItem).slice().sort(function (a, b) {
          return String(b.updatedAt || b.createdAt || '').localeCompare(String(a.updatedAt || a.createdAt || ''))
        })
        var cur = noteId ? notes.filter(function (x) { return x.id === noteId })[0] : null
        var editing = noteMode === 'edit'
        var noteQuery = String(noteQ || '').trim()
        var noteTerms = noteQuery
          ? noteQuery.split(/[\s,，。；;、]+/).filter(function (x) { return x.length > 0 })
          : []
        var noteHitTerms = noteTerms.slice(0, 8)
        var shown = noteTerms.length
          ? notes.filter(function (n) { return noteMatch(n.body, noteTerms) })
          : notes

        var acts = []
        if (editing) {
          acts.push(h('button', {
            key: 'pv', className: 'dm-btn sm' + (notePreview ? ' pri' : ''),
            title: '在「写 Markdown」和「看渲染结果」之间切换',
            onClick: function () { setNotePreview(!notePreview) },
          }, notePreview ? '写' : '预览'))
          acts.push(h('button', { key: 'save', className: 'dm-btn sm pri', disabled: noteBusy, onClick: saveNote }, noteBusy ? '保存中…' : '保存'))
          acts.push(h('button', { key: 'cancel', className: 'dm-btn sm', onClick: cancelNote }, '取消'))
        } else if (cur) {
          acts.push(h('button', { key: 'edit', className: 'dm-btn sm pri', onClick: function () { openNote(cur.id, 'edit') } }, '编辑'))
          acts.push(h('button', {
            key: 'del', className: 'dm-btn sm danger',
            onClick: function () { if (noteDelArm) removeNote(cur.id); else setNoteDelArm(true) },
          }, noteDelArm ? '确认删除？' : '删除'))
          acts.push(h('button', {
            key: 'list', className: 'dm-btn sm',
            onClick: function () { setNoteId(''); setNoteMode(''); setNoteDelArm(false) },
          }, '列表'))
        } else {
          acts.push(h('button', { key: 'new', className: 'dm-btn sm pri', onClick: function () { openNote('', 'edit') } }, '新建'))
          acts.push(h('button', { key: 'close', className: 'dm-btn sm', onClick: function () { setView('memo') } }, '关闭'))
        }

        var head = h('div', { className: 'dm-notehead', key: 'h' }, [
          (noteId || editing)
            ? h('button', {
              key: 'back', className: 'dm-ib', title: '返回',
              onClick: function () { if (editing) cancelNote(); else { setNoteId(''); setNoteMode(''); setNoteDelArm(false) } },
            }, h(Svg, { size: 14 }, [h('path', { key: 1, d: 'M15 18l-6-6 6-6' })]))
            : null,
          h('h3', { key: 't' }, editing ? (noteId ? '编辑笔记' : '新建笔记') : (cur ? noteTitle(cur.body) : '笔记本')),
          h('span', { className: 'dm-spacer', key: 'sp' }),
        ].concat(acts))

        var body
        if (editing) {
          if (notePreview) {
            var pvHtml = renderMarkdown(noteDraft)
            body = [h('div', { className: 'dm-notebody', key: 'pv' },
              pvHtml === null
                ? h('div', { className: 'dm-txt' }, noteDraft || '（还没有内容）')
                : h('div', { className: 'dm-md', dangerouslySetInnerHTML: { __html: pvHtml } }))]
          } else {
            body = [h('textarea', {
              key: 'ta', className: 'dm-noteedit', value: noteDraft, spellCheck: false, autoFocus: true,
              placeholder: '第一行写 # 标题，它就是这篇笔记的名字。\n\n正文随便写，支持 Markdown（# 标题、- 列表、| 表格 |、```代码```、> 引用）。\n纯文本也能存，不影响。\n\nCtrl / ⌘ + Enter 保存，或点右上「保存」。',
              onChange: function (e) { setNoteDraft(e.target.value) },
              onKeyDown: function (e) {
                if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); saveNote() }
              },
            })]
          }
        } else if (cur) {
          var html = renderMarkdown(cur.body)
          body = [h('div', { className: 'dm-notebody', key: 'b' }, html === null ? [
            h('div', { className: 'dm-mdfail', key: 'warn' }, [
              h('span', { key: 't' }, mdErr ? ('Markdown 渲染器未就绪：' + mdErr) : 'Markdown 渲染器未就绪'),
              h('button', {
                key: 'retry', className: 'dm-btn sm', style: { marginLeft: 8 },
                onClick: function () {
                  setMdErr('')
                  loadMarked(true).then(function () {
                    mdCache.clear()
                    setMdVer(function (n) { return n + 1 })
                  }).catch(function (e) { setMdErr(String((e && e.message) || e)) })
                },
              }, '重试'),
            ]),
            h('div', { className: 'dm-txt', key: 'raw' }, cur.body),
          ] : h('div', { className: 'dm-md', dangerouslySetInnerHTML: { __html: html } }))]
        } else {
          body = [h('div', { className: 'dm-notelist', key: 'l' },
            h('div', { className: 'dm-notesearch', key: 'sb' }, [
              h('input', {
                className: 'dm-notefind', type: 'search', value: noteQ,
                placeholder: '搜笔记：标题、正文都能搜',
                onChange: function (e) { setNoteQ(e.target.value) },
                onKeyDown: function (e) {
                  if (e.key === 'Enter') {
                    if (shown[0]) openNote(shown[0].id, 'read')
                  } else if (e.key === 'Escape') {
                    setNoteQ('')
                  }
                },
              }),
              noteQ
                ? h('button', {
                  className: 'dm-notefind-x', key: 'x', title: '清空', 'aria-label': '清空搜索',
                  onClick: function () { setNoteQ('') },
                }, '×')
                : null,
              h('span', { className: 'dm-notefind-n', key: 'n' }, noteQ ? (shown.length + '/' + notes.length) : ''),
            ]),
            // 写入口要显眼：列表顶部常驻一个整宽按钮，不用去右上角找
            h('button', { className: 'dm-newbtn', key: 'new', onClick: function () { openNote('', 'edit') } }, '＋ 新建笔记'),
            shown.length === 0
              ? h('div', { className: 'dm-empty' }, noteQ
                ? ['没有匹配「' + noteQ + '」的笔记。', h('br', { key: 'br' }), '换个词，或点搜索框右边 × 清空。']
                : [
                '还没有笔记。',
                h('br', { key: 'br' }),
                '正文第一行写 `# 标题` 就会成为这篇笔记的名字。',
              ])
              : shown.map(function (n) {
                var d = new Date(n.updatedAt || n.createdAt || 0)
                var meta = isNaN(d.getTime()) ? '' :
                  (d.getMonth() + 1) + '/' + d.getDate() + ' ' +
                  String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0')
                var len = String(n.body || '').replace(/\s/g, '').length
                var extra = (n.tags || []).filter(function (x) { return x !== NOTE_TAG })
                return h('button', {
                  key: n.id, className: 'dm-noteitem',
                  onClick: function () { openNote(n.id, 'read') },
                }, [
                  h('div', { className: 't', key: 't' }, markText(h, noteTitle(n.body), noteHitTerms)),
                  h('div', { className: 'p', key: 'p' }, markText(h, notePlain(n.body).slice(0, 120) || '（空）', noteHitTerms)),
                  h('div', { className: 'm', key: 'm' },
                    meta + ' · ' + len + ' 字' + (extra.length ? ' · ' + extra.map(function (x) { return '#' + x }).join(' ') : '')),
                ])
              }))]
        }

        return h('div', { className: 'dm-note', key: 'note' }, [head].concat(body))
      }

      // fork：备忘区的统计要扣掉笔记本条目，否则「全部 6」却只显示 5 张卡
      var noteCount = items.filter(isNoteItem).length
      var memoStats = {
        total: Math.max(0, (stats.total || 0) - noteCount),
        todo: Math.max(0, (stats.todo || 0) - noteCount),
        done: Math.max(0, stats.done || 0),
      }

      var filterChips = [
        { k: 'all', label: t('filter.all'), n: memoStats.total },
        { k: 'todo', label: t('filter.todo'), n: memoStats.todo },
        { k: 'done', label: t('filter.done'), n: memoStats.done },
        { k: 'today', label: t('filter.today') },
        { k: 'pinned', label: t('filter.pinned') },
      ]

      var syncOk = sync && sync.hasToken !== undefined ? (sync.lastError ? 'err' : (sync.repo ? '' : 'off')) : 'off'
      var syncText = sync.lastError ? t('sync.error') : (sync.repo ? (sync.lastPushAt ? t('sync.synced') : t('sync.pending')) : t('sync.local'))

      return h('div', { className: 'dm-wrap' + (compact ? ' dm-compact' : '') + (view === 'kb' ? ' dm-kbview' : '') }, [
        h('div', { className: 'dm-head', key: 'head' }, [
          h('h2', { key: 't' }, t('panel')),
          // 合并后：书柜（检索 + 笔记）与备忘；所有长文档统一进入知识库。
          // 右栏「随身书柜」tab 与底部这个面板是同一个组件、同一份数据。
          h('div', { className: 'dm-views', key: 'views' }, [
            h('button', {
              key: 'kb', className: 'dm-vtab' + (view === 'kb' ? ' on' : ''),
              title: '书柜：搜索、阅读和新建笔记，统一使用知识库',
              onClick: function () { setView('kb') },
            }, '书柜'),
            h('button', {
              key: 'memo', className: 'dm-vtab' + (view === 'memo' ? ' on' : ''),
              title: '备忘：一行一条，快进快出',
              onClick: function () { setView('memo') },
            }, '备忘'),
          ]),
          h('span', { className: 'dm-count', key: 'c' }, t('count', { total: memoStats.total, todo: memoStats.todo })),
          h('span', { className: 'dm-spacer', key: 's' }),
          h('span', {
            className: 'dm-sync', key: 'sync',
            title: sync.lastError || (sync.repo ? (sync.lastPushAt ? t('sync.tipPushed', { repo: sync.repo, time: sync.lastPushAt }) : t('sync.tipRepo', { repo: sync.repo })) : t('sync.noRepo')),
            onClick: doSync,
          }, [h('span', { className: 'dm-dot ' + syncOk, key: 'd' }), syncText]),
          h('button', {
            key: 'dosync', className: 'dm-syncbtn', disabled: syncing, onClick: doSync,
            title: sync.repo ? t('sync.tip') : t('sync.tipLocal'),
          }, [
            h(Svg, { key: 'i', size: 13, className: syncing ? 'dm-spin' : '' }, [
              h('path', { key: 1, d: 'M21 12a9 9 0 1 1-2.6-6.4' }),
              h('path', { key: 2, d: 'M21 3v6h-6' }),
            ]),
            syncing ? t('sync.doing') : t('sync.now'),
          ]),
          h('input', {
            key: 'q', value: q, placeholder: t('search.ph'),
            onChange: function (e) { setQ(e.target.value) },
            onKeyDown: function (e) { if (e.key === 'Enter') refresh({ q: e.target.value }) },
            style: {
              width: 150, padding: '5px 9px', borderRadius: 8, font: 'inherit', fontSize: 12,
              border: '1px solid var(--dsw-alias-border-l1)', background: 'var(--dsw-alias-bg-layer-1)',
              color: 'inherit', outline: 'none',
            },
          }),
          h('button', {
            key: 'cfg', className: 'dm-ib', title: t('cfg.title'),
            onClick: function () { setShowCfg(true); setCfgMsg('') },
          }, h(Svg, { size: 14 }, [
            h('path', { key: 1, d: 'M3 6h18M3 12h18M3 18h18' }),
            h('circle', { key: 2, cx: 9, cy: 6, r: 2.2 }),
            h('circle', { key: 3, cx: 15, cy: 12, r: 2.2 }),
            h('circle', { key: 4, cx: 8, cy: 18, r: 2.2 }),
          ])),
        ]),

        error ? h('div', { className: 'dm-err', key: 'err' }, error) : null,

        h('div', { className: 'dm-compose', key: 'compose', onDrop: function (e) { e.preventDefault(); addFiles(e.dataTransfer.files) }, onDragOver: function (e) { e.preventDefault() } }, [
          h('textarea', {
            key: 'ta', ref: taRef, className: 'dm-ta', value: draft,
            placeholder: t('compose.ph'),
            onChange: function (e) { setDraft(e.target.value) },
            onKeyDown: onKeyDown, onPaste: onPaste,
          }),
          pending.length > 0 ? h('div', { className: 'dm-thumbs', key: 'th' }, pending.map(function (p, i) {
            return h('div', { className: 'dm-thumb', key: i }, [
              h('img', { src: p.dataUrl, key: 'i' }),
              h('button', { key: 'x', onClick: function () { setPending(function (arr) { return arr.filter(function (_, j) { return j !== i }) }) } }, '×'),
            ])
          })) : null,
          h('div', { className: 'dm-row', key: 'row' }, [
            h('button', { className: 'dm-btn', key: 'img', title: t('btn.imageTip'), onClick: function () { fileRef.current && fileRef.current.click() } },
              [h(Svg, { key: 'i', size: 13 }, [h('rect', { key: 1, x: 3, y: 3, width: 18, height: 18, rx: 2 }), h('circle', { key: 2, cx: 8.5, cy: 8.5, r: 1.5 }), h('path', { key: 3, d: 'M21 15l-5-5L5 21' })]), t('btn.image')]),
            h('input', {
              key: 'f', ref: fileRef, type: 'file', accept: 'image/*', multiple: true,
              style: { display: 'none' },
              onChange: function (e) { addFiles(e.target.files); e.target.value = '' },
            }),
            h('span', { className: 'dm-hint', key: 'h' }, t('compose.hint')),
            h('span', { className: 'dm-spacer', key: 's' }),
            h('button', { className: 'dm-btn pri', key: 'save', disabled: busy, onClick: save }, busy ? t('btn.saving') : t('btn.save')),
          ]),
        ]),

        h('div', { className: 'dm-filters', key: 'filters' }, filterChips.map(function (c) {
          return h('button', {
            key: c.k, className: 'dm-chip' + (filter === c.k ? ' on' : ''),
            onClick: function () { setFilter(c.k) },
          }, c.n !== undefined ? c.label + ' ' + c.n : c.label)
        }).concat([
          // 排序开关：紧跟「置顶」右侧，一个按钮只显示当前方向（正序 / 倒序 二选一）
          h('button', {
            key: 'sortdir', className: 'dm-chip dm-sortdir',
            title: sortDir === 'desc' ? t('sort.tipDesc') : t('sort.tipAsc'),
            onClick: toggleSortDir,
          }, [
            h(Svg, { key: 'i', size: 12 }, sortDir === 'desc'
              ? [h('path', { key: 1, d: 'M12 5v14' }), h('path', { key: 2, d: 'M6 13l6 6 6-6' })]
              : [h('path', { key: 1, d: 'M12 19V5' }), h('path', { key: 2, d: 'M6 11l6-6 6 6' })]),
            h('span', { key: 't' }, sortDir === 'desc' ? t('sort.desc') : t('sort.asc')),
          ]),
          // fork：紧凑模式开关（每条只留首行，一屏扫十几条）
          h('button', {
            key: 'compact', className: 'dm-chip' + (compact ? ' on' : ''),
            title: '紧凑模式：每条只显示首行，一屏能看更多；再点一次恢复',
            onClick: function () {
              var next = !compact
              setCompact(next)
              writeCompact(next)
            },
          }, compact ? '紧凑 ✓' : '紧凑'),
        ])),

        // fork：标签区默认只留一个入口 chip，点开才展开整片标签云（手机上省掉两行高度）
        h('div', { className: 'dm-tagbox', key: 'tagbox' },
          tagOpen
            ? [h('button', {
              key: 'lead', className: 'dm-chip on',
              onClick: function () { setTagOpen(false) },
              title: t('tag.lead'),
            }, t('tag.lead') + ' ▾')].concat(
              tags.length === 0
                ? [h('span', { className: 'dm-tagnew', key: 'none' }, t('tag.none'))]
                : tags.filter(function (x) { return x.name !== NOTE_TAG }).map(function (tg) {   // 「笔记本」是内部分类标记，不占标签云
                  return h('button', {
                    key: 'tag-' + tg.name,
                    className: 'dm-chip' + (tag === tg.name ? ' on' : ''),
                    onClick: function () { toggleTag(tg.name) },
                    title: t('tag.usedBy', { n: tg.count || 0 }),
                  }, '#' + tg.name + (tg.count ? ' ' + tg.count : ''))
                }),
            ).concat([
              h('span', { className: 'dm-tagnew', key: 'howto', title: t('tag.newTip') }, t('tag.new')),
            ])
            : [h('button', {
              key: 'lead', className: 'dm-chip',
              onClick: function () { setTagOpen(true) },
              title: t('tag.lead'),
            }, t('tag.lead') + ' ' + (tags.length || 0) + ' ▸')].concat(
              tag ? [h('button', {
                key: 'cur', className: 'dm-chip on',
                onClick: function () { setTag('') },
                title: t('filter.all'),
              }, '#' + tag + ' ×')] : [],
            ),
        ),

        h('div', { className: 'dm-list', key: 'list' }, loading
          ? h('div', { className: 'dm-empty' }, t('empty.loading'))
          : (items.length === 0
            ? h('div', { className: 'dm-empty' }, [
              h(Svg, { key: 'i', size: 28 }, [h('path', { key: 1, d: 'M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9l-5 5H6a2 2 0 0 1-2-2z' })]),
              h('div', { key: 't' }, q || tag || filter !== 'all' ? t('empty.filtered') : t('empty.none')),
            ])
            : grouped.map(function (g) {
              return h('div', { className: 'dm-group', key: 'g' + g.key }, [
                h('div', { className: 'dm-day', key: 'd' }, g.label),
                // 每组一个可拖拽容器：拖拽只在同一天内调整顺序（跨天的顺序语义继续交给置顶）
                h('div', {
                  className: 'dm-cards', key: 'c',
                  ref: function (el) { if (el) sortRefs.current[g.key] = el; else delete sortRefs.current[g.key] },
                }, g.items.map(function (it) {
              // 编辑态：卡片就地展开（不跳转、不弹层，上下文不丢）
              if (editId === it.id) {
                var thumbs = editKeep.map(function (a) {
                  return h('div', { className: 'dm-thumb', key: 'k' + a.id }, [
                    h('img', { key: 'i', src: a.url, alt: a.name || '' }),
                    h('button', { key: 'x', title: t('card.del'), onClick: function () {
                      setEditKeep(function (list) { return list.filter(function (k) { return k.id !== a.id }) })
                    } }, '\u00d7'),
                  ])
                }).concat(editNew.map(function (p, i) {
                  return h('div', { className: 'dm-thumb', key: 'n' + i }, [
                    h('img', { key: 'i', src: p.dataUrl }),
                    h('button', { key: 'x', title: t('card.del'), onClick: function () {
                      setEditNew(function (list) { return list.filter(function (_, j) { return j !== i }) })
                    } }, '\u00d7'),
                  ])
                }))
                return h('div', { className: 'dm-card editing', key: it.id },
                  h('div', { className: 'dm-edit' }, [
                    h('textarea', {
                      key: 'ta', className: 'dm-edit-ta', value: editBody,
                      placeholder: t('compose.ph'),
                      onChange: function (e) { setEditBody(e.target.value) },
                      onKeyDown: function (e) {
                        if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); saveEdit(it) }
                        if (e.key === 'Escape') { e.preventDefault(); cancelEdit() }
                      },
                      onPaste: function (e) {
                        var items = (e.clipboardData && e.clipboardData.items) || []
                        var files = []
                        for (var i = 0; i < items.length; i++) {
                          if (items[i].type && items[i].type.indexOf('image/') === 0) {
                            var f = items[i].getAsFile(); if (f) files.push(f)
                          }
                        }
                        if (files.length > 0) { e.preventDefault(); addEditFiles(files) }
                      },
                    }),
                    thumbs.length > 0 ? h('div', { className: 'dm-thumbs', key: 'th' }, thumbs) : null,
                    h('div', { className: 'dm-edit-row', key: 'row' }, [
                      h('button', {
                        className: 'dm-btn', key: 'img', title: t('btn.imageTip'),
                        onClick: function () { editFileRef.current && editFileRef.current.click() },
                      }, [h(Svg, { key: 'i', size: 13 }, [
                        h('rect', { key: 1, x: 3, y: 3, width: 18, height: 18, rx: 2 }),
                        h('circle', { key: 2, cx: 8.5, cy: 8.5, r: 1.5 }),
                        h('path', { key: 3, d: 'M21 15l-5-5L5 21' }),
                      ]), t('btn.image')]),
                      h('input', {
                        key: 'f', ref: editFileRef, type: 'file', accept: 'image/*', multiple: true,
                        style: { display: 'none' },
                        onChange: function (e) { addEditFiles(e.target.files); e.target.value = '' },
                      }),
                      h('span', { className: 'dm-hint', key: 'h' }, t('edit.hint')),
                      h('span', { className: 'dm-spacer', key: 'sp' }),
                      h('button', { className: 'dm-btn', key: 'c', onClick: cancelEdit }, t('edit.cancel')),
                      h('button', {
                        className: 'dm-btn pri', key: 'ok', disabled: editBusy,
                        onClick: function () { saveEdit(it) },
                      }, editBusy ? t('btn.saving') : t('btn.save')),
                    ]),
                  ]))
              }
              return h('div', {
                className: 'dm-card' + (it.done ? ' done' : '') + (it.pinned ? ' pinned' : ''),
                key: it.id, 'data-id': it.id,
              }, [
                h('button', { className: 'dm-cb', key: 'cb', onClick: function () { toggleDone(it) }, title: it.done ? t('card.markUndone') : t('card.markDone') }, it.done ? h(Check, {}) : null),
                h('div', { className: 'dm-body', key: 'b' }, [
                  it.pinned ? h('div', { className: 'dm-pinrow', key: 'pin', title: t('card.pinned') }, [
                    h(Svg, { size: 11, key: 'i' }, [h('path', { key: 1, d: 'M12 17v5M9 3h6l-1 8 4 3H6l4-3z' })]),
                    h('span', { key: 't' }, t('card.pinned')),
                  ]) : null,
                  bodyNode(it),
                  h('div', { className: 'dm-meta', key: 'm' }, [
                    it.tags.map(function (tg) {
                      return h('span', { className: 'dm-tag', key: tg, onClick: function () { toggleTag(tg) } }, '#' + tg)
                    }),
                    it.source ? h('span', { key: 's' }, t('card.source', { source: it.source })) : null,
                    it.dueAt ? h('span', { key: 'dd' }, t('card.due', { date: it.dueAt })) : null,
                    h('span', { key: 'tm' }, fmtTime(it.createdAt, t)),
                  ]),
                  it.attachments && it.attachments.length > 0 ? h('div', { className: 'dm-imgs', key: 'im' }, it.attachments.map(function (a) {
                    return h('img', { key: a.id, src: a.url, onClick: function () { setZoom(a.url) }, alt: a.name || '' })
                  })) : null,
                ]),
                h('div', { className: 'dm-act', key: 'act' }, [
                  h('button', {
                    className: 'dm-ib', key: 'e', title: t('card.edit'),
                    onClick: function () { startEdit(it) },
                  }, h(Svg, { size: 13 }, [
                    h('path', { key: 1, d: 'M12 20h9' }),
                    h('path', { key: 2, d: 'M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z' }),
                  ])),
                  h('button', {
                    className: 'dm-ib' + (it.pinned ? ' on' : ''), key: 'p',
                    title: it.pinned ? t('card.unpin') : t('card.pin'),
                    onClick: function () { call('update', { id: it.id, patch: { pinned: !it.pinned } }).then(refresh) },
                  }, h(Svg, { size: 13 }, [h('path', { key: 1, d: 'M12 17v5M9 3h6l-1 8 4 3H6l4-3z' })])),
                  h('button', { className: 'dm-ib', key: 'd', title: t('card.del'), onClick: function () { removeItem(it) } },
                    h(Svg, { size: 13 }, [h('path', { key: 1, d: 'M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6' })])),
                ]),
              ])
                })),
              ])
            }))),

        zoom ? h('div', { className: 'dm-view', key: 'view', onClick: function () { setZoom('') } }, h('img', { src: zoom })) : null,

        // 同步结果通知：成功走成功色，失败走失败色
        toast ? h('div', { className: 'dm-toast ' + toast.kind, key: 'toast', role: 'status' }, [
          h(Svg, { key: 'i', size: 15 }, toast.kind === 'ok'
            ? [h('path', { key: 1, d: 'M20 6L9 17l-5-5' })]
            : [h('circle', { key: 1, cx: 12, cy: 12, r: 9 }), h('path', { key: 2, d: 'M12 8v5M12 16.6v.01' })]),
          h('span', { key: 't' }, toast.text),
        ]) : null,

        showCfg ? h('div', {
          className: 'dm-modal', key: 'cfg',
          onClick: function (e) { if (e.target === e.currentTarget) setShowCfg(false) },
        }, h('div', { className: 'dm-dlg' }, [
          h('h3', { key: 't' }, t('cfg.title')),
          h('div', { className: 'sub', key: 's' }, t('cfg.desc')),
          h('div', { className: 'dm-field', key: 'repo' }, [
            h('label', { key: 'l' }, t('cfg.repo')),
            h('input', {
              key: 'i', value: cfgRepo, placeholder: t('cfg.repoPh'),
              onChange: function (e) { setCfgRepo(e.target.value) },
            }),
            h('div', { className: 'help', key: 'h' }, t('cfg.repoHelp')),
          ]),
          h('div', { className: 'dm-field', key: 'token' }, [
            h('label', { key: 'l' }, t('cfg.token')),
            h('input', {
              key: 'i', type: 'password', value: cfgToken, placeholder: 'github_pat_… / ghp_…',
              onChange: function (e) { setCfgToken(e.target.value) },
            }),
            h('div', { className: 'help', key: 'h' }, t('cfg.tokenHelp')),
          ]),
          cfgMsg ? h('div', { className: 'help', key: 'm' }, cfgMsg) : null,
          h('div', { className: 'dm-dlgfoot', key: 'f' }, [
            h('button', { className: 'dm-btn pri', key: 'save', disabled: cfgBusy, onClick: saveCfg }, cfgBusy ? t('btn.saving') : t('cfg.save')),
            h('span', { className: 'dm-spacer', key: 'sp' }),
            h('button', { className: 'dm-btn', key: 'c', onClick: function () { setShowCfg(false) } }, t('cfg.close')),
          ]),
        ])) : null,

        // 知识库保持挂载、用 CSS 显隐，切去备忘再切回来时不丢搜索词/结果/阅读位置。
        h('div', { className: 'dm-kb', key: 'kb' }, h(KbSlot, { mdVer: mdVer })),
      ])
    }

    /* ---------------- 插件 ---------------- */

    function makeBoundary(React, Inner) {
      var Component = React && React.Component
      if (typeof Component !== 'function') return Inner
      function Boundary(props) {
        Component.call(this, props)
        this.state = { err: '' }
      }
      Boundary.prototype = Object.create(Component.prototype)
      Boundary.prototype.constructor = Boundary
      Boundary.prototype.componentDidCatch = function (error) {
        var text = String((error && (error.stack || error.message)) || error)
        try {
          window.__KB_SIDEBAR_ERR = text
        } catch (ignored) {
          /* 无 window 时忽略 */
        }
        this.setState({ err: String((error && error.message) || error) })
      }
      Boundary.prototype.render = function () {
        if (this.state.err) {
          return h('div', { className: 'kbs-err', style: { margin: '12px' } }, '随身书柜面板出错：' + this.state.err)
        }
        return h(Inner, this.props)
      }
      return Boundary
    }

    function KbTitle() {
      return h('span', null, '随身书柜')
    }

    /* 右栏 tab 用：MemoPanel 依赖 props.t（locale 由 main slot 注入），
       右栏 slot 不注入 locale，这里补一个最小 t（有 ctx.locale 就用，没有就回退中文 DICT）。 */
    function makeSlotT(locale) {
      if (locale && typeof locale.bind === 'function') {
        try { return makeT(locale.bind(NS)) } catch (ignored) { /* 落到回退 */ }
      }
      return function (key, vars) {
        var text = (DICT.zh && DICT.zh[key]) || key
        if (vars) {
          Object.keys(vars).forEach(function (k) {
            text = String(text).replace(new RegExp('\\{' + k + '\\}', 'g'), String(vars[k]))
          })
        }
        return text
      }
    }

    function MemoSlot(props) {
      var merged = Object.assign({}, props || {}, { t: props && props.t ? props.t : makeSlotT(null) })
      return h(MemoPanel, merged)
    }

    var KbSlot = makeBoundary(React, KbPanel)

    function apply(ctx) {
      ctx.effect(function () { return ctx.locale.register(NS, DICT) }, 'dsh-memo: dictionaries')
      var tSlot = makeT(ctx.locale.bind(NS))

      var styleEl = document.createElement('style')
      styleEl.setAttribute('data-dsh-memo', '')
      styleEl.textContent = CSS
      document.head.appendChild(styleEl)
      ctx.effect(function () { return function () { styleEl.remove() } }, 'dsh-memo: styles')

      ctx.slots.inject('main', function () {
        return ctx.slots.register({ name: 'main', key: PANEL_ID, locale: NS }, MemoPanel)
      })
      ctx.slots.inject('sidebar.panellist', function () {
        return ctx.slots.register({
          name: 'sidebar.panellist',
          id: PANEL_ID,
          order: 20,
          locale: NS,
          label: function () { return tSlot('panel') },
        }, MemoIcon)
      })

      /* 知识库：右侧栏「+」菜单里的独立入口，正文与标题都指向本包内的 KbSlot / KbTitle。 */
      try {
        ctx.inject(['sidebarRightTabs'], function (c) {
          if (!c || !c.sidebarRightTabs || typeof c.sidebarRightTabs.register !== 'function') return
          var keep = []
          try {
            keep.push(c.sidebarRightTabs.register({
              id: KB_TAB_ID,
              kind: KB_TAB_KIND,
              title: function () { return '随身书柜' },
              guide: [{
                id: 'kb-search',
                order: 20,
                title: function () { return '随身书柜' },
                description: function () {
                  return '按概念/题目/年份搜随身书柜：结果直接跳到命中的那一段，可按「背诵本 / 真题 / 教材」筛选'
                },
              }],
            }))
            keep.push(c.slots.inject('sidebar.right.pane.tab', function () {
              return c.slots.register({ name: 'sidebar.right.pane.tab', key: KB_TAB_ID }, MemoSlot)
            }))
            keep.push(c.slots.inject('sidebar.right.pane.tab.title', function () {
              return c.slots.register({ name: 'sidebar.right.pane.tab.title', key: KB_TAB_ID }, KbTitle)
            }))
          } catch (error) {
            try { window.__KB_SIDEBAR_ERR = String((error && error.message) || error) } catch (ignored) { /* 无 window */ }
          }
          ctx.effect(function () {
            return function () {
              while (keep.length) {
                try { keep.pop()() } catch (ignored) { /* 释放失败不影响页面 */ }
              }
            }
          }, 'dsh-memo: kb tab')
        })
      } catch (error) {
        try { window.__KB_SIDEBAR_ERR = String((error && error.message) || error) } catch (ignored) { /* 无 window */ }
      }
    }

    exports.apply = apply
    exports.inject = ['slots', 'locale']
    exports.KB_TAB_ID = KB_TAB_ID
    exports.__test = {
      noteMatch: noteMatch,
      docSortKey: docSortKey,
      docCompare: docCompare,
      KbPanel: KbPanel,
      MemoPanel: MemoPanel,
      kbCall: kbCall,
      kbPost: kbPost,
      fetchAllDocs: fetchAllDocs,
      fetchFullDoc: fetchFullDoc,
      stripFrontmatter: stripFrontmatter,
      queryTerms: queryTerms,
      markHtml: markHtml,
      markHtmlWithCount: markHtmlWithCount,
      highlightActiveMark: highlightActiveMark,
      countTermHits: countTermHits,
      buildDocViewModel: buildDocViewModel,
      uniqueSearchDocs: uniqueSearchDocs,
      tidy: tidy,
      blocksOf: blocksOf,
      parseDocBlocks: parseDocBlocks,
      outlineOf: outlineOf,
      findFocus: findFocus,
      latexToText: latexToText,
      latexPre: latexPre,
      richText: richText,
      renderMarkdown: renderMarkdown,
    }
    return module.exports
  },
  })
} catch (error) {
  var memoRegisterMessage = String((error && error.message) || error)
  if (!/duplicate factory registration/.test(memoRegisterMessage)) throw error
}
