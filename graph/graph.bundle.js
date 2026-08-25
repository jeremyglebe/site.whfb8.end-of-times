var gs=Object.create;var ur=Object.defineProperty;var ps=Object.getOwnPropertyDescriptor;var vs=Object.getOwnPropertyNames;var ms=Object.getPrototypeOf,bs=Object.prototype.hasOwnProperty;var cr=(n,a)=>()=>{try{return a||n((a={exports:{}}).exports,a),a.exports}catch(t){throw a=0,t}};var ys=(n,a,t,e)=>{if(a&&typeof a=="object"||typeof a=="function")for(let r of vs(a))!bs.call(n,r)&&r!==t&&ur(n,r,{get:()=>a[r],enumerable:!(e=ps(a,r))||e.enumerable});return n};var Pe=(n,a,t)=>(t=n!=null?gs(ms(n)):{},ys(a||!n||!n.__esModule?ur(t,"default",{value:n,enumerable:!0}):t,n));var qe=cr((fh,aa)=>{"use strict";var st=typeof Reflect=="object"?Reflect:null,hr=st&&typeof st.apply=="function"?st.apply:function(a,t,e){return Function.prototype.apply.call(a,t,e)},nn;st&&typeof st.ownKeys=="function"?nn=st.ownKeys:Object.getOwnPropertySymbols?nn=function(a){return Object.getOwnPropertyNames(a).concat(Object.getOwnPropertySymbols(a))}:nn=function(a){return Object.getOwnPropertyNames(a)};function xs(n){console&&console.warn&&console.warn(n)}var gr=Number.isNaN||function(a){return a!==a};function ee(){ee.init.call(this)}aa.exports=ee;aa.exports.once=Es;ee.EventEmitter=ee;ee.prototype._events=void 0;ee.prototype._eventsCount=0;ee.prototype._maxListeners=void 0;var fr=10;function an(n){if(typeof n!="function")throw new TypeError('The "listener" argument must be of type Function. Received type '+typeof n)}Object.defineProperty(ee,"defaultMaxListeners",{enumerable:!0,get:function(){return fr},set:function(n){if(typeof n!="number"||n<0||gr(n))throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received '+n+".");fr=n}});ee.init=function(){(this._events===void 0||this._events===Object.getPrototypeOf(this)._events)&&(this._events=Object.create(null),this._eventsCount=0),this._maxListeners=this._maxListeners||void 0};ee.prototype.setMaxListeners=function(a){if(typeof a!="number"||a<0||gr(a))throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received '+a+".");return this._maxListeners=a,this};function pr(n){return n._maxListeners===void 0?ee.defaultMaxListeners:n._maxListeners}ee.prototype.getMaxListeners=function(){return pr(this)};ee.prototype.emit=function(a){for(var t=[],e=1;e<arguments.length;e++)t.push(arguments[e]);var r=a==="error",i=this._events;if(i!==void 0)r=r&&i.error===void 0;else if(!r)return!1;if(r){var o;if(t.length>0&&(o=t[0]),o instanceof Error)throw o;var s=new Error("Unhandled error."+(o?" ("+o.message+")":""));throw s.context=o,s}var l=i[a];if(l===void 0)return!1;if(typeof l=="function")hr(l,this,t);else for(var d=l.length,u=xr(l,d),e=0;e<d;++e)hr(u[e],this,t);return!0};function vr(n,a,t,e){var r,i,o;if(an(t),i=n._events,i===void 0?(i=n._events=Object.create(null),n._eventsCount=0):(i.newListener!==void 0&&(n.emit("newListener",a,t.listener?t.listener:t),i=n._events),o=i[a]),o===void 0)o=i[a]=t,++n._eventsCount;else if(typeof o=="function"?o=i[a]=e?[t,o]:[o,t]:e?o.unshift(t):o.push(t),r=pr(n),r>0&&o.length>r&&!o.warned){o.warned=!0;var s=new Error("Possible EventEmitter memory leak detected. "+o.length+" "+String(a)+" listeners added. Use emitter.setMaxListeners() to increase limit");s.name="MaxListenersExceededWarning",s.emitter=n,s.type=a,s.count=o.length,xs(s)}return n}ee.prototype.addListener=function(a,t){return vr(this,a,t,!1)};ee.prototype.on=ee.prototype.addListener;ee.prototype.prependListener=function(a,t){return vr(this,a,t,!0)};function _s(){if(!this.fired)return this.target.removeListener(this.type,this.wrapFn),this.fired=!0,arguments.length===0?this.listener.call(this.target):this.listener.apply(this.target,arguments)}function mr(n,a,t){var e={fired:!1,wrapFn:void 0,target:n,type:a,listener:t},r=_s.bind(e);return r.listener=t,e.wrapFn=r,r}ee.prototype.once=function(a,t){return an(t),this.on(a,mr(this,a,t)),this};ee.prototype.prependOnceListener=function(a,t){return an(t),this.prependListener(a,mr(this,a,t)),this};ee.prototype.removeListener=function(a,t){var e,r,i,o,s;if(an(t),r=this._events,r===void 0)return this;if(e=r[a],e===void 0)return this;if(e===t||e.listener===t)--this._eventsCount===0?this._events=Object.create(null):(delete r[a],r.removeListener&&this.emit("removeListener",a,e.listener||t));else if(typeof e!="function"){for(i=-1,o=e.length-1;o>=0;o--)if(e[o]===t||e[o].listener===t){s=e[o].listener,i=o;break}if(i<0)return this;i===0?e.shift():Ts(e,i),e.length===1&&(r[a]=e[0]),r.removeListener!==void 0&&this.emit("removeListener",a,s||t)}return this};ee.prototype.off=ee.prototype.removeListener;ee.prototype.removeAllListeners=function(a){var t,e,r;if(e=this._events,e===void 0)return this;if(e.removeListener===void 0)return arguments.length===0?(this._events=Object.create(null),this._eventsCount=0):e[a]!==void 0&&(--this._eventsCount===0?this._events=Object.create(null):delete e[a]),this;if(arguments.length===0){var i=Object.keys(e),o;for(r=0;r<i.length;++r)o=i[r],o!=="removeListener"&&this.removeAllListeners(o);return this.removeAllListeners("removeListener"),this._events=Object.create(null),this._eventsCount=0,this}if(t=e[a],typeof t=="function")this.removeListener(a,t);else if(t!==void 0)for(r=t.length-1;r>=0;r--)this.removeListener(a,t[r]);return this};function br(n,a,t){var e=n._events;if(e===void 0)return[];var r=e[a];return r===void 0?[]:typeof r=="function"?t?[r.listener||r]:[r]:t?Ss(r):xr(r,r.length)}ee.prototype.listeners=function(a){return br(this,a,!0)};ee.prototype.rawListeners=function(a){return br(this,a,!1)};ee.listenerCount=function(n,a){return typeof n.listenerCount=="function"?n.listenerCount(a):yr.call(n,a)};ee.prototype.listenerCount=yr;function yr(n){var a=this._events;if(a!==void 0){var t=a[n];if(typeof t=="function")return 1;if(t!==void 0)return t.length}return 0}ee.prototype.eventNames=function(){return this._eventsCount>0?nn(this._events):[]};function xr(n,a){for(var t=new Array(a),e=0;e<a;++e)t[e]=n[e];return t}function Ts(n,a){for(;a+1<n.length;a++)n[a]=n[a+1];n.pop()}function Ss(n){for(var a=new Array(n.length),t=0;t<a.length;++t)a[t]=n[t].listener||n[t];return a}function Es(n,a){return new Promise(function(t,e){function r(o){n.removeListener(a,i),e(o)}function i(){typeof n.removeListener=="function"&&n.removeListener("error",r),t([].slice.call(arguments))}_r(n,a,i,{once:!0}),a!=="error"&&As(n,r,{once:!0})})}function As(n,a,t){typeof n.on=="function"&&_r(n,"error",a,t)}function _r(n,a,t,e){if(typeof n.on=="function")e.once?n.once(a,t):n.on(a,t);else if(typeof n.addEventListener=="function")n.addEventListener(a,function r(i){e.once&&n.removeEventListener(a,r),t(i)});else throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type '+typeof n)}});var Rn=cr((Dh,li)=>{li.exports=function(a){return a!==null&&typeof a=="object"&&typeof a.addUndirectedEdgeWithKey=="function"&&typeof a.dropNode=="function"&&typeof a.multi=="boolean"}});var Ar=Pe(qe(),1);function Rs(){let n=arguments[0];for(let a=1,t=arguments.length;a<t;a++)if(arguments[a])for(let e in arguments[a])n[e]=arguments[a][e];return n}var oe=Rs;typeof Object.assign=="function"&&(oe=Object.assign);function xe(n,a,t,e){let r=n._nodes.get(a),i=null;return r&&(e==="mixed"?i=r.out&&r.out[t]||r.undirected&&r.undirected[t]:e==="directed"?i=r.out&&r.out[t]:i=r.undirected&&r.undirected[t]),i}function le(n){return typeof n=="object"&&n!==null}function Rr(n){let a;for(a in n)return!1;return!0}function ye(n,a,t){Object.defineProperty(n,a,{enumerable:!1,configurable:!1,writable:!0,value:t})}function Ee(n,a,t){let e={enumerable:!0,configurable:!0};typeof t=="function"?e.get=t:(e.value=t,e.writable=!1),Object.defineProperty(n,a,e)}function Tr(n){return!(!le(n)||n.attributes&&!Array.isArray(n.attributes))}function Ds(){let n=Math.floor(Math.random()*256)&255;return()=>n++}function Fe(){let n=arguments,a=null,t=-1;return{[Symbol.iterator](){return this},next(){let e=null;do{if(a===null){if(t++,t>=n.length)return{done:!0};a=n[t][Symbol.iterator]()}if(e=a.next(),e.done){a=null;continue}break}while(!0);return e}}}function dt(){return{[Symbol.iterator](){return this},next(){return{done:!0}}}}var Ft=class extends Error{constructor(a){super(),this.name="GraphError",this.message=a}},H=class n extends Ft{constructor(a){super(a),this.name="InvalidArgumentsGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,n.prototype.constructor)}},B=class n extends Ft{constructor(a){super(a),this.name="NotFoundGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,n.prototype.constructor)}},$=class n extends Ft{constructor(a){super(a),this.name="UsageGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,n.prototype.constructor)}};function Dr(n,a){this.key=n,this.attributes=a,this.clear()}Dr.prototype.clear=function(){this.inDegree=0,this.outDegree=0,this.undirectedDegree=0,this.undirectedLoops=0,this.directedLoops=0,this.in={},this.out={},this.undirected={}};function wr(n,a){this.key=n,this.attributes=a,this.clear()}wr.prototype.clear=function(){this.inDegree=0,this.outDegree=0,this.directedLoops=0,this.in={},this.out={}};function Lr(n,a){this.key=n,this.attributes=a,this.clear()}Lr.prototype.clear=function(){this.undirectedDegree=0,this.undirectedLoops=0,this.undirected={}};function ut(n,a,t,e,r){this.key=a,this.attributes=r,this.undirected=n,this.source=t,this.target=e}ut.prototype.attach=function(){let n="out",a="in";this.undirected&&(n=a="undirected");let t=this.source.key,e=this.target.key;this.source[n][e]=this,!(this.undirected&&t===e)&&(this.target[a][t]=this)};ut.prototype.attachMulti=function(){let n="out",a="in",t=this.source.key,e=this.target.key;this.undirected&&(n=a="undirected");let r=this.source[n],i=r[e];if(typeof i>"u"){r[e]=this,this.undirected&&t===e||(this.target[a][t]=this);return}i.previous=this,this.next=i,r[e]=this,this.target[a][t]=this};ut.prototype.detach=function(){let n=this.source.key,a=this.target.key,t="out",e="in";this.undirected&&(t=e="undirected"),delete this.source[t][a],delete this.target[e][n]};ut.prototype.detachMulti=function(){let n=this.source.key,a=this.target.key,t="out",e="in";this.undirected&&(t=e="undirected"),this.previous===void 0?this.next===void 0?(delete this.source[t][a],delete this.target[e][n]):(this.next.previous=void 0,this.source[t][a]=this.next,this.target[e][n]=this.next):(this.previous.next=this.next,this.next!==void 0&&(this.next.previous=this.previous))};var Cr=0,kr=1,ws=2,Pr=3;function Ie(n,a,t,e,r,i,o){let s,l,d,u;if(e=""+e,t===Cr){if(s=n._nodes.get(e),!s)throw new B(`Graph.${a}: could not find the "${e}" node in the graph.`);d=r,u=i}else if(t===Pr){if(r=""+r,l=n._edges.get(r),!l)throw new B(`Graph.${a}: could not find the "${r}" edge in the graph.`);let c=l.source.key,h=l.target.key;if(e===c)s=l.target;else if(e===h)s=l.source;else throw new B(`Graph.${a}: the "${e}" node is not attached to the "${r}" edge (${c}, ${h}).`);d=i,u=o}else{if(l=n._edges.get(e),!l)throw new B(`Graph.${a}: could not find the "${e}" edge in the graph.`);t===kr?s=l.source:s=l.target,d=r,u=i}return[s,d,u]}function Ls(n,a,t){n.prototype[a]=function(e,r,i){let[o,s]=Ie(this,a,t,e,r,i);return o.attributes[s]}}function Cs(n,a,t){n.prototype[a]=function(e,r){let[i]=Ie(this,a,t,e,r);return i.attributes}}function ks(n,a,t){n.prototype[a]=function(e,r,i){let[o,s]=Ie(this,a,t,e,r,i);return o.attributes.hasOwnProperty(s)}}function Ps(n,a,t){n.prototype[a]=function(e,r,i,o){let[s,l,d]=Ie(this,a,t,e,r,i,o);return s.attributes[l]=d,this.emit("nodeAttributesUpdated",{key:s.key,type:"set",attributes:s.attributes,name:l}),this}}function Fs(n,a,t){n.prototype[a]=function(e,r,i,o){let[s,l,d]=Ie(this,a,t,e,r,i,o);if(typeof d!="function")throw new H(`Graph.${a}: updater should be a function.`);let u=s.attributes,c=d(u[l]);return u[l]=c,this.emit("nodeAttributesUpdated",{key:s.key,type:"set",attributes:s.attributes,name:l}),this}}function Is(n,a,t){n.prototype[a]=function(e,r,i){let[o,s]=Ie(this,a,t,e,r,i);return delete o.attributes[s],this.emit("nodeAttributesUpdated",{key:o.key,type:"remove",attributes:o.attributes,name:s}),this}}function Ns(n,a,t){n.prototype[a]=function(e,r,i){let[o,s]=Ie(this,a,t,e,r,i);if(!le(s))throw new H(`Graph.${a}: provided attributes are not a plain object.`);return o.attributes=s,this.emit("nodeAttributesUpdated",{key:o.key,type:"replace",attributes:o.attributes}),this}}function zs(n,a,t){n.prototype[a]=function(e,r,i){let[o,s]=Ie(this,a,t,e,r,i);if(!le(s))throw new H(`Graph.${a}: provided attributes are not a plain object.`);return oe(o.attributes,s),this.emit("nodeAttributesUpdated",{key:o.key,type:"merge",attributes:o.attributes,data:s}),this}}function Ms(n,a,t){n.prototype[a]=function(e,r,i){let[o,s]=Ie(this,a,t,e,r,i);if(typeof s!="function")throw new H(`Graph.${a}: provided updater is not a function.`);return o.attributes=s(o.attributes),this.emit("nodeAttributesUpdated",{key:o.key,type:"update",attributes:o.attributes}),this}}var Gs=[{name:n=>`get${n}Attribute`,attacher:Ls},{name:n=>`get${n}Attributes`,attacher:Cs},{name:n=>`has${n}Attribute`,attacher:ks},{name:n=>`set${n}Attribute`,attacher:Ps},{name:n=>`update${n}Attribute`,attacher:Fs},{name:n=>`remove${n}Attribute`,attacher:Is},{name:n=>`replace${n}Attributes`,attacher:Ns},{name:n=>`merge${n}Attributes`,attacher:zs},{name:n=>`update${n}Attributes`,attacher:Ms}];function Os(n){Gs.forEach(function({name:a,attacher:t}){t(n,a("Node"),Cr),t(n,a("Source"),kr),t(n,a("Target"),ws),t(n,a("Opposite"),Pr)})}function Bs(n,a,t){n.prototype[a]=function(e,r){let i;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new $(`Graph.${a}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new $(`Graph.${a}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+e,s=""+r;if(r=arguments[2],i=xe(this,o,s,t),!i)throw new B(`Graph.${a}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new $(`Graph.${a}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(e=""+e,i=this._edges.get(e),!i)throw new B(`Graph.${a}: could not find the "${e}" edge in the graph.`)}return i.attributes[r]}}function Ws(n,a,t){n.prototype[a]=function(e){let r;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new $(`Graph.${a}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>1){if(this.multi)throw new $(`Graph.${a}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let i=""+e,o=""+arguments[1];if(r=xe(this,i,o,t),!r)throw new B(`Graph.${a}: could not find an edge for the given path ("${i}" - "${o}").`)}else{if(t!=="mixed")throw new $(`Graph.${a}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(e=""+e,r=this._edges.get(e),!r)throw new B(`Graph.${a}: could not find the "${e}" edge in the graph.`)}return r.attributes}}function Us(n,a,t){n.prototype[a]=function(e,r){let i;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new $(`Graph.${a}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new $(`Graph.${a}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+e,s=""+r;if(r=arguments[2],i=xe(this,o,s,t),!i)throw new B(`Graph.${a}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new $(`Graph.${a}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(e=""+e,i=this._edges.get(e),!i)throw new B(`Graph.${a}: could not find the "${e}" edge in the graph.`)}return i.attributes.hasOwnProperty(r)}}function Hs(n,a,t){n.prototype[a]=function(e,r,i){let o;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new $(`Graph.${a}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>3){if(this.multi)throw new $(`Graph.${a}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let s=""+e,l=""+r;if(r=arguments[2],i=arguments[3],o=xe(this,s,l,t),!o)throw new B(`Graph.${a}: could not find an edge for the given path ("${s}" - "${l}").`)}else{if(t!=="mixed")throw new $(`Graph.${a}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(e=""+e,o=this._edges.get(e),!o)throw new B(`Graph.${a}: could not find the "${e}" edge in the graph.`)}return o.attributes[r]=i,this.emit("edgeAttributesUpdated",{key:o.key,type:"set",attributes:o.attributes,name:r}),this}}function $s(n,a,t){n.prototype[a]=function(e,r,i){let o;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new $(`Graph.${a}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>3){if(this.multi)throw new $(`Graph.${a}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let s=""+e,l=""+r;if(r=arguments[2],i=arguments[3],o=xe(this,s,l,t),!o)throw new B(`Graph.${a}: could not find an edge for the given path ("${s}" - "${l}").`)}else{if(t!=="mixed")throw new $(`Graph.${a}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(e=""+e,o=this._edges.get(e),!o)throw new B(`Graph.${a}: could not find the "${e}" edge in the graph.`)}if(typeof i!="function")throw new H(`Graph.${a}: updater should be a function.`);return o.attributes[r]=i(o.attributes[r]),this.emit("edgeAttributesUpdated",{key:o.key,type:"set",attributes:o.attributes,name:r}),this}}function Vs(n,a,t){n.prototype[a]=function(e,r){let i;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new $(`Graph.${a}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new $(`Graph.${a}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+e,s=""+r;if(r=arguments[2],i=xe(this,o,s,t),!i)throw new B(`Graph.${a}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new $(`Graph.${a}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(e=""+e,i=this._edges.get(e),!i)throw new B(`Graph.${a}: could not find the "${e}" edge in the graph.`)}return delete i.attributes[r],this.emit("edgeAttributesUpdated",{key:i.key,type:"remove",attributes:i.attributes,name:r}),this}}function qs(n,a,t){n.prototype[a]=function(e,r){let i;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new $(`Graph.${a}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new $(`Graph.${a}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+e,s=""+r;if(r=arguments[2],i=xe(this,o,s,t),!i)throw new B(`Graph.${a}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new $(`Graph.${a}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(e=""+e,i=this._edges.get(e),!i)throw new B(`Graph.${a}: could not find the "${e}" edge in the graph.`)}if(!le(r))throw new H(`Graph.${a}: provided attributes are not a plain object.`);return i.attributes=r,this.emit("edgeAttributesUpdated",{key:i.key,type:"replace",attributes:i.attributes}),this}}function js(n,a,t){n.prototype[a]=function(e,r){let i;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new $(`Graph.${a}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new $(`Graph.${a}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+e,s=""+r;if(r=arguments[2],i=xe(this,o,s,t),!i)throw new B(`Graph.${a}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new $(`Graph.${a}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(e=""+e,i=this._edges.get(e),!i)throw new B(`Graph.${a}: could not find the "${e}" edge in the graph.`)}if(!le(r))throw new H(`Graph.${a}: provided attributes are not a plain object.`);return oe(i.attributes,r),this.emit("edgeAttributesUpdated",{key:i.key,type:"merge",attributes:i.attributes,data:r}),this}}function Xs(n,a,t){n.prototype[a]=function(e,r){let i;if(this.type!=="mixed"&&t!=="mixed"&&t!==this.type)throw new $(`Graph.${a}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new $(`Graph.${a}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+e,s=""+r;if(r=arguments[2],i=xe(this,o,s,t),!i)throw new B(`Graph.${a}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(t!=="mixed")throw new $(`Graph.${a}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(e=""+e,i=this._edges.get(e),!i)throw new B(`Graph.${a}: could not find the "${e}" edge in the graph.`)}if(typeof r!="function")throw new H(`Graph.${a}: provided updater is not a function.`);return i.attributes=r(i.attributes),this.emit("edgeAttributesUpdated",{key:i.key,type:"update",attributes:i.attributes}),this}}var Ks=[{name:n=>`get${n}Attribute`,attacher:Bs},{name:n=>`get${n}Attributes`,attacher:Ws},{name:n=>`has${n}Attribute`,attacher:Us},{name:n=>`set${n}Attribute`,attacher:Hs},{name:n=>`update${n}Attribute`,attacher:$s},{name:n=>`remove${n}Attribute`,attacher:Vs},{name:n=>`replace${n}Attributes`,attacher:qs},{name:n=>`merge${n}Attributes`,attacher:js},{name:n=>`update${n}Attributes`,attacher:Xs}];function Ys(n){Ks.forEach(function({name:a,attacher:t}){t(n,a("Edge"),"mixed"),t(n,a("DirectedEdge"),"directed"),t(n,a("UndirectedEdge"),"undirected")})}var Zs=[{name:"edges",type:"mixed"},{name:"inEdges",type:"directed",direction:"in"},{name:"outEdges",type:"directed",direction:"out"},{name:"inboundEdges",type:"mixed",direction:"in"},{name:"outboundEdges",type:"mixed",direction:"out"},{name:"directedEdges",type:"directed"},{name:"undirectedEdges",type:"undirected"}];function Qs(n,a,t,e){let r=!1;for(let i in a){if(i===e)continue;let o=a[i];if(r=t(o.key,o.attributes,o.source.key,o.target.key,o.source.attributes,o.target.attributes,o.undirected),n&&r)return o.key}}function Js(n,a,t,e){let r,i,o,s=!1;for(let l in a)if(l!==e){r=a[l];do{if(i=r.source,o=r.target,s=t(r.key,r.attributes,i.key,o.key,i.attributes,o.attributes,r.undirected),n&&s)return r.key;r=r.next}while(r!==void 0)}}function ra(n,a){let t=Object.keys(n),e=t.length,r,i=0;return{[Symbol.iterator](){return this},next(){do if(r)r=r.next;else{if(i>=e)return{done:!0};let o=t[i++];if(o===a){r=void 0;continue}r=n[o]}while(!r);return{done:!1,value:{edge:r.key,attributes:r.attributes,source:r.source.key,target:r.target.key,sourceAttributes:r.source.attributes,targetAttributes:r.target.attributes,undirected:r.undirected}}}}}function el(n,a,t,e){let r=a[t];if(!r)return;let i=r.source,o=r.target;if(e(r.key,r.attributes,i.key,o.key,i.attributes,o.attributes,r.undirected)&&n)return r.key}function tl(n,a,t,e){let r=a[t];if(!r)return;let i=!1;do{if(i=e(r.key,r.attributes,r.source.key,r.target.key,r.source.attributes,r.target.attributes,r.undirected),n&&i)return r.key;r=r.next}while(r!==void 0)}function ia(n,a){let t=n[a];if(t.next!==void 0)return{[Symbol.iterator](){return this},next(){if(!t)return{done:!0};let r={edge:t.key,attributes:t.attributes,source:t.source.key,target:t.target.key,sourceAttributes:t.source.attributes,targetAttributes:t.target.attributes,undirected:t.undirected};return t=t.next,{done:!1,value:r}}};let e=!1;return{[Symbol.iterator](){return this},next(){return e===!0?{done:!0}:(e=!0,{done:!1,value:{edge:t.key,attributes:t.attributes,source:t.source.key,target:t.target.key,sourceAttributes:t.source.attributes,targetAttributes:t.target.attributes,undirected:t.undirected}})}}}function nl(n,a){if(n.size===0)return[];if(a==="mixed"||a===n.type)return Array.from(n._edges.keys());let t=a==="undirected"?n.undirectedSize:n.directedSize,e=new Array(t),r=a==="undirected",i=n._edges.values(),o=0,s,l;for(;s=i.next(),s.done!==!0;)l=s.value,l.undirected===r&&(e[o++]=l.key);return e}function Fr(n,a,t,e){if(a.size===0)return;let r=t!=="mixed"&&t!==a.type,i=t==="undirected",o,s,l=!1,d=a._edges.values();for(;o=d.next(),o.done!==!0;){if(s=o.value,r&&s.undirected!==i)continue;let{key:u,attributes:c,source:h,target:v}=s;if(l=e(u,c,h.key,v.key,h.attributes,v.attributes,s.undirected),n&&l)return u}}function al(n,a){if(n.size===0)return dt();let t=a!=="mixed"&&a!==n.type,e=a==="undirected",r=n._edges.values();return{[Symbol.iterator](){return this},next(){let i,o;for(;;){if(i=r.next(),i.done)return i;if(o=i.value,!(t&&o.undirected!==e))break}return{value:{edge:o.key,attributes:o.attributes,source:o.source.key,target:o.target.key,sourceAttributes:o.source.attributes,targetAttributes:o.target.attributes,undirected:o.undirected},done:!1}}}}function oa(n,a,t,e,r,i){let o=a?Js:Qs,s;if(t!=="undirected"&&(e!=="out"&&(s=o(n,r.in,i),n&&s)||e!=="in"&&(s=o(n,r.out,i,e?void 0:r.key),n&&s))||t!=="directed"&&(s=o(n,r.undirected,i),n&&s))return s}function rl(n,a,t,e){let r=[];return oa(!1,n,a,t,e,function(i){r.push(i)}),r}function il(n,a,t){let e=dt();return n!=="undirected"&&(a!=="out"&&typeof t.in<"u"&&(e=Fe(e,ra(t.in))),a!=="in"&&typeof t.out<"u"&&(e=Fe(e,ra(t.out,a?void 0:t.key)))),n!=="directed"&&typeof t.undirected<"u"&&(e=Fe(e,ra(t.undirected))),e}function sa(n,a,t,e,r,i,o){let s=t?tl:el,l;if(a!=="undirected"&&(typeof r.in<"u"&&e!=="out"&&(l=s(n,r.in,i,o),n&&l)||typeof r.out<"u"&&e!=="in"&&(e||r.key!==i)&&(l=s(n,r.out,i,o),n&&l))||a!=="directed"&&typeof r.undirected<"u"&&(l=s(n,r.undirected,i,o),n&&l))return l}function ol(n,a,t,e,r){let i=[];return sa(!1,n,a,t,e,r,function(o){i.push(o)}),i}function sl(n,a,t,e){let r=dt();return n!=="undirected"&&(typeof t.in<"u"&&a!=="out"&&e in t.in&&(r=Fe(r,ia(t.in,e))),typeof t.out<"u"&&a!=="in"&&e in t.out&&(a||t.key!==e)&&(r=Fe(r,ia(t.out,e)))),n!=="directed"&&typeof t.undirected<"u"&&e in t.undirected&&(r=Fe(r,ia(t.undirected,e))),r}function ll(n,a){let{name:t,type:e,direction:r}=a;n.prototype[t]=function(i,o){if(e!=="mixed"&&this.type!=="mixed"&&e!==this.type)return[];if(!arguments.length)return nl(this,e);if(arguments.length===1){i=""+i;let s=this._nodes.get(i);if(typeof s>"u")throw new B(`Graph.${t}: could not find the "${i}" node in the graph.`);return rl(this.multi,e==="mixed"?this.type:e,r,s)}if(arguments.length===2){i=""+i,o=""+o;let s=this._nodes.get(i);if(!s)throw new B(`Graph.${t}:  could not find the "${i}" source node in the graph.`);if(!this._nodes.has(o))throw new B(`Graph.${t}:  could not find the "${o}" target node in the graph.`);return ol(e,this.multi,r,s,o)}throw new H(`Graph.${t}: too many arguments (expecting 0, 1 or 2 and got ${arguments.length}).`)}}function dl(n,a){let{name:t,type:e,direction:r}=a,i="forEach"+t[0].toUpperCase()+t.slice(1,-1);n.prototype[i]=function(d,u,c){if(!(e!=="mixed"&&this.type!=="mixed"&&e!==this.type)){if(arguments.length===1)return c=d,Fr(!1,this,e,c);if(arguments.length===2){d=""+d,c=u;let h=this._nodes.get(d);if(typeof h>"u")throw new B(`Graph.${i}: could not find the "${d}" node in the graph.`);return oa(!1,this.multi,e==="mixed"?this.type:e,r,h,c)}if(arguments.length===3){d=""+d,u=""+u;let h=this._nodes.get(d);if(!h)throw new B(`Graph.${i}:  could not find the "${d}" source node in the graph.`);if(!this._nodes.has(u))throw new B(`Graph.${i}:  could not find the "${u}" target node in the graph.`);return sa(!1,e,this.multi,r,h,u,c)}throw new H(`Graph.${i}: too many arguments (expecting 1, 2 or 3 and got ${arguments.length}).`)}};let o="map"+t[0].toUpperCase()+t.slice(1);n.prototype[o]=function(){let d=Array.prototype.slice.call(arguments),u=d.pop(),c;if(d.length===0){let h=0;e!=="directed"&&(h+=this.undirectedSize),e!=="undirected"&&(h+=this.directedSize),c=new Array(h);let v=0;d.push((p,b,m,f,g,y,x)=>{c[v++]=u(p,b,m,f,g,y,x)})}else c=[],d.push((h,v,p,b,m,f,g)=>{c.push(u(h,v,p,b,m,f,g))});return this[i].apply(this,d),c};let s="filter"+t[0].toUpperCase()+t.slice(1);n.prototype[s]=function(){let d=Array.prototype.slice.call(arguments),u=d.pop(),c=[];return d.push((h,v,p,b,m,f,g)=>{u(h,v,p,b,m,f,g)&&c.push(h)}),this[i].apply(this,d),c};let l="reduce"+t[0].toUpperCase()+t.slice(1);n.prototype[l]=function(){let d=Array.prototype.slice.call(arguments);if(d.length<2||d.length>4)throw new H(`Graph.${l}: invalid number of arguments (expecting 2, 3 or 4 and got ${d.length}).`);if(typeof d[d.length-1]=="function"&&typeof d[d.length-2]!="function")throw new H(`Graph.${l}: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.`);let u,c;d.length===2?(u=d[0],c=d[1],d=[]):d.length===3?(u=d[1],c=d[2],d=[d[0]]):d.length===4&&(u=d[2],c=d[3],d=[d[0],d[1]]);let h=c;return d.push((v,p,b,m,f,g,y)=>{h=u(h,v,p,b,m,f,g,y)}),this[i].apply(this,d),h}}function ul(n,a){let{name:t,type:e,direction:r}=a,i="find"+t[0].toUpperCase()+t.slice(1,-1);n.prototype[i]=function(l,d,u){if(e!=="mixed"&&this.type!=="mixed"&&e!==this.type)return!1;if(arguments.length===1)return u=l,Fr(!0,this,e,u);if(arguments.length===2){l=""+l,u=d;let c=this._nodes.get(l);if(typeof c>"u")throw new B(`Graph.${i}: could not find the "${l}" node in the graph.`);return oa(!0,this.multi,e==="mixed"?this.type:e,r,c,u)}if(arguments.length===3){l=""+l,d=""+d;let c=this._nodes.get(l);if(!c)throw new B(`Graph.${i}:  could not find the "${l}" source node in the graph.`);if(!this._nodes.has(d))throw new B(`Graph.${i}:  could not find the "${d}" target node in the graph.`);return sa(!0,e,this.multi,r,c,d,u)}throw new H(`Graph.${i}: too many arguments (expecting 1, 2 or 3 and got ${arguments.length}).`)};let o="some"+t[0].toUpperCase()+t.slice(1,-1);n.prototype[o]=function(){let l=Array.prototype.slice.call(arguments),d=l.pop();return l.push((c,h,v,p,b,m,f)=>d(c,h,v,p,b,m,f)),!!this[i].apply(this,l)};let s="every"+t[0].toUpperCase()+t.slice(1,-1);n.prototype[s]=function(){let l=Array.prototype.slice.call(arguments),d=l.pop();return l.push((c,h,v,p,b,m,f)=>!d(c,h,v,p,b,m,f)),!this[i].apply(this,l)}}function cl(n,a){let{name:t,type:e,direction:r}=a,i=t.slice(0,-1)+"Entries";n.prototype[i]=function(o,s){if(e!=="mixed"&&this.type!=="mixed"&&e!==this.type)return dt();if(!arguments.length)return al(this,e);if(arguments.length===1){o=""+o;let l=this._nodes.get(o);if(!l)throw new B(`Graph.${i}: could not find the "${o}" node in the graph.`);return il(e,r,l)}if(arguments.length===2){o=""+o,s=""+s;let l=this._nodes.get(o);if(!l)throw new B(`Graph.${i}:  could not find the "${o}" source node in the graph.`);if(!this._nodes.has(s))throw new B(`Graph.${i}:  could not find the "${s}" target node in the graph.`);return sl(e,r,l,s)}throw new H(`Graph.${i}: too many arguments (expecting 0, 1 or 2 and got ${arguments.length}).`)}}function hl(n){Zs.forEach(a=>{ll(n,a),dl(n,a),ul(n,a),cl(n,a)})}var fl=[{name:"neighbors",type:"mixed"},{name:"inNeighbors",type:"directed",direction:"in"},{name:"outNeighbors",type:"directed",direction:"out"},{name:"inboundNeighbors",type:"mixed",direction:"in"},{name:"outboundNeighbors",type:"mixed",direction:"out"},{name:"directedNeighbors",type:"directed"},{name:"undirectedNeighbors",type:"undirected"}];function cn(){this.A=null,this.B=null}cn.prototype.wrap=function(n){this.A===null?this.A=n:this.B===null&&(this.B=n)};cn.prototype.has=function(n){return this.A!==null&&n in this.A||this.B!==null&&n in this.B};function kt(n,a,t,e,r){for(let i in e){let o=e[i],s=o.source,l=o.target,d=s===t?l:s;if(a&&a.has(d.key))continue;let u=r(d.key,d.attributes);if(n&&u)return d.key}}function la(n,a,t,e,r){if(a!=="mixed"){if(a==="undirected")return kt(n,null,e,e.undirected,r);if(typeof t=="string")return kt(n,null,e,e[t],r)}let i=new cn,o;if(a!=="undirected"){if(t!=="out"){if(o=kt(n,null,e,e.in,r),n&&o)return o;i.wrap(e.in)}if(t!=="in"){if(o=kt(n,i,e,e.out,r),n&&o)return o;i.wrap(e.out)}}if(a!=="directed"&&(o=kt(n,i,e,e.undirected,r),n&&o))return o}function gl(n,a,t){if(n!=="mixed"){if(n==="undirected")return Object.keys(t.undirected);if(typeof a=="string")return Object.keys(t[a])}let e=[];return la(!1,n,a,t,function(r){e.push(r)}),e}function Pt(n,a,t){let e=Object.keys(t),r=e.length,i=0;return{[Symbol.iterator](){return this},next(){let o=null;do{if(i>=r)return n&&n.wrap(t),{done:!0};let s=t[e[i++]],l=s.source,d=s.target;if(o=l===a?d:l,n&&n.has(o.key)){o=null;continue}}while(o===null);return{done:!1,value:{neighbor:o.key,attributes:o.attributes}}}}}function pl(n,a,t){if(n!=="mixed"){if(n==="undirected")return Pt(null,t,t.undirected);if(typeof a=="string")return Pt(null,t,t[a])}let e=dt(),r=new cn;return n!=="undirected"&&(a!=="out"&&(e=Fe(e,Pt(r,t,t.in))),a!=="in"&&(e=Fe(e,Pt(r,t,t.out)))),n!=="directed"&&(e=Fe(e,Pt(r,t,t.undirected))),e}function vl(n,a){let{name:t,type:e,direction:r}=a;n.prototype[t]=function(i){if(e!=="mixed"&&this.type!=="mixed"&&e!==this.type)return[];i=""+i;let o=this._nodes.get(i);if(typeof o>"u")throw new B(`Graph.${t}: could not find the "${i}" node in the graph.`);return gl(e==="mixed"?this.type:e,r,o)}}function ml(n,a){let{name:t,type:e,direction:r}=a,i="forEach"+t[0].toUpperCase()+t.slice(1,-1);n.prototype[i]=function(d,u){if(e!=="mixed"&&this.type!=="mixed"&&e!==this.type)return;d=""+d;let c=this._nodes.get(d);if(typeof c>"u")throw new B(`Graph.${i}: could not find the "${d}" node in the graph.`);la(!1,e==="mixed"?this.type:e,r,c,u)};let o="map"+t[0].toUpperCase()+t.slice(1);n.prototype[o]=function(d,u){let c=[];return this[i](d,(h,v)=>{c.push(u(h,v))}),c};let s="filter"+t[0].toUpperCase()+t.slice(1);n.prototype[s]=function(d,u){let c=[];return this[i](d,(h,v)=>{u(h,v)&&c.push(h)}),c};let l="reduce"+t[0].toUpperCase()+t.slice(1);n.prototype[l]=function(d,u,c){if(arguments.length<3)throw new H(`Graph.${l}: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.`);let h=c;return this[i](d,(v,p)=>{h=u(h,v,p)}),h}}function bl(n,a){let{name:t,type:e,direction:r}=a,i=t[0].toUpperCase()+t.slice(1,-1),o="find"+i;n.prototype[o]=function(d,u){if(e!=="mixed"&&this.type!=="mixed"&&e!==this.type)return;d=""+d;let c=this._nodes.get(d);if(typeof c>"u")throw new B(`Graph.${o}: could not find the "${d}" node in the graph.`);return la(!0,e==="mixed"?this.type:e,r,c,u)};let s="some"+i;n.prototype[s]=function(d,u){return!!this[o](d,u)};let l="every"+i;n.prototype[l]=function(d,u){return!this[o](d,(h,v)=>!u(h,v))}}function yl(n,a){let{name:t,type:e,direction:r}=a,i=t.slice(0,-1)+"Entries";n.prototype[i]=function(o){if(e!=="mixed"&&this.type!=="mixed"&&e!==this.type)return dt();o=""+o;let s=this._nodes.get(o);if(typeof s>"u")throw new B(`Graph.${i}: could not find the "${o}" node in the graph.`);return pl(e==="mixed"?this.type:e,r,s)}}function xl(n){fl.forEach(a=>{vl(n,a),ml(n,a),bl(n,a),yl(n,a)})}function rn(n,a,t,e,r){let i=e._nodes.values(),o=e.type,s,l,d,u,c,h,v;for(;s=i.next(),s.done!==!0;){let p=!1;if(l=s.value,o!=="undirected"){u=l.out;for(d in u){c=u[d];do{if(h=c.target,p=!0,v=r(l.key,h.key,l.attributes,h.attributes,c.key,c.attributes,c.undirected),n&&v)return c;c=c.next}while(c)}}if(o!=="directed"){u=l.undirected;for(d in u)if(!(a&&l.key>d)){c=u[d];do{if(h=c.target,h.key!==d&&(h=c.source),p=!0,v=r(l.key,h.key,l.attributes,h.attributes,c.key,c.attributes,c.undirected),n&&v)return c;c=c.next}while(c)}}if(t&&!p&&(v=r(l.key,null,l.attributes,null,null,null,null),n&&v))return null}}function _l(n,a){let t={key:n};return Rr(a.attributes)||(t.attributes=oe({},a.attributes)),t}function Tl(n,a,t){let e={key:a,source:t.source.key,target:t.target.key};return Rr(t.attributes)||(e.attributes=oe({},t.attributes)),n==="mixed"&&t.undirected&&(e.undirected=!0),e}function Sl(n){if(!le(n))throw new H('Graph.import: invalid serialized node. A serialized node should be a plain object with at least a "key" property.');if(!("key"in n))throw new H("Graph.import: serialized node is missing its key.");if("attributes"in n&&(!le(n.attributes)||n.attributes===null))throw new H("Graph.import: invalid attributes. Attributes should be a plain object, null or omitted.")}function El(n){if(!le(n))throw new H('Graph.import: invalid serialized edge. A serialized edge should be a plain object with at least a "source" & "target" property.');if(!("source"in n))throw new H("Graph.import: serialized edge is missing its source.");if(!("target"in n))throw new H("Graph.import: serialized edge is missing its target.");if("attributes"in n&&(!le(n.attributes)||n.attributes===null))throw new H("Graph.import: invalid attributes. Attributes should be a plain object, null or omitted.");if("undirected"in n&&typeof n.undirected!="boolean")throw new H("Graph.import: invalid undirectedness information. Undirected should be boolean or omitted.")}var Al=Ds(),Rl=new Set(["directed","undirected","mixed"]),Sr=new Set(["domain","_events","_eventsCount","_maxListeners"]),Dl=[{name:n=>`${n}Edge`,generateKey:!0},{name:n=>`${n}DirectedEdge`,generateKey:!0,type:"directed"},{name:n=>`${n}UndirectedEdge`,generateKey:!0,type:"undirected"},{name:n=>`${n}EdgeWithKey`},{name:n=>`${n}DirectedEdgeWithKey`,type:"directed"},{name:n=>`${n}UndirectedEdgeWithKey`,type:"undirected"}],wl={allowSelfLoops:!0,multi:!1,type:"mixed"};function Ll(n,a,t){if(t&&!le(t))throw new H(`Graph.addNode: invalid attributes. Expecting an object but got "${t}"`);if(a=""+a,t=t||{},n._nodes.has(a))throw new $(`Graph.addNode: the "${a}" node already exist in the graph.`);let e=new n.NodeDataClass(a,t);return n._nodes.set(a,e),n.emit("nodeAdded",{key:a,attributes:t}),e}function Er(n,a,t){let e=new n.NodeDataClass(a,t);return n._nodes.set(a,e),n.emit("nodeAdded",{key:a,attributes:t}),e}function Ir(n,a,t,e,r,i,o,s){if(!e&&n.type==="undirected")throw new $(`Graph.${a}: you cannot add a directed edge to an undirected graph. Use the #.addEdge or #.addUndirectedEdge instead.`);if(e&&n.type==="directed")throw new $(`Graph.${a}: you cannot add an undirected edge to a directed graph. Use the #.addEdge or #.addDirectedEdge instead.`);if(s&&!le(s))throw new H(`Graph.${a}: invalid attributes. Expecting an object but got "${s}"`);if(i=""+i,o=""+o,s=s||{},!n.allowSelfLoops&&i===o)throw new $(`Graph.${a}: source & target are the same ("${i}"), thus creating a loop explicitly forbidden by this graph 'allowSelfLoops' option set to false.`);let l=n._nodes.get(i),d=n._nodes.get(o);if(!l)throw new B(`Graph.${a}: source node "${i}" not found.`);if(!d)throw new B(`Graph.${a}: target node "${o}" not found.`);let u={key:null,undirected:e,source:i,target:o,attributes:s};if(t)r=n._edgeKeyGenerator();else if(r=""+r,n._edges.has(r))throw new $(`Graph.${a}: the "${r}" edge already exists in the graph.`);if(!n.multi&&(e?typeof l.undirected[o]<"u":typeof l.out[o]<"u"))throw new $(`Graph.${a}: an edge linking "${i}" to "${o}" already exists. If you really want to add multiple edges linking those nodes, you should create a multi graph by using the 'multi' option.`);let c=new ut(e,r,l,d,s);n._edges.set(r,c);let h=i===o;return e?(l.undirectedDegree++,d.undirectedDegree++,h&&(l.undirectedLoops++,n._undirectedSelfLoopCount++)):(l.outDegree++,d.inDegree++,h&&(l.directedLoops++,n._directedSelfLoopCount++)),n.multi?c.attachMulti():c.attach(),e?n._undirectedSize++:n._directedSize++,u.key=r,n.emit("edgeAdded",u),r}function Cl(n,a,t,e,r,i,o,s,l){if(!e&&n.type==="undirected")throw new $(`Graph.${a}: you cannot merge/update a directed edge to an undirected graph. Use the #.mergeEdge/#.updateEdge or #.addUndirectedEdge instead.`);if(e&&n.type==="directed")throw new $(`Graph.${a}: you cannot merge/update an undirected edge to a directed graph. Use the #.mergeEdge/#.updateEdge or #.addDirectedEdge instead.`);if(s){if(l){if(typeof s!="function")throw new H(`Graph.${a}: invalid updater function. Expecting a function but got "${s}"`)}else if(!le(s))throw new H(`Graph.${a}: invalid attributes. Expecting an object but got "${s}"`)}i=""+i,o=""+o;let d;if(l&&(d=s,s=void 0),!n.allowSelfLoops&&i===o)throw new $(`Graph.${a}: source & target are the same ("${i}"), thus creating a loop explicitly forbidden by this graph 'allowSelfLoops' option set to false.`);let u=n._nodes.get(i),c=n._nodes.get(o),h,v;if(!t&&(h=n._edges.get(r),h)){if((h.source.key!==i||h.target.key!==o)&&(!e||h.source.key!==o||h.target.key!==i))throw new $(`Graph.${a}: inconsistency detected when attempting to merge the "${r}" edge with "${i}" source & "${o}" target vs. ("${h.source.key}", "${h.target.key}").`);v=h}if(!v&&!n.multi&&u&&(v=e?u.undirected[o]:u.out[o]),v){let g=[v.key,!1,!1,!1];if(l?!d:!s)return g;if(l){let y=v.attributes;v.attributes=d(y),n.emit("edgeAttributesUpdated",{type:"replace",key:v.key,attributes:v.attributes})}else oe(v.attributes,s),n.emit("edgeAttributesUpdated",{type:"merge",key:v.key,attributes:v.attributes,data:s});return g}s=s||{},l&&d&&(s=d(s));let p={key:null,undirected:e,source:i,target:o,attributes:s};if(t)r=n._edgeKeyGenerator();else if(r=""+r,n._edges.has(r))throw new $(`Graph.${a}: the "${r}" edge already exists in the graph.`);let b=!1,m=!1;u||(u=Er(n,i,{}),b=!0,i===o&&(c=u,m=!0)),c||(c=Er(n,o,{}),m=!0),h=new ut(e,r,u,c,s),n._edges.set(r,h);let f=i===o;return e?(u.undirectedDegree++,c.undirectedDegree++,f&&(u.undirectedLoops++,n._undirectedSelfLoopCount++)):(u.outDegree++,c.inDegree++,f&&(u.directedLoops++,n._directedSelfLoopCount++)),n.multi?h.attachMulti():h.attach(),e?n._undirectedSize++:n._directedSize++,p.key=r,n.emit("edgeAdded",p),[r,!0,b,m]}function lt(n,a){n._edges.delete(a.key);let{source:t,target:e,attributes:r}=a,i=a.undirected,o=t===e;i?(t.undirectedDegree--,e.undirectedDegree--,o&&(t.undirectedLoops--,n._undirectedSelfLoopCount--)):(t.outDegree--,e.inDegree--,o&&(t.directedLoops--,n._directedSelfLoopCount--)),n.multi?a.detachMulti():a.detach(),i?n._undirectedSize--:n._directedSize--,n.emit("edgeDropped",{key:a.key,attributes:r,source:t.key,target:e.key,undirected:i})}var te=class n extends Ar.EventEmitter{constructor(a){if(super(),a=oe({},wl,a),typeof a.multi!="boolean")throw new H(`Graph.constructor: invalid 'multi' option. Expecting a boolean but got "${a.multi}".`);if(!Rl.has(a.type))throw new H(`Graph.constructor: invalid 'type' option. Should be one of "mixed", "directed" or "undirected" but got "${a.type}".`);if(typeof a.allowSelfLoops!="boolean")throw new H(`Graph.constructor: invalid 'allowSelfLoops' option. Expecting a boolean but got "${a.allowSelfLoops}".`);let t=a.type==="mixed"?Dr:a.type==="directed"?wr:Lr;ye(this,"NodeDataClass",t);let e="geid_"+Al()+"_",r=0,i=()=>{let o;do o=e+r++;while(this._edges.has(o));return o};ye(this,"_attributes",{}),ye(this,"_nodes",new Map),ye(this,"_edges",new Map),ye(this,"_directedSize",0),ye(this,"_undirectedSize",0),ye(this,"_directedSelfLoopCount",0),ye(this,"_undirectedSelfLoopCount",0),ye(this,"_edgeKeyGenerator",i),ye(this,"_options",a),Sr.forEach(o=>ye(this,o,this[o])),Ee(this,"order",()=>this._nodes.size),Ee(this,"size",()=>this._edges.size),Ee(this,"directedSize",()=>this._directedSize),Ee(this,"undirectedSize",()=>this._undirectedSize),Ee(this,"selfLoopCount",()=>this._directedSelfLoopCount+this._undirectedSelfLoopCount),Ee(this,"directedSelfLoopCount",()=>this._directedSelfLoopCount),Ee(this,"undirectedSelfLoopCount",()=>this._undirectedSelfLoopCount),Ee(this,"multi",this._options.multi),Ee(this,"type",this._options.type),Ee(this,"allowSelfLoops",this._options.allowSelfLoops),Ee(this,"implementation",()=>"graphology")}_resetInstanceCounters(){this._directedSize=0,this._undirectedSize=0,this._directedSelfLoopCount=0,this._undirectedSelfLoopCount=0}hasNode(a){return this._nodes.has(""+a)}hasDirectedEdge(a,t){if(this.type==="undirected")return!1;if(arguments.length===1){let e=""+a,r=this._edges.get(e);return!!r&&!r.undirected}else if(arguments.length===2){a=""+a,t=""+t;let e=this._nodes.get(a);return e?e.out.hasOwnProperty(t):!1}throw new H(`Graph.hasDirectedEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}hasUndirectedEdge(a,t){if(this.type==="directed")return!1;if(arguments.length===1){let e=""+a,r=this._edges.get(e);return!!r&&r.undirected}else if(arguments.length===2){a=""+a,t=""+t;let e=this._nodes.get(a);return e?e.undirected.hasOwnProperty(t):!1}throw new H(`Graph.hasDirectedEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}hasEdge(a,t){if(arguments.length===1){let e=""+a;return this._edges.has(e)}else if(arguments.length===2){a=""+a,t=""+t;let e=this._nodes.get(a);return e?typeof e.out<"u"&&e.out.hasOwnProperty(t)||typeof e.undirected<"u"&&e.undirected.hasOwnProperty(t):!1}throw new H(`Graph.hasEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}directedEdge(a,t){if(this.type==="undirected")return;if(a=""+a,t=""+t,this.multi)throw new $("Graph.directedEdge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.directedEdges instead.");let e=this._nodes.get(a);if(!e)throw new B(`Graph.directedEdge: could not find the "${a}" source node in the graph.`);if(!this._nodes.has(t))throw new B(`Graph.directedEdge: could not find the "${t}" target node in the graph.`);let r=e.out&&e.out[t]||void 0;if(r)return r.key}undirectedEdge(a,t){if(this.type==="directed")return;if(a=""+a,t=""+t,this.multi)throw new $("Graph.undirectedEdge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.undirectedEdges instead.");let e=this._nodes.get(a);if(!e)throw new B(`Graph.undirectedEdge: could not find the "${a}" source node in the graph.`);if(!this._nodes.has(t))throw new B(`Graph.undirectedEdge: could not find the "${t}" target node in the graph.`);let r=e.undirected&&e.undirected[t]||void 0;if(r)return r.key}edge(a,t){if(this.multi)throw new $("Graph.edge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.edges instead.");a=""+a,t=""+t;let e=this._nodes.get(a);if(!e)throw new B(`Graph.edge: could not find the "${a}" source node in the graph.`);if(!this._nodes.has(t))throw new B(`Graph.edge: could not find the "${t}" target node in the graph.`);let r=e.out&&e.out[t]||e.undirected&&e.undirected[t]||void 0;if(r)return r.key}areDirectedNeighbors(a,t){a=""+a,t=""+t;let e=this._nodes.get(a);if(!e)throw new B(`Graph.areDirectedNeighbors: could not find the "${a}" node in the graph.`);return this.type==="undirected"?!1:t in e.in||t in e.out}areOutNeighbors(a,t){a=""+a,t=""+t;let e=this._nodes.get(a);if(!e)throw new B(`Graph.areOutNeighbors: could not find the "${a}" node in the graph.`);return this.type==="undirected"?!1:t in e.out}areInNeighbors(a,t){a=""+a,t=""+t;let e=this._nodes.get(a);if(!e)throw new B(`Graph.areInNeighbors: could not find the "${a}" node in the graph.`);return this.type==="undirected"?!1:t in e.in}areUndirectedNeighbors(a,t){a=""+a,t=""+t;let e=this._nodes.get(a);if(!e)throw new B(`Graph.areUndirectedNeighbors: could not find the "${a}" node in the graph.`);return this.type==="directed"?!1:t in e.undirected}areNeighbors(a,t){a=""+a,t=""+t;let e=this._nodes.get(a);if(!e)throw new B(`Graph.areNeighbors: could not find the "${a}" node in the graph.`);return this.type!=="undirected"&&(t in e.in||t in e.out)||this.type!=="directed"&&t in e.undirected}areInboundNeighbors(a,t){a=""+a,t=""+t;let e=this._nodes.get(a);if(!e)throw new B(`Graph.areInboundNeighbors: could not find the "${a}" node in the graph.`);return this.type!=="undirected"&&t in e.in||this.type!=="directed"&&t in e.undirected}areOutboundNeighbors(a,t){a=""+a,t=""+t;let e=this._nodes.get(a);if(!e)throw new B(`Graph.areOutboundNeighbors: could not find the "${a}" node in the graph.`);return this.type!=="undirected"&&t in e.out||this.type!=="directed"&&t in e.undirected}inDegree(a){a=""+a;let t=this._nodes.get(a);if(!t)throw new B(`Graph.inDegree: could not find the "${a}" node in the graph.`);return this.type==="undirected"?0:t.inDegree}outDegree(a){a=""+a;let t=this._nodes.get(a);if(!t)throw new B(`Graph.outDegree: could not find the "${a}" node in the graph.`);return this.type==="undirected"?0:t.outDegree}directedDegree(a){a=""+a;let t=this._nodes.get(a);if(!t)throw new B(`Graph.directedDegree: could not find the "${a}" node in the graph.`);return this.type==="undirected"?0:t.inDegree+t.outDegree}undirectedDegree(a){a=""+a;let t=this._nodes.get(a);if(!t)throw new B(`Graph.undirectedDegree: could not find the "${a}" node in the graph.`);return this.type==="directed"?0:t.undirectedDegree}inboundDegree(a){a=""+a;let t=this._nodes.get(a);if(!t)throw new B(`Graph.inboundDegree: could not find the "${a}" node in the graph.`);let e=0;return this.type!=="directed"&&(e+=t.undirectedDegree),this.type!=="undirected"&&(e+=t.inDegree),e}outboundDegree(a){a=""+a;let t=this._nodes.get(a);if(!t)throw new B(`Graph.outboundDegree: could not find the "${a}" node in the graph.`);let e=0;return this.type!=="directed"&&(e+=t.undirectedDegree),this.type!=="undirected"&&(e+=t.outDegree),e}degree(a){a=""+a;let t=this._nodes.get(a);if(!t)throw new B(`Graph.degree: could not find the "${a}" node in the graph.`);let e=0;return this.type!=="directed"&&(e+=t.undirectedDegree),this.type!=="undirected"&&(e+=t.inDegree+t.outDegree),e}inDegreeWithoutSelfLoops(a){a=""+a;let t=this._nodes.get(a);if(!t)throw new B(`Graph.inDegreeWithoutSelfLoops: could not find the "${a}" node in the graph.`);return this.type==="undirected"?0:t.inDegree-t.directedLoops}outDegreeWithoutSelfLoops(a){a=""+a;let t=this._nodes.get(a);if(!t)throw new B(`Graph.outDegreeWithoutSelfLoops: could not find the "${a}" node in the graph.`);return this.type==="undirected"?0:t.outDegree-t.directedLoops}directedDegreeWithoutSelfLoops(a){a=""+a;let t=this._nodes.get(a);if(!t)throw new B(`Graph.directedDegreeWithoutSelfLoops: could not find the "${a}" node in the graph.`);return this.type==="undirected"?0:t.inDegree+t.outDegree-t.directedLoops*2}undirectedDegreeWithoutSelfLoops(a){a=""+a;let t=this._nodes.get(a);if(!t)throw new B(`Graph.undirectedDegreeWithoutSelfLoops: could not find the "${a}" node in the graph.`);return this.type==="directed"?0:t.undirectedDegree-t.undirectedLoops*2}inboundDegreeWithoutSelfLoops(a){a=""+a;let t=this._nodes.get(a);if(!t)throw new B(`Graph.inboundDegreeWithoutSelfLoops: could not find the "${a}" node in the graph.`);let e=0,r=0;return this.type!=="directed"&&(e+=t.undirectedDegree,r+=t.undirectedLoops*2),this.type!=="undirected"&&(e+=t.inDegree,r+=t.directedLoops),e-r}outboundDegreeWithoutSelfLoops(a){a=""+a;let t=this._nodes.get(a);if(!t)throw new B(`Graph.outboundDegreeWithoutSelfLoops: could not find the "${a}" node in the graph.`);let e=0,r=0;return this.type!=="directed"&&(e+=t.undirectedDegree,r+=t.undirectedLoops*2),this.type!=="undirected"&&(e+=t.outDegree,r+=t.directedLoops),e-r}degreeWithoutSelfLoops(a){a=""+a;let t=this._nodes.get(a);if(!t)throw new B(`Graph.degreeWithoutSelfLoops: could not find the "${a}" node in the graph.`);let e=0,r=0;return this.type!=="directed"&&(e+=t.undirectedDegree,r+=t.undirectedLoops*2),this.type!=="undirected"&&(e+=t.inDegree+t.outDegree,r+=t.directedLoops*2),e-r}source(a){a=""+a;let t=this._edges.get(a);if(!t)throw new B(`Graph.source: could not find the "${a}" edge in the graph.`);return t.source.key}target(a){a=""+a;let t=this._edges.get(a);if(!t)throw new B(`Graph.target: could not find the "${a}" edge in the graph.`);return t.target.key}extremities(a){a=""+a;let t=this._edges.get(a);if(!t)throw new B(`Graph.extremities: could not find the "${a}" edge in the graph.`);return[t.source.key,t.target.key]}opposite(a,t){a=""+a,t=""+t;let e=this._edges.get(t);if(!e)throw new B(`Graph.opposite: could not find the "${t}" edge in the graph.`);let r=e.source.key,i=e.target.key;if(a===r)return i;if(a===i)return r;throw new B(`Graph.opposite: the "${a}" node is not attached to the "${t}" edge (${r}, ${i}).`)}hasExtremity(a,t){a=""+a,t=""+t;let e=this._edges.get(a);if(!e)throw new B(`Graph.hasExtremity: could not find the "${a}" edge in the graph.`);return e.source.key===t||e.target.key===t}isUndirected(a){a=""+a;let t=this._edges.get(a);if(!t)throw new B(`Graph.isUndirected: could not find the "${a}" edge in the graph.`);return t.undirected}isDirected(a){a=""+a;let t=this._edges.get(a);if(!t)throw new B(`Graph.isDirected: could not find the "${a}" edge in the graph.`);return!t.undirected}isSelfLoop(a){a=""+a;let t=this._edges.get(a);if(!t)throw new B(`Graph.isSelfLoop: could not find the "${a}" edge in the graph.`);return t.source===t.target}addNode(a,t){return Ll(this,a,t).key}mergeNode(a,t){if(t&&!le(t))throw new H(`Graph.mergeNode: invalid attributes. Expecting an object but got "${t}"`);a=""+a,t=t||{};let e=this._nodes.get(a);return e?(t&&(oe(e.attributes,t),this.emit("nodeAttributesUpdated",{type:"merge",key:a,attributes:e.attributes,data:t})),[a,!1]):(e=new this.NodeDataClass(a,t),this._nodes.set(a,e),this.emit("nodeAdded",{key:a,attributes:t}),[a,!0])}updateNode(a,t){if(t&&typeof t!="function")throw new H(`Graph.updateNode: invalid updater function. Expecting a function but got "${t}"`);a=""+a;let e=this._nodes.get(a);if(e){if(t){let i=e.attributes;e.attributes=t(i),this.emit("nodeAttributesUpdated",{type:"replace",key:a,attributes:e.attributes})}return[a,!1]}let r=t?t({}):{};return e=new this.NodeDataClass(a,r),this._nodes.set(a,e),this.emit("nodeAdded",{key:a,attributes:r}),[a,!0]}dropNode(a){a=""+a;let t=this._nodes.get(a);if(!t)throw new B(`Graph.dropNode: could not find the "${a}" node in the graph.`);let e;if(this.type!=="undirected"){for(let r in t.out){e=t.out[r];do lt(this,e),e=e.next;while(e)}for(let r in t.in){e=t.in[r];do lt(this,e),e=e.next;while(e)}}if(this.type!=="directed")for(let r in t.undirected){e=t.undirected[r];do lt(this,e),e=e.next;while(e)}this._nodes.delete(a),this.emit("nodeDropped",{key:a,attributes:t.attributes})}dropEdge(a){let t;if(arguments.length>1){let e=""+arguments[0],r=""+arguments[1];if(t=xe(this,e,r,this.type),!t)throw new B(`Graph.dropEdge: could not find the "${e}" -> "${r}" edge in the graph.`)}else if(a=""+a,t=this._edges.get(a),!t)throw new B(`Graph.dropEdge: could not find the "${a}" edge in the graph.`);return lt(this,t),this}dropDirectedEdge(a,t){if(arguments.length<2)throw new $("Graph.dropDirectedEdge: it does not make sense to try and drop a directed edge by key. What if the edge with this key is undirected? Use #.dropEdge for this purpose instead.");if(this.multi)throw new $("Graph.dropDirectedEdge: cannot use a {source,target} combo when dropping an edge in a MultiGraph since we cannot infer the one you want to delete as there could be multiple ones.");a=""+a,t=""+t;let e=xe(this,a,t,"directed");if(!e)throw new B(`Graph.dropDirectedEdge: could not find a "${a}" -> "${t}" edge in the graph.`);return lt(this,e),this}dropUndirectedEdge(a,t){if(arguments.length<2)throw new $("Graph.dropUndirectedEdge: it does not make sense to drop a directed edge by key. What if the edge with this key is undirected? Use #.dropEdge for this purpose instead.");if(this.multi)throw new $("Graph.dropUndirectedEdge: cannot use a {source,target} combo when dropping an edge in a MultiGraph since we cannot infer the one you want to delete as there could be multiple ones.");let e=xe(this,a,t,"undirected");if(!e)throw new B(`Graph.dropUndirectedEdge: could not find a "${a}" -> "${t}" edge in the graph.`);return lt(this,e),this}clear(){this._edges.clear(),this._nodes.clear(),this._resetInstanceCounters(),this.emit("cleared")}clearEdges(){let a=this._nodes.values(),t;for(;t=a.next(),t.done!==!0;)t.value.clear();this._edges.clear(),this._resetInstanceCounters(),this.emit("edgesCleared")}getAttribute(a){return this._attributes[a]}getAttributes(){return this._attributes}hasAttribute(a){return this._attributes.hasOwnProperty(a)}setAttribute(a,t){return this._attributes[a]=t,this.emit("attributesUpdated",{type:"set",attributes:this._attributes,name:a}),this}updateAttribute(a,t){if(typeof t!="function")throw new H("Graph.updateAttribute: updater should be a function.");let e=this._attributes[a];return this._attributes[a]=t(e),this.emit("attributesUpdated",{type:"set",attributes:this._attributes,name:a}),this}removeAttribute(a){return delete this._attributes[a],this.emit("attributesUpdated",{type:"remove",attributes:this._attributes,name:a}),this}replaceAttributes(a){if(!le(a))throw new H("Graph.replaceAttributes: provided attributes are not a plain object.");return this._attributes=a,this.emit("attributesUpdated",{type:"replace",attributes:this._attributes}),this}mergeAttributes(a){if(!le(a))throw new H("Graph.mergeAttributes: provided attributes are not a plain object.");return oe(this._attributes,a),this.emit("attributesUpdated",{type:"merge",attributes:this._attributes,data:a}),this}updateAttributes(a){if(typeof a!="function")throw new H("Graph.updateAttributes: provided updater is not a function.");return this._attributes=a(this._attributes),this.emit("attributesUpdated",{type:"update",attributes:this._attributes}),this}updateEachNodeAttributes(a,t){if(typeof a!="function")throw new H("Graph.updateEachNodeAttributes: expecting an updater function.");if(t&&!Tr(t))throw new H("Graph.updateEachNodeAttributes: invalid hints. Expecting an object having the following shape: {attributes?: [string]}");let e=this._nodes.values(),r,i;for(;r=e.next(),r.done!==!0;)i=r.value,i.attributes=a(i.key,i.attributes);this.emit("eachNodeAttributesUpdated",{hints:t||null})}updateEachEdgeAttributes(a,t){if(typeof a!="function")throw new H("Graph.updateEachEdgeAttributes: expecting an updater function.");if(t&&!Tr(t))throw new H("Graph.updateEachEdgeAttributes: invalid hints. Expecting an object having the following shape: {attributes?: [string]}");let e=this._edges.values(),r,i,o,s;for(;r=e.next(),r.done!==!0;)i=r.value,o=i.source,s=i.target,i.attributes=a(i.key,i.attributes,o.key,s.key,o.attributes,s.attributes,i.undirected);this.emit("eachEdgeAttributesUpdated",{hints:t||null})}forEachAdjacencyEntry(a){if(typeof a!="function")throw new H("Graph.forEachAdjacencyEntry: expecting a callback.");rn(!1,!1,!1,this,a)}forEachAdjacencyEntryWithOrphans(a){if(typeof a!="function")throw new H("Graph.forEachAdjacencyEntryWithOrphans: expecting a callback.");rn(!1,!1,!0,this,a)}forEachAssymetricAdjacencyEntry(a){if(typeof a!="function")throw new H("Graph.forEachAssymetricAdjacencyEntry: expecting a callback.");rn(!1,!0,!1,this,a)}forEachAssymetricAdjacencyEntryWithOrphans(a){if(typeof a!="function")throw new H("Graph.forEachAssymetricAdjacencyEntryWithOrphans: expecting a callback.");rn(!1,!0,!0,this,a)}nodes(){return Array.from(this._nodes.keys())}forEachNode(a){if(typeof a!="function")throw new H("Graph.forEachNode: expecting a callback.");let t=this._nodes.values(),e,r;for(;e=t.next(),e.done!==!0;)r=e.value,a(r.key,r.attributes)}findNode(a){if(typeof a!="function")throw new H("Graph.findNode: expecting a callback.");let t=this._nodes.values(),e,r;for(;e=t.next(),e.done!==!0;)if(r=e.value,a(r.key,r.attributes))return r.key}mapNodes(a){if(typeof a!="function")throw new H("Graph.mapNode: expecting a callback.");let t=this._nodes.values(),e,r,i=new Array(this.order),o=0;for(;e=t.next(),e.done!==!0;)r=e.value,i[o++]=a(r.key,r.attributes);return i}someNode(a){if(typeof a!="function")throw new H("Graph.someNode: expecting a callback.");let t=this._nodes.values(),e,r;for(;e=t.next(),e.done!==!0;)if(r=e.value,a(r.key,r.attributes))return!0;return!1}everyNode(a){if(typeof a!="function")throw new H("Graph.everyNode: expecting a callback.");let t=this._nodes.values(),e,r;for(;e=t.next(),e.done!==!0;)if(r=e.value,!a(r.key,r.attributes))return!1;return!0}filterNodes(a){if(typeof a!="function")throw new H("Graph.filterNodes: expecting a callback.");let t=this._nodes.values(),e,r,i=[];for(;e=t.next(),e.done!==!0;)r=e.value,a(r.key,r.attributes)&&i.push(r.key);return i}reduceNodes(a,t){if(typeof a!="function")throw new H("Graph.reduceNodes: expecting a callback.");if(arguments.length<2)throw new H("Graph.reduceNodes: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.");let e=t,r=this._nodes.values(),i,o;for(;i=r.next(),i.done!==!0;)o=i.value,e=a(e,o.key,o.attributes);return e}nodeEntries(){let a=this._nodes.values();return{[Symbol.iterator](){return this},next(){let t=a.next();if(t.done)return t;let e=t.value;return{value:{node:e.key,attributes:e.attributes},done:!1}}}}export(){let a=new Array(this._nodes.size),t=0;this._nodes.forEach((r,i)=>{a[t++]=_l(i,r)});let e=new Array(this._edges.size);return t=0,this._edges.forEach((r,i)=>{e[t++]=Tl(this.type,i,r)}),{options:{type:this.type,multi:this.multi,allowSelfLoops:this.allowSelfLoops},attributes:this.getAttributes(),nodes:a,edges:e}}import(a,t=!1){if(a instanceof n)return a.forEachNode((l,d)=>{t?this.mergeNode(l,d):this.addNode(l,d)}),a.forEachEdge((l,d,u,c,h,v,p)=>{t?p?this.mergeUndirectedEdgeWithKey(l,u,c,d):this.mergeDirectedEdgeWithKey(l,u,c,d):p?this.addUndirectedEdgeWithKey(l,u,c,d):this.addDirectedEdgeWithKey(l,u,c,d)}),this;if(!le(a))throw new H("Graph.import: invalid argument. Expecting a serialized graph or, alternatively, a Graph instance.");if(a.attributes){if(!le(a.attributes))throw new H("Graph.import: invalid attributes. Expecting a plain object.");t?this.mergeAttributes(a.attributes):this.replaceAttributes(a.attributes)}let e,r,i,o,s;if(a.nodes){if(i=a.nodes,!Array.isArray(i))throw new H("Graph.import: invalid nodes. Expecting an array.");for(e=0,r=i.length;e<r;e++){o=i[e],Sl(o);let{key:l,attributes:d}=o;t?this.mergeNode(l,d):this.addNode(l,d)}}if(a.edges){let l=!1;if(this.type==="undirected"&&(l=!0),i=a.edges,!Array.isArray(i))throw new H("Graph.import: invalid edges. Expecting an array.");for(e=0,r=i.length;e<r;e++){s=i[e],El(s);let{source:d,target:u,attributes:c,undirected:h=l}=s,v;"key"in s?(v=t?h?this.mergeUndirectedEdgeWithKey:this.mergeDirectedEdgeWithKey:h?this.addUndirectedEdgeWithKey:this.addDirectedEdgeWithKey,v.call(this,s.key,d,u,c)):(v=t?h?this.mergeUndirectedEdge:this.mergeDirectedEdge:h?this.addUndirectedEdge:this.addDirectedEdge,v.call(this,d,u,c))}}return this}nullCopy(a){let t=new n(oe({},this._options,a));return t.replaceAttributes(oe({},this.getAttributes())),t}emptyCopy(a){let t=this.nullCopy(a);return this._nodes.forEach((e,r)=>{let i=oe({},e.attributes);e=new t.NodeDataClass(r,i),t._nodes.set(r,e)}),t}copy(a){if(a=a||{},typeof a.type=="string"&&a.type!==this.type&&a.type!=="mixed")throw new $(`Graph.copy: cannot create an incompatible copy from "${this.type}" type to "${a.type}" because this would mean losing information about the current graph.`);if(typeof a.multi=="boolean"&&a.multi!==this.multi&&a.multi!==!0)throw new $("Graph.copy: cannot create an incompatible copy by downgrading a multi graph to a simple one because this would mean losing information about the current graph.");if(typeof a.allowSelfLoops=="boolean"&&a.allowSelfLoops!==this.allowSelfLoops&&a.allowSelfLoops!==!0)throw new $("Graph.copy: cannot create an incompatible copy from a graph allowing self loops to one that does not because this would mean losing information about the current graph.");let t=this.emptyCopy(a),e=this._edges.values(),r,i;for(;r=e.next(),r.done!==!0;)i=r.value,Ir(t,"copy",!1,i.undirected,i.key,i.source.key,i.target.key,oe({},i.attributes));return t}toJSON(){return this.export()}toString(){return"[object Graph]"}inspect(){let a={};this._nodes.forEach((i,o)=>{a[o]=i.attributes});let t={},e={};this._edges.forEach((i,o)=>{let s=i.undirected?"--":"->",l="",d=i.source.key,u=i.target.key,c;i.undirected&&d>u&&(c=d,d=u,u=c);let h=`(${d})${s}(${u})`;o.startsWith("geid_")?this.multi&&(typeof e[h]>"u"?e[h]=0:e[h]++,l+=`${e[h]}. `):l+=`[${o}]: `,l+=h,t[l]=i.attributes});let r={};for(let i in this)this.hasOwnProperty(i)&&!Sr.has(i)&&typeof this[i]!="function"&&typeof i!="symbol"&&(r[i]=this[i]);return r.attributes=this._attributes,r.nodes=a,r.edges=t,ye(r,"constructor",this.constructor),r}};typeof Symbol<"u"&&(te.prototype[Symbol.for("nodejs.util.inspect.custom")]=te.prototype.inspect);Dl.forEach(n=>{["add","merge","update"].forEach(a=>{let t=n.name(a),e=a==="add"?Ir:Cl;n.generateKey?te.prototype[t]=function(r,i,o){return e(this,t,!0,(n.type||this.type)==="undirected",null,r,i,o,a==="update")}:te.prototype[t]=function(r,i,o,s){return e(this,t,!1,(n.type||this.type)==="undirected",r,i,o,s,a==="update")}})});Os(te);Ys(te);hl(te);xl(te);var on=class extends te{constructor(a){let t=oe({type:"directed"},a);if("multi"in t&&t.multi!==!1)throw new H("DirectedGraph.from: inconsistent indication that the graph should be multi in given options!");if(t.type!=="directed")throw new H('DirectedGraph.from: inconsistent "'+t.type+'" type in given options!');super(t)}},sn=class extends te{constructor(a){let t=oe({type:"undirected"},a);if("multi"in t&&t.multi!==!1)throw new H("UndirectedGraph.from: inconsistent indication that the graph should be multi in given options!");if(t.type!=="undirected")throw new H('UndirectedGraph.from: inconsistent "'+t.type+'" type in given options!');super(t)}},ln=class extends te{constructor(a){let t=oe({multi:!0},a);if("multi"in t&&t.multi!==!0)throw new H("MultiGraph.from: inconsistent indication that the graph should be simple in given options!");super(t)}},dn=class extends te{constructor(a){let t=oe({type:"directed",multi:!0},a);if("multi"in t&&t.multi!==!0)throw new H("MultiDirectedGraph.from: inconsistent indication that the graph should be simple in given options!");if(t.type!=="directed")throw new H('MultiDirectedGraph.from: inconsistent "'+t.type+'" type in given options!');super(t)}},un=class extends te{constructor(a){let t=oe({type:"undirected",multi:!0},a);if("multi"in t&&t.multi!==!0)throw new H("MultiUndirectedGraph.from: inconsistent indication that the graph should be simple in given options!");if(t.type!=="undirected")throw new H('MultiUndirectedGraph.from: inconsistent "'+t.type+'" type in given options!');super(t)}};function ct(n){n.from=function(a,t){let e=oe({},a.options,t),r=new n(e);return r.import(a),r}}ct(te);ct(on);ct(sn);ct(ln);ct(dn);ct(un);te.Graph=te;te.DirectedGraph=on;te.UndirectedGraph=sn;te.MultiGraph=ln;te.MultiDirectedGraph=dn;te.MultiUndirectedGraph=un;te.InvalidArgumentsGraphError=H;te.NotFoundGraphError=B;te.UsageGraphError=$;function fn(n,a){(a==null||a>n.length)&&(a=n.length);for(var t=0,e=Array(a);t<a;t++)e[t]=n[t];return e}function gn(n,a){if(n){if(typeof n=="string")return fn(n,a);var t={}.toString.call(n).slice(8,-1);return t==="Object"&&n.constructor&&(t=n.constructor.name),t==="Map"||t==="Set"?Array.from(n):t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?fn(n,a):void 0}}function kl(n){if(Array.isArray(n))return n}function Pl(n,a){var t=n==null?null:typeof Symbol<"u"&&n[Symbol.iterator]||n["@@iterator"];if(t!=null){var e,r,i,o,s=[],l=!0,d=!1;try{if(i=(t=t.call(n)).next,a===0){if(Object(t)!==t)return;l=!1}else for(;!(l=(e=i.call(t)).done)&&(s.push(e.value),s.length!==a);l=!0);}catch(u){d=!0,r=u}finally{try{if(!l&&t.return!=null&&(o=t.return(),Object(o)!==o))return}finally{if(d)throw r}}return s}}function Fl(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Q(n,a){return kl(n)||Pl(n,a)||gn(n,a)||Fl()}function fe(){return Float32Array.of(1,0,0,0,1,0,0,0,1)}function Nt(n,a,t){return n[0]=a,n[4]=typeof t=="number"?t:a,n}function da(n,a){var t=Math.sin(a),e=Math.cos(a);return n[0]=e,n[1]=t,n[3]=-t,n[4]=e,n}function ua(n,a,t){return n[6]=a,n[7]=t,n}function Ne(n,a){var t=n[0],e=n[1],r=n[2],i=n[3],o=n[4],s=n[5],l=n[6],d=n[7],u=n[8],c=a[0],h=a[1],v=a[2],p=a[3],b=a[4],m=a[5],f=a[6],g=a[7],y=a[8];return n[0]=c*t+h*i+v*l,n[1]=c*e+h*o+v*d,n[2]=c*r+h*s+v*u,n[3]=p*t+b*i+m*l,n[4]=p*e+b*o+m*d,n[5]=p*r+b*s+m*u,n[6]=f*t+g*i+y*l,n[7]=f*e+g*o+y*d,n[8]=f*r+g*s+y*u,n}function pn(n,a){var t=Math.cos(a),e=Math.sin(a);return{x:t*n.x+e*n.y,y:-e*n.x+t*n.y}}function je(n,a){var t=arguments.length>2&&arguments[2]!==void 0?arguments[2]:1,e=n[0],r=n[1],i=n[3],o=n[4],s=n[6],l=n[7],d=a.x,u=a.y;return{x:d*e+u*i+s*t,y:d*r+u*o+l*t}}function Nr(n,a){var t=n.height/n.width,e=a.height/a.width;return t<1&&e>1||t>1&&e<1?1:Math.min(Math.max(e,1/e),Math.max(1/t,t))}function ze(n,a,t,e,r){var i=n.angle,o=n.ratio,s=n.x,l=n.y,d=a.width,u=a.height,c=fe(),h=Math.min(d,u)-2*e,v=Nr(a,t);return r?(Ne(c,ua(fe(),s,l)),Ne(c,Nt(fe(),o)),Ne(c,da(fe(),i)),Ne(c,Nt(fe(),d/h/2/v,u/h/2/v))):(Ne(c,Nt(fe(),2*(h/d)*v,2*(h/u)*v)),Ne(c,da(fe(),-i)),Ne(c,Nt(fe(),1/o)),Ne(c,ua(fe(),-s,-l))),c}function ca(n,a,t){var e=je(n,{x:Math.cos(a.angle),y:Math.sin(a.angle)},0),r=e.x,i=e.y;return 1/Math.sqrt(Math.pow(r,2)+Math.pow(i,2))/t.width}function vn(n,a,t,e,r){var i=Math.floor(a/r*e),o=Math.floor(n.drawingBufferHeight/r-t/r*e);return[i,o]}var ht={black:"#000000",silver:"#C0C0C0",gray:"#808080",grey:"#808080",white:"#FFFFFF",maroon:"#800000",red:"#FF0000",purple:"#800080",fuchsia:"#FF00FF",green:"#008000",lime:"#00FF00",olive:"#808000",yellow:"#FFFF00",navy:"#000080",blue:"#0000FF",teal:"#008080",aqua:"#00FFFF",darkblue:"#00008B",mediumblue:"#0000CD",darkgreen:"#006400",darkcyan:"#008B8B",deepskyblue:"#00BFFF",darkturquoise:"#00CED1",mediumspringgreen:"#00FA9A",springgreen:"#00FF7F",cyan:"#00FFFF",midnightblue:"#191970",dodgerblue:"#1E90FF",lightseagreen:"#20B2AA",forestgreen:"#228B22",seagreen:"#2E8B57",darkslategray:"#2F4F4F",darkslategrey:"#2F4F4F",limegreen:"#32CD32",mediumseagreen:"#3CB371",turquoise:"#40E0D0",royalblue:"#4169E1",steelblue:"#4682B4",darkslateblue:"#483D8B",mediumturquoise:"#48D1CC",indigo:"#4B0082",darkolivegreen:"#556B2F",cadetblue:"#5F9EA0",cornflowerblue:"#6495ED",rebeccapurple:"#663399",mediumaquamarine:"#66CDAA",dimgray:"#696969",dimgrey:"#696969",slateblue:"#6A5ACD",olivedrab:"#6B8E23",slategray:"#708090",slategrey:"#708090",lightslategray:"#778899",lightslategrey:"#778899",mediumslateblue:"#7B68EE",lawngreen:"#7CFC00",chartreuse:"#7FFF00",aquamarine:"#7FFFD4",skyblue:"#87CEEB",lightskyblue:"#87CEFA",blueviolet:"#8A2BE2",darkred:"#8B0000",darkmagenta:"#8B008B",saddlebrown:"#8B4513",darkseagreen:"#8FBC8F",lightgreen:"#90EE90",mediumpurple:"#9370DB",darkviolet:"#9400D3",palegreen:"#98FB98",darkorchid:"#9932CC",yellowgreen:"#9ACD32",sienna:"#A0522D",brown:"#A52A2A",darkgray:"#A9A9A9",darkgrey:"#A9A9A9",lightblue:"#ADD8E6",greenyellow:"#ADFF2F",paleturquoise:"#AFEEEE",lightsteelblue:"#B0C4DE",powderblue:"#B0E0E6",firebrick:"#B22222",darkgoldenrod:"#B8860B",mediumorchid:"#BA55D3",rosybrown:"#BC8F8F",darkkhaki:"#BDB76B",mediumvioletred:"#C71585",indianred:"#CD5C5C",peru:"#CD853F",chocolate:"#D2691E",tan:"#D2B48C",lightgray:"#D3D3D3",lightgrey:"#D3D3D3",thistle:"#D8BFD8",orchid:"#DA70D6",goldenrod:"#DAA520",palevioletred:"#DB7093",crimson:"#DC143C",gainsboro:"#DCDCDC",plum:"#DDA0DD",burlywood:"#DEB887",lightcyan:"#E0FFFF",lavender:"#E6E6FA",darksalmon:"#E9967A",violet:"#EE82EE",palegoldenrod:"#EEE8AA",lightcoral:"#F08080",khaki:"#F0E68C",aliceblue:"#F0F8FF",honeydew:"#F0FFF0",azure:"#F0FFFF",sandybrown:"#F4A460",wheat:"#F5DEB3",beige:"#F5F5DC",whitesmoke:"#F5F5F5",mintcream:"#F5FFFA",ghostwhite:"#F8F8FF",salmon:"#FA8072",antiquewhite:"#FAEBD7",linen:"#FAF0E6",lightgoldenrodyellow:"#FAFAD2",oldlace:"#FDF5E6",magenta:"#FF00FF",deeppink:"#FF1493",orangered:"#FF4500",tomato:"#FF6347",hotpink:"#FF69B4",coral:"#FF7F50",darkorange:"#FF8C00",lightsalmon:"#FFA07A",orange:"#FFA500",lightpink:"#FFB6C1",pink:"#FFC0CB",gold:"#FFD700",peachpuff:"#FFDAB9",navajowhite:"#FFDEAD",moccasin:"#FFE4B5",bisque:"#FFE4C4",mistyrose:"#FFE4E1",blanchedalmond:"#FFEBCD",papayawhip:"#FFEFD5",lavenderblush:"#FFF0F5",seashell:"#FFF5EE",cornsilk:"#FFF8DC",lemonchiffon:"#FFFACD",floralwhite:"#FFFAF0",snow:"#FFFAFA",lightyellow:"#FFFFE0",ivory:"#FFFFF0"},zr=new Int8Array(4),hn=new Int32Array(zr.buffer,0,1),Mr=new Float32Array(zr.buffer,0,1),Il=/^\s*rgba?\s*\(/,Nl=/^\s*rgba?\s*\(\s*([0-9]*)\s*,\s*([0-9]*)\s*,\s*([0-9]*)(?:\s*,\s*(.*)?)?\)\s*$/;function zt(n){var a=0,t=0,e=0,r=1,i=n.toLowerCase();if(i==="transparent")return{r:0,g:0,b:0,a:0};if(i in ht)return zt(ht[i]);if(n[0]==="#")n.length===4?(a=parseInt(n.charAt(1)+n.charAt(1),16),t=parseInt(n.charAt(2)+n.charAt(2),16),e=parseInt(n.charAt(3)+n.charAt(3),16)):(a=parseInt(n.charAt(1)+n.charAt(2),16),t=parseInt(n.charAt(3)+n.charAt(4),16),e=parseInt(n.charAt(5)+n.charAt(6),16)),n.length===9&&(r=parseInt(n.charAt(7)+n.charAt(8),16)/255);else if(Il.test(n)){var o=n.match(Nl);o&&(a=+o[1],t=+o[2],e=+o[3],o[4]&&(r=+o[4]))}return{r:a,g:t,b:e,a:r}}function Mt(n){var a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,t=zt(n),e=t.r,r=t.g,i=t.b,o=t.a;return a?[e/255*o,r/255*o,i/255*o,o]:[e/255,r/255,i/255,o]}var ft={};for(It in ht)ft[It]=ge(ht[It]),ft[ht[It]]=ft[It];var It;function Gr(n,a,t,e,r){return hn[0]=e<<24|t<<16|a<<8|n,r&&(hn[0]=hn[0]&4278190079),Mr[0]}function ge(n){if(n=n.toLowerCase(),typeof ft[n]<"u")return ft[n];var a=zt(n),t=a.r,e=a.g,r=a.b,i=a.a;i=i*255|0;var o=Gr(t,e,r,i,!0);return ft[n]=o,o}function Me(n,a){Mr[0]=ge(n);var t=hn[0];a&&(t=t|16777216);var e=t&255,r=t>>8&255,i=t>>16&255,o=t>>24&255;return[e,r,i,o]}function Xe(n){var a=n>>>8&255,t=n>>>16&255,e=n>>>24&255,r=n&255;return(r<<24|e<<16|t<<8|a)>>>0}function mn(n,a,t,e){return(t<<24|a<<16|n<<8|e)>>>0}function ha(n,a,t,e,r,i){var o=vn(n,t,e,r,i),s=Q(o,2),l=s[0],d=s[1],u=new Uint8Array(4);n.bindFramebuffer(n.FRAMEBUFFER,a),n.readPixels(l,d,1,1,n.RGBA,n.UNSIGNED_BYTE,u);var c=Q(u,4),h=c[0],v=c[1],p=c[2],b=c[3];return[h,v,p,b]}function fa(n){var a=zt(n),t=a.r,e=a.g,r=a.b,i=a.a,o=(t/255).toFixed(6),s=(e/255).toFixed(6),l=(r/255).toFixed(6),d=i.toFixed(6);return"vec4(".concat(o,", ").concat(s,", ").concat(l,", ").concat(d,")")}function M(n,a){var t=typeof Symbol<"u"&&n[Symbol.iterator]||n["@@iterator"];if(!t){if(Array.isArray(n)||(t=gn(n))||a&&n&&typeof n.length=="number"){t&&(n=t);var e=0,r=function(){};return{s:r,n:function(){return e>=n.length?{done:!0}:{done:!1,value:n[e++]}},e:function(l){throw l},f:r}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var i,o=!0,s=!1;return{s:function(){t=t.call(n)},n:function(){var l=t.next();return o=l.done,l},e:function(l){s=!0,i=l},f:function(){try{o||t.return==null||t.return()}finally{if(s)throw i}}}}function zl(n,a){if(typeof n!="object"||!n)return n;var t=n[Symbol.toPrimitive];if(t!==void 0){var e=t.call(n,a||"default");if(typeof e!="object")return e;throw new TypeError("@@toPrimitive must return a primitive value.")}return(a==="string"?String:Number)(n)}function Wr(n){var a=zl(n,"string");return typeof a=="symbol"?a:a+""}function T(n,a,t){return(a=Wr(a))in n?Object.defineProperty(n,a,{value:t,enumerable:!0,configurable:!0,writable:!0}):n[a]=t,n}function Or(n,a){var t=Object.keys(n);if(Object.getOwnPropertySymbols){var e=Object.getOwnPropertySymbols(n);a&&(e=e.filter(function(r){return Object.getOwnPropertyDescriptor(n,r).enumerable})),t.push.apply(t,e)}return t}function O(n){for(var a=1;a<arguments.length;a++){var t=arguments[a]!=null?arguments[a]:{};a%2?Or(Object(t),!0).forEach(function(e){T(n,e,t[e])}):Object.getOwnPropertyDescriptors?Object.defineProperties(n,Object.getOwnPropertyDescriptors(t)):Or(Object(t)).forEach(function(e){Object.defineProperty(n,e,Object.getOwnPropertyDescriptor(t,e))})}return n}function X(n,a){if(!(n instanceof a))throw new TypeError("Cannot call a class as a function")}function Br(n,a){for(var t=0;t<a.length;t++){var e=a[t];e.enumerable=e.enumerable||!1,e.configurable=!0,"value"in e&&(e.writable=!0),Object.defineProperty(n,Wr(e.key),e)}}function K(n,a,t){return a&&Br(n.prototype,a),t&&Br(n,t),Object.defineProperty(n,"prototype",{writable:!1}),n}function Ke(n){return Ke=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(a){return a.__proto__||Object.getPrototypeOf(a)},Ke(n)}function Ur(){try{var n=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch{}return(Ur=function(){return!!n})()}function Ml(n){if(n===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return n}function Gl(n,a){if(a&&(typeof a=="object"||typeof a=="function"))return a;if(a!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return Ml(n)}function ne(n,a,t){return a=Ke(a),Gl(n,Ur()?Reflect.construct(a,t||[],Ke(n).constructor):a.apply(n,t))}function ga(n,a){return ga=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,e){return t.__proto__=e,t},ga(n,a)}function ae(n,a){if(typeof a!="function"&&a!==null)throw new TypeError("Super expression must either be null or a function");n.prototype=Object.create(a&&a.prototype,{constructor:{value:n,writable:!0,configurable:!0}}),Object.defineProperty(n,"prototype",{writable:!1}),a&&ga(n,a)}function Ol(n){if(Array.isArray(n))return fn(n)}function Bl(n){if(typeof Symbol<"u"&&n[Symbol.iterator]!=null||n["@@iterator"]!=null)return Array.from(n)}function Wl(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function V(n){return Ol(n)||Bl(n)||gn(n)||Wl()}function Y(n){"@babel/helpers - typeof";return Y=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(a){return typeof a}:function(a){return a&&typeof Symbol=="function"&&a.constructor===Symbol&&a!==Symbol.prototype?"symbol":typeof a},Y(n)}function De(n){return Y(n)==="object"&&n!==null&&"attribute"in n}function gt(){var n=`
float sdf_circle(vec2 uv, float size) {
  return length(uv) - size;
}
`;return{name:"circle",glsl:n,uniforms:[]}}function pa(n){var a,t=WebGL2RenderingContext,e=t.UNSIGNED_BYTE,r=(a=n?.color)!==null&&a!==void 0?a:{attribute:"color"};if(!De(r)){var i=r,o=`
vec4 layer_fill() {
  return `.concat(fa(i),`;
}
`);return{name:"fill",uniforms:[],attributes:[],glsl:o}}var s=r.attribute,l=`
vec4 layer_fill(vec4 v_fillColor) {
  return v_fillColor;
}
`;return{name:"fill",uniforms:[],attributes:[{name:"fillColor",size:4,type:e,normalized:!0,source:s}],glsl:l}}function va(n,a){if(typeof n=="string"){var t=Mt(n).map(function(d){return d.toFixed(6)}),e=Q(t,4),r=e[0],i=e[1],o=e[2],s=e[3];return{glsl:"vec4(".concat(r,", ").concat(i,", ").concat(o,", ").concat(s,")"),attributes:[],needsNodeColors:!1}}if("node"in n&&n.node)return{glsl:n.node==="source"?"v_sourceColor":"v_targetColor",attributes:[],needsNodeColors:!0};var l=n;return{glsl:"v_".concat(a),attributes:[{name:"a_".concat(a),size:4,type:WebGL2RenderingContext.UNSIGNED_BYTE,normalized:!0,source:l.attribute,defaultValue:l.default}],needsNodeColors:!1}}function we(n){var a=n?.color;if(a===void 0){var t=`
// Plain solid color layer
vec4 layer_plain(EdgeContext ctx) {
  return v_color;
}
`;return{name:"plain",glsl:t,uniforms:[],attributes:[]}}var e=va(a,"plainColor"),r=`
// Plain solid color layer
vec4 layer_plain(EdgeContext ctx) {
  return `.concat(e.glsl,`;
}
`);return{name:"plain",glsl:r,uniforms:[],attributes:e.attributes,needsNodeColors:e.needsNodeColors}}function Gt(){var n=`
// Position at parameter t \u2208 [0, 1]
vec2 path_straight_position(float t, vec2 source, vec2 target) {
  return mix(source, target, t);
}

// Total length of the path (analytical - more efficient than sampling)
float path_straight_length(vec2 source, vec2 target) {
  return length(target - source);
}
`;return{name:"straight",segments:1,minBodyLengthRatio:0,linearParameterization:!0,glsl:n,uniforms:[],attributes:[]}}function Ot(n){var a=n??{},t=a.segments,e=t===void 0?32:t,r=`
const float LOOP_PI = 3.141592653589793;

float loopWorldRadius() {
  float nodeWorldRadius = v_sourceNodeSize * u_correctionRatio / u_sizeRatio;
  return max(v_loopRadius * nodeWorldRadius, 0.001);
}

// Cubic B\xE9zier with P0 = P3 = source.
// Control points extend outward orthogonal to the node surface at exit/entry angles.
vec2 path_loop_position(float t, vec2 source, vec2 target) {
  float R = loopWorldRadius();
  float angle = v_loopAngle + (v_loopFixedOrientation > 0.5 ? u_cameraAngle : 0.0);
  float halfSpread = v_loopSpread * 0.5;

  float exitAngle = angle - halfSpread;
  float entryAngle = angle + halfSpread;

  // Control point distance: at t=0.5 the B\xE9zier reaches 0.75 * cpDist * cos(halfSpread)
  // from source. Solve for cpDist so the loop tip reaches exactly R.
  float cpDist = R / (0.75 * cos(halfSpread));

  vec2 cp1 = source + cpDist * vec2(cos(exitAngle), sin(exitAngle));
  vec2 cp2 = source + cpDist * vec2(cos(entryAngle), sin(entryAngle));

  float u = 1.0 - t;
  vec2 d1 = cp1 - source;
  vec2 d2 = cp2 - source;
  return source + 3.0 * t * u * (u * d1 + t * d2);
}

// Approximate arc length via chord sampling
float path_loop_length(vec2 source, vec2 target) {
  float len = 0.0;
  vec2 prev = path_loop_position(0.0, source, target);
  const int STEPS = 16;
  for (int i = 1; i <= STEPS; i++) {
    float t = float(i) / float(STEPS);
    vec2 cur = path_loop_position(t, source, target);
    len += length(cur - prev);
    prev = cur;
  }
  return len;
}
`;return{name:"loop",segments:e,glsl:r,needsNodeSize:!0,uniforms:[],attributes:[{name:"loopRadius",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopAngle",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopSpread",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopFixedOrientation",size:1,type:WebGL2RenderingContext.FLOAT}],variables:{loopRadius:{type:"number",default:4},loopAngle:{type:"number",default:Math.PI/4},loopSpread:{type:"number",default:80*Math.PI/180},loopFixedOrientation:{type:"number",default:0}},spread:{variable:"loopRadius",compute:function(o){return o+4}}}}var Xr=Pe(qe());function Hr(n){return Y(n)==="object"&&"glsl"in n&&!("attributes"in n)}function $r(n){return Y(n)==="object"&&"glsl"in n&&!("attributes"in n)}var Bt={shapes:[gt()],variables:{},layers:[pa()],label:{},backdrop:{},labelAttachments:{}},pt={paths:[Gt(),Ot()],extremities:[],variables:{},layers:[we()],defaultHead:"none",defaultTail:"none",label:{}},bn=["nodes","topNodes"],yn=["edges","topEdges"],xn=[].concat(yn,bn),Vr={nodes:Bt,edges:pt,depthLayers:V(xn)};var Ul=function(a){return a},Hl=function(a){return a*a},$l=function(a){return a*(2-a)},Vl=function(a){return(a*=2)<1?.5*a*a:-.5*(--a*(a-2)-1)},ql=function(a){return a*a*a},jl=function(a){return--a*a*a+1},Xl=function(a){return(a*=2)<1?.5*a*a*a:.5*((a-=2)*a*a+2)},Kl=function(a){return a===0?0:Math.pow(2,10*(a-1))},Yl=function(a){return a===1?1:1-Math.pow(2,-10*a)},Zl=function(a){return a===0?0:a===1?1:a<.5?Math.pow(2,10*(2*a-1))/2:(2-Math.pow(2,-10*(2*a-1)))/2},ma={linear:Ul,quadraticIn:Hl,quadraticOut:$l,quadraticInOut:Vl,cubicIn:ql,cubicOut:jl,cubicInOut:Xl,exponentialIn:Kl,exponentialOut:Yl,exponentialInOut:Zl};function _n(n){return n?typeof n=="function"?n:ma[n]:ma.linear}function ya(n){return Y(n)==="object"&&n!==null&&"attribute"in n}function Kr(n){return typeof n=="function"}function Yr(n){return Y(n)==="object"&&n!==null&&"when"in n&&typeof n.when=="function"&&"then"in n}function Zr(n){return Y(n)==="object"&&n!==null&&"whenState"in n&&"then"in n}function Qr(n){return Y(n)==="object"&&n!==null&&"whenData"in n&&"then"in n}var Ql={isHovered:!1,isLabelHovered:!1,isHidden:!1,isHighlighted:!1,isDragged:!1},Jl={isHovered:!1,isLabelHovered:!1,isHidden:!1,isHighlighted:!1,parallelIndex:0,parallelCount:1},ed={isIdle:!0,isPanning:!1,isZooming:!1,isDragging:!1,hasHovered:!1,hasHighlighted:!1};function Jr(n){return O(O({},Ql),n)}function ei(n){return O(O({},Jl),n)}function xa(n){return O(O({},ed),n)}var ti={x:{attribute:"x"},y:{attribute:"y"},size:{whenState:"isHovered",then:{attribute:"size",defaultValue:12},else:{attribute:"size",defaultValue:10}},color:{attribute:"color",defaultValue:"#666"},label:{attribute:"label"},visibility:{whenState:"isHidden",then:"hidden",else:"visible"},labelVisibility:{whenState:"isHovered",then:"visible",else:"auto"},backdropVisibility:{whenState:"isHovered",then:"visible",else:"hidden"},backdropColor:"#ffffff",backdropShadowColor:"rgba(0, 0, 0, 0.5)",backdropShadowBlur:12,backdropPadding:6},ni={size:{attribute:"size",defaultValue:1},color:{attribute:"color",defaultValue:"#ccc"},label:{attribute:"label"},visibility:{whenState:"isHidden",then:"hidden",else:"visible"}},Sn={nodes:ti,edges:ni},Wt={nodes:O(O({},ti),{},{depth:{whenState:"isHovered",then:"topNodes",else:"nodes"}}),edges:O(O({},ni),{},{depth:{whenState:["isHighlighted","isHovered"],then:"topEdges",else:"edges"}})};function td(n){return"min"in n||"max"in n||"minValue"in n||"maxValue"in n||"easing"in n}function nd(n){return"dict"in n}function En(n,a){return typeof n=="string"?a[n]===!0:Array.isArray(n)?n.every(function(t){return a[t]===!0}):Y(n)==="object"&&n!==null?Object.entries(n).every(function(t){var e=Q(t,2),r=e[0],i=e[1];return a[r]===i}):!1}function ad(n,a){var t=a[n.attribute];return t===void 0?n.defaultValue:t}function rd(n,a,t){var e,r,i,o,s=a[n.attribute];if(s===void 0)return n.defaultValue;var l=Number(s);if(isNaN(l))return n.defaultValue;if(n.min===void 0&&n.max===void 0)return l;var d=(e=n.minValue)!==null&&e!==void 0?e:l,u=(r=n.maxValue)!==null&&r!==void 0?r:l;if(u===d){var c;return(c=n.min)!==null&&c!==void 0?c:l}var h=(l-d)/(u-d);h=Math.max(0,Math.min(1,h));var v=_n(n.easing);h=v(h);var p=(i=n.min)!==null&&i!==void 0?i:0,b=(o=n.max)!==null&&o!==void 0?o:1;return p+h*(b-p)}function id(n,a){var t=a[n.attribute];if(t===void 0)return n.defaultValue;var e=String(t);return e in n.dict?n.dict[e]:n.defaultValue}function od(n,a,t){return nd(n)?id(n,a):td(n)?rd(n,a):ad(n,a)}function ai(n,a){return typeof n=="string"?!!a[n]:Array.isArray(n)?n.every(function(t){return!!a[t]}):Y(n)==="object"&&n!==null?Object.entries(n).every(function(t){var e=Q(t,2),r=e[0],i=e[1];return a[r]===i}):!1}function Tn(n,a,t,e,r,i){if(n==null)return i;if(Y(n)!=="object"&&typeof n!="function")return n;if(Yr(n)){var o=n.when(a,t,e,r)?n.then:n.else;return o===void 0?i:Tn(o,a,t,e,r,i)}if(Zr(n)){var s=En(n.whenState,t)?n.then:n.else;return s===void 0?i:Tn(s,a,t,e,r,i)}if(Qr(n)){var l=ai(n.whenData,a)?n.then:n.else;return l===void 0?i:Tn(l,a,t,e,r,i)}if(Kr(n)){var d=n(a,t,e,r);return d??i}if(ya(n)){var u=od(n,a);return u??i}return n}function Ae(n){if(n==null)return"static";if(Yr(n))return"graph-state";if(Zr(n)){var a=Ae(n.then),t=n.else!==void 0?Ae(n.else):"static";return _e("item-state",_e(a,t))}if(Qr(n)){var e=Ae(n.then),r=n.else!==void 0?Ae(n.else):"static";return _e(e,r)}return Kr(n)?"graph-state":(ya(n),"static")}function _e(n,a){return n==="graph-state"||a==="graph-state"?"graph-state":n==="item-state"||a==="item-state"?"item-state":"static"}function _a(n){if(!n)return{dependency:"static",xAttribute:null,yAttribute:null};var a=Array.isArray(n)?n:[n],t="static",e=null,r=null,i=M(a),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;if("matchData"in s&&"cases"in s)for(var l=s.cases,d=0,u=Object.values(l);d<u.length;d++)for(var c=u[d],h=0,v=Object.values(c);h<v.length;h++){var p=v[h];t=_e(t,Ae(p))}else if("matchState"in s&&"cases"in s){t=_e(t,"item-state");for(var b=s.cases,m=0,f=Object.values(b);m<f.length;m++)for(var g=f[m],y=0,x=Object.values(g);y<x.length;y++){var _=x[y];t=_e(t,Ae(_))}}else if("when"in s&&"then"in s)t="graph-state";else if("whenState"in s){t=_e(t,"item-state");var S=s.then;if(S&&Y(S)==="object")for(var D=0,E=Object.values(S);D<E.length;D++){var A=E[D];t=_e(t,Ae(A))}var L=s.else;if(L&&Y(L)==="object")for(var P=0,w=Object.values(L);P<w.length;P++){var k=w[P];t=_e(t,Ae(k))}}else if("whenData"in s){var R=s.then;if(R&&Y(R)==="object")for(var F=0,N=Object.values(R);F<N.length;F++){var I=N[F];t=_e(t,Ae(I))}var C=s.else;if(C&&Y(C)==="object")for(var z=0,W=Object.values(C);z<W.length;z++){var U=W[z];t=_e(t,Ae(U))}}else for(var q=0,Z=Object.entries(s);q<Z.length;q++){var j=Q(Z[q],2),ie=j[0],he=j[1];if(!Sa.has(ie)&&(t=_e(t,Ae(he)),(ie==="x"||ie==="y")&&ya(he))){var be=he.attribute;ie==="x"&&!e&&(e=be),ie==="y"&&!r&&(r=be)}}}}catch(Se){i.e(Se)}finally{i.f()}return{dependency:t,xAttribute:e,yAttribute:r}}var Ge={size:10,color:"#666",opacity:1,shape:"circle",rotationAlignment:"viewport",labelRotationAlignment:"viewport",visibility:"visible",depth:"nodes",zIndex:0,label:"",labelColor:"#000",labelSize:12,labelFont:"sans-serif",labelVisibility:"auto",labelPosition:"right",labelAngle:0,labelDepth:"nodes",backdropVisibility:"hidden",backdropColor:"transparent",backdropShadowColor:"transparent",backdropShadowBlur:0,backdropPadding:0,backdropBorderColor:"transparent",backdropBorderWidth:0,backdropCornerRadius:0,backdropLabelPadding:-1,backdropArea:"both",labelAttachment:null,labelAttachmentPlacement:"below"},Ta={size:1,color:"#ccc",opacity:1,path:"straight",selfLoopPath:"loop",parallelSpread:.25,tail:"none",head:"none",visibility:"visible",depth:"edges",zIndex:0,label:"",labelColor:"#666",labelVisibility:"auto",labelDepth:"edges"},Sa=new Set(["when","whenState","whenData","then","else"]),qr=Object.keys(Ge),sd=Object.values(Ge),jr=Object.keys(Ta),ld=Object.values(Ta);function vt(n,a,t,e,r,i,o){for(var s in a){var l;if(!Sa.has(s)){var d=(l=n[s])!==null&&l!==void 0?l:o[s];n[s]=Tn(a[s],t,e,r,i,d)}}"depth"in a&&!("labelDepth"in a)&&(n.labelDepth=n.depth)}function ri(n,a,t,e,r,i,o){var s=M(a),l;try{for(s.s();!(l=s.n()).done;){var d=l.value;if("matchData"in d&&"cases"in d){var u,c=String((u=t[d.matchData])!==null&&u!==void 0?u:""),h=d.cases;c in h&&vt(n,h[c],t,e,r,i,o)}else if("matchState"in d&&"cases"in d){var v,p=String((v=e[d.matchState])!==null&&v!==void 0?v:""),b=d.cases;p in b&&vt(n,b[p],t,e,r,i,o)}else if("when"in d&&"then"in d){var m=d.when;if(!m(t,e,r,i))continue;vt(n,d.then,t,e,r,i,o)}else if("whenState"in d&&"then"in d){if(!En(d.whenState,e))continue;vt(n,d.then,t,e,r,i,o)}else if("whenData"in d&&"then"in d){if(!ai(d.whenData,t))continue;vt(n,d.then,t,e,r,i,o)}else vt(n,d,t,e,r,i,o)}}catch(f){s.e(f)}finally{s.f()}}function Ea(n,a,t,e,r,i){for(var o=i||{},s=o,l=0,d=qr.length;l<d;l++)s[qr[l]]=sd[l];if(s.x=void 0,s.y=void 0,s.labelBackgroundColor=void 0,s.labelBackgroundPadding=void 0,s.labelCursor=void 0,!n){var u,c,h,v,p;return s.x=(u=a.x)!==null&&u!==void 0?u:0,s.y=(c=a.y)!==null&&c!==void 0?c:0,o.size=(h=a.size)!==null&&h!==void 0?h:10,o.color=(v=a.color)!==null&&v!==void 0?v:"#666",o.label=(p=a.label)!==null&&p!==void 0?p:"",o}var b=Array.isArray(n)?n:[n];return ri(s,b,a,t,e,r,Ge),o}function Aa(n,a,t,e,r,i){for(var o=i||{},s=o,l=0,d=jr.length;l<d;l++)s[jr[l]]=ld[l];if(!n){var u,c,h;return o.size=(u=a.size)!==null&&u!==void 0?u:1,o.color=(c=a.color)!==null&&c!==void 0?c:"#ccc",o.label=(h=a.label)!==null&&h!==void 0?h:"",o}var v=Array.isArray(n)?n:[n];return ri(s,v,a,t,e,r,Ta),typeof s.labelPosition=="number"&&(s.labelPosition=void 0),o}function dd(n,a,t){var e,r;if(n==null)return t;if(typeof n=="function")return(e=n(a))!==null&&e!==void 0?e:t;if(Y(n)==="object"&&"when"in n){var i,o=n,s=o.when(a),l=s?o.then:o.else;return l===void 0?t:typeof l=="function"?(i=l(a))!==null&&i!==void 0?i:t:l??t}if(Y(n)==="object"&&"whenState"in n){var d,u=n,c=En(u.whenState,a),h=c?u.then:u.else;return h===void 0?t:typeof h=="function"?(d=h(a))!==null&&d!==void 0?d:t:h??t}return(r=n)!==null&&r!==void 0?r:t}function Ra(n,a){var t={};if(!n)return t;var e=Array.isArray(n)?n:[n],r=M(e),i;try{for(r.s();!(i=r.n()).done;){var o=i.value;if("when"in o&&"then"in o){var s=o.when(a),l=s?o.then:o.else;l&&Y(l)==="object"&&ba(t,l,a)}else if("whenState"in o&&"then"in o){var d=En(o.whenState,a),u=d?o.then:o.else;u&&Y(u)==="object"&&ba(t,u,a)}else ba(t,o,a)}}catch(c){r.e(c)}finally{r.f()}return t}function ba(n,a,t){for(var e=0,r=Object.entries(a);e<r.length;e++){var i=Q(r[e],2),o=i[0],s=i[1];Sa.has(o)||(n[o]=dd(s,t))}}var An=(function(n){function a(){var t;return X(this,a),t=ne(this,a),t.rawEmitter=t,t}return ae(a,n),K(a)})(Xr.EventEmitter);var ii=Vr;function Da(n,a){var t=a.size;if(t!==0){var e=n.length;n.length+=t;var r=0;a.forEach(function(i){n[e+r]=i,r++})}}function oi(n){n=n||{};for(var a=0,t=arguments.length<=1?0:arguments.length-1;a<t;a++){var e=a+1<1||arguments.length<=a+1?void 0:arguments[a+1];e&&Object.assign(n,e)}return n}function mt(n,a){for(var t in a)if(Object.prototype.hasOwnProperty.call(a,t)&&a[t]!==n[t])return!0;return!1}function si(n,a){var t=n,e=a;for(var r in t)if(Object.prototype.hasOwnProperty.call(t,r)&&t[r]!==e[r])return!1;for(var i in e)if(Object.prototype.hasOwnProperty.call(e,i)&&e[i]!==t[i])return!1;return!0}function Ye(n,a,t){t?n.add(a):n.delete(a)}var di=Pe(Rn());var ui={easing:"quadraticInOut",duration:150};function Oe(n){return n.labelVisibility==="visible"&&n.visibility!=="hidden"}function wa(n){return n.backdropVisibility==="visible"&&n.visibility!=="hidden"}function Dn(n){return[n.rotationAlignment==="graph"?1:0,n.labelRotationAlignment==="graph"?1:0]}function La(n,a,t){var e=n[a];if(e)for(var r=0;r<e.length;r++){var i=e[r];if(!(t<i.offset||t>=i.offset+i.count)){if(i.count===1)e.splice(r,1);else if(t===i.offset)i.offset++,i.count--;else if(t===i.offset+i.count-1)i.count--;else{var o=t+1,s=i.offset+i.count-o;i.count=t-i.offset,e.splice(r+1,0,{offset:o,count:s})}return}}}function Ca(n,a,t){if(!n[a]){n[a]=[{offset:t,count:1}];return}for(var e=n[a],r=e.length,i=0;i<e.length;i++)if(t<e[i].offset){r=i;break}var o=r>0?e[r-1]:null,s=r<e.length?e[r]:null,l=o&&o.offset+o.count===t,d=s&&t+1===s.offset;l&&d?(o.count+=1+s.count,e.splice(r,1)):l?o.count++:d?(s.offset--,s.count++):e.splice(r,0,{offset:t,count:1})}function ci(n){if(!(0,di.default)(n))throw new Error("Sigma: invalid graph instance.")}function wn(n){var a=Q(n.x,2),t=a[0],e=a[1],r=Q(n.y,2),i=r[0],o=r[1],s=Math.max(e-t,o-i),l=(e+t)/2,d=(o+i)/2;(s===0||Math.abs(s)===1/0||isNaN(s))&&(s=1),isNaN(l)&&(l=0),isNaN(d)&&(d=0);var u=function(h){return{x:.5+(h.x-l)/s,y:.5+(h.y-d)/s}};return u.applyTo=function(c){c.x=.5+(c.x-l)/s,c.y=.5+(c.y-d)/s},u.inverse=function(c){return{x:l+s*(c.x-.5),y:d+s*(c.y-.5)}},u.ratio=s,u}var Ln={hideEdgesOnMove:!1,hideLabelsOnMove:!1,renderLabels:!0,renderEdgeLabels:!1,edgeLabelAnchors:"nodeLabels",enableEdgeEvents:!1,nodeLabelEvents:!1,edgeLabelEvents:!1,pickingDownSizingRatio:2,nodePickingPadding:0,edgePickingPadding:4,labelPickingPadding:10,stagePadding:30,minEdgeThickness:1.7,antiAliasingFeather:1,antialiasEdges:!0,antialiasNodes:!0,dragTimeout:100,draggedEventsTolerance:3,inertiaDuration:200,inertiaRatio:3,zoomDuration:250,zoomingRatio:1.7,doubleClickTimeout:300,doubleClickZoomingRatio:2.2,doubleClickZoomingDuration:200,tapMoveTolerance:10,zoomToSizeRatioFunction:Math.sqrt,itemSizesReference:"positions",autoRescale:!0,autoRescaleContent:"positions",enableNodeDrag:!1,getDraggedNodes:function(a){return[a]},dragPositionToAttributes:null,labelDensity:1,labelGridCellSize:100,labelRenderedSizeThreshold:6,labelPixelSnapping:!0,minCameraRatio:null,maxCameraRatio:null,enableCameraZooming:!0,enableCameraPanning:!0,enableCameraRotation:!0,enableCameraMouseRotation:!0,cameraPanBoundaries:null,gestureTarget:"graph",sharedGestureWheelMessage:"Use Ctrl + scroll to zoom the graph",sharedGestureAppleWheelMessage:"Use \u2318 + scroll to zoom the graph",sharedGestureTouchMessage:"Use two fingers to move the graph",allowInvalidContainer:!1,DEBUG_displayPickingLayer:!1,DEBUG_logShaders:!1,DEBUG_logRenderStats:!1,DEBUG_gpuTimerQueries:!1};function Cn(n){if(typeof n.labelDensity!="number"||n.labelDensity<0)throw new Error("Settings: invalid `labelDensity`. Expecting a positive number.");var a=n.minCameraRatio,t=n.maxCameraRatio;if(typeof a=="number"&&typeof t=="number"&&t<a)throw new Error("Settings: invalid camera ratio boundaries. Expecting `maxCameraRatio` to be greater than `minCameraRatio`.")}function hi(n){return oi({},Ln,n)}var ud=new Set(["italic","oblique"]),cd=new Set(["bold","bolder","lighter"]);function kn(n){for(var a="normal",t="normal",e=n.trim(),r=e.split(/\s+/),i=0,o=0;o<r.length;o++){var s=r[o].toLowerCase();if(ud.has(s))t=s,i=o+1;else if(cd.has(s)||/^\d{3}$/.test(s))a=s,i=o+1;else if(s==="normal")i=o+1;else break}var l=r.slice(i).join(" ");return{family:l||e,weight:a,style:t}}function bt(n,a,t){var e=document.createElement(n);if(a)for(var r in a)e.style[r]=a[r];if(t)for(var i in t)e.setAttribute(i,t[i]);return e}function Ut(){return typeof window.devicePixelRatio<"u"?window.devicePixelRatio:1}var xi=Pe(qe());function hd(n){var a=n.type===WebGL2RenderingContext.FLOAT&&!n.normalized,t=n.type===WebGL2RenderingContext.UNSIGNED_BYTE&&n.size===4&&n.normalized;if(!a&&!t)throw new Error('Attribute "'.concat(n.name,'" is invalid: only non-normalized FLOAT and normalized UNSIGNED_BYTE with size 4 are supported.'));return n.normalized?1:n.size}function Mn(n){var a=0;return n.forEach(function(t){return a+=hd(t)}),a}function _i(n,a,t){var e=n==="VERTEX"?a.VERTEX_SHADER:a.FRAGMENT_SHADER,r=a.createShader(e);if(r===null)throw new Error("loadShader: error while creating the shader");a.shaderSource(r,t),a.compileShader(r);var i=a.getShaderParameter(r,a.COMPILE_STATUS);if(!i){var o=a.getShaderInfoLog(r);throw a.deleteShader(r),new Error(`loadShader: error while compiling the shader:
`.concat(o,`
`).concat(t))}return r}function On(n,a){return _i("VERTEX",n,a)}function Bn(n,a){return _i("FRAGMENT",n,a)}function Wn(n,a){var t=n.createProgram();if(t===null)throw new Error("loadProgram: error while creating the program.");var e,r;for(e=0,r=a.length;e<r;e++)n.attachShader(t,a[e]);n.linkProgram(t);var i=n.getProgramParameter(t,n.LINK_STATUS);if(!i)throw n.deleteProgram(t),new Error("loadProgram: error while linking the program.");return t}function ka(n){var a=n.gl,t=n.buffer,e=n.program,r=n.vertexShader,i=n.fragmentShader;a.deleteShader(r),a.deleteShader(i),a.deleteProgram(e),a.deleteBuffer(t)}function J(n){return n%1===0?n.toFixed(1):n.toString()}var Qe={right:0,left:1,above:2,below:3,over:4},Je=5,Un=3,Na=`
float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
float nodeRadiusGraphSpace = nodeSize * u_correctionRatio / u_sizeRatio * 2.0;
float nodeRadiusNDC = nodeRadiusGraphSpace * matrixScaleX;
float nodeRadiusPixels = nodeRadiusNDC * u_resolution.x / 2.0;
`,Hn=`
mat2 rotate2D(float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return mat2(c, -s, s, c);
}
`,za=`
vec2 getLabelDirection(float positionMode) {
  if (positionMode < 0.5) return vec2(1.0, 0.0);   // Right
  if (positionMode < 1.5) return vec2(-1.0, 0.0);  // Left
  if (positionMode < 2.5) return vec2(0.0, -1.0);  // Above
  if (positionMode < 3.5) return vec2(0.0, 1.0);   // Below
  return vec2(0.0);                                 // Over (centered)
}
`,Ti=`
float sdfBox(vec2 p, vec2 halfSize) {
  vec2 d = abs(p) - halfSize;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}
`,Si=`
float sdfRotatedBox(vec2 p, vec2 halfSize, float angle) {
  float c = cos(-angle);
  float s = sin(-angle);
  vec2 rotatedP = mat2(c, -s, s, c) * p;
  return sdfBox(rotatedP, halfSize);
}
`,Ei=`
float sdfRoundedBox(vec2 p, vec2 halfSize, float radius) {
  vec2 d = abs(p) - halfSize + radius;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - radius;
}
`,Ai=`
float sdfRoundedRotatedBox(vec2 p, vec2 halfSize, float angle, float radius) {
  float c = cos(-angle);
  float s = sin(-angle);
  vec2 rotatedP = mat2(c, -s, s, c) * p;
  return sdfRoundedBox(rotatedP, halfSize, radius);
}
`,Ma=`
vec2 labelBoxCenter(float positionMode, float labelStart, vec2 halfSize, float textHalfY) {
  if (positionMode < 0.5) return vec2(labelStart + halfSize.x, 0.0);    // right
  if (positionMode < 1.5) return vec2(-(labelStart + halfSize.x), 0.0); // left
  if (positionMode < 2.5) return vec2(0.0, -(labelStart + textHalfY));  // above
  if (positionMode < 3.5) return vec2(0.0, labelStart + textHalfY);     // below
  return vec2(0.0);                                                     // over
}
`,$n=2,Ce=`
vec4 readNodeData(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat($n,`;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  return texelFetch(nodeDataTexture, coord, 0);
}
`),We=`
vec4 readNodeFlags(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat($n,` + 1;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  return texelFetch(nodeDataTexture, coord, 0);
}
`),Ri=`
vec4 readNodeColor(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat($n,` + 1;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  vec4 texel = texelFetch(nodeDataTexture, coord, 0);
  float r = floor(texel.b / 65536.0);
  float g = floor(mod(texel.b, 65536.0) / 256.0);
  float b = mod(texel.b, 256.0);
  return vec4(r / 255.0, g / 255.0, b / 255.0, texel.a);
}
`),et=`
vec4 readFrameTexel(sampler2D frameTexture, int frameTextureWidth, int index) {
  ivec2 coord = ivec2(index % frameTextureWidth, index / frameTextureWidth);
  return texelFetch(frameTexture, coord, 0);
}
`;function Di(n,a){var t=function(s){return s.uniforms.filter(function(l){return l.type==="float"}).map(function(l){var d;return J((d=l.value)!==null&&d!==void 0?d:0)})},e=function(s){var l=t(s);return l.length>0?"sdf_".concat(s.name,"(uv, size, ").concat(l.join(", "),")"):"sdf_".concat(s.name,"(uv, size)")};if(n.length===1)return{code:fi(e(n[0])),multiShape:!1};var r=n.map(function(o,s){return"    case ".concat(a?a[s]:s,": return ").concat(e(o),";")}).join(`
`),i=`
float queryShapeSDF(int shapeId, vec2 uv, float size) {
  switch (shapeId) {
`.concat(r,`
    default: return `).concat(e(n[0]),`;
  }
}
int g_shapeId;
`).concat(fi("queryShapeSDF(g_shapeId, uv, size)"),`
`);return{code:i,multiShape:!0}}function fi(n){return`
float findEdgeDistance(vec2 direction, float size) {
  float lo = 0.0, hi = 2.0;
  for (int i = 0; i < 8; i++) {
    float mid = (lo + hi) * 0.5;
    vec2 uv = direction * mid;
    if (`.concat(n,` < 0.0) lo = mid; else hi = mid;
  }
  return (lo + hi) * 0.5;
}
`)}function fd(n,a){for(;!{}.hasOwnProperty.call(n,a)&&(n=Ke(n))!==null;);return n}function Pa(){return Pa=typeof Reflect<"u"&&Reflect.get?Reflect.get.bind():function(n,a,t){var e=fd(n,a);if(e){var r=Object.getOwnPropertyDescriptor(e,a);return r.get?r.get.call(arguments.length<3?n:t):r.value}},Pa.apply(null,arguments)}function de(n,a,t,e){var r=Pa(Ke(1&e?n.prototype:n),a,t);return 2&e&&typeof r=="function"?function(i){return r.apply(t,i)}:r}var gd=1024,pd=1.5,vd=4096,wi=-1,jt=(function(){function n(a,t){var e=arguments.length>2&&arguments[2]!==void 0?arguments[2]:gd;X(this,n),T(this,"texture",null),T(this,"dirty",!1),T(this,"dirtyRangeStart",1/0),T(this,"dirtyRangeEnd",-1),T(this,"indexMap",new Map),T(this,"freeIndices",[]),T(this,"nextIndex",0),this.gl=a,this.TEXELS_PER_ITEM=t,this.capacity=this.roundUpToPowerOfTwo(e);var r=this.computeTextureDimensions(this.capacity);this.textureWidth=r.width,this.textureHeight=r.height,this.data=new Float32Array(this.textureWidth*this.textureHeight*4),this.createTexture()}return K(n,[{key:"computeTextureDimensions",value:function(t){var e=t*this.TEXELS_PER_ITEM,r=Math.min(e,vd),i=Math.ceil(e/r);return{width:r,height:i}}},{key:"roundUpToPowerOfTwo",value:function(t){return Math.pow(2,Math.ceil(Math.log2(Math.max(1,t))))}},{key:"createTexture",value:function(){var t=this.gl;this.texture=t.createTexture(),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texture),t.texImage2D(t.TEXTURE_2D,0,t.RGBA32F,this.textureWidth,this.textureHeight,0,t.RGBA,t.FLOAT,this.data),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.bindTexture(t.TEXTURE_2D,null)}},{key:"resize",value:function(t){if(!(t<=this.capacity)){var e=this.roundUpToPowerOfTwo(Math.ceil(t*pd)),r=this.gl,i=this.computeTextureDimensions(e),o=new Float32Array(i.width*i.height*4);o.set(this.data),this.texture&&r.deleteTexture(this.texture),this.data=o,this.capacity=e,this.textureWidth=i.width,this.textureHeight=i.height,this.createTexture(),this.dirty=!0,this.dirtyRangeStart=0,this.dirtyRangeEnd=this.nextIndex}}},{key:"allocate",value:function(t){var e=this.indexMap.get(t);if(e!==void 0)return e;var r;return this.freeIndices.length>0?r=this.freeIndices.pop():(r=this.nextIndex++,r>=this.capacity&&this.resize(r+1)),this.indexMap.set(t,r),r}},{key:"free",value:function(t){var e=this.indexMap.get(t);if(e!==void 0){this.indexMap.delete(t),this.freeIndices.push(e);for(var r=e*this.TEXELS_PER_ITEM*4,i=0;i<this.TEXELS_PER_ITEM*4;i++)this.data[r+i]=0;this.markDirty(e)}}},{key:"getIndex",value:function(t){var e;return(e=this.indexMap.get(t))!==null&&e!==void 0?e:-1}},{key:"has",value:function(t){return this.indexMap.has(t)}},{key:"markDirty",value:function(t){this.dirty=!0,this.dirtyRangeStart=Math.min(this.dirtyRangeStart,t),this.dirtyRangeEnd=Math.max(this.dirtyRangeEnd,t+1)}},{key:"upload",value:function(){if(!(!this.dirty||!this.texture)){var t=this.gl,e=this.textureWidth;t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texture);var r=this.dirtyRangeStart*this.TEXELS_PER_ITEM,i=Math.min(this.dirtyRangeEnd*this.TEXELS_PER_ITEM,this.capacity*this.TEXELS_PER_ITEM);if(r<i)for(var o=Math.floor(r/e),s=Math.floor((i-1)/e),l=o;l<=s;l++){var d=l*e,u=Math.min(d+e,this.capacity*this.TEXELS_PER_ITEM),c=Math.max(r,d),h=Math.min(i,u);if(c<h){var v=c-d,p=h-c,b=this.data.subarray(c*4,h*4);t.texSubImage2D(t.TEXTURE_2D,0,v,l,p,1,t.RGBA,t.FLOAT,b)}}t.bindTexture(t.TEXTURE_2D,null),this.dirty=!1,this.dirtyRangeStart=1/0,this.dirtyRangeEnd=-1}}},{key:"bind",value:function(t){var e=this.gl;e.activeTexture(e.TEXTURE0+t),e.bindTexture(e.TEXTURE_2D,this.texture)}},{key:"getTexture",value:function(){return this.texture}},{key:"getCapacity",value:function(){return this.capacity}},{key:"getTextureWidth",value:function(){return this.textureWidth}},{key:"getTextureHeight",value:function(){return this.textureHeight}},{key:"getTexelsPerItem",value:function(){return this.TEXELS_PER_ITEM}},{key:"getCount",value:function(){return this.indexMap.size}},{key:"getHighWaterMark",value:function(){return this.nextIndex}},{key:"isDirty",value:function(){return this.dirty}},{key:"clear",value:function(){this.indexMap.clear(),this.freeIndices=[],this.nextIndex=0,this.data.fill(0),this.dirty=!0,this.dirtyRangeStart=0,this.dirtyRangeEnd=this.capacity}},{key:"restore",value:function(){this.createTexture(),this.dirty=!1,this.dirtyRangeStart=1/0,this.dirtyRangeEnd=-1}},{key:"kill",value:function(){this.texture&&(this.gl.deleteTexture(this.texture),this.texture=null),this.indexMap.clear(),this.freeIndices=[]}}])})();function Re(n){var a={},t={},e=0,r=M(n),i;try{for(r.s();!(i=r.n()).done;){var o=i.value,s=M(o.attributes),l;try{for(s.s();!(l=s.n()).done;){var d=l.value,u=d.name.replace(/^a_/,"");u in a||(a[u]=e,t[u]=d,e+=d.size)}}catch(c){s.e(c)}finally{s.f()}}}catch(c){r.e(c)}finally{r.f()}return{floatsPerItem:e,texelsPerItem:Math.max(1,Math.ceil(e/4)),offsets:a,specs:t}}var Vn=(function(n){function a(t,e,r){var i;return X(this,a),i=ne(this,a,[t,e.texelsPerItem,r]),i.floatsPerItem=e.floatsPerItem,i}return ae(a,n),K(a,[{key:"updateAllAttributes",value:function(e,r){var i=this.indexMap.get(e);i===void 0&&(i=this.allocate(e));for(var o=i*this.TEXELS_PER_ITEM*4,s=Math.min(r.length,this.floatsPerItem),l=0;l<s;l++)this.data[o+l]=r[l];this.markDirty(i)}},{key:"updateAllAttributesAtRow",value:function(e,r){e>=this.capacity&&this.resize(e+1);for(var i=e*this.TEXELS_PER_ITEM*4,o=Math.min(r.length,this.floatsPerItem),s=0;s<o;s++)this.data[i+s]=r[s];this.markDirty(e)}}])})(jt);function qn(n,a,t){for(var e=[],r=new Set,i=0;i<n.length;i++){var o=n[i],s=M(o.attributes),l;try{for(s.s();!(l=s.n()).done;){var d=l.value,u=d.name.replace(/^a_/,"");if(!r.has(u)){r.add(u);var c=a.offsets[u];if(c!==void 0){var h=t?.get(i);e.push({sourceKey:d.source||u,packedOffset:c,size:d.size,isColor:d.size===4&&!!d.normalized,defaultNum:typeof d.defaultValue=="number"?d.defaultValue:d.defaultValue===!0?1:0,defaultColor:typeof d.defaultValue=="string"?d.defaultValue:"",sourceIndex:i,hasLifecycleHook:!!(h!=null&&h.getAttributeData)})}}}}catch(v){s.e(v)}finally{s.f()}}return e}function jn(n,a,t,e,r,i){t.fill(0);for(var o=0,s=n.length;o<s;o++){var l=n[o],d=l.packedOffset,u=void 0;if(l.hasLifecycleHook){var c=r.get(l.sourceIndex-i);u=c.getAttributeData(a,l.sourceKey),u===null&&(u=a[l.sourceKey])}else u=a[l.sourceKey];if(l.isColor){var h=typeof u=="string"?u:l.defaultColor||e,v=Me(h),p=Q(v,4),b=p[0],m=p[1],f=p[2],g=p[3];t[d]=b/255,t[d+1]=m/255,t[d+2]=f/255,t[d+3]=g/255}else if(l.size===1)t[d]=typeof u=="number"?u:typeof u=="boolean"?u?1:0:l.defaultNum;else{var y=Array.isArray(u)?u:null;if(y)for(var x=0;x<l.size;x++){var _;t[d+x]=(_=y[x])!==null&&_!==void 0?_:0}}}}var Pn=["r","g","b","a"];function Li(n,a){var t=n.offsets,e=n.specs,r=n.texelsPerItem,i=n.floatsPerItem,o=Object.keys(t);if(o.length===0||i===0)return{fetchCode:"",varyingAssignments:""};var s=a.varPrefix,l=a.baseTexelExpr,d=a.textureWidthUniform,u=a.textureSamplerUniform,c=[];c.push("  int ".concat(s,"BaseTexel = ").concat(l,";")),c.push("");for(var h=0;h<r;h++)c.push("  ivec2 ".concat(s,"Coord").concat(h," = ivec2((").concat(s,"BaseTexel + ").concat(h,") % ").concat(d,", (").concat(s,"BaseTexel + ").concat(h,") / ").concat(d,");")),c.push("  vec4 ".concat(s,"Texel").concat(h," = texelFetch(").concat(u,", ").concat(s,"Coord").concat(h,", 0);"));c.push("");for(var v=[],p=function(){var g=m[b],y=e[g],x=t[g],_=Math.floor(x/4),S=x%4,D="".concat(s,"Texel").concat(_),E="".concat(s,"Texel").concat(_+1);if(y.size===1)c.push("  float fetched_".concat(g," = ").concat(D,".").concat(Pn[S],";"));else if(y.size===4&&S===0)c.push("  vec4 fetched_".concat(g," = ").concat(D,";"));else{var A=S+y.size;if(A<=4){var L="vec".concat(y.size),P=Pn.slice(S,A).join("");c.push("  ".concat(L," fetched_").concat(g," = ").concat(D,".").concat(P,";"))}else{var w=y.size===4?"vec4":"vec".concat(y.size),k=Pn.slice(S).map(function(N){return"".concat(D,".").concat(N)}),R=Pn.slice(0,A-4).map(function(N){return"".concat(E,".").concat(N)}),F=[].concat(V(k),V(R)).join(", ");c.push("  ".concat(w," fetched_").concat(g," = ").concat(w,"(").concat(F,");"))}}v.push("  v_".concat(g," = fetched_").concat(g,";"))},b=0,m=o;b<m.length;b++)p();return{fetchCode:c.join(`
`),varyingAssignments:v.join(`
`)}}function Ga(n,a,t){if(!(!a||t.type==="sampler2D"))switch(t.type){case"float":n.uniform1f(a,t.value);break;case"int":case"bool":n.uniform1i(a,t.value);break;case"vec2":n.uniform2fv(a,t.value);break;case"vec3":n.uniform3fv(a,t.value);break;case"vec4":n.uniform4fv(a,t.value);break;case"mat3":n.uniformMatrix3fv(a,!1,t.value);break;case"mat4":n.uniformMatrix4fv(a,!1,t.value);break}}var md=T(T(T(T(T(T(T(T({},WebGL2RenderingContext.BOOL,1),WebGL2RenderingContext.BYTE,1),WebGL2RenderingContext.UNSIGNED_BYTE,1),WebGL2RenderingContext.SHORT,2),WebGL2RenderingContext.UNSIGNED_SHORT,2),WebGL2RenderingContext.INT,4),WebGL2RenderingContext.UNSIGNED_INT,4),WebGL2RenderingContext.FLOAT,4);function Fn(n){var a=n.match(/^(#version[^\n]*\n)/);return a?a[1]+`#define PICKING_MODE
`+n.slice(a[1].length):`#define PICKING_MODE
`+n}var Ue=(function(){function n(a,t,e){X(this,n),T(this,"floats",new Float32Array),T(this,"ints",new Uint32Array),T(this,"constantArray",new Float32Array),T(this,"capacity",0),T(this,"verticesCount",0),T(this,"bufferGeneration",0),T(this,"uploadedGeneration",new Map),T(this,"constantBufferGeneration",0),T(this,"uploadedConstantGeneration",new Map),T(this,"renderOffset",0),T(this,"renderCount",-1),T(this,"debugStats",{drawCalls:0,verticesDrawn:0,bufferUploadBytes:0}),T(this,"shadersLogged",!1),T(this,"pickProgram",null);var r=this.getDefinition();if(this.VERTICES=r.VERTICES,this.VERTEX_SHADER_SOURCE=r.VERTEX_SHADER_SOURCE,this.FRAGMENT_SHADER_SOURCE=r.FRAGMENT_SHADER_SOURCE,this.UNIFORMS=r.UNIFORMS,this.ATTRIBUTES=r.ATTRIBUTES,this.METHOD=r.METHOD,this.CONSTANT_ATTRIBUTES="CONSTANT_ATTRIBUTES"in r?r.CONSTANT_ATTRIBUTES:[],this.CONSTANT_DATA="CONSTANT_DATA"in r?r.CONSTANT_DATA:[],this.isInstanced="CONSTANT_ATTRIBUTES"in r,this.ATTRIBUTES_ITEMS_COUNT=Mn(this.ATTRIBUTES),this.STRIDE=this.VERTICES*this.ATTRIBUTES_ITEMS_COUNT,this.renderer=e,this.normalProgram=this.getProgramInfo("normal",a,r.VERTEX_SHADER_SOURCE,r.FRAGMENT_SHADER_SOURCE,null),this.pickProgram=this.getProgramInfo("pick",a,Fn(r.VERTEX_SHADER_SOURCE),Fn(r.FRAGMENT_SHADER_SOURCE),null),this.isInstanced){var i=Mn(this.CONSTANT_ATTRIBUTES);if(this.CONSTANT_DATA.length!==this.VERTICES)throw new Error("Program: error while getting constant data (expected ".concat(this.VERTICES," items, received ").concat(this.CONSTANT_DATA.length," instead)"));this.constantArray=new Float32Array(this.CONSTANT_DATA.length*i);for(var o=0;o<this.CONSTANT_DATA.length;o++){var s=this.CONSTANT_DATA[o];if(s.length!==i)throw new Error("Program: error while getting constant data (one vector has ".concat(s.length," items instead of ").concat(i,")"));for(var l=0;l<s.length;l++)this.constantArray[o*i+l]=s[l]}this.STRIDE=this.ATTRIBUTES_ITEMS_COUNT}}return K(n,[{key:"kill",value:function(){ka(this.normalProgram),this.pickProgram&&ka(this.pickProgram)}},{key:"resetDebugStats",value:function(){this.debugStats.drawCalls=0,this.debugStats.verticesDrawn=0,this.debugStats.bufferUploadBytes=0}},{key:"getProgramInfo",value:function(t,e,r,i,o){var s=e.createBuffer();if(s===null)throw new Error("Program: error while creating the WebGL buffer.");var l=On(e,r),d=Bn(e,i),u=Wn(e,[l,d]),c={};this.UNIFORMS.forEach(function(p){var b=e.getUniformLocation(u,p);b&&(c[p]=b)});var h={};this.ATTRIBUTES.forEach(function(p){h[p.name]=e.getAttribLocation(u,p.name)});var v;if(this.isInstanced&&(this.CONSTANT_ATTRIBUTES.forEach(function(p){h[p.name]=e.getAttribLocation(u,p.name)}),v=e.createBuffer(),v===null))throw new Error("Program: error while creating the WebGL constant buffer.");return{name:t,program:u,gl:e,frameBuffer:o,buffer:s,constantBuffer:v||{},uniformLocations:c,attributeLocations:h,isPicking:t==="pick",vertexShader:l,fragmentShader:d}}},{key:"bindProgram",value:function(t){var e=this,r=0,i=t.gl,o=t.buffer;if(this.isInstanced){if(i.bindBuffer(i.ARRAY_BUFFER,t.constantBuffer),r=0,this.CONSTANT_ATTRIBUTES.forEach(function(u){return r+=e.bindAttribute(u,t,r,!1)}),this.uploadedConstantGeneration.get(t.constantBuffer)!==this.constantBufferGeneration){var l;i.bufferData(i.ARRAY_BUFFER,this.constantArray,i.STATIC_DRAW),this.uploadedConstantGeneration.set(t.constantBuffer,this.constantBufferGeneration),(l=this.renderer)!==null&&l!==void 0&&l.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.constantArray.byteLength)}if(i.bindBuffer(i.ARRAY_BUFFER,t.buffer),r=this.renderOffset*this.ATTRIBUTES_ITEMS_COUNT*Float32Array.BYTES_PER_ELEMENT,this.ATTRIBUTES.forEach(function(u){return r+=e.bindAttribute(u,t,r,!0)}),this.uploadedGeneration.get(o)!==this.bufferGeneration){var d;i.bufferData(i.ARRAY_BUFFER,this.floats,i.DYNAMIC_DRAW),this.uploadedGeneration.set(o,this.bufferGeneration),(d=this.renderer)!==null&&d!==void 0&&d.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.floats.byteLength)}}else if(i.bindBuffer(i.ARRAY_BUFFER,o),r=0,this.ATTRIBUTES.forEach(function(u){return r+=e.bindAttribute(u,t,r)}),this.uploadedGeneration.get(o)!==this.bufferGeneration){var s;i.bufferData(i.ARRAY_BUFFER,this.floats,i.DYNAMIC_DRAW),this.uploadedGeneration.set(o,this.bufferGeneration),(s=this.renderer)!==null&&s!==void 0&&s.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.floats.byteLength)}i.bindBuffer(i.ARRAY_BUFFER,null)}},{key:"unbindProgram",value:function(t){var e=this;this.isInstanced?(this.CONSTANT_ATTRIBUTES.forEach(function(r){return e.unbindAttribute(r,t,!1)}),this.ATTRIBUTES.forEach(function(r){return e.unbindAttribute(r,t,!0)})):this.ATTRIBUTES.forEach(function(r){return e.unbindAttribute(r,t)})}},{key:"bindAttribute",value:function(t,e,r,i){var o=md[t.type];if(typeof o!="number")throw new Error('Program.bind: yet unsupported attribute type "'.concat(t.type,'"'));var s=e.attributeLocations[t.name],l=e.gl;if(s!==-1){l.enableVertexAttribArray(s);var d=this.isInstanced?(i?this.ATTRIBUTES_ITEMS_COUNT:Mn(this.CONSTANT_ATTRIBUTES))*Float32Array.BYTES_PER_ELEMENT:this.ATTRIBUTES_ITEMS_COUNT*Float32Array.BYTES_PER_ELEMENT;l.vertexAttribPointer(s,t.size,t.type,t.normalized||!1,d,r),this.isInstanced&&i&&l.vertexAttribDivisor(s,1)}return t.size*o}},{key:"unbindAttribute",value:function(t,e,r){var i=e.attributeLocations[t.name],o=e.gl;i!==-1&&(o.disableVertexAttribArray(i),this.isInstanced&&r&&o.vertexAttribDivisor(i,0))}},{key:"reallocate",value:function(t){t!==this.capacity&&(this.capacity=t,this.verticesCount=this.VERTICES*t,this.floats=new Float32Array(this.isInstanced?this.capacity*this.ATTRIBUTES_ITEMS_COUNT:this.verticesCount*this.ATTRIBUTES_ITEMS_COUNT),this.ints=new Uint32Array(this.floats.buffer),this.invalidateBuffers())}},{key:"invalidateBuffers",value:function(){this.bufferGeneration++,this.constantBufferGeneration++}},{key:"hasNothingToRender",value:function(){return this.verticesCount===0}},{key:"setTypedUniform",value:function(t,e){var r;Ga(e.gl,(r=e.uniformLocations[t.name])!==null&&r!==void 0?r:null,t)}},{key:"renderProgram",value:function(t,e){var r=e.gl,i=e.program,o=e.isPicking;o?r.disable(r.BLEND):r.enable(r.BLEND),r.useProgram(i),this.setUniforms(t,e),this.drawWebGL(this.METHOD,e)}},{key:"render",value:function(t,e,r){var i;if(!this.shadersLogged&&(i=this.renderer)!==null&&i!==void 0&&i.getSetting("DEBUG_logShaders")&&(this.shadersLogged=!0,console.log("[sigma] DEBUG_logShaders: ".concat(this.constructor.name),{normal:{vertexShaderSource:this.VERTEX_SHADER_SOURCE,fragmentShaderSource:this.FRAGMENT_SHADER_SOURCE},pick:{vertexShaderSource:Fn(this.VERTEX_SHADER_SOURCE),fragmentShaderSource:Fn(this.FRAGMENT_SHADER_SOURCE)}})),!this.hasNothingToRender()){this.renderOffset=e??0,this.renderCount=r??-1;var o=this.normalProgram.gl;if(o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,t.width*t.pixelRatio,t.height*t.pixelRatio),this.bindProgram(this.normalProgram),this.renderProgram(t,this.normalProgram),this.unbindProgram(this.normalProgram),this.pickProgram&&t.pickingFrameBuffer){var s=Math.ceil(t.width*t.pixelRatio/t.downSizingRatio),l=Math.ceil(t.height*t.pixelRatio/t.downSizingRatio);o.bindFramebuffer(o.FRAMEBUFFER,t.pickingFrameBuffer),o.viewport(0,0,s,l),this.bindProgram(this.pickProgram),this.renderProgram(t,this.pickProgram),this.unbindProgram(this.pickProgram),o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,t.width*t.pixelRatio,t.height*t.pixelRatio)}}}},{key:"drawWebGL",value:function(t,e){var r,i=e.gl,o=this.renderCount>=0?this.renderCount:this.capacity;(r=this.renderer)!==null&&r!==void 0&&r.getSetting("DEBUG_logRenderStats")&&(this.debugStats.drawCalls++,this.debugStats.verticesDrawn+=o*this.VERTICES),this.isInstanced?i.drawArraysInstanced(t,0,this.VERTICES,o):i.drawArrays(t,this.renderOffset*this.VERTICES,o*this.VERTICES)}}])})(),Gn=new Map,Ci=new Map,bd=0;function yd(n){var a=n.name,t=n.uniforms.filter(function(e){return e.type==="float"&&e.value!==void 0&&e.value!==0}).map(function(e){return"".concat(e.name.replace("u_",""),"=").concat(e.value)}).sort();return t.length>0&&(a+="#"+t.join("#")),a}function ki(n){var a=yd(n);if(!Gn.has(a)){var t={},e=M(n.uniforms),r;try{for(e.s();!(r=e.n()).done;){var i=r.value;i.type==="float"&&i.value!==void 0&&(t[i.name]=i.value)}}catch(o){e.e(o)}finally{e.f()}Gn.set(a,{shape:n,uniformValues:t,slug:a}),Ci.set(a,bd++)}return a}function yt(n){var a;return(a=Ci.get(n))!==null&&a!==void 0?a:-1}function Pi(n){var a=[],t=new Set,e=new Set,r=/mat2 rotate2D\(float angle\)\s*\{[^}]+\}/,i=M(n),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;if(!e.has(s.name)){e.add(s.name);var l=s.glsl;r.test(l)&&(t.has("rotate2D")?l=l.replace(r,""):t.add("rotate2D")),a.push(l)}}}catch(d){i.e(d)}finally{i.f()}return a.join(`
`)}function Fi(){return Pi(Array.from(Gn.values()).map(function(n){return n.shape}))}function Ii(){var n=Array.from(Gn.entries());if(n.length===0)return`
float querySDF(int shapeId, vec2 uv, float size) {
  return length(uv) - size;
}
`;var a=n.map(function(t,e){var r=Q(t,2),i=r[0],o=r[1],s=o.shape,l=o.uniformValues,d=s.uniforms.filter(function(h){return h.type==="float"}),u=d.map(function(h){var v;return J((v=l[h.name])!==null&&v!==void 0?v:0)}),c=u.length===0?"sdf_".concat(s.name,"(uv, size)"):"sdf_".concat(s.name,"(uv, size, ").concat(u.join(", "),")");return"    case ".concat(e,": return ").concat(c,"; // ").concat(i)}).join(`
`);return`
float querySDF(int shapeId, vec2 uv, float size) {
  switch (shapeId) {
`.concat(a,`
    default: return length(uv) - size;
  }
}
`)}function Xn(n){return Pi(n)}function xt(n){return V(new Map(n.flatMap(function(a){return a.uniforms}).map(function(a){return[a.name,a]})).values())}function Ni(n,a){var t;if(n.length===0)return`
void queryNodeSDF(int shapeId, vec2 uv, float size) {
  context.sdf = length(uv) - size;
  context.inradiusFactor = 1.0;
}
`;var e=function(h){var v=h.uniforms.filter(function(b){return b.type==="float"}),p=v.map(function(b){var m;return J((m=b.value)!==null&&m!==void 0?m:0)});return p.length===0?"sdf_".concat(h.name,"(uv, size)"):"sdf_".concat(h.name,"(uv, size, ").concat(p.join(", "),")")};if(n.length===1){var r,i=n[0];return`
void queryNodeSDF(int shapeId, vec2 uv, float size) {
  context.sdf = `.concat(e(i),`;
  context.inradiusFactor = `).concat(J((r=i.inradiusFactor)!==null&&r!==void 0?r:1),`;
}
`)}var o=n.map(function(c,h){var v;return"    case ".concat(h,": // ").concat(c.name,`
      context.sdf = `).concat(e(c),`;
      context.inradiusFactor = `).concat(J((v=c.inradiusFactor)!==null&&v!==void 0?v:1),`;
      break;`)}).join(`
`),s=n[0],l="",d="shapeId";if(a&&a.length>1){var u=a.map(function(c,h){return"    case ".concat(c,": return ").concat(h,"; // ").concat(n[h].name)}).join(`
`);l=`
int globalToLocalShapeId(int globalId) {
  switch (globalId) {
`.concat(u,`
    default: return 0;
  }
}
`),d="globalToLocalShapeId(shapeId)"}return"".concat(l,`
void queryNodeSDF(int shapeId, vec2 uv, float size) {
  switch (`).concat(d,`) {
`).concat(o,`
    default:
      context.sdf = `).concat(e(s),`;
      context.inradiusFactor = `).concat(J((t=s.inradiusFactor)!==null&&t!==void 0?t:1),`;
  }
}
`)}var He=2,Xt=7,zi={below:0,above:1,left:2,right:3};function xd(){var n=`#version 300 es
precision highp float;

uniform mat3 u_matrix;
uniform vec2 u_resolution;
uniform float u_labelPixelSnapping;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
uniform float u_pixelRatio;
uniform float u_labelMargin;
uniform float u_zoomLabelSizeRatio;

uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_nodeFrameTexture;
uniform int u_nodeFrameTextureWidth;

// Atlas size is fixed at 2048\xD72048 \u2014 matches AttachmentManager.ATLAS_SIZE.
uniform sampler2D u_atlasTexture;
const vec2 u_atlasSize = vec2(2048.0);

// Per-instance
in float a_nodeIndex;           // node-data texture index
in vec4 a_atlasRect;            // x, y, width, height in atlas pixels
in vec2 a_attachmentSize;       // attachment dimensions (CSS px)
in float a_positionMode;        // label position: 0=right 1=left 2=above 3=below 4=over
in float a_attachmentPlacement; // 0=below 1=above 2=left 3=right (relative to label)
in float a_labelWidth;          // label width (CSS px)
in float a_labelHeight;         // label height: font line box (CSS px)
in float a_textHeight;          // actual glyph height (CSS px)
in float a_labelAngle;          // label rotation angle (radians)

// Per-vertex (constant)
in vec2 a_quadCorner;           // [-1,-1], [1,-1], [-1,1], [1,1]

out vec2 v_texCoord;

`.concat(Ce,`
`).concat(We,`
`).concat(et,`
`).concat(Ma,`
`).concat(Hn,`

void main() {
  int nodeIdx = int(a_nodeIndex);

  // Node data: (x, y, size, shapeId).
  vec4 nodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  vec2 nodePos = nodeData.xy;
  float nodeSize = nodeData.z;

  // Normalized edge distance from the shared frame texture (the frame-pass ran
  // the SDF search once; we just read the result).
  float edgeDist = readFrameTexel(u_nodeFrameTexture, u_nodeFrameTextureWidth, nodeIdx).r;

  // Per-node label rotation alignment: 0 = viewport, 1 = label turns with camera.
  float labelRotation = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx).g;

  vec3 nodeClip = u_matrix * vec3(nodePos, 1.0);

  // Node radius in physical pixels (matches label/background).
  float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
  float nodeRadiusGraphSpace = nodeSize * u_correctionRatio / u_sizeRatio * 2.0;
  float nodeRadiusPixels = nodeRadiusGraphSpace * matrixScaleX * u_resolution.x / 2.0;

  // CSS-px inputs -> physical px, scaled by the zoom-dependent label ratio, so
  // the attachment stays glued to the label box exactly as the label scales.
  float zoomScale = u_zoomLabelSizeRatio;
  vec2 labelHalf = vec2(a_labelWidth, a_labelHeight) * 0.5 * zoomScale * u_pixelRatio;
  vec2 attachHalf = a_attachmentSize * 0.5 * zoomScale * u_pixelRatio;
  float gap = `).concat(He.toFixed(1),` * zoomScale * u_pixelRatio;
  float labelMargin = u_labelMargin * zoomScale * u_pixelRatio;

  // Graph-aligned labels add the camera angle so the attachment orbits with the box.
  mat2 labelRotMat = rotate2D(a_labelAngle - labelRotation * u_cameraAngle);

  // Label box center relative to the node center (pre-rotation). The shape-aware
  // edge distance comes from the frame texture, so placement matches the label.
  vec2 boxCenter = vec2(0.0);
  if (a_positionMode < 4.0) {
    float labelStart = nodeRadiusPixels * edgeDist + labelMargin;
    float textHalf = a_textHeight * 0.5 * zoomScale * u_pixelRatio;
    boxCenter = labelBoxCenter(a_positionMode, labelStart, labelHalf, textHalf);
  }

  // Horizontal anchor of below/above attachments tracks the label position, so
  // the attachment hangs from the label edge nearest the node (or is centered
  // when the label itself is node-centered): right->left, left->right, else center.
  float anchorX = 0.0;
  if (a_positionMode < 0.5) anchorX = -labelHalf.x + attachHalf.x;       // right label
  else if (a_positionMode < 1.5) anchorX = labelHalf.x - attachHalf.x;   // left label

  // Attachment center relative to the box (pre-rotation, Y-down). This offset
  // depends only on the box, the gap and the attachment size \u2014 never the shape.
  vec2 attachCenter;
  if (a_attachmentPlacement < 0.5) {
    // below
    attachCenter = boxCenter + vec2(anchorX, labelHalf.y + gap + attachHalf.y);
  } else if (a_attachmentPlacement < 1.5) {
    // above
    attachCenter = boxCenter + vec2(anchorX, -(labelHalf.y + gap + attachHalf.y));
  } else if (a_attachmentPlacement < 2.5) {
    // left, top-aligned
    attachCenter = boxCenter + vec2(-(labelHalf.x + gap + attachHalf.x), -labelHalf.y + attachHalf.y);
  } else {
    // right, top-aligned
    attachCenter = boxCenter + vec2(labelHalf.x + gap + attachHalf.x, -labelHalf.y + attachHalf.y);
  }

  // Rotate the whole assembly by the label angle, around the node center.
  vec2 rotatedCenter = labelRotMat * attachCenter;
  vec2 cornerOffset = labelRotMat * (a_quadCorner * attachHalf);

  // Node center in screen px (Y-down).
  vec2 nodeScreen = vec2(
    (nodeClip.x + 1.0) * u_resolution.x,
    (1.0 - nodeClip.y) * u_resolution.y
  ) * 0.5;

  // Snap node center to the pixel grid so label/backdrop/attachment move as one.
  vec2 snapDelta = (round(nodeScreen) - nodeScreen) * u_labelPixelSnapping;

  // Snap the quad's top-left to integer pixels so atlas texels map 1:1.
  vec2 centerScreen = nodeScreen + rotatedCenter + snapDelta;
  vec2 topLeft = centerScreen - attachHalf;
  topLeft = mix(topLeft, round(topLeft), u_labelPixelSnapping);
  centerScreen = topLeft + attachHalf;

  vec2 vertexScreen = centerScreen + cornerOffset;
  gl_Position = vec4(
    vertexScreen.x * 2.0 / u_resolution.x - 1.0,
    1.0 - vertexScreen.y * 2.0 / u_resolution.y,
    0.0, 1.0
  );

  vec2 texOrigin = a_atlasRect.xy / u_atlasSize;
  vec2 texSize = a_atlasRect.zw / u_atlasSize;
  vec2 uv = (a_quadCorner + 1.0) / 2.0;
  v_texCoord = texOrigin + uv * texSize;
}
`);return n}var _d=`#version 300 es
precision highp float;

uniform sampler2D u_atlasTexture;

in vec2 v_texCoord;

layout(location = 0) out vec4 fragColor;
#ifdef PICKING_MODE
layout(location = 1) out vec4 pickColor;
#endif

void main() {
  // Canvas textures are premultiplied; output directly for (ONE, 1-SRC_ALPHA) blending
  vec4 color = texture(u_atlasTexture, v_texCoord);
  if (color.a < 0.01) discard;
  fragColor = color;
#ifdef PICKING_MODE
  pickColor = vec4(0.0); // Attachments are not pickable
#endif
}
`;function Td(n,a,t,e){var r,i,o=e.label,s=o===void 0?{}:o,l=(r=s.margin)!==null&&r!==void 0?r:Je,d=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},u=xd(),c=_d,h=(function(v){function p(){var b;X(this,p);for(var m=arguments.length,f=new Array(m),g=0;g<m;g++)f[g]=arguments[g];return b=ne(this,p,[].concat(f)),T(b,"totalCount",0),T(b,"bufferCapacity",0),b}return ae(p,v),K(p,[{key:"getDefinition",value:function(){var m=WebGL2RenderingContext,f=m.FLOAT,g=m.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:u,FRAGMENT_SHADER_SOURCE:c,METHOD:g,UNIFORMS:["u_matrix","u_resolution","u_labelPixelSnapping","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_atlasTexture"],ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:f},{name:"a_atlasRect",size:4,type:f},{name:"a_attachmentSize",size:2,type:f},{name:"a_positionMode",size:1,type:f},{name:"a_attachmentPlacement",size:1,type:f},{name:"a_labelWidth",size:1,type:f},{name:"a_labelHeight",size:1,type:f},{name:"a_textHeight",size:1,type:f},{name:"a_labelAngle",size:1,type:f}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:f}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processAttachment",value:function(m,f){var g=this.floats,y=m*this.STRIDE;g[y++]=f.nodeIndex,g[y++]=f.atlasX,g[y++]=f.atlasY,g[y++]=f.atlasW,g[y++]=f.atlasH,g[y++]=f.attachWidth,g[y++]=f.attachHeight,g[y++]=f.positionMode,g[y++]=f.attachmentPlacement,g[y++]=f.labelWidth,g[y++]=f.labelHeight,g[y++]=f.textHeight,g[y++]=f.labelAngle}},{key:"setUniforms",value:function(m,f){var g=f.gl,y=f.uniformLocations;g.uniformMatrix3fv(y.u_matrix,!1,m.matrix),g.uniform2f(y.u_resolution,m.width*m.pixelRatio,m.height*m.pixelRatio),g.uniform1f(y.u_labelPixelSnapping,m.labelPixelSnapping),g.uniform1f(y.u_sizeRatio,m.sizeRatio),g.uniform1f(y.u_correctionRatio,m.correctionRatio),g.uniform1f(y.u_cameraAngle,m.cameraAngle),g.uniform1f(y.u_pixelRatio,m.pixelRatio),g.uniform1f(y.u_labelMargin,p.labelMargin),g.uniform1f(y.u_zoomLabelSizeRatio,1/d(m.zoomRatio)),g.uniform1i(y.u_nodeDataTexture,m.nodeDataTextureUnit),g.uniform1i(y.u_nodeDataTextureWidth,m.nodeDataTextureWidth),g.uniform1i(y.u_nodeFrameTexture,m.nodeFrameTextureUnit),g.uniform1i(y.u_nodeFrameTextureWidth,m.nodeFrameTextureWidth),g.uniform1i(y.u_atlasTexture,Xt)}},{key:"reallocateAttachments",value:function(m){this.totalCount=m,m>this.bufferCapacity&&(this.bufferCapacity=Math.max(m,Math.ceil(this.bufferCapacity*1.5)||10),de(p,"reallocate",this,3)([this.bufferCapacity]))}},{key:"hasNothingToRender",value:function(){return this.totalCount===0}},{key:"drawWebGL",value:function(m,f){var g=f.gl;this.totalCount!==0&&g.drawArraysInstanced(m,0,this.VERTICES,this.totalCount)}}])})(Ue);return T(h,"labelMargin",l),new h(n,a,t)}function Mi(n){var a,t,e=n.shapes,r=n.shapeGlobalIds,i=e.length===1?"float inradiusFactor = ".concat(J((a=e[0].inradiusFactor)!==null&&a!==void 0?a:1),";"):"float inradiusFactor = ".concat(J((t=e[0].inradiusFactor)!==null&&t!==void 0?t:1),`;
  switch (int(shapeId)) {
`).concat(e.map(function(s,l){var d,u=r?r[l]:l;return"    case ".concat(u,": inradiusFactor = ").concat(J((d=s.inradiusFactor)!==null&&d!==void 0?d:1),"; break;")}).join(`
`),`
    default: break;
  }`),o=`#version 300 es

in float a_nodeIndex;
in float a_labelWidth;
in float a_labelHeight;
in float a_textHeight;
in float a_positionMode;
in float a_labelAngle;
in vec4 a_backdropColor;
in vec4 a_backdropShadowColor;
in float a_backdropShadowBlur;
in float a_backdropPadding;
in vec4 a_backdropBorderColor;
in vec4 a_backdropExtra; // [borderWidth, cornerRadius, labelPadding, area]
in vec2 a_labelBoxOffset;
in vec2 a_quadCorner;

uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_labelMargin;
uniform float u_zoomLabelSizeRatio;
uniform float u_labelPixelSnapping;
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_nodeFrameTexture;
uniform int u_nodeFrameTextureWidth;

out vec2 v_uv;
out vec2 v_nodeCenter;
out float v_nodeRadius;
out vec2 v_labelCenter;
out vec2 v_labelHalfSize;
out float v_aaWidth;
out float v_shapeId;
out float v_nodeRotation;
out float v_labelAngle;
out vec4 v_backdropColor;
out vec4 v_backdropShadowColor;
out float v_backdropShadowBlur;
out float v_backdropPadding;
out vec4 v_backdropBorderColor;
out float v_backdropBorderWidth;
out float v_backdropCornerRadius;
out float v_backdropArea;

`.concat(Ce,`
`).concat(We,`
`).concat(et,`

void main() {
  int nodeIdx = int(a_nodeIndex);

  // Node data: (x, y, size, shapeId). shapeId (global) is forwarded to the
  // fragment shader, which keeps the shape SDF for the outline.
  vec4 nodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  vec2 nodePosition = nodeData.xy;
  float nodeSize = nodeData.z;
  float shapeId = nodeData.w;

  // Per-node rotation alignment (0 = viewport, 1 = graph). nodeRotation drives
  // the fragment's shape outline; labelRotation turns the label box with camera.
  vec4 nodeFlags = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  float nodeRotation = nodeFlags.r;
  float labelRotation = nodeFlags.g;
  v_nodeRotation = nodeRotation;

  `).concat(Na,`
  // CSS pixel attributes are multiplied by u_pixelRatio to match nodeRadiusPixels,
  // which is already in physical pixels (nodeRadiusNDC * u_resolution.x / 2.0).
  float padding = a_backdropPadding * u_pixelRatio;
  float shadowBlur = a_backdropShadowBlur * u_pixelRatio;
  // Unpack a_backdropExtra: [borderWidth, cornerRadius, labelPadding, area]
  float borderWidth = a_backdropExtra.x * u_pixelRatio;
  float cornerRadius = a_backdropExtra.y * u_pixelRatio;
  float labelPad = a_backdropExtra.z * u_pixelRatio;
  float backdropArea = a_backdropExtra.w;
  // Use 2x shadowBlur so the Gaussian fully decays before the quad edge
  float totalExpansion = shadowBlur * 2.0 + borderWidth;
  float enlargedRadius = nodeRadiusPixels + padding;

  // Circumscribed radius for the quad bounds. Non-circular shapes reach past
  // their inradius out to their circumradius (= enlargedRadius / inradiusFactor),
  // in any direction once rotated. The axis-aligned quad must contain that, or
  // the fill/shadow gets clipped (square corners, triangle tip, etc.).
  `).concat(i,`
  float boundRadius = enlargedRadius / inradiusFactor;

  // Apply zoom-dependent label size scaling
  float zoomScale = u_zoomLabelSizeRatio;
  float labelW = a_labelWidth * zoomScale * u_pixelRatio;
  float labelH = a_labelHeight * zoomScale * u_pixelRatio;
  float labelMargin = u_labelMargin * zoomScale * u_pixelRatio;

  // Only apply labelPad when a label is actually present
  float effectiveLabelPad = labelW > 0.0 ? labelPad : 0.0;
  vec2 labelHalfSize = vec2(labelW * 0.5 + effectiveLabelPad, labelH * 0.5 + effectiveLabelPad);
  vec2 labelOffset = vec2(0.0);

  // Effective label angle: intrinsic angle plus the camera angle when the label
  // is graph-aligned, so the box orbits the node in lockstep with the frame-pass.
  float labelAngle = a_labelAngle - labelRotation * u_cameraAngle;
  float la_c = cos(labelAngle);
  float la_s = sin(labelAngle);
  mat2 labelRotMat = mat2(la_c, -la_s, la_s, la_c);

  vec3 nodeClip = u_matrix * vec3(nodePosition, 1.0);
  vec2 snapDelta = vec2(0.0);

  if (labelW > 0.0) {
    // labelW > 0.0 means this node's label is displayed, so the frame-pass wrote
    // its edge distance this frame.
    float edgeDistPixels = nodeRadiusPixels * readFrameTexel(u_nodeFrameTexture, u_nodeFrameTextureWidth, nodeIdx).r;
    // labelMargin matches the label shader's margin (gap from node edge to text)
    float labelStart = edgeDistPixels + labelMargin;
    // Above/below center on the actual glyph height, not the font line box, so
    // the box stays aligned with the rendered text (matches labelBoxCenter()).
    float textHalf = a_textHeight * zoomScale * u_pixelRatio * 0.5;

    // Snap node center to pixel grid so label/backdrop/attachment move as a unit
    vec2 nodeScreen = vec2(
      (nodeClip.x + 1.0) * u_resolution.x,
      (1.0 - nodeClip.y) * u_resolution.y
    ) * 0.5;
    snapDelta = (round(nodeScreen) - nodeScreen) * u_labelPixelSnapping;

    if (a_positionMode < 0.5) {
      // Right: box spans from node center to text end + padding
      float boxRightEdge = labelStart + labelW + labelPad;
      labelOffset = vec2(boxRightEdge * 0.5, 0.0);
      labelHalfSize.x = boxRightEdge * 0.5;
    } else if (a_positionMode < 1.5) {
      // Left: mirror of right
      float boxLeftEdge = labelStart + labelW + labelPad;
      labelOffset = vec2(-boxLeftEdge * 0.5, 0.0);
      labelHalfSize.x = boxLeftEdge * 0.5;
    } else if (a_positionMode < 2.5) {
      // Above: text bottom at labelStart, centered horizontally
      labelOffset = vec2(0.0, -(labelStart + textHalf));
    } else if (a_positionMode < 3.5) {
      // Below: text top at labelStart, centered horizontally
      labelOffset = vec2(0.0, labelStart + textHalf);
    }
    // over (>=4): labelOffset stays (0,0) \u2014 text centered on the node.

    // The attachment-cover shift is in label space (like the attachment itself),
    // so rotate it together with the position offset \u2014 otherwise the box drifts
    // off the attachment as the label angle grows.
    labelOffset = labelRotMat * (labelOffset + a_labelBoxOffset * zoomScale * u_pixelRatio);
  }

  // For node-only mode, zero out label dimensions
  if (backdropArea > 0.5 && backdropArea < 1.5) {
    labelHalfSize = vec2(0.0);
    labelOffset = vec2(0.0);
  }

  vec2 minBound, maxBound;

  bool hasLabelBounds = labelW > 0.0 && (backdropArea > 1.5 || backdropArea < 0.5);

  if (hasLabelBounds) {
    // Union with label bounds (area=both) or label-only bounds (area=label)
    vec2 labelMin, labelMax;

    if (a_labelAngle != 0.0) {
      vec2 corner1 = labelOffset + labelRotMat * vec2(-labelHalfSize.x, -labelHalfSize.y);
      vec2 corner2 = labelOffset + labelRotMat * vec2(labelHalfSize.x, -labelHalfSize.y);
      vec2 corner3 = labelOffset + labelRotMat * vec2(labelHalfSize.x, labelHalfSize.y);
      vec2 corner4 = labelOffset + labelRotMat * vec2(-labelHalfSize.x, labelHalfSize.y);
      labelMin = min(min(corner1, corner2), min(corner3, corner4));
      labelMax = max(max(corner1, corner2), max(corner3, corner4));
    } else {
      labelMin = labelOffset - labelHalfSize;
      labelMax = labelOffset + labelHalfSize;
    }

    if (backdropArea > 1.5) {
      // Label-only: bounds from label rect only
      minBound = labelMin - totalExpansion;
      maxBound = labelMax + totalExpansion;
    } else {
      // Both: union of node + label
      minBound = min(-vec2(boundRadius), labelMin) - totalExpansion;
      maxBound = max(vec2(boundRadius), labelMax) + totalExpansion;
    }
  } else {
    // Node-only or no visible label
    float totalRadius = boundRadius + totalExpansion;
    minBound = -vec2(totalRadius);
    maxBound = vec2(totalRadius);
  }

  vec2 quadSize = maxBound - minBound;
  vec2 quadCenter = (minBound + maxBound) * 0.5;

  vec2 localPos = quadCenter + a_quadCorner * quadSize * 0.5 + snapDelta;
  vec2 ndcOffset = localPos * 2.0 / u_resolution;
  ndcOffset.y = -ndcOffset.y;

  gl_Position = vec4(nodeClip.xy + ndcOffset, 0.0, 1.0);

  v_uv = localPos;
  v_nodeCenter = vec2(0.0);
  v_nodeRadius = nodeRadiusPixels;
  v_labelCenter = labelOffset;
  v_labelHalfSize = labelHalfSize;
  v_aaWidth = 1.0;
  v_shapeId = shapeId;
  v_labelAngle = labelAngle;
  v_backdropColor = a_backdropColor;
  v_backdropShadowColor = a_backdropShadowColor;
  v_backdropShadowBlur = a_backdropShadowBlur;
  v_backdropPadding = a_backdropPadding;
  v_backdropBorderColor = a_backdropBorderColor;
  v_backdropBorderWidth = borderWidth;
  v_backdropCornerRadius = cornerRadius;
  v_backdropArea = backdropArea;
}
`);return o}function Gi(n){var a=n.shapes,t=n.shapeGlobalIds,e=Xn(a),r=xt(a).map(function(f){return"uniform ".concat(f.type," ").concat(f.name,";")}).join(`
`),i;if(a.length===1){var o=a[0],s=o.uniforms.filter(function(f){return f.type==="float"}),l=s.map(function(f){var g;return J((g=f.value)!==null&&g!==void 0?g:0)}),d=l.length>0?"sdf_".concat(o.name,"(nodeUV, 1.0, ").concat(l.join(", "),")"):"sdf_".concat(o.name,"(nodeUV, 1.0)");i="float nodeSdfNormalized = ".concat(d,";")}else{var u=a.map(function(f,g){var y=f.uniforms.filter(function(D){return D.type==="float"}),x=y.map(function(D){var E;return J((E=D.value)!==null&&E!==void 0?E:0)}),_=x.length>0?"sdf_".concat(f.name,"(nodeUV, 1.0, ").concat(x.join(", "),")"):"sdf_".concat(f.name,"(nodeUV, 1.0)"),S=t?t[g]:g;return"    case ".concat(S,": nodeSdfNormalized = ").concat(_,"; break;")}).join(`
`),c=a[0],h=c.uniforms.filter(function(f){return f.type==="float"}),v=h.map(function(f){var g;return J((g=f.value)!==null&&g!==void 0?g:0)}),p=v.length>0?"sdf_".concat(c.name,"(nodeUV, 1.0, ").concat(v.join(", "),")"):"sdf_".concat(c.name,"(nodeUV, 1.0)");i=`float nodeSdfNormalized;
  int shapeId = int(v_shapeId);
  switch (shapeId) {
`.concat(u,`
    default: nodeSdfNormalized = `).concat(p,`;
  }`)}var b=`float effectiveRadius = max(enlargedRadius - cornerRadius, 0.01);
  float ca = u_cameraAngle * v_nodeRotation;
  float ca_c = cos(ca);
  float ca_s = sin(ca);
  vec2 rotatedScreenUV = mat2(ca_c, -ca_s, ca_s, ca_c) * screenUV;
  vec2 nodeUV = vec2(rotatedScreenUV.x, -rotatedScreenUV.y) / effectiveRadius;`,m=`#version 300 es
precision highp float;

in vec2 v_uv;
in vec2 v_nodeCenter;
in float v_nodeRadius;
in vec2 v_labelCenter;
in vec2 v_labelHalfSize;
in float v_aaWidth;
in float v_shapeId;
in float v_nodeRotation;
in float v_labelAngle;
in vec4 v_backdropColor;
in vec4 v_backdropShadowColor;
in float v_backdropShadowBlur;
in float v_backdropPadding;
in vec4 v_backdropBorderColor;
in float v_backdropBorderWidth;
in float v_backdropCornerRadius;
in float v_backdropArea;

uniform float u_cameraAngle;
`.concat(r,`

layout(location = 0) out vec4 fragColor;
layout(location = 1) out vec4 fragPicking;

`).concat(e,`
`).concat(Ti,`
`).concat(Si,`
`).concat(Ei,`
`).concat(Ai,`

void main() {
  vec4 backdropColor = v_backdropColor;
  vec4 shadowColor = v_backdropShadowColor;
  float shadowBlur = v_backdropShadowBlur;
  float padding = v_backdropPadding;
  vec4 borderColor = v_backdropBorderColor;
  float borderWidth = v_backdropBorderWidth;
  float cornerRadius = v_backdropCornerRadius;

  float enlargedRadius = v_nodeRadius + padding;
  vec2 screenUV = v_uv - v_nodeCenter;
  `).concat(b,`

  // Query the correct shape SDF based on shapeId
  `).concat(i,`
  float nodeSdfPixels = nodeSdfNormalized * effectiveRadius - cornerRadius;

  // Label SDF with optional corner radius and rotation
  float labelSdfPixels;
  if (v_labelHalfSize.x > 0.0) {
    vec2 labelP = v_uv - v_labelCenter;
    labelSdfPixels = sdfRoundedRotatedBox(labelP, v_labelHalfSize, v_labelAngle, cornerRadius);
  } else {
    labelSdfPixels = 10000.0;
  }

  // Select area: 0=both, 1=node, 2=label
  float combinedSdf;
  if (v_backdropArea > 1.5) {
    combinedSdf = labelSdfPixels;
  } else if (v_backdropArea > 0.5) {
    combinedSdf = nodeSdfPixels;
  } else {
    combinedSdf = min(nodeSdfPixels, labelSdfPixels);
  }

  // Fill + border composite
  float outerEdge = smoothstep(v_aaWidth, -v_aaWidth, combinedSdf);
  vec4 background;
  if (borderWidth > 0.5) {
    float innerEdge = smoothstep(v_aaWidth, -v_aaWidth, combinedSdf + borderWidth);
    float fillAlpha = innerEdge * backdropColor.a;
    vec4 fill = vec4(backdropColor.rgb * fillAlpha, fillAlpha);
    float borderAlpha = (outerEdge - innerEdge) * borderColor.a;
    vec4 border = vec4(borderColor.rgb * borderAlpha, borderAlpha);
    background = fill + border * (1.0 - fill.a);
  } else {
    float fillAlpha = outerEdge * backdropColor.a;
    background = vec4(backdropColor.rgb * fillAlpha, fillAlpha);
  }

  // Gaussian-like shadow falloff (mimics canvas shadowBlur)
  vec4 shadow = vec4(0.0);
  float sigma = shadowBlur / 2.5;
  if (sigma > 0.001) {
    float shadowDist = max(0.0, combinedSdf);
    float shadowAlpha = exp(-(shadowDist * shadowDist) / (2.0 * sigma * sigma)) * shadowColor.a;
    shadow = vec4(shadowColor.rgb * shadowAlpha, shadowAlpha);
  }

  fragColor = background + shadow * (1.0 - background.a);
  fragPicking = vec4(0.0);
}
`);return m}function Oi(n){var a=["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_labelPixelSnapping","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth"],t=M(xt(n)),e;try{for(t.s();!(e=t.n()).done;){var r=e.value;a.includes(r.name)||a.push(r.name)}}catch(i){t.e(i)}finally{t.f()}return a}function Bi(n){return{vertexShader:Mi(n),fragmentShader:Gi(n),uniforms:Oi(n.shapes)}}function Wi(n,a,t,e){var r,i,o=e.label,s=o===void 0?{}:o,l=e.shapes,d=e.shapeGlobalIds;if(l.length===0)throw new Error("createBackdropProgram: at least one shape must be provided in 'shapes'");var u=(r=s.margin)!==null&&r!==void 0?r:5,c=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},h={shapes:l,shapeGlobalIds:d},v=Bi(h),p=(function(b){function m(){var f;X(this,m);for(var g=arguments.length,y=new Array(g),x=0;x<g;x++)y[x]=arguments[x];return f=ne(this,m,[].concat(y)),T(f,"totalBackdropCount",0),T(f,"bufferCapacity",0),f}return ae(m,b),K(m,[{key:"getDefinition",value:function(){var g=WebGL2RenderingContext,y=g.FLOAT,x=g.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:v.vertexShader,FRAGMENT_SHADER_SOURCE:v.fragmentShader,METHOD:x,UNIFORMS:v.uniforms,ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:y},{name:"a_labelWidth",size:1,type:y},{name:"a_labelHeight",size:1,type:y},{name:"a_textHeight",size:1,type:y},{name:"a_positionMode",size:1,type:y},{name:"a_labelAngle",size:1,type:y},{name:"a_backdropColor",size:4,type:y},{name:"a_backdropShadowColor",size:4,type:y},{name:"a_backdropShadowBlur",size:1,type:y},{name:"a_backdropPadding",size:1,type:y},{name:"a_backdropBorderColor",size:4,type:y},{name:"a_backdropExtra",size:4,type:y},{name:"a_labelBoxOffset",size:2,type:y}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:y}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processBackdrop",value:function(g,y){var x=this.floats,_=this.STRIDE,S=g*_;x[S++]=y.nodeIndex,x[S++]=y.labelWidth,x[S++]=y.labelHeight,x[S++]=y.textHeight,x[S++]=Qe[y.position],x[S++]=y.labelAngle,x[S++]=y.backdropColor[0],x[S++]=y.backdropColor[1],x[S++]=y.backdropColor[2],x[S++]=y.backdropColor[3],x[S++]=y.backdropShadowColor[0],x[S++]=y.backdropShadowColor[1],x[S++]=y.backdropShadowColor[2],x[S++]=y.backdropShadowColor[3],x[S++]=y.backdropShadowBlur,x[S++]=y.backdropPadding,x[S++]=y.backdropBorderColor[0],x[S++]=y.backdropBorderColor[1],x[S++]=y.backdropBorderColor[2],x[S++]=y.backdropBorderColor[3],x[S++]=y.backdropBorderWidth,x[S++]=y.backdropCornerRadius,x[S++]=y.backdropLabelPadding,x[S++]=y.backdropArea,x[S++]=y.labelBoxOffset[0],x[S++]=y.labelBoxOffset[1]}},{key:"setUniforms",value:function(g,y){var x=y.gl,_=y.uniformLocations;x.uniformMatrix3fv(_.u_matrix,!1,g.matrix),x.uniform1f(_.u_sizeRatio,g.sizeRatio),x.uniform1f(_.u_correctionRatio,g.correctionRatio),x.uniform1f(_.u_cameraAngle,g.cameraAngle),x.uniform2f(_.u_resolution,g.width*g.pixelRatio,g.height*g.pixelRatio),x.uniform1f(_.u_pixelRatio,g.pixelRatio),x.uniform1f(_.u_labelMargin,m.labelMargin),x.uniform1f(_.u_zoomLabelSizeRatio,1/c(g.zoomRatio)),x.uniform1f(_.u_labelPixelSnapping,g.labelPixelSnapping),x.uniform1i(_.u_nodeDataTexture,g.nodeDataTextureUnit),x.uniform1i(_.u_nodeDataTextureWidth,g.nodeDataTextureWidth),x.uniform1i(_.u_nodeFrameTexture,g.nodeFrameTextureUnit),x.uniform1i(_.u_nodeFrameTextureWidth,g.nodeFrameTextureWidth);var S=M(xt(l)),D;try{for(S.s();!(D=S.n()).done;){var E=D.value;this.setTypedUniform(E,y)}}catch(A){S.e(A)}finally{S.f()}}},{key:"hasNothingToRender",value:function(){return this.totalBackdropCount===0}},{key:"drawWebGL",value:function(g,y){var x=y.gl;this.totalBackdropCount!==0&&(this.isInstanced?x.drawArraysInstanced(g,0,this.VERTICES,this.totalBackdropCount):x.drawArrays(g,0,this.totalBackdropCount*this.VERTICES))}},{key:"reallocate",value:function(g){this.totalBackdropCount=g,g>this.bufferCapacity&&(this.bufferCapacity=Math.max(g,Math.ceil(this.bufferCapacity*1.5)||10),de(m,"reallocate",this,3)([this.bufferCapacity]))}}])})(Ue);return T(p,"labelMargin",u),new p(n,a,t)}function Ui(n,a){var t=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_pickingPadding","u_nodeDataTexture","u_layerAttributeTexture"]),e=new Set,r=n.flatMap(function(h){return h.uniforms}).filter(function(h){return t.has(h.name)||e.has(h.name)?!1:(e.add(h.name),!0)}).map(function(h){return"uniform ".concat(h.type," ").concat(h.name,";")}).join(`
`),i=a.flatMap(function(h){return h.uniforms}).filter(function(h){return t.has(h.name)||e.has(h.name)?!1:(e.add(h.name),!0)}).map(function(h){return"uniform ".concat(h.type," ").concat(h.name,";")}).join(`
`),o=new Set,s=a.flatMap(function(h){return h.attributes}).filter(function(h){var v=h.name.replace(/^a_/,"");return o.has(v)?!1:(o.add(v),!0)}).map(function(h){var v=h.name.replace(/^a_/,""),p=h.size===1?"float":"vec".concat(h.size);return"out ".concat(p," v_").concat(v,";")}).join(`
`),l=Li(Re(a),{varPrefix:"layer",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),d=l.fetchCode,u=l.varyingAssignments,c=`#version 300 es

// Standard node attributes (per instance) - minimal buffer usage
in float a_nodeIndex;  // Index into node data texture AND layer attribute texture
in vec4 a_id;          // Node ID for picking
in float a_opacity;    // Node opacity, applied once to the final fragment

// Constant attributes (per vertex, same for all instances)
in vec2 a_quadCorner;  // (-1,-1), (1,-1), (1,1), (-1,1) for quad corners

// Standard uniforms
uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
#ifdef PICKING_MODE
uniform float u_pickingPadding;
#endif
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;

// Layer attribute texture uniforms
uniform sampler2D u_layerAttributeTexture;
uniform int u_layerAttributeTextureWidth;
uniform int u_layerAttributeTexelsPerNode;

`.concat(r,`
`).concat(i,`

// Standard varyings
out vec2 v_uv;                    // Normalized coordinates [-1, 1]
out vec4 v_id;
out float v_opacity;
out float v_antialiasingWidth;    // Width for antialiasing in UV space
out float v_pixelSize;            // Node size in pixels (for pixel-mode borders)
out float v_pixelToUV;            // Conversion factor: multiply by this to convert screen pixels to UV units
out float v_shapeId;              // Shape ID for multi-shape programs

// Layer varyings
`).concat(s,`

// Node-data fetch helpers (geometry texel + rotation-flags texel)
`).concat(Ce,`
`).concat(We,`

void main() {
  // Fetch node geometry: vec4(x, y, size, shapeId).
  int nodeIdx = int(a_nodeIndex);

  // Hidden nodes are flagged with a negative row by NodeProgram.process(). Push
  // the whole quad outside the clip volume: every vertex lands at the same
  // out-of-range position, so the primitive is fully clipped and rasterizes
  // nothing \u2014 neither to the frame buffer nor to the picking buffer.
  if (nodeIdx < 0) {
    gl_Position = vec4(2.0, 0.0, 0.0, 1.0);
    v_id = vec4(0.0);
    return;
  }

  vec4 nodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  vec2 a_position = nodeData.xy;
  float a_size = nodeData.z;
  v_shapeId = nodeData.w;  // Pass shape ID to fragment shader

  // Per-node rotation alignment: 0 = viewport (screen-upright), 1 = graph.
  float nodeRotation = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx).r;

`).concat(d,`

  // Calculate the actual size in pixels
  float size = a_size * u_correctionRatio / u_sizeRatio * 2.0;

  // In PICKING_MODE, inflate the quad by nodePickingPadding pixels on each side
  #ifdef PICKING_MODE
    float paddedSize = size + u_pickingPadding * u_correctionRatio;
    vec2 offset = a_quadCorner * paddedSize;
  #else
    vec2 offset = a_quadCorner * size;
  #endif
  // Counter-rotate the quad offset so viewport-aligned nodes stay upright as the
  // camera turns. Graph-aligned nodes (nodeRotation=1) skip it and turn with the
  // camera. The angle scales by (1 - nodeRotation) so both fall out of one path.
  {
    float ca = u_cameraAngle * (1.0 - nodeRotation);
    float c = cos(ca);
    float s = sin(ca);
    offset = mat2(c, s, -s, c) * offset;
  }
  vec2 position = a_position + offset;

  gl_Position = vec4(
    (u_matrix * vec3(position, 1)).xy,
    0,
    1
  );

  // In PICKING_MODE, UV is scaled beyond [-1, 1] to match the inflated quad
  #ifdef PICKING_MODE
    v_uv = a_quadCorner * (paddedSize / size);
  #else
    v_uv = a_quadCorner;
  #endif

  // Pass ID to fragment shader
  v_id = a_id;
  v_opacity = a_opacity;

  // Pass pixel size for layers that need pixel-mode calculations
  // Multiply by 2 because 'size' is half-width (offset from center), not full diameter
  v_pixelSize = size * 2.0;

  // Conversion factor from screen pixels to UV units
  // Same derivation as v_antialiasingWidth which represents ~1 pixel in UV space
  // P pixels in UV space = P * u_correctionRatio / size
  v_pixelToUV = u_correctionRatio / size;

  // We use an antialiasing width of 1px (so v_pixelToUV)
  v_antialiasingWidth = v_pixelToUV;

  // Pass layer attributes to fragment shader (fetched from texture)
`).concat(u,`
}
`);return c}function Hi(n,a,t){var e=arguments.length>3&&arguments[3]!==void 0?arguments[3]:!0,r=a.map(function(p,b){var m="layer_".concat(p.name),f=[].concat(V(p.attributes.map(function(g){return"v_".concat(g.name.replace(/^a_/,""))})),V(p.uniforms.map(function(g){return g.name}))).join(", ");return"  // Layer ".concat(b+1,": ").concat(p.name,`
  color = blendOver(color, `).concat(m,"(").concat(f,"));")}).join(`

`),i=new Set(["u_correctionRatio"]),o=new Set,s=n.flatMap(function(p){return p.uniforms}).filter(function(p){return i.has(p.name)||o.has(p.name)?!1:(o.add(p.name),!0)}).map(function(p){return"uniform ".concat(p.type," ").concat(p.name,";")}).join(`
`),l=a.flatMap(function(p){return p.uniforms}).filter(function(p){return i.has(p.name)||o.has(p.name)?!1:(o.add(p.name),!0)}).map(function(p){return"uniform ".concat(p.type," ").concat(p.name,";")}).join(`
`),d=new Set,u=a.flatMap(function(p){return p.attributes}).filter(function(p){var b=p.name.replace(/^a_/,"");return d.has(b)?!1:(d.add(b),!0)}).map(function(p){var b=p.name.replace(/^a_/,""),m=p.size===1?"float":"vec".concat(p.size);return"in ".concat(m," v_").concat(b,";")}).join(`
`),c=Xn(n),h=Ni(n,t),v=`#version 300 es
precision highp float;

// Standard varyings
in vec2 v_uv;
in vec4 v_id;
in float v_opacity;
in float v_antialiasingWidth;
in float v_pixelSize;
in float v_pixelToUV;
in float v_shapeId;  // Shape ID for multi-shape programs

// Standard uniforms (needed for some layer calculations like pixel-mode borders)
uniform float u_correctionRatio;
#ifdef PICKING_MODE
uniform float u_pickingPadding;
#endif

// Shape uniforms
`.concat(s,`

// Layer uniforms
`).concat(l,`

// Layer varyings
`).concat(u,`

// Fragment output (single target - picking handled via separate pass)
out vec4 fragColor;

// LayerContext struct - provides rendering context to all layers
struct LayerContext {
  float sdf;             // Signed distance from shape boundary (negative inside)
  vec2 uv;               // UV coordinates [-1, 1], center at (0,0)
  float shapeSize;       // Effective shape size (~diameter) in UV space (1.0 - aaWidth)
  float shapeHalfSize;   // Effective shape half size (~radius) in UV space
  float pixelSize;       // Node full size (~diameter) in screen pixels
  float aaWidth;         // Anti-aliasing width for smooth transitions
  float correctionRatio; // Scaling factor for consistent rendering across zoom levels
  float pixelToUV;       // Conversion factor: multiply screen pixels by this to get UV units
  float inradiusFactor;  // Ratio of inradius to circumradius (shape depth factor)
};

LayerContext context;  // Global instance, populated before layer calls

// Alpha "over" compositing for layer blending
vec4 blendOver(vec4 bg, vec4 fg) {
  float a = fg.a;
  return vec4(mix(bg.rgb, fg.rgb, a), bg.a + a * (1.0 - bg.a));
}

// SDF shape functions
`).concat(c,`

// Shape selector function (sets context.sdf and context.inradiusFactor)
`).concat(h,`

// Layer functions
`).concat(a.map(function(p){return p.glsl}).join(`

`),`

void main() {
  // 1. Setup LayerContext (available to all layer functions)
  context.shapeSize = 1.0 - v_antialiasingWidth;
  context.shapeHalfSize = context.shapeSize * 0.5;
  context.pixelSize = v_pixelSize;
  context.uv = v_uv;
  context.aaWidth = v_antialiasingWidth;
  context.correctionRatio = u_correctionRatio;
  context.pixelToUV = v_pixelToUV;

  // Query shape SDF based on shapeId (sets context.sdf and context.inradiusFactor)
  queryNodeSDF(int(v_shapeId), v_uv, context.shapeSize);

  // 2. Early discard for pixels fully outside the shape (with AA margin)
  // In PICKING_MODE, allow extra fragments up to the picking padding distance
  #ifdef PICKING_MODE
    if (context.sdf > u_pickingPadding * v_pixelToUV + context.aaWidth) discard;
  #else
    if (context.sdf > context.aaWidth) discard;
  #endif

  // 3. Apply layers sequentially with "over" compositing
  vec4 color = vec4(0.0);

`).concat(r,`

  #ifdef PICKING_MODE
    // Picking pass: output node ID for pixels within the picking area.
    if (context.sdf > u_pickingPadding * v_pixelToUV) discard;
    fragColor = v_id;
  #else
`).concat(e?`    // Visual pass: apply antialiasing at shape boundary, node opacity once
    // smoothstep provides smooth transition from opaque to transparent
    float alpha = smoothstep(context.aaWidth, -context.aaWidth, context.sdf) * v_opacity;`:`    // Visual pass: hard-edged (no anti-aliasing gradient) shape boundary, node opacity applied once
    float alpha = (context.sdf < 0.0 ? 1.0 : 0.0) * v_opacity;`,`
    // Mix with transparent to fade both color AND alpha together (avoids bright halo)
    fragColor = mix(vec4(0.0), color, alpha);
  #endif
}
`);return v}function $i(n,a){var t=new Set;return t.add("u_matrix"),t.add("u_sizeRatio"),t.add("u_correctionRatio"),t.add("u_cameraAngle"),t.add("u_pickingPadding"),t.add("u_nodeDataTexture"),t.add("u_nodeDataTextureWidth"),t.add("u_layerAttributeTexture"),t.add("u_layerAttributeTextureWidth"),t.add("u_layerAttributeTexelsPerNode"),n.forEach(function(e){e.uniforms.forEach(function(r){return t.add(r.name)})}),a.forEach(function(e){e.uniforms.forEach(function(r){return t.add(r.name)})}),Array.from(t)}function Vi(n){var a=WebGL2RenderingContext,t=a.UNSIGNED_BYTE,e=a.FLOAT;return[{name:"a_nodeIndex",size:1,type:e},{name:"a_id",size:4,type:t,normalized:!0},{name:"a_opacity",size:1,type:e}]}function Fa(n){var a=n.shapes,t=n.layers,e=n.shapeGlobalIds,r=n.antialias,i=r===void 0?!0:r;return{vertexShader:Ui(a,t),fragmentShader:Hi(a,t,e,i),uniforms:$i(a,t),attributes:Vi()}}var Oa=(function(n){function a(){var t;X(this,a);for(var e=arguments.length,r=new Array(e),i=0;i<e;i++)r[i]=arguments[i];return t=ne(this,a,[].concat(r)),T(t,"totalCharacterCount",0),T(t,"bufferCapacity",0),t}return ae(a,n),K(a,[{key:"processLabel",value:function(e,r,i){if(i.hidden||!i.text)return 0;for(var o=i.text,s=o.length,l=0;l<s;l++){var d=o[l];this.processCharacter(r+l,i,d,l)}return s}},{key:"hasNothingToRender",value:function(){return this.totalCharacterCount===0}},{key:"drawWebGL",value:function(e,r){var i=r.gl;this.totalCharacterCount!==0&&(this.isInstanced?i.drawArraysInstanced(e,0,this.VERTICES,this.totalCharacterCount):i.drawArrays(e,0,this.totalCharacterCount*this.VERTICES))}},{key:"reallocate",value:function(e){this.totalCharacterCount=e,e>this.bufferCapacity&&(this.bufferCapacity=Math.max(e,Math.ceil(this.bufferCapacity*1.5)||1e3),de(a,"reallocate",this,3)([this.bufferCapacity]))}}])})(Ue);function Sd(){var n=`#version 300 es

in float a_nodeIndex;
in vec4 a_id;
in vec4 a_color;
in float a_labelWidth;
in float a_labelHeight;
in float a_textHeight;
in float a_positionMode;
in float a_labelAngle;
in float a_padding;
in vec2 a_quadCorner;

uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_labelMargin;
uniform float u_zoomLabelSizeRatio;
uniform float u_labelPixelSnapping;
uniform float u_pickingPadding;
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_nodeFrameTexture;
uniform int u_nodeFrameTextureWidth;

out vec4 v_id;
out vec4 v_color;

`.concat(Ce,`
`).concat(We,`
`).concat(et,`
`).concat(Ma,`

void main() {
  int nodeIdx = int(a_nodeIndex);

  // Node data: (x, y, size, shapeId).
  vec4 nodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  vec2 nodePosition = nodeData.xy;
  float nodeSize = nodeData.z;

  // Shape-aware edge distance, read once from the shared frame texture.
  float edgeDist = readFrameTexel(u_nodeFrameTexture, u_nodeFrameTextureWidth, nodeIdx).r;

  // Per-node label rotation alignment: 0 = viewport, 1 = label turns with camera.
  float labelRotation = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx).g;

  `).concat(Na,`

  float zoomScale = u_zoomLabelSizeRatio;
  float labelW = a_labelWidth * zoomScale * u_pixelRatio;
  float labelH = a_labelHeight * zoomScale * u_pixelRatio;
  float labelMargin = u_labelMargin * zoomScale * u_pixelRatio;
#ifdef PICKING_MODE
  float padding = u_pickingPadding * u_pixelRatio;
#else
  float padding = a_padding * u_pixelRatio;
#endif

  if (labelW <= 0.0) {
    gl_Position = vec4(2.0, 0.0, 0.0, 1.0);
    v_id = vec4(0.0);
    v_color = vec4(0.0);
    return;
  }

  vec2 labelHalfSize = vec2(labelW * 0.5 + padding, labelH * 0.5 + padding);
  vec2 labelOffset = vec2(0.0);

  // Graph-aligned labels add the camera angle so the rect orbits with the text.
  float labelAngle = a_labelAngle - labelRotation * u_cameraAngle;
  float la_c = cos(labelAngle);
  float la_s = sin(labelAngle);
  mat2 labelRotMat = mat2(la_c, -la_s, la_s, la_c);

  vec3 nodeClip = u_matrix * vec3(nodePosition, 1.0);
  vec2 nodeScreen = vec2(
    (nodeClip.x + 1.0) * u_resolution.x,
    (1.0 - nodeClip.y) * u_resolution.y
  ) * 0.5;
  vec2 snapDelta = (round(nodeScreen) - nodeScreen) * u_labelPixelSnapping;

  if (a_positionMode < 4.0) {
    float labelStart = nodeRadiusPixels * edgeDist + labelMargin;
    float textHalf = a_textHeight * zoomScale * u_pixelRatio * 0.5;
    // Box center uses the text half-size; the padding expands the quad below.
    labelOffset = labelRotMat * labelBoxCenter(a_positionMode, labelStart, vec2(labelW * 0.5, labelH * 0.5), textHalf);
  }

  // Rotate the rect with the label so it stays aligned with the (rotated) text.
  vec2 localPos = labelOffset + labelRotMat * (a_quadCorner * labelHalfSize);
  vec2 ndcOffset = (localPos + snapDelta) * 2.0 / u_resolution;
  ndcOffset.y = -ndcOffset.y;

  gl_Position = vec4(nodeClip.xy + ndcOffset, 0.0, 1.0);
  v_id = a_id;
  v_color = a_color;
}
`);return n}var Ed=`#version 300 es
precision highp float;

in vec4 v_id;
in vec4 v_color;

out vec4 fragColor;

void main() {
  #ifdef PICKING_MODE
    fragColor = v_id;
  #else
    if (v_color.a <= 0.0) discard;
    // v_color is non-premultiplied RGBA (0-1); convert to premultiplied for blending
    fragColor = vec4(v_color.rgb * v_color.a, v_color.a);
  #endif
}
`;function Ad(n,a,t,e){var r,i,o=e.label,s=o===void 0?{}:o,l=(r=s.margin)!==null&&r!==void 0?r:Je,d=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},u=Sd(),c=(function(h){function v(){var p;X(this,v);for(var b=arguments.length,m=new Array(b),f=0;f<b;f++)m[f]=arguments[f];return p=ne(this,v,[].concat(m)),T(p,"totalCount",0),T(p,"bufferCapacity",0),p}return ae(v,h),K(v,[{key:"getDefinition",value:function(){var b=WebGL2RenderingContext,m=b.FLOAT,f=b.UNSIGNED_BYTE,g=b.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:u,FRAGMENT_SHADER_SOURCE:Ed,METHOD:g,UNIFORMS:["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_labelPixelSnapping","u_pickingPadding","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth"],ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:m},{name:"a_id",size:4,type:f,normalized:!0},{name:"a_color",size:4,type:f,normalized:!0},{name:"a_labelWidth",size:1,type:m},{name:"a_labelHeight",size:1,type:m},{name:"a_textHeight",size:1,type:m},{name:"a_positionMode",size:1,type:m},{name:"a_labelAngle",size:1,type:m},{name:"a_padding",size:1,type:m}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:m}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processLabelBackground",value:function(b,m){var f=this.floats,g=this.ints,y=b*this.STRIDE;f[y++]=m.nodeIndex,g[y++]=m.id,f[y++]=m.color,f[y++]=m.labelWidth,f[y++]=m.labelHeight,f[y++]=m.textHeight,f[y++]=m.positionMode,f[y++]=m.labelAngle,f[y++]=m.padding}},{key:"setUniforms",value:function(b,m){var f=m.gl,g=m.uniformLocations;f.uniformMatrix3fv(g.u_matrix,!1,b.matrix),f.uniform1f(g.u_sizeRatio,b.sizeRatio),f.uniform1f(g.u_correctionRatio,b.correctionRatio),f.uniform1f(g.u_cameraAngle,b.cameraAngle),f.uniform2f(g.u_resolution,b.width*b.pixelRatio,b.height*b.pixelRatio),f.uniform1f(g.u_pixelRatio,b.pixelRatio),f.uniform1f(g.u_labelMargin,v.labelMargin),f.uniform1f(g.u_zoomLabelSizeRatio,1/d(b.zoomRatio)),f.uniform1f(g.u_labelPixelSnapping,b.labelPixelSnapping),f.uniform1f(g.u_pickingPadding,b.labelPickingPadding),f.uniform1i(g.u_nodeDataTexture,b.nodeDataTextureUnit),f.uniform1i(g.u_nodeDataTextureWidth,b.nodeDataTextureWidth),f.uniform1i(g.u_nodeFrameTexture,b.nodeFrameTextureUnit),f.uniform1i(g.u_nodeFrameTextureWidth,b.nodeFrameTextureWidth)}},{key:"hasNothingToRender",value:function(){return this.totalCount===0}},{key:"drawWebGL",value:function(b,m){var f=m.gl;this.totalCount!==0&&f.drawArraysInstanced(f.TRIANGLE_STRIP,0,this.VERTICES,this.totalCount)}},{key:"reallocate",value:function(b){this.totalCount=b,b>this.bufferCapacity&&(this.bufferCapacity=Math.max(b,Math.ceil(this.bufferCapacity*1.5)||10),de(v,"reallocate",this,3)([this.bufferCapacity]))}}])})(Ue);return T(c,"labelMargin",l),new c(n,a,t)}var Le={fontSize:64,buffer:8,radius:24,cutoff:.25,maxTextureSize:2048,debounceTimeout:100},Ht=2,Vt=1e20;function Rd(n,a,t,e,r){var i=n+r*4,o=document.createElement("canvas");o.width=i,o.height=i;var s=o.getContext("2d",{willReadFrequently:!0});return s.font="".concat(e," ").concat(t," ").concat(n,"px ").concat(a),s.textBaseline="alphabetic",s.textAlign="left",s.fillStyle="black",{ctx:s,canvasSize:i,gridOuter:new Float64Array(i*i),gridInner:new Float64Array(i*i),f:new Float64Array(i),z:new Float64Array(i+1),v:new Uint16Array(i)}}function Dd(n,a,t,e,r){var i=n.ctx,o=n.canvasSize,s=i.measureText(a),l=s.width,d=s.actualBoundingBoxAscent,u=s.actualBoundingBoxDescent,c=s.actualBoundingBoxLeft,h=s.actualBoundingBoxRight,v=Math.ceil(d),p=Math.ceil(c),b=Math.max(0,Math.min(o-t,Math.ceil(c)+Math.ceil(h))),m=Math.min(o-t,v+Math.ceil(u)),f=b+2*t,g=m+2*t,y=Math.max(f*g,0),x=new Uint8ClampedArray(y),_={data:x,width:f,height:g,glyphWidth:b,glyphHeight:m,glyphTop:v,glyphLeft:p,glyphAdvance:l};if(b===0||m===0)return _;var S=n.gridInner,D=n.gridOuter;i.clearRect(t,t,b,m),i.fillText(a,t+p,t+v);var E=i.getImageData(t,t,b,m);D.fill(Vt,0,y),S.fill(0,0,y);for(var A=0;A<m;A++)for(var L=0;L<b;L++){var P=E.data[4*(A*b+L)+3]/255;if(P!==0){var w=(A+t)*f+L+t;if(P===1)D[w]=0,S[w]=Vt;else{var k=.5-P;D[w]=k>0?k*k:0,S[w]=k<0?k*k:0}}}gi(D,0,0,f,g,f,n.f,n.v,n.z),gi(S,t,t,b,m,f,n.f,n.v,n.z);for(var R=0;R<y;R++){var F=Math.sqrt(D[R])-Math.sqrt(S[R]);x[R]=Math.round(255-255*(F/e+r))}return _}function gi(n,a,t,e,r,i,o,s,l){for(var d=a;d<a+e;d++)pi(n,t*i+d,i,r,o,s,l);for(var u=t;u<t+r;u++)pi(n,u*i+a,1,e,o,s,l)}function pi(n,a,t,e,r,i,o){i[0]=0,o[0]=-Vt,o[1]=Vt,r[0]=n[a];for(var s=1,l=0,d=0;s<e;s++){r[s]=n[a+s*t];var u=s*s;do{var c=i[l];d=(r[s]-r[c]+u-c*c)/(s-c)/2}while(d<=o[l]&&--l>-1);l++,i[l]=s,o[l]=d,o[l+1]=Vt}for(var h=0,v=0;h<e;h++){for(;o[v+1]<h;)v++;var p=i[v],b=h-p;n[a+h*t]=r[p]+b*b}}var Ze=(function(n){function a(){var t,e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return X(this,a),t=ne(this,a),T(t,"fonts",new Map),T(t,"textures",[]),T(t,"cursor",{x:0,y:0,rowHeight:0,atlasIndex:0}),T(t,"pendingGlyphs",[]),T(t,"debounceTimer",null),t.options=O(O({},Le),e),t.canvas=document.createElement("canvas"),t.canvas.width=t.options.maxTextureSize,t.canvas.height=t.options.maxTextureSize,t.ctx=t.canvas.getContext("2d",{willReadFrequently:!0}),t.measureCanvas=document.createElement("canvas"),t.measureCtx=t.measureCanvas.getContext("2d"),t.textures.push(t.ctx.getImageData(0,0,1,1)),t}return ae(a,n),K(a,[{key:"getFontKey",value:function(e){return"".concat(e.family,"-").concat(e.weight,"-").concat(e.style)}},{key:"registerFont",value:function(e){var r=this.getFontKey(e);if(this.fonts.has(r))return r;var i=Rd(this.options.fontSize,e.family,e.weight,e.style,this.options.buffer);return this.fonts.set(r,{descriptor:e,generator:i,glyphs:new Map}),r}},{key:"ensureGlyphs",value:function(e,r){var i=this.fonts.get(r);if(!i)throw new Error('Font "'.concat(r,'" is not registered. Call registerFont() first.'));var o=!1,s=M(e),l;try{for(s.s();!(l=s.n()).done;){var d=l.value,u=d.codePointAt(0);u!==void 0&&(i.glyphs.has(u)||(this.pendingGlyphs.push({fontKey:r,charCode:u}),o=!0))}}catch(c){s.e(c)}finally{s.f()}o&&this.scheduleTextureGeneration()}},{key:"measureText",value:function(e,r){var i=this.fonts.get(r);if(!i)throw new Error('Font "'.concat(r,'" is not registered.'));var o=i.descriptor,s=o.family,l=o.weight,d=o.style;return this.measureCtx.font="".concat(d," ").concat(l," ").concat(this.options.fontSize,"px ").concat(s),this.measureCtx.measureText(e).width}},{key:"getGlyph",value:function(e,r){var i=this.fonts.get(r);if(i)return i.glyphs.get(e)}},{key:"getTextures",value:function(){return this.textures}},{key:"getFontCount",value:function(){return this.fonts.size}},{key:"getGlyphCount",value:function(){var e=0,r=M(this.fonts.values()),i;try{for(r.s();!(i=r.n()).done;){var o=i.value;e+=o.glyphs.size}}catch(s){r.e(s)}finally{r.f()}return e}},{key:"hasPendingGlyphs",value:function(){return this.pendingGlyphs.length>0}},{key:"flush",value:function(){this.debounceTimer&&(clearTimeout(this.debounceTimer),this.debounceTimer=null),this.generateTextures()}},{key:"destroy",value:function(){this.debounceTimer&&clearTimeout(this.debounceTimer),this.fonts.clear(),this.textures=[],this.pendingGlyphs=[],this.removeAllListeners()}},{key:"scheduleTextureGeneration",value:function(){var e=this;this.debounceTimer===null&&(this.options.debounceTimeout===null?this.generateTextures():this.debounceTimer=setTimeout(function(){e.debounceTimer=null,e.generateTextures()},this.options.debounceTimeout))}},{key:"generateTextures",value:function(){if(this.pendingGlyphs.length!==0){var e=this.options,r=e.maxTextureSize,i=e.buffer,o=e.radius,s=e.cutoff,l=M(this.pendingGlyphs),d;try{for(l.s();!(d=l.n()).done;){var u=d.value,c=u.fontKey,h=u.charCode,v=this.fonts.get(c);if(!(!v||v.glyphs.has(h))){var p=String.fromCodePoint(h),b=Dd(v.generator,p,i,o,s),m=b.width,f=b.height;this.cursor.x+m+Ht>r&&(this.cursor.x=0,this.cursor.y+=this.cursor.rowHeight+Ht,this.cursor.rowHeight=0),this.cursor.y+f+Ht>r&&(this.finalizeCurrentTexture(),this.cursor={x:0,y:0,rowHeight:0,atlasIndex:this.cursor.atlasIndex+1},this.ctx.clearRect(0,0,r,r));for(var g=b.data,y=new Uint8ClampedArray(m*f*4),x=0;x<g.length;x++){var _=x*4;y[_]=255,y[_+1]=255,y[_+2]=255,y[_+3]=g[x]}var S=new ImageData(y,m,f);this.ctx.putImageData(S,this.cursor.x,this.cursor.y);var D={charCode:h,width:b.glyphWidth,height:b.glyphHeight,bearingX:-b.glyphLeft-i,bearingY:b.glyphTop+i,advance:b.glyphAdvance,atlasX:this.cursor.x,atlasY:this.cursor.y,atlasWidth:m,atlasHeight:f,atlasIndex:this.cursor.atlasIndex};v.glyphs.set(h,D),this.cursor.x+=m+Ht,this.cursor.rowHeight=Math.max(this.cursor.rowHeight,f)}}}catch(E){l.e(E)}finally{l.f()}this.finalizeCurrentTexture(),this.pendingGlyphs=[],this.emit(a.ATLAS_UPDATED_EVENT,{textures:this.textures,glyphCount:this.getGlyphCount()})}}},{key:"finalizeCurrentTexture",value:function(){var e=this.options.maxTextureSize,r=Math.min(e,Math.max(this.cursor.x,this.cursor.rowHeight>0?e:1)),i=Math.min(e,this.cursor.y+this.cursor.rowHeight+Ht),o=this.ctx.getImageData(0,0,r,i);this.cursor.atlasIndex>=this.textures.length?this.textures.push(o):this.textures[this.cursor.atlasIndex]=o}}])})(xi.EventEmitter);T(Ze,"ATLAS_UPDATED_EVENT","atlasUpdated");var wd=Le.fontSize;function qi(){var n=`  // -------------------------------------------------------------------------
  // Step 3: Calculate position offset from the shared edge distance
  // -------------------------------------------------------------------------
  vec2 positionOffset = vec2(0.0);

  if (a_positionMode < 4.0) {
    vec2 screenDir = getLabelDirection(a_positionMode);
    float boundaryDistPixels = nodeRadiusPixels * edgeDist;
    positionOffset = screenDir * (boundaryDistPixels + margin);
  }`,a=`#version 300 es

// ============================================================================
// Attributes
// ============================================================================

// Per-character (instanced)
in float a_nodeIndex;        // Index into node data texture
in vec2 a_charOffset;        // Character offset from label origin (pixels)
in vec2 a_charSize;          // Character dimensions (pixels)
in vec4 a_texCoords;         // Atlas coords: (x, y, width, height) in pixels
in vec4 a_color;             // Text color (RGBA)
in float a_margin;           // Gap between node edge and label (pixels)
in float a_positionMode;     // Position: 0=right, 1=left, 2=above, 3=below, 4=over
in float a_labelWidth;       // Total label width (pixels)
in float a_labelHeight;      // Label height (pixels)
in float a_verticalCenter;   // Vertical center offset from baseline (pixels)
in float a_textHeight;       // Actual text height: maxAscent + maxDescent (pixels)
in float a_labelAngle;       // Label rotation angle (radians)

// Per-vertex (constant quad corners)
in vec2 a_quadCorner;        // Quad corner: [-1,-1], [1,-1], [-1,1], [1,1]

// ============================================================================
// Uniforms
// ============================================================================

uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
uniform vec2 u_resolution;
uniform vec2 u_atlasSize;
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_nodeFrameTexture;
uniform int u_nodeFrameTextureWidth;
uniform float u_zoomLabelSizeRatio;
uniform float u_labelPixelSnapping;
uniform float u_pixelRatio;

// ============================================================================
// Varyings
// ============================================================================

out vec2 v_texCoord;
out vec4 v_color;
out float v_fontScale;

// ============================================================================
// Constants
// ============================================================================

const float bias = 255.0 / 254.0;
const float ATLAS_FONT_SIZE = `.concat(J(wd),`;

// ============================================================================
// Helper Functions
// ============================================================================

`).concat(Ce,`
`).concat(We,`
`).concat(et,`
`).concat(za,`

// ============================================================================
// Main
// ============================================================================

void main() {
  // -------------------------------------------------------------------------
  // Step 0: Fetch node data + shared edge distance from textures
  // -------------------------------------------------------------------------
  // Node-data texture format: vec4(x, y, size, shapeId)
  // 2D texture layout: texCoord = (index % width, index / width)
  int nodeIdx = int(a_nodeIndex);
  vec4 nodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  vec2 a_anchorPosition = nodeData.xy;
  float a_nodeSize = nodeData.z;

  // Normalized edge distance from the shared frame texture (the frame-pass ran
  // the SDF search once; the label just reads the result).
  float edgeDist = readFrameTexel(u_nodeFrameTexture, u_nodeFrameTextureWidth, nodeIdx).r;

  // Per-node label rotation alignment: 0 = viewport, 1 = label turns with camera.
  float labelRotation = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx).g;

  // Apply zoom-dependent label size scaling
  // Positional values are in CSS pixels; multiply by u_pixelRatio to convert to
  // physical pixels, which is what the NDC conversion (/ u_resolution) expects.
  float zoomScale = u_zoomLabelSizeRatio;
  float margin = a_margin * zoomScale * u_pixelRatio;
  vec2 charOffset = a_charOffset * zoomScale * u_pixelRatio;
  vec2 charSize = a_charSize * zoomScale * u_pixelRatio;
  float labelWidth = a_labelWidth * zoomScale * u_pixelRatio;
  float labelHeight = a_labelHeight * zoomScale;

  // Font scale: ratio of CSS label size to the base atlas font size.
  // Divided by u_pixelRatio because the atlas is generated at ATLAS_FONT_SIZE * pixelRatio,
  // which cancels out the u_pixelRatio in the fragment shader's gamma formula and keeps
  // the anti-aliasing band width consistent across pixel densities.
  v_fontScale = a_labelHeight * zoomScale / (ATLAS_FONT_SIZE * u_pixelRatio);

  // -------------------------------------------------------------------------
  // Step 1: Transform node position to clip space
  // -------------------------------------------------------------------------
  vec3 anchorClip = u_matrix * vec3(a_anchorPosition, 1.0);

  // -------------------------------------------------------------------------
  // Step 2: Convert node size to screen pixels
  // -------------------------------------------------------------------------
  float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
  float nodeRadiusGraphSpace = a_nodeSize * u_correctionRatio / u_sizeRatio * 2.0;
  float nodeRadiusNDC = nodeRadiusGraphSpace * matrixScaleX;
  float nodeRadiusPixels = nodeRadiusNDC * u_resolution.x / 2.0;

`).concat(n,`

  // -------------------------------------------------------------------------
  // Step 4: Calculate final vertex position
  // -------------------------------------------------------------------------
  vec2 cornerOffset = (a_quadCorner + 1.0) * 0.5;
  vec2 charPixelPos = positionOffset + charOffset + cornerOffset * charSize;

  // Apply text alignment based on position mode
  float verticalCenter = a_verticalCenter * zoomScale * u_pixelRatio;
  float textHeight = a_textHeight * zoomScale * u_pixelRatio;
  float baselineToDescent = textHeight / 2.0 - verticalCenter;
  float baselineToAscent = textHeight / 2.0 + verticalCenter;

  if (a_positionMode < 0.5) {
    // Right: vertically center
    charPixelPos.y += verticalCenter;
  } else if (a_positionMode < 1.5) {
    // Left: right-align and vertically center
    charPixelPos.x -= labelWidth;
    charPixelPos.y += verticalCenter;
  } else if (a_positionMode < 2.5) {
    // Above: center horizontally, bottom of text at anchor
    charPixelPos.x -= labelWidth * 0.5;
    charPixelPos.y -= baselineToDescent;
  } else if (a_positionMode < 3.5) {
    // Below: center horizontally, top of text at anchor
    charPixelPos.x -= labelWidth * 0.5;
    charPixelPos.y += baselineToAscent;
  } else {
    // Over: center both
    charPixelPos.x -= labelWidth * 0.5;
    charPixelPos.y += verticalCenter;
  }

  // Apply label angle rotation. Graph-aligned labels add the camera angle so the
  // whole label orbits the node in lockstep with the frame-pass edge distance.
  float labelAngle = a_labelAngle - labelRotation * u_cameraAngle;
  float la_c = cos(labelAngle);
  float la_s = sin(labelAngle);
  mat2 labelRotMat = mat2(la_c, -la_s, la_s, la_c);
  charPixelPos = labelRotMat * charPixelPos;

  // Snap node center to pixel grid so label/backdrop/attachment move as a unit
  vec2 nodeScreen = vec2(
    (anchorClip.x + 1.0) * u_resolution.x,
    (1.0 - anchorClip.y) * u_resolution.y
  ) * 0.5;
  charPixelPos += (round(nodeScreen) - nodeScreen) * u_labelPixelSnapping;

  // Convert to NDC (flip Y: screen Y-down -> clip Y-up)
  vec2 ndcOffset = vec2(charPixelPos.x, -charPixelPos.y) * 2.0 / u_resolution;
  gl_Position = vec4(anchorClip.xy + ndcOffset, 0.0, 1.0);

  // -------------------------------------------------------------------------
  // Step 5: Texture coordinates
  // -------------------------------------------------------------------------
  v_texCoord = (a_texCoords.xy + cornerOffset * a_texCoords.zw) / u_atlasSize;

  // -------------------------------------------------------------------------
  // Step 6: Pass color
  // -------------------------------------------------------------------------
  v_color = a_color;
  v_color.a *= bias;
}
`);return a}function ji(){var n=`#version 300 es
precision highp float;

in vec2 v_texCoord;
in vec4 v_color;
in float v_fontScale;

uniform sampler2D u_atlas;
uniform float u_gamma;
uniform float u_sdfBuffer;
uniform float u_pixelRatio;

// Fragment output (single target - picking handled via separate pass)
out vec4 fragColor;

void main() {
  #ifdef PICKING_MODE
    // Labels are not pickable - discard all fragments in picking mode
    discard;
  #else
    // Sample SDF value from atlas (high = inside glyph, low = outside)
    float sdfValue = texture(u_atlas, v_texCoord).a;

    // Edge threshold: 1.0 - cutoff = 0.75 for default cutoff=0.25
    // This is where the glyph edge is located in the SDF
    float edgeThreshold = 1.0 - u_sdfBuffer;

    // Gamma controls the anti-aliasing band width.
    // Scale inversely with font scale so small labels get a wider AA band
    // (smoother) and large labels get a tighter band (sharper).
    float gamma = u_gamma / (u_pixelRatio * v_fontScale);

    // Pure gamma-based anti-aliasing using smoothstep
    // The AA band extends from (threshold - gamma) to (threshold + gamma)
    float alpha = smoothstep(edgeThreshold - gamma, edgeThreshold + gamma, sdfValue);

    // Premultiplied alpha output for correct blending
    float finalAlpha = v_color.a * alpha;
    fragColor = vec4(v_color.rgb * finalAlpha, finalAlpha);
  #endif
}
`;return n}function Xi(){return["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_atlasSize","u_atlas","u_gamma","u_sdfBuffer","u_pixelRatio","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_zoomLabelSizeRatio","u_labelPixelSnapping"]}function Ki(){return{vertexShader:qi(),fragmentShader:ji(),uniforms:Xi()}}function Yi(n,a,t,e){var r,i,o=e.label,s=o===void 0?{}:o,l=(r=s.margin)!==null&&r!==void 0?r:Je,d=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},u=Ki(),c=(function(h){function v(p,b,m){var f,g,y,x;if(X(this,v),x=ne(this,v,[p,b,m]),T(x,"atlasTexture",null),T(x,"atlasNeedsUpdate",!1),T(x,"labelGlyphCache",new Map),x.atlasFontSize=Le.fontSize*Ut(),x.atlasManager=new Ze({fontSize:x.atlasFontSize}),x.gamma=.025,x.sdfBuffer=Le.cutoff,x.atlasTexture=p.createTexture(),!x.atlasTexture)throw new Error("NodeLabelProgram: failed to create atlas texture");p.bindTexture(p.TEXTURE_2D,x.atlasTexture),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_WRAP_S,p.CLAMP_TO_EDGE),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_WRAP_T,p.CLAMP_TO_EDGE),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_MIN_FILTER,p.LINEAR),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_MAG_FILTER,p.LINEAR),p.bindTexture(p.TEXTURE_2D,null),x.atlasManager.on(Ze.ATLAS_UPDATED_EVENT,function(){x.atlasNeedsUpdate=!0});var _={family:((f=s.font)===null||f===void 0?void 0:f.family)||"sans-serif",weight:((g=s.font)===null||g===void 0?void 0:g.weight)||"normal",style:((y=s.font)===null||y===void 0?void 0:y.style)||"normal"};return x.defaultFontKey=x.atlasManager.registerFont(_),x}return ae(v,h),K(v,[{key:"getDefinition",value:function(){var b=WebGL2RenderingContext,m=b.FLOAT,f=b.UNSIGNED_BYTE,g=b.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:u.vertexShader,FRAGMENT_SHADER_SOURCE:u.fragmentShader,METHOD:g,UNIFORMS:u.uniforms,ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:m},{name:"a_charOffset",size:2,type:m},{name:"a_charSize",size:2,type:m},{name:"a_texCoords",size:4,type:m},{name:"a_color",size:4,type:f,normalized:!0},{name:"a_margin",size:1,type:m},{name:"a_positionMode",size:1,type:m},{name:"a_labelWidth",size:1,type:m},{name:"a_labelHeight",size:1,type:m},{name:"a_verticalCenter",size:1,type:m},{name:"a_textHeight",size:1,type:m},{name:"a_labelAngle",size:1,type:m}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:m}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"prepareLabelGlyphs",value:function(b,m){if(m.hidden||!m.text){this.labelGlyphCache.delete(b);return}var f=m.text,g=m.fontKey||this.defaultFontKey;this.atlasManager.ensureGlyphs(f,g);var y=[],x=[],_=0,S=0,D=0,E=M(f),A;try{for(E.s();!(A=E.n()).done;){var L=A.value,P=L.codePointAt(0);if(P===void 0){y.push(void 0),x.push(_);continue}var w=this.atlasManager.getGlyph(P,g);y.push(w),x.push(_),w&&(_+=w.advance,S=Math.max(S,w.bearingY),D=Math.max(D,w.atlasHeight-w.bearingY))}}catch(k){E.e(k)}finally{E.f()}this.labelGlyphCache.set(b,{glyphs:y,xOffsets:x,totalWidth:_,totalHeight:S+D,verticalCenterOffset:(S-D)/2})}},{key:"processCharacter",value:function(b,m,f,g){var y=this.floats,x=this.STRIDE,_=b*x,S=this.labelGlyphCache.get(m.parentKey);if(!S||!S.glyphs[g]){for(var D=0;D<x;D++)y[_+D]=0;return}var E=S.glyphs[g],A=S.xOffsets[g],L=m.size/this.atlasFontSize,P=ge(m.color),w=_;y[w++]=m.nodeIndex,y[w++]=(A+E.bearingX)*L,y[w++]=-E.bearingY*L,y[w++]=E.atlasWidth*L,y[w++]=E.atlasHeight*L,y[w++]=E.atlasX,y[w++]=E.atlasY,y[w++]=E.atlasWidth,y[w++]=E.atlasHeight,y[w++]=P,y[w++]=m.margin,y[w++]=Qe[m.position],y[w++]=S.totalWidth*L,y[w++]=m.size,y[w++]=S.verticalCenterOffset*L,y[w++]=S.totalHeight*L,y[w++]=m.labelAngle}},{key:"processLabel",value:function(b,m,f){return this.prepareLabelGlyphs(b,f),de(v,"processLabel",this,3)([b,m,f])}},{key:"updateAtlasTexture",value:function(){if(this.atlasNeedsUpdate){var b=this.normalProgram.gl,m=this.atlasManager.getTextures();if(m.length!==0){var f=m[0];b.bindTexture(b.TEXTURE_2D,this.atlasTexture),b.texImage2D(b.TEXTURE_2D,0,b.RGBA,f.width,f.height,0,b.RGBA,b.UNSIGNED_BYTE,f.data),b.bindTexture(b.TEXTURE_2D,null),this.atlasNeedsUpdate=!1}}}},{key:"setUniforms",value:function(b,m){var f=m.gl,g=m.uniformLocations;f.uniformMatrix3fv(g.u_matrix,!1,b.matrix),f.uniform1f(g.u_sizeRatio,b.sizeRatio),f.uniform1f(g.u_correctionRatio,b.correctionRatio),f.uniform1f(g.u_cameraAngle,b.cameraAngle),f.uniform2f(g.u_resolution,b.width*b.pixelRatio,b.height*b.pixelRatio);var y=this.atlasManager.getTextures();y.length>0?f.uniform2f(g.u_atlasSize,y[0].width,y[0].height):f.uniform2f(g.u_atlasSize,1,1),f.activeTexture(f.TEXTURE0),f.bindTexture(f.TEXTURE_2D,this.atlasTexture),f.uniform1i(g.u_atlas,0),g.u_nodeDataTexture!==void 0&&f.uniform1i(g.u_nodeDataTexture,b.nodeDataTextureUnit),g.u_nodeDataTextureWidth!==void 0&&f.uniform1i(g.u_nodeDataTextureWidth,b.nodeDataTextureWidth),f.uniform1i(g.u_nodeFrameTexture,b.nodeFrameTextureUnit),f.uniform1i(g.u_nodeFrameTextureWidth,b.nodeFrameTextureWidth),f.uniform1f(g.u_gamma,this.gamma),f.uniform1f(g.u_sdfBuffer,this.sdfBuffer),f.uniform1f(g.u_pixelRatio,b.pixelRatio),f.uniform1f(g.u_zoomLabelSizeRatio,1/v.zoomToLabelSizeRatioFunction(b.zoomRatio)),f.uniform1f(g.u_labelPixelSnapping,b.labelPixelSnapping)}},{key:"renderProgram",value:function(b,m){this.updateAtlasTexture(),this.atlasManager.hasPendingGlyphs()&&(this.atlasManager.flush(),this.updateAtlasTexture()),de(v,"renderProgram",this,3)([b,m])}},{key:"registerFont",value:function(b){var m=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"normal",f=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"normal";return this.atlasManager.registerFont({family:b,weight:m,style:f})}},{key:"getAtlasManager",value:function(){return this.atlasManager}},{key:"measureLabel",value:function(b,m,f){var g=f||this.defaultFontKey;this.atlasManager.ensureGlyphs(b,g),this.atlasManager.hasPendingGlyphs()&&this.atlasManager.flush();var y=0,x=0,_=0,S=M(b),D;try{for(S.s();!(D=S.n()).done;){var E=D.value,A=E.codePointAt(0);if(A!==void 0){var L=this.atlasManager.getGlyph(A,g);L&&(y+=L.advance,x=Math.max(x,L.bearingY),_=Math.max(_,L.atlasHeight-L.bearingY))}}}catch(w){S.e(w)}finally{S.f()}var P=m/this.atlasFontSize;return{width:y*P,height:m,textHeight:(x+_)*P}}},{key:"ensureGlyphsReady",value:function(b,m){var f=m||this.defaultFontKey,g=M(b),y;try{for(g.s();!(y=g.n()).done;){var x=y.value;this.atlasManager.ensureGlyphs(x,f)}}catch(_){g.e(_)}finally{g.f()}this.atlasManager.flush()}},{key:"kill",value:function(){var b=this.normalProgram.gl;this.atlasTexture&&(b.deleteTexture(this.atlasTexture),this.atlasTexture=null),this.atlasManager.destroy(),this.labelGlyphCache.clear(),de(v,"kill",this,3)([])}}])})(Oa);return T(c,"labelMargin",l),T(c,"zoomToLabelSizeRatioFunction",d),new c(n,a,t)}var Ld=`#version 300 es
precision highp float;

in float v_edgeDist;

// R32F target: only the .r channel is stored.
out vec4 fragColor;

void main() {
  fragColor = vec4(v_edgeDist, 0.0, 0.0, 0.0);
}
`;function Cd(n,a){var t=Xn(n),e=xt(n).map(function(l){return"uniform ".concat(l.type," ").concat(l.name,";")}).join(`
`),r=Di(n,a),i=r.code,o=r.multiShape,s=`#version 300 es
precision highp float;

uniform float u_cameraAngle;
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform float u_frameTextureWidth;
uniform float u_frameTextureHeight;
`.concat(e,`

in float a_nodeIndex;     // node-data texture index (also the target frame texel)
in float a_positionMode;  // 0=right 1=left 2=above 3=below 4=over
in float a_labelAngle;    // intrinsic label angle (radians)

out float v_edgeDist;

`).concat(Ce,`
`).concat(We,`
`).concat(t,`
`).concat(i,`
`).concat(za,`

void main() {
  int nodeIdx = int(a_nodeIndex);
  `).concat(o?`// Multi-shape: the shape id lives in the node-data texture's .w channel:
  g_shapeId = int(readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx).w);`:"// Single-shape mode, shape id not needed",`

  // Per-node rotation alignment (0 = viewport, 1 = graph).
  vec4 nodeFlags = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  float nodeRotation = nodeFlags.r;
  float labelRotation = nodeFlags.g;

  // Effective angle: intrinsic (style-given) plus the camera angle when the label
  // is graph-aligned. The companions place the box at this same angle.
  float effectiveAngle = a_labelAngle - labelRotation * u_cameraAngle;

  // The "over" mode (4) sits on the node center, so it has no edge distance.
  float edgeDist = 0.0;
  if (a_positionMode < 4.0) {
    vec2 screenDir = getLabelDirection(a_positionMode);
    // Rotate by the effective label angle. Inlined rather than via rotate2D()
    // because the shape SDFs (getShapeGLSLForShapes) already define that helper
    // for multi-shape programs, and redefining it would be a GLSL error.
    float ea_c = cos(effectiveAngle);
    float ea_s = sin(effectiveAngle);
    vec2 rotatedScreenDir = mat2(ea_c, -ea_s, ea_s, ea_c) * screenDir;
    // Screen (Y-down) -> SDF (Y-up).
    vec2 sdfDir = vec2(rotatedScreenDir.x, -rotatedScreenDir.y);
    // Counter-rotate into the shape's local frame for graph-aligned nodes, so the
    // boundary is queried against the shape's actual on-screen orientation.
    float nodeCa = -u_cameraAngle * nodeRotation;
    float nc = cos(nodeCa), ns = sin(nodeCa);
    sdfDir = mat2(nc, -ns, ns, nc) * sdfDir;
    edgeDist = findEdgeDistance(sdfDir, 1.0);
  }
  v_edgeDist = edgeDist;

  // Scatter to this node's texel center in the frame texture.
  float x = mod(a_nodeIndex, u_frameTextureWidth);
  float y = floor(a_nodeIndex / u_frameTextureWidth);
  vec2 ndc = (vec2(x, y) + 0.5) / vec2(u_frameTextureWidth, u_frameTextureHeight) * 2.0 - 1.0;
  gl_Position = vec4(ndc, 0.0, 1.0);
  gl_PointSize = 1.0;
}
`);return s}var Ba=(function(){function n(a,t){X(this,n),T(this,"uniformLocations",{});var e=t.shapes,r=t.shapeGlobalIds;if(e.length===0)throw new Error("NodeLabelFramePass: at least one shape must be provided");this.gl=a,this.shapeUniforms=xt(e),this.vertexShader=On(a,Cd(e,r)),this.fragmentShader=Bn(a,Ld),this.program=Wn(a,[this.vertexShader,this.fragmentShader]);var i=["u_cameraAngle","u_nodeDataTexture","u_nodeDataTextureWidth","u_frameTextureWidth","u_frameTextureHeight"].concat(V(this.shapeUniforms.map(function(m){return m.name}))),o=M(i),s;try{for(o.s();!(s=o.n()).done;){var l=s.value;this.uniformLocations[l]=a.getUniformLocation(this.program,l)}}catch(m){o.e(m)}finally{o.f()}var d=n.FLOATS_PER_POINT*4;this.vao=a.createVertexArray(),this.buffer=a.createBuffer(),a.bindVertexArray(this.vao),a.bindBuffer(a.ARRAY_BUFFER,this.buffer);var u=M([["a_nodeIndex",0],["a_positionMode",4],["a_labelAngle",8]]),c;try{for(u.s();!(c=u.n()).done;){var h=Q(c.value,2),v=h[0],p=h[1],b=a.getAttribLocation(this.program,v);b>=0&&(a.enableVertexAttribArray(b),a.vertexAttribPointer(b,1,a.FLOAT,!1,d,p))}}catch(m){u.e(m)}finally{u.f()}a.bindVertexArray(null)}return K(n,[{key:"run",value:function(t,e,r,i){if(e!==0){var o=this.gl;o.useProgram(this.program),o.bindVertexArray(this.vao),o.bindBuffer(o.ARRAY_BUFFER,this.buffer),o.bufferData(o.ARRAY_BUFFER,t.subarray(0,e*n.FLOATS_PER_POINT),o.DYNAMIC_DRAW);var s=this.uniformLocations;o.uniform1f(s.u_cameraAngle,i.cameraAngle),o.uniform1i(s.u_nodeDataTexture,i.nodeDataTextureUnit),o.uniform1i(s.u_nodeDataTextureWidth,i.nodeDataTextureWidth),o.uniform1f(s.u_frameTextureWidth,r.getTextureWidth()),o.uniform1f(s.u_frameTextureHeight,r.getTextureHeight());var l=M(this.shapeUniforms),d;try{for(l.s();!(d=l.n()).done;){var u=d.value;Ga(o,this.uniformLocations[u.name],u)}}catch(c){l.e(c)}finally{l.f()}r.bindAsRenderTarget(),o.disable(o.BLEND),o.disable(o.DEPTH_TEST),o.drawArrays(o.POINTS,0,e),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindVertexArray(null)}}},{key:"kill",value:function(){var t=this.gl;t.deleteProgram(this.program),t.deleteShader(this.vertexShader),t.deleteShader(this.fragmentShader),t.deleteBuffer(this.buffer),t.deleteVertexArray(this.vao)}}])})();T(Ba,"FLOATS_PER_POINT",3);var vi=5;function Wa(n,a,t,e,r){var i,o=e.label,s=o===void 0?{}:o,l=e.shapes;if(l.length===0)throw new Error("createNodeProgram: at least one shape must be provided in 'shapes'");var d={},u=[],c;l.forEach(function(_,S){var D=ki(_);S===0&&(c=D),d[_.name]=S,u[S]=yt(D)});var h=V(e.layers),v=Fa({shapes:l,layers:h,shapeGlobalIds:l.length>1?u:void 0,antialias:r}),p=Yi(n,null,t,{label:s}),b=Wi(n,null,t,{shapes:l,label:s,shapeGlobalIds:l.length>1?u:void 0}),m=Ad(n,a,t,{label:s}),f=e.labelAttachments&&Object.keys(e.labelAttachments).length>0?Td(n,null,t,{label:s}):null,g=new Ba(n,{shapes:l,shapeGlobalIds:l.length>1?u:void 0}),y=Re(h),x=(i=(function(_){function S(D,E,A){var L;X(this,S),L=ne(this,S,[D,E,A]),T(L,"layerLifecycles",new Map),T(L,"layersNeedingRegeneration",new Set),T(L,"attrDescriptors",[]),L._pickingBuffer=E;var P=x.layerTextures.get(D);P||(P=new Vn(D,y),x.layerTextures.set(D,P)),L.layerAttributeTexture=P;var w=x.textureRefCounts.get(D)||0;x.textureRefCounts.set(D,w+1),L.packedAttributeData=new Float32Array(y.floatsPerItem),h.forEach(function(R,F){if(R.lifecycle){var N={gl:D,renderer:{refresh:function(){return A.refresh()}},getUniformLocation:function(z){return D.getUniformLocation(L.normalProgram.program,z)},requestShaderRegeneration:function(){L.layersNeedingRegeneration.add(F)},requestRefresh:function(){A.refresh()}},I=R.lifecycle(N);L.layerLifecycles.set(F,I)}}),L.layerLifecycles.forEach(function(R){var F;(F=R.init)===null||F===void 0||F.call(R)});var k=new Map;return L.layerLifecycles.forEach(function(R,F){R.getAttributeData&&k.set(F,R)}),L.attrDescriptors=qn(h,y,k),L}return ae(S,_),K(S,[{key:"getDefinition",value:function(){var E=WebGL2RenderingContext,A=E.FLOAT,L=E.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:v.vertexShader,FRAGMENT_SHADER_SOURCE:v.fragmentShader,METHOD:L,UNIFORMS:v.uniforms,ATTRIBUTES:v.attributes,CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:A}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"maybeRegenerateShaders",value:function(){var E=this;if(this.layersNeedingRegeneration.size!==0){h=h.map(function(F,N){if(E.layersNeedingRegeneration.has(N)){var I=E.layerLifecycles.get(N);if(I!=null&&I.regenerate){var C=I.regenerate();return O(O({},C),{},{lifecycle:F.lifecycle})}}return F}),this.layersNeedingRegeneration.clear(),v=Fa({shapes:l,layers:h,shapeGlobalIds:l.length>1?u:void 0,antialias:this.renderer.getSetting("antialiasNodes")});var A=this.normalProgram.gl,L=this.normalProgram,P=L.program,w=L.buffer,k=L.vertexShader,R=L.fragmentShader;A.deleteProgram(P),A.deleteBuffer(w),A.deleteShader(k),A.deleteShader(R),this.normalProgram=this.getProgramInfo("normal",A,v.vertexShader,v.fragmentShader,this._pickingBuffer)}}},{key:"allocateNode",value:function(E){this.layerAttributeTexture.allocate(E)}},{key:"freeNode",value:function(E){this.layerAttributeTexture.free(E)}},{key:"uploadLayerTexture",value:function(){this.layerAttributeTexture.upload()}},{key:"process",value:function(E,A,L,P,w){var k=A*this.STRIDE;if(L.visibility==="hidden"){for(var R=k+this.STRIDE;k<R;k++)this.floats[k]=0;this.floats[A*this.STRIDE]=wi;return}this.processVisibleItem(Xe(E),k,L,P,w)}},{key:"processVisibleItem",value:function(E,A,L,P,w){var k,R=this.floats,F=this.ints;if(R[A++]=P,F[A++]=E,R[A++]=(k=L.opacity)!==null&&k!==void 0?k:1,y.floatsPerItem!==0){var N=this.packedAttributeData;jn(this.attrDescriptors,L,N,L.color,this.layerLifecycles,0),this.layerAttributeTexture.updateAllAttributes(w,N)}}},{key:"setUniforms",value:function(E,A){var L=this,P=A.gl,w=A.uniformLocations;w.u_matrix&&P.uniformMatrix3fv(w.u_matrix,!1,E.matrix),w.u_sizeRatio&&P.uniform1f(w.u_sizeRatio,E.sizeRatio),w.u_correctionRatio&&P.uniform1f(w.u_correctionRatio,E.correctionRatio),w.u_pickingPadding&&P.uniform1f(w.u_pickingPadding,E.nodePickingPadding),w.u_cameraAngle&&P.uniform1f(w.u_cameraAngle,E.cameraAngle),w.u_nodeDataTexture&&P.uniform1i(w.u_nodeDataTexture,E.nodeDataTextureUnit),w.u_nodeDataTextureWidth&&P.uniform1i(w.u_nodeDataTextureWidth,E.nodeDataTextureWidth),w.u_layerAttributeTexture&&(this.layerAttributeTexture.bind(vi),P.uniform1i(w.u_layerAttributeTexture,vi)),w.u_layerAttributeTextureWidth&&P.uniform1i(w.u_layerAttributeTextureWidth,this.layerAttributeTexture.getTextureWidth()),w.u_layerAttributeTexelsPerNode&&P.uniform1i(w.u_layerAttributeTexelsPerNode,this.layerAttributeTexture.getTexelsPerItem()),l.forEach(function(k){k.uniforms.forEach(function(R){L.setTypedUniform(R,A)})}),h.forEach(function(k){k.uniforms.forEach(function(R){L.setTypedUniform(R,A)})})}},{key:"renderProgram",value:function(E,A){this.maybeRegenerateShaders();var L=A.gl,P=A.program;L.useProgram(P),A===this.normalProgram&&this.layerLifecycles.forEach(function(w){var k;(k=w.beforeRender)===null||k===void 0||k.call(w)}),de(S,"renderProgram",this,3)([E,A])}},{key:"kill",value:function(){this.layerLifecycles.forEach(function(L){var P;(P=L.kill)===null||P===void 0||P.call(L)}),this.layerLifecycles.clear();var E=this.normalProgram.gl,A=(x.textureRefCounts.get(E)||1)-1;A<=0?(this.layerAttributeTexture.kill(),x.layerTextures.delete(E),x.textureRefCounts.delete(E)):x.textureRefCounts.set(E,A),de(S,"kill",this,3)([])}}])})(Ue),T(i,"layerTextures",new WeakMap),T(i,"textureRefCounts",new WeakMap),i);return{nodeProgram:new x(n,null,t),labelProgram:p,backdropProgram:b,labelBackgroundProgram:m,attachmentProgram:f,framePass:g,shapeSlug:c,shapeNameToIndex:l.length>1?d:void 0,shapeGlobalIds:l.length>1?u:void 0}}var Be=6;function Kt(n){var a=n.offsets,t=n.specs,e=n.floatsPerItem,r=Object.keys(a);if(r.length===0||e===0)return{uniformDeclarations:"",uniformNames:[],vertexVaryingDeclarations:"",fragmentVaryingDeclarations:"",fetchCode:"",varyingAssignments:""};var i=`
uniform sampler2D u_edgeAttributeTexture;
uniform int u_edgeAttributeTextureWidth;
uniform int u_edgeAttributeTexelsPerEdge;`,o=["u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"],s=r.map(function(v){var p=t[v].size===1?"float":"vec".concat(t[v].size);return"".concat(p," v_").concat(v,";")}),l=s.map(function(v){return"out ".concat(v)}).join(`
`),d=s.map(function(v){return"in ".concat(v)}).join(`
`),u=Li(n,{varPrefix:"attr",baseTexelExpr:"edgeIdx * u_edgeAttributeTexelsPerEdge",textureWidthUniform:"u_edgeAttributeTextureWidth",textureSamplerUniform:"u_edgeAttributeTexture"}),c=u.fetchCode,h=u.varyingAssignments;return{uniformDeclarations:i,uniformNames:o,vertexVaryingDeclarations:l,fragmentVaryingDeclarations:d,fetchCode:c,varyingAssignments:h}}function kd(n){return`
float findSourceClampT_`.concat(n,`(vec2 source, float sourceSize, int sourceShapeId, float sourceRotateAlign, vec2 target, float margin) {
  float lo = 0.0, hi = 0.5;
  float nodeExtent = sourceSize * u_correctionRatio / u_sizeRatio * 2.0;
  float effectiveSize = 1.0 - u_correctionRatio / nodeExtent;

  // Counter-rotate the query point so viewport-aligned nodes (rotateAlign=0) are
  // clamped against their on-screen orientation; graph-aligned nodes skip it.
  float ca = u_cameraAngle * (1.0 - sourceRotateAlign);
  float rc = cos(ca), rs = sin(ca);
  mat2 rot = mat2(rc, -rs, rs, rc);

  for (int i = 0; i < 12; i++) {
    float mid = (lo + hi) * 0.5;
    vec2 pos = path_`).concat(n,`_position(mid, source, target);
    vec2 localPos = rot * ((pos - source) / nodeExtent);
    float sdf = querySDF(sourceShapeId, localPos, effectiveSize);
    if (sdf < 0.0) lo = mid;
    else hi = mid;
  }

  float pathLen = path_`).concat(n,`_length(source, target);
  float marginT = (margin * u_correctionRatio / u_sizeRatio) / pathLen;
  return (lo + hi) * 0.5 + marginT;
}
`)}function Pd(n){return`
float findTargetClampT_`.concat(n,`(vec2 source, vec2 target, float targetSize, int targetShapeId, float targetRotateAlign, float margin) {
  float lo = 0.5, hi = 1.0;
  float nodeExtent = targetSize * u_correctionRatio / u_sizeRatio * 2.0;
  float effectiveSize = 1.0 - u_correctionRatio / nodeExtent;

  // See findSourceClampT_ for the rotation rationale.
  float ca = u_cameraAngle * (1.0 - targetRotateAlign);
  float rc = cos(ca), rs = sin(ca);
  mat2 rot = mat2(rc, -rs, rs, rc);

  for (int i = 0; i < 12; i++) {
    float mid = (lo + hi) * 0.5;
    vec2 pos = path_`).concat(n,`_position(mid, source, target);
    vec2 localPos = rot * ((pos - target) / nodeExtent);
    float sdf = querySDF(targetShapeId, localPos, effectiveSize);
    if (sdf < 0.0) hi = mid;
    else lo = mid;
  }

  float pathLen = path_`).concat(n,`_length(source, target);
  float marginT = (margin * u_correctionRatio / u_sizeRatio) / pathLen;
  return (lo + hi) * 0.5 - marginT;
}
`)}function Zi(n){return`
// Auto-generated numerical tangent (from position via finite differences)
vec2 path_`.concat(n,`_tangent(float t, vec2 source, vec2 target) {
  float epsilon = 0.001;
  float t1 = max(0.0, t - epsilon);
  float t2 = min(1.0, t + epsilon);
  vec2 p1 = path_`).concat(n,`_position(t1, source, target);
  vec2 p2 = path_`).concat(n,`_position(t2, source, target);
  return normalize(p2 - p1);
}

// Auto-generated normal (perpendicular to tangent)
vec2 path_`).concat(n,`_normal(float t, vec2 source, vec2 target) {
  vec2 tangent = path_`).concat(n,`_tangent(t, source, target);
  return vec2(-tangent.y, tangent.x);
}
`)}function Fd(n){return`
// Auto-generated path length (samples position 16 times)
float path_`.concat(n,`_length(vec2 source, vec2 target) {
  float len = 0.0;
  vec2 prev = path_`).concat(n,`_position(0.0, source, target);
  for (int i = 1; i <= 16; i++) {
    float t = float(i) / 16.0;
    vec2 curr = path_`).concat(n,`_position(t, source, target);
    len += length(curr - prev);
    prev = curr;
  }
  return len;
}
`)}function Id(n){return`
// Auto-generated closest_t (coarse sample + ternary search)
float path_`.concat(n,`_closest_t(vec2 p, vec2 source, vec2 target) {
  // Coarse search: find best among 10 samples
  float bestT = 0.0;
  float bestDist = 1e10;
  for (int i = 0; i <= 10; i++) {
    float t = float(i) / 10.0;
    vec2 pos = path_`).concat(n,`_position(t, source, target);
    float d = length(p - pos);
    if (d < bestDist) {
      bestDist = d;
      bestT = t;
    }
  }

  // Refine with ternary search
  float lo = max(0.0, bestT - 0.1);
  float hi = min(1.0, bestT + 0.1);
  for (int i = 0; i < 10; i++) {
    float mid1 = lo + (hi - lo) / 3.0;
    float mid2 = hi - (hi - lo) / 3.0;
    float d1 = length(p - path_`).concat(n,`_position(mid1, source, target));
    float d2 = length(p - path_`).concat(n,`_position(mid2, source, target));
    if (d1 < d2) {
      hi = mid2;
    } else {
      lo = mid1;
    }
  }
  return (lo + hi) * 0.5;
}
`)}function Nd(n){return`
// Auto-generated signed distance (via closest_t + normal)
float path_`.concat(n,`_distance(vec2 p, vec2 source, vec2 target) {
  float closestT = path_`).concat(n,`_closest_t(p, source, target);
  vec2 closest = path_`).concat(n,`_position(closestT, source, target);
  vec2 diff = p - closest;
  float dist = length(diff);
  if (dist < 0.0001) return 0.0;

  // Get normal at closest point
  vec2 normal = path_`).concat(n,`_normal(closestT, source, target);
  return dist * sign(dot(diff, normal));
}
`)}function zd(n){return`
// Auto-generated t_at_distance (binary search)
float path_`.concat(n,`_t_at_distance(float targetDist, vec2 source, vec2 target) {
  if (targetDist <= 0.0) return 0.0;

  float totalLen = path_`).concat(n,`_length(source, target);
  if (targetDist >= totalLen) return 1.0;

  // Binary search for t
  float lo = 0.0, hi = 1.0;
  for (int i = 0; i < 12; i++) {
    float mid = (lo + hi) * 0.5;

    // Compute arc length from 0 to mid
    float arcLen = 0.0;
    vec2 prev = path_`).concat(n,`_position(0.0, source, target);
    for (int j = 1; j <= 8; j++) {
      float t = mid * float(j) / 8.0;
      vec2 curr = path_`).concat(n,`_position(t, source, target);
      arcLen += length(curr - prev);
      prev = curr;
    }

    if (arcLen < targetDist) {
      lo = mid;
    } else {
      hi = mid;
    }
  }
  return (lo + hi) * 0.5;
}
`)}function In(n,a){var t=new RegExp("\\b(float|vec[234]|void|int|bool)\\s+".concat(a,"\\s*\\("));return t.test(n)}function Qi(n,a){var t=[];return In(a,"path_".concat(n,"_length"))||t.push(Fd(n)),In(a,"path_".concat(n,"_closest_t"))||t.push(Id(n)),In(a,"path_".concat(n,"_distance"))||t.push(Nd(n)),In(a,"path_".concat(n,"_t_at_distance"))||t.push(zd(n)),t.length>0?`
// ============================================================================
// Auto-generated fallback functions (path only provided position)
// ============================================================================
`.concat(t.join(`
`)):""}function Ji(n){var a,t,e,r=n.paths,i=n.layers,o=(a=n.extremities)!==null&&a!==void 0?a:[];if(r.length===0)throw new Error("At least one path is required in 'paths'");if(i.length===0)throw new Error("At least one layer is required in 'layers'");var s=(t=n.defaultHead)!==null&&t!==void 0?t:"none",l=(e=n.defaultTail)!==null&&e!==void 0?e:"none";return{paths:r,extremities:o,layers:i,path:r[0],layer:i[0],defaultHead:s,defaultTail:l}}var eo=WebGL2RenderingContext,qt=eo.FLOAT,mi=eo.UNSIGNED_BYTE;function Md(n,a,t){var e=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"]),r=new Set(e);return n.forEach(function(i){return i.uniforms.forEach(function(o){return r.add(o.name)})}),a.forEach(function(i){return i.uniforms.forEach(function(o){return r.add(o.name)})}),t.forEach(function(i){return i.uniforms.forEach(function(o){return r.add(o.name)})}),Array.from(r)}function Ua(n){var a=new Set,t=[],e=M(n),r;try{for(e.s();!(r=e.n()).done;){var i=r.value;a.has(i.name)||(a.add(i.name),t.push("// Path: ".concat(i.name)),t.push(i.glsl),t.push(Zi(i.name)),t.push(Qi(i.name,i.glsl)))}}catch(o){e.e(o)}finally{e.f()}return t.join(`

`)}function Gd(n){var a=[],t=M(n),e;try{for(t.s();!(e=t.n()).done;){var r=e.value;a.push("// Extremity: ".concat(r.name)),a.push(r.glsl)}}catch(i){t.e(i)}finally{t.f()}return a.join(`

`)}var Od=[{queryName:"queryPathPosition",pathFunc:"position",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathTangent",pathFunc:"tangent",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathNormal",pathFunc:"normal",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathLength",pathFunc:"length",returnType:"float",params:"vec2 source, vec2 target",args:"source, target"},{queryName:"queryPathClosestT",pathFunc:"closest_t",returnType:"float",params:"vec2 p, vec2 source, vec2 target",args:"p, source, target"}];function Bd(n,a){var t=a.queryName,e=a.pathFunc,r=a.returnType,i=a.params,o=a.args;if(n.length===1)return"".concat(r," ").concat(t,"(int pathId, ").concat(i,`) {
  return path_`).concat(n[0].name,"_").concat(e,"(").concat(o,`);
}`);var s=n.map(function(l,d){return"    case ".concat(d,": return path_").concat(l.name,"_").concat(e,"(").concat(o,");")}).join(`
`);return"".concat(r," ").concat(t,"(int pathId, ").concat(i,`) {
  switch (pathId) {
`).concat(s,`
    default: return path_`).concat(n[0].name,"_").concat(e,"(").concat(o,`);
  }
}`)}function Ha(n){return Od.map(function(a){return Bd(n,a)}).join(`

`)}function Wd(n){if(n.length===1)return`float queryExtremitySDF(int extremityId, vec2 uv, float lengthRatio, float widthRatio) {
  return extremity_`.concat(n[0].name,`(uv, lengthRatio, widthRatio);
}`);var a=n.map(function(t,e){return"    case ".concat(e,": return extremity_").concat(t.name,"(uv, lengthRatio, widthRatio);")}).join(`
`);return`float queryExtremitySDF(int extremityId, vec2 uv, float lengthRatio, float widthRatio) {
  switch (extremityId) {
`.concat(a,`
    default: return extremity_`).concat(n[0].name,`(uv, lengthRatio, widthRatio);
  }
}`)}function Ud(n){var a=[],t=M(n),e;try{for(t.s();!(e=t.n()).done;){var r=e.value;a.push(kd(r.name)),a.push(Pd(r.name))}}catch(s){t.e(s)}finally{t.f()}if(n.length===1)a.push(`
float queryFindSourceClampT(int pathId, vec2 source, float sourceSize, int sourceShapeId, float sourceRotateAlign, vec2 target, float margin) {
  return findSourceClampT_`.concat(n[0].name,`(source, sourceSize, sourceShapeId, sourceRotateAlign, target, margin);
}

float queryFindTargetClampT(int pathId, vec2 source, vec2 target, float targetSize, int targetShapeId, float targetRotateAlign, float margin) {
  return findTargetClampT_`).concat(n[0].name,`(source, target, targetSize, targetShapeId, targetRotateAlign, margin);
}`));else{var i=n.map(function(s,l){return"    case ".concat(l,": return findSourceClampT_").concat(s.name,"(source, sourceSize, sourceShapeId, sourceRotateAlign, target, margin);")}).join(`
`),o=n.map(function(s,l){return"    case ".concat(l,": return findTargetClampT_").concat(s.name,"(source, target, targetSize, targetShapeId, targetRotateAlign, margin);")}).join(`
`);a.push(`
float queryFindSourceClampT(int pathId, vec2 source, float sourceSize, int sourceShapeId, float sourceRotateAlign, vec2 target, float margin) {
  switch (pathId) {
`.concat(i,`
    default: return findSourceClampT_`).concat(n[0].name,`(source, sourceSize, sourceShapeId, sourceRotateAlign, target, margin);
  }
}

float queryFindTargetClampT(int pathId, vec2 source, vec2 target, float targetSize, int targetShapeId, float targetRotateAlign, float margin) {
  switch (pathId) {
`).concat(o,`
    default: return findTargetClampT_`).concat(n[0].name,`(source, target, targetSize, targetShapeId, targetRotateAlign, margin);
  }
}`))}return a.join(`

`)}function Hd(n,a,t){var e=Re([].concat(V(n),V(t))),r=Kt(e),i=new Set,o=[],s=function(h){i.has(h.name)||(i.add(h.name),o.push("uniform ".concat(h.type," ").concat(h.name,";")))};n.forEach(function(c){return c.uniforms.forEach(s)}),a.forEach(function(c){return c.uniforms.forEach(s)});var l=a.map(function(c){return J(c.widthFactor)}).join(", "),d=Math.max.apply(Math,V(n.map(function(c){return c.minBodyLengthRatio||0}))),u=`#version 300 es

// Node and edge data textures
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_edgeDataTexture;
uniform int u_edgeDataTextureWidth;

// Edge attribute texture (for path-specific attributes like curvature)
`.concat(r.uniformDeclarations,`

// Render params needed for clamping
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
uniform float u_minEdgeThickness;

// Edge-frame texture dimensions, for scattering each point to its texel
uniform float u_frameTextureWidth;
uniform float u_frameTextureHeight;

// Custom path/extremity uniforms
`).concat(o.join(`
`),`

// Path attribute varyings \u2014 assigned so path functions can read them as globals
`).concat(r.vertexVaryingDeclarations,`

// Node size varyings \u2014 read by path functions like loop
out float v_sourceNodeSize;
out float v_targetNodeSize;

// Scattered output written to the edge-frame texel: [tStart, tEnd, straightenFactor, pathLength]
out vec4 v_clamp;

// Extremity width factor array (needed for extremityScale computation)
const float EXTREMITY_WIDTH_FACTORS[`).concat(a.length,"] = float[](").concat(l,`);

// Node-data fetch helpers (geometry texel + rotation-flags texel)
`).concat(Ce,`
`).concat(We,`

// Shape SDFs for node boundary clamping
`).concat(Fi(),`
`).concat(Ii(),`

// Path functions
`).concat(Ua(n),`
`).concat(Ha(n),`
`).concat(Ud(n),`

void main() {
  // One point per edge-data row; the row index is the edge-frame texel target.
  int edgeIdx = gl_VertexID;
  int texel0Idx = edgeIdx * 2;
  int texel1Idx = edgeIdx * 2 + 1;
  ivec2 edgeTexCoord0 = ivec2(texel0Idx % u_edgeDataTextureWidth, texel0Idx / u_edgeDataTextureWidth);
  ivec2 edgeTexCoord1 = ivec2(texel1Idx % u_edgeDataTextureWidth, texel1Idx / u_edgeDataTextureWidth);
  vec4 edgeData0 = texelFetch(u_edgeDataTexture, edgeTexCoord0, 0);
  vec4 edgeData1 = texelFetch(u_edgeDataTexture, edgeTexCoord1, 0);

  int srcIdx = int(edgeData0.x);
  int tgtIdx = int(edgeData0.y);
  float a_thickness = edgeData0.z;
  float a_headLengthRatio = edgeData1.x;
  float a_tailLengthRatio = edgeData1.y;
  int pathId = int(edgeData1.z);
  int extremityPacked = int(edgeData1.w);
  int headId = extremityPacked >> 4;
  int tailId = extremityPacked & 15;

  // Fetch path/layer attributes and assign to path-function globals
`).concat(r.fetchCode,`
`).concat(r.varyingAssignments,`

  // Fetch node geometry (texel 0) and rotation flags (texel 1).
  vec4 srcNodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, srcIdx);
  vec4 tgtNodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, tgtIdx);

  vec2 a_source = srcNodeData.xy;
  vec2 a_target = tgtNodeData.xy;
  float a_sourceSize = srcNodeData.z;
  float a_targetSize = tgtNodeData.z;
  float a_sourceShapeId = srcNodeData.w;
  float a_targetShapeId = tgtNodeData.w;
  // Per-node rotation alignment (0 = viewport, 1 = graph), for boundary clamping.
  float a_sourceRotateAlign = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, srcIdx).r;
  float a_targetRotateAlign = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, tgtIdx).r;

  v_sourceNodeSize = a_sourceSize;
  v_targetNodeSize = a_targetSize;

  float headLengthRatio = a_headLengthRatio;
  float tailLengthRatio = a_tailLengthRatio;
  float headWidthFactor = EXTREMITY_WIDTH_FACTORS[headId];
  float tailWidthFactor = EXTREMITY_WIDTH_FACTORS[tailId];
  float minBodyLengthRatio = `).concat(J(d),`;

  // Thickness in WebGL units (needed to compute clamping margin and extremity lengths)
  float pixelsThickness = max(a_thickness, u_minEdgeThickness * u_sizeRatio);
  float webGLThickness = pixelsThickness * u_correctionRatio / u_sizeRatio;

  // SDF clamping: find where the edge body meets the node boundaries. Always
  // searched (ungated) so labels get a true boundary clamp; the body re-applies
  // its extremity gating in-shader.
  float tStart = queryFindSourceClampT(pathId, a_source, a_sourceSize, int(a_sourceShapeId), a_sourceRotateAlign, a_target, 0.0);
  float tEnd = queryFindTargetClampT(pathId, a_source, a_target, a_targetSize, int(a_targetShapeId), a_targetRotateAlign, 0.0);

  // straightenFactor (frame .z) is consumed only by the body, which runs to the
  // node center when an extremity is absent. Derive the straightening math from
  // these gated clamps \u2014 not the ungated boundary ones above \u2014 so it matches the
  // geometry it drives. The ungated tStart/tEnd remain what labels read.
  float bodyTStart = tailLengthRatio > 0.0 ? tStart : 0.0;
  float bodyTEnd = headLengthRatio > 0.0 ? tEnd : 1.0;

  // Path length and zone boundaries (needed for straightening check)
  float pathLength = queryPathLength(pathId, a_source, a_target);
  float visibleLength = pathLength * (bodyTEnd - bodyTStart);

  float headLength = headLengthRatio * webGLThickness;
  float tailLength = tailLengthRatio * webGLThickness;
  float minBodyLength = minBodyLengthRatio * webGLThickness;

  float totalNeededLength = headLength + tailLength + minBodyLength;
  float extremityScale = 1.0;
  if (totalNeededLength > visibleLength && totalNeededLength > 0.0001) {
    extremityScale = visibleLength / totalNeededLength;
    headLength *= extremityScale;
    tailLength *= extremityScale;
  }

  float headLengthT = pathLength > 0.0001 ? headLength / pathLength : 0.0;
  float tailLengthT = pathLength > 0.0001 ? tailLength / pathLength : 0.0;

  float tTailEnd = bodyTStart + tailLengthT;
  float tHeadStart = bodyTEnd - headLengthT;
  if (tTailEnd > tHeadStart) {
    float mid = (bodyTStart + bodyTEnd) * 0.5;
    tTailEnd = mid;
    tHeadStart = mid;
  }

  // Straighten factor: blend toward straight line when path twists in extremity zones
  float straightenFactor = 0.0;
  {
    float maxDeviation = 0.0;
    if (tailLengthT > 0.0001) {
      vec2 tailTang = queryPathTangent(pathId, tTailEnd, a_source, a_target);
      vec2 tailChord = queryPathPosition(pathId, bodyTStart, a_source, a_target)
                     - queryPathPosition(pathId, tTailEnd, a_source, a_target);
      float tailChordLen = length(tailChord);
      if (tailChordLen > 0.0001) {
        maxDeviation = max(maxDeviation, 1.0 - dot(-tailTang, tailChord / tailChordLen));
      }
    }
    if (headLengthT > 0.0001) {
      vec2 headTang = queryPathTangent(pathId, tHeadStart, a_source, a_target);
      vec2 headChord = queryPathPosition(pathId, bodyTEnd, a_source, a_target)
                     - queryPathPosition(pathId, tHeadStart, a_source, a_target);
      float headChordLen = length(headChord);
      if (headChordLen > 0.0001) {
        maxDeviation = max(maxDeviation, 1.0 - dot(headTang, headChord / headChordLen));
      }
    }
    straightenFactor = smoothstep(0.035, 0.5, maxDeviation);
  }

  // When straightening, blend the ungated tStart/tEnd (the label-facing clamps)
  // toward straight-line clamp positions.
  if (straightenFactor > 0.001) {
    if (tailLengthRatio > 0.0) {
      float srcExtent = a_sourceSize * u_correctionRatio / u_sizeRatio * 2.0;
      float srcEffective = 1.0 - u_correctionRatio / srcExtent;
      float srcCa = u_cameraAngle * (1.0 - a_sourceRotateAlign);
      mat2 srcRot = mat2(cos(srcCa), -sin(srcCa), sin(srcCa), cos(srcCa));
      float lo = 0.0, hi = 0.5;
      for (int i = 0; i < 12; i++) {
        float mid = (lo + hi) * 0.5;
        vec2 pos = mix(a_source, a_target, mid);
        vec2 localPos = srcRot * ((pos - a_source) / srcExtent);
        float sdf = querySDF(int(a_sourceShapeId), localPos, srcEffective);
        if (sdf < 0.0) lo = mid; else hi = mid;
      }
      tStart = mix(tStart, (lo + hi) * 0.5, straightenFactor);
    }
    if (headLengthRatio > 0.0) {
      float tgtExtent = a_targetSize * u_correctionRatio / u_sizeRatio * 2.0;
      float tgtEffective = 1.0 - u_correctionRatio / tgtExtent;
      float tgtCa = u_cameraAngle * (1.0 - a_targetRotateAlign);
      mat2 tgtRot = mat2(cos(tgtCa), -sin(tgtCa), sin(tgtCa), cos(tgtCa));
      float lo = 0.5, hi = 1.0;
      for (int i = 0; i < 12; i++) {
        float mid = (lo + hi) * 0.5;
        vec2 pos = mix(a_source, a_target, mid);
        vec2 localPos = tgtRot * ((pos - a_target) / tgtExtent);
        float sdf = querySDF(int(a_targetShapeId), localPos, tgtEffective);
        if (sdf < 0.0) hi = mid; else lo = mid;
      }
      tEnd = mix(tEnd, (lo + hi) * 0.5, straightenFactor);
    }
  }

  v_clamp = vec4(tStart, tEnd, straightenFactor, pathLength);

  // Scatter this point to its edge's texel center in the frame texture.
  float x = mod(float(edgeIdx), u_frameTextureWidth);
  float y = floor(float(edgeIdx) / u_frameTextureWidth);
  vec2 ndc = (vec2(x, y) + 0.5) / vec2(u_frameTextureWidth, u_frameTextureHeight) * 2.0 - 1.0;
  gl_Position = vec4(ndc, 0.0, 1.0);
  gl_PointSize = 1.0;
}
`);return u}var Nn=0,bi=1,zn=2;function $d(n,a,t){var e=[];t&&(e.push([Nn,0,-1],[Nn,0,1]),e.push([Nn,1,-1],[Nn,1,1]));for(var r=0;r<=n;r++){var i=r/n;e.push([bi,i,-1],[bi,i,1])}return a&&(e.push([zn,0,-1],[zn,0,1]),e.push([zn,1,-1],[zn,1,1])),{data:e,attributes:[{name:"a_zone",size:1,type:qt},{name:"a_zoneT",size:1,type:qt},{name:"a_side",size:1,type:qt}],verticesPerEdge:e.length}}function Vd(n,a,t,e){var r=Re([].concat(V(n),V(t))),i=Kt(r),o=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding","u_nodeDataTexture"]),s=new Set,l=[],d=function(f){!o.has(f.name)&&!s.has(f.name)&&(s.add(f.name),l.push("uniform ".concat(f.type," ").concat(f.name,";")))};n.forEach(function(m){return m.uniforms.forEach(d)}),a.forEach(function(m){return m.uniforms.forEach(d)}),t.forEach(function(m){return m.uniforms.forEach(d)});var u=e.map(function(m){var f=m.size===1?"float":"vec".concat(m.size);return"in ".concat(f," ").concat(m.name,";")}).join(`
`),c=a.map(function(m){return J(m.widthFactor)}).join(", "),h=Math.max.apply(Math,V(n.map(function(m){return m.minBodyLengthRatio||0}))),v=t.some(function(m){return m.needsNodeColors}),p=n.some(function(m){return m.needsNodeSize}),b=`#version 300 es

// Constant attributes (per vertex)
`.concat(u,`

// Per-edge attributes
// Edge data (source/target indices, thickness, extremity ratios, path/extremity IDs)
// is fetched from edge data texture via edge index
in float a_edgeIndex;   // Index into edge data texture
in vec4 a_color;        // Edge color
in vec4 a_id;           // Edge ID for picking
in float a_opacity;     // Edge opacity

// Standard uniforms
uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_zoomRatio;
uniform float u_pixelRatio;
uniform float u_cameraAngle;
uniform float u_minEdgeThickness;
#ifdef PICKING_MODE
uniform float u_pickingPadding;
#endif
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_edgeDataTexture;
uniform int u_edgeDataTextureWidth;
uniform sampler2D u_edgeFrameTexture;
uniform int u_edgeFrameTextureWidth;

// Edge path attribute texture uniforms
`).concat(i.uniformDeclarations,`

// Custom uniforms
`).concat(l.join(`
`),`

// Standard varyings
out vec4 v_color;
out float v_opacity;
out vec4 v_id;
out float v_thickness;       // Edge body thickness (in consistent units)
out float v_t;
out float v_tStart;
out float v_tEnd;
out float v_side;
out float v_antialiasingWidth;  // Anti-aliasing width (normalized: u_correctionRatio / thickness)
out vec2 v_source;
out vec2 v_target;
out float v_edgeLength;
`).concat(p?`
out float v_sourceNodeSize;  // Source node size (mirrored in labels/generator.ts as plain float)
out float v_targetNodeSize;  // Target node size (mirrored in labels/generator.ts as plain float)`:"",`
`).concat(v?`
out vec4 v_sourceColor;
out vec4 v_targetColor;`:"",`
// Zone varyings
out float v_zone;            // 0=tail, 1=body, 2=head
out float v_zoneT;           // Position within zone [0,1]
out float v_headLengthRatio; // Head length as ratio of thickness
out float v_tailLengthRatio; // Tail length as ratio of thickness
out float v_headWidthRatio;  // Head width factor
out float v_tailWidthRatio;  // Tail width factor

// Multi-path/extremity varyings
flat out int v_pathId;
flat out int v_headId;
flat out int v_tailId;

// Path/layer attribute varyings (fetched from edge attribute texture)
`).concat(i.vertexVaryingDeclarations,`

const float bias = 255.0 / 254.0;

// Width factor array for extremities (shared pool for head/tail)
const float EXTREMITY_WIDTH_FACTORS[`).concat(a.length,"] = float[](").concat(c,`);

// All path functions
`).concat(Ua(n),`

// Path selector functions
`).concat(Ha(n),`

// Node-data fetch helper (geometry texel of the two-texel node stride)
`).concat(Ce,`
`).concat(v?Ri:"",`
// Per-edge clamp from the frame-pass (tStart, tEnd, straightenFactor, pathLength)
`).concat(et,`

void main() {
  // Fetch edge data from edge texture (2 texels per edge)
  // Texel 0: sourceNodeIndex, targetNodeIndex, thickness, reserved
  // Texel 1: headLengthRatio, tailLengthRatio, pathId, (headId << 4) | tailId
  int edgeIdx = int(a_edgeIndex);

  // Hidden edges are flagged with a negative row by EdgeProgram.process(). Push
  // the whole primitive outside the clip volume: every vertex lands at the same
  // out-of-range position, so it is fully clipped and rasterizes nothing \u2014
  // neither to the frame buffer nor to the picking buffer.
  if (edgeIdx < 0) {
    gl_Position = vec4(2.0, 0.0, 0.0, 1.0);
    v_color = vec4(0.0);
    v_id = vec4(0.0);
    return;
  }

  int texel0Idx = edgeIdx * 2;
  int texel1Idx = edgeIdx * 2 + 1;
  ivec2 edgeTexCoord0 = ivec2(texel0Idx % u_edgeDataTextureWidth, texel0Idx / u_edgeDataTextureWidth);
  ivec2 edgeTexCoord1 = ivec2(texel1Idx % u_edgeDataTextureWidth, texel1Idx / u_edgeDataTextureWidth);
  vec4 edgeData0 = texelFetch(u_edgeDataTexture, edgeTexCoord0, 0);
  vec4 edgeData1 = texelFetch(u_edgeDataTexture, edgeTexCoord1, 0);

  // Unpack edge data
  int srcIdx = int(edgeData0.x);
  int tgtIdx = int(edgeData0.y);
  float a_thickness = edgeData0.z;
  // edgeData0.w is now reserved (curvature moved to path attribute texture)
  float a_headLengthRatio = edgeData1.x;
  float a_tailLengthRatio = edgeData1.y;
  int pathId = int(edgeData1.z);
  int extremityPacked = int(edgeData1.w);
  int headId = extremityPacked >> 4;
  int tailId = extremityPacked & 15;

  // Fetch path/layer attributes from edge attribute texture
`).concat(i.fetchCode,`

  // Assign path/layer attribute varyings
`).concat(i.varyingAssignments,`

  // Fetch source and target node geometry (texel 0 of the two-texel node stride)
  vec4 srcNodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, srcIdx);
  vec4 tgtNodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, tgtIdx);

  vec2 a_source = srcNodeData.xy;
  vec2 a_target = tgtNodeData.xy;
`).concat(p?`
  // Assign node size varyings early (path functions like loops need them during clamping)
  v_sourceNodeSize = srcNodeData.z;
  v_targetNodeSize = tgtNodeData.z;`:"",`
`).concat(v?`
  v_sourceColor = readNodeColor(u_nodeDataTexture, u_nodeDataTextureWidth, srcIdx);
  v_targetColor = readNodeColor(u_nodeDataTexture, u_nodeDataTextureWidth, tgtIdx);`:"",`

  // Convert thickness to WebGL units
  float minThickness = u_minEdgeThickness;
  float pixelsThickness = max(a_thickness, minThickness * u_sizeRatio);
  float webGLThickness = pixelsThickness * u_correctionRatio / u_sizeRatio;

  // Extremity parameters from ID lookups (shared pool)
  float headLengthRatio = a_headLengthRatio;
  float tailLengthRatio = a_tailLengthRatio;
  float headWidthFactor = EXTREMITY_WIDTH_FACTORS[headId];
  float tailWidthFactor = EXTREMITY_WIDTH_FACTORS[tailId];
  float minBodyLengthRatio = `).concat(J(h),`;

  // Per-edge values from the frame-pass texture (read by edge index).
  // tStart/tEnd are the ungated boundary clamps: re-apply the body's extremity
  // gating here (no extremity \u2192 body runs to the node center, 0/1).
  vec4 frameClamp = readFrameTexel(u_edgeFrameTexture, u_edgeFrameTextureWidth, edgeIdx);
  float tStart           = a_tailLengthRatio > 0.0 ? frameClamp.x : 0.0;
  float tEnd             = a_headLengthRatio > 0.0 ? frameClamp.y : 1.0;
  float straightenFactor = frameClamp.z;
  float pathLength       = frameClamp.w;

  // Anti-aliasing width (~1 pixel, normalized by thickness)
  float antialiasingWidth = u_correctionRatio / webGLThickness;

  float visibleLength = pathLength * (tEnd - tStart);

  // Compute extremity lengths in world units
  float headLength = headLengthRatio * webGLThickness;
  float tailLength = tailLengthRatio * webGLThickness;
  float minBodyLength = minBodyLengthRatio * webGLThickness;

  // Handle short edges: scale down extremities if needed
  float totalNeededLength = headLength + tailLength + minBodyLength;
  float extremityScale = 1.0;
  if (totalNeededLength > visibleLength && totalNeededLength > 0.0001) {
    extremityScale = visibleLength / totalNeededLength;
    headLength *= extremityScale;
    tailLength *= extremityScale;
  }

  // Convert lengths to t-values
  float headLengthT = pathLength > 0.0001 ? headLength / pathLength : 0.0;
  float tailLengthT = pathLength > 0.0001 ? tailLength / pathLength : 0.0;

  // Zone boundaries in t-space
  float tTailEnd = tStart + tailLengthT;
  float tHeadStart = tEnd - headLengthT;

  // Ensure body has non-negative length
  if (tTailEnd > tHeadStart) {
    float mid = (tStart + tEnd) * 0.5;
    tTailEnd = mid;
    tHeadStart = mid;
  }

  // Convert to webGL units for geometry expansion
  float aaWidthWebGL = antialiasingWidth * webGLThickness;

  // Extra geometry width for picking padding (0 in visual mode)
  #ifdef PICKING_MODE
    float pickingPaddingWebGL = u_pickingPadding * u_correctionRatio;
  #else
    float pickingPaddingWebGL = 0.0;
  #endif

  // Straight-line direction and normal (for blending when straightenFactor > 0)
  vec2 straightDir = length(a_target - a_source) > 0.0001
    ? normalize(a_target - a_source) : vec2(1.0, 0.0);
  vec2 straightNormal = vec2(-straightDir.y, straightDir.x);

  // Zone-based vertex processing using path selectors
  vec2 position;
  vec2 normal;
  float t;
  float zone = a_zone;
  float zoneT = a_zoneT;
  float side = a_side;

  // Scaled extremity width factors (geometry must be at least as wide as body)
  float scaledTailWidth = max(tailWidthFactor * extremityScale, 1.0);
  float scaledHeadWidth = max(headWidthFactor * extremityScale, 1.0);

  if (zone < 0.5) {
    // TAIL ZONE: rectangular quad with scaled width
    vec2 tang = queryPathTangent(pathId, tTailEnd, a_source, a_target);
    normal = vec2(-tang.y, tang.x);
    vec2 centerPos = mix(queryPathPosition(pathId, tStart, a_source, a_target),
                         queryPathPosition(pathId, tTailEnd, a_source, a_target), zoneT);
    float halfWidth = webGLThickness * scaledTailWidth * 0.5 + aaWidthWebGL + pickingPaddingWebGL;
    position = centerPos + normal * side * halfWidth;
    t = mix(tStart, tTailEnd, zoneT);

  } else if (zone < 1.5) {
    // BODY ZONE: follows path curvature with width = 1.0
    t = mix(tTailEnd, tHeadStart, zoneT);
    normal = queryPathNormal(pathId, t, a_source, a_target);
    float halfWidth = webGLThickness * 0.5 + aaWidthWebGL + pickingPaddingWebGL;
    position = queryPathPosition(pathId, t, a_source, a_target) + normal * side * halfWidth;

  } else {
    // HEAD ZONE: rectangular quad with scaled width
    vec2 tang = queryPathTangent(pathId, tHeadStart, a_source, a_target);
    normal = vec2(-tang.y, tang.x);
    vec2 centerPos = mix(queryPathPosition(pathId, tHeadStart, a_source, a_target),
                         queryPathPosition(pathId, tEnd, a_source, a_target), zoneT);
    float halfWidth = webGLThickness * scaledHeadWidth * 0.5 + aaWidthWebGL + pickingPaddingWebGL;
    position = centerPos + normal * side * halfWidth;
    t = mix(tHeadStart, tEnd, zoneT);
  }

  // Blend toward straight line based on path twist in extremity zones
  if (straightenFactor > 0.001) {
    float zoneWidth = zone < 0.5 ? webGLThickness * scaledTailWidth * 0.5 + aaWidthWebGL + pickingPaddingWebGL :
                      zone < 1.5 ? webGLThickness * 0.5 + aaWidthWebGL + pickingPaddingWebGL :
                      webGLThickness * scaledHeadWidth * 0.5 + aaWidthWebGL + pickingPaddingWebGL;
    vec2 straightPos = mix(a_source, a_target, t) + straightNormal * side * zoneWidth;
    position = mix(position, straightPos, straightenFactor);
  }

  gl_Position = vec4((u_matrix * vec3(position, 1.0)).xy, 0.0, 1.0);

  // Pass varyings to fragment shader
  v_color = a_color;
  v_color.a *= bias;
  v_opacity = a_opacity;
  v_id = a_id;
  v_thickness = webGLThickness;
  v_t = t;
  v_tStart = tStart;
  v_tEnd = tEnd;
  v_side = side;
  v_antialiasingWidth = antialiasingWidth;
  v_source = a_source;
  v_target = a_target;
  v_edgeLength = pathLength;

  // Zone varyings
  v_zone = zone;
  v_zoneT = zoneT;
  v_headLengthRatio = headLengthRatio * extremityScale;
  v_tailLengthRatio = tailLengthRatio * extremityScale;
  // Scale extremity width proportionally with length when crushed
  v_headWidthRatio = headWidthFactor * extremityScale;
  v_tailWidthRatio = tailWidthFactor * extremityScale;

  // Multi-path varyings
  v_pathId = pathId;
  v_headId = headId;
  v_tailId = tailId;
}
`);return b}function qd(n,a,t,e){var r=Re([].concat(V(n),V(t))),i=Kt(r),o=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding"]),s=new Set,l=[],d=function(g){!o.has(g.name)&&!s.has(g.name)&&(s.add(g.name),l.push("uniform ".concat(g.type," ").concat(g.name,";")))};n.forEach(function(f){return f.uniforms.forEach(d)}),a.forEach(function(f){return f.uniforms.forEach(d)}),t.forEach(function(f){return f.uniforms.forEach(d)});var u=a.map(function(f){var g;return J((g=f.baseRatio)!==null&&g!==void 0?g:.5)}).join(", "),c=function(g){var y,x;return a.length>1?"EXTREMITY_BASE_RATIOS[".concat(g,"]"):J((y=(x=a[0])===null||x===void 0?void 0:x.baseRatio)!==null&&y!==void 0?y:.5)},h=a.some(function(f){return De(f.length)?!0:f.length>0}),v=t.some(function(f){return f.needsNodeColors}),p=n.some(function(f){return f.needsNodeSize}),b=t.map(function(f,g){return"  // Layer ".concat(g+1,": ").concat(f.name,`
  color = blendOver(color, layer_`).concat(f.name,"(context));")}).join(`

`),m=`#version 300 es
precision highp float;

// Standard varyings
in vec4 v_color;
in float v_opacity;
in vec4 v_id;
in float v_thickness;       // Edge body thickness
in float v_t;
in float v_tStart;
in float v_tEnd;
in float v_side;
in float v_antialiasingWidth;  // Anti-aliasing width (normalized: u_correctionRatio / thickness)
in vec2 v_source;
in vec2 v_target;
in float v_edgeLength;
`.concat(p?`
in float v_sourceNodeSize;   // Source node size (mirrored in labels/generator.ts as plain float)
in float v_targetNodeSize;   // Target node size (mirrored in labels/generator.ts as plain float)`:"",`
`).concat(v?`
in vec4 v_sourceColor;
in vec4 v_targetColor;`:"",`
// Zone varyings
in float v_zone;            // 0=tail, 1=body, 2=head
in float v_zoneT;           // Position within zone [0,1]
in float v_headLengthRatio; // Head length as ratio of thickness (scaled for short edges)
in float v_tailLengthRatio; // Tail length as ratio of thickness (scaled for short edges)
in float v_headWidthRatio;  // Head width factor
in float v_tailWidthRatio;  // Tail width factor

// Multi-path/extremity varyings
flat in int v_pathId;
flat in int v_headId;
flat in int v_tailId;

// Path/layer attribute varyings (from vertex shader texture fetch)
`).concat(i.fragmentVaryingDeclarations,`

// Standard uniforms (needed by some path types)
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
#ifdef PICKING_MODE
uniform float u_pickingPadding;
#endif

// Custom uniforms
`).concat(l.join(`
`),`

// Fragment output (single target - picking handled via separate pass)
out vec4 fragColor;

`).concat(a.length>1?`// Base ratio array for extremities (shared pool for head/tail)
const float EXTREMITY_BASE_RATIOS[`.concat(a.length,"] = float[](").concat(u,");"):"",`

// EdgeContext struct
struct EdgeContext {
  float t;                   // Position along path [0, 1]
  float sdf;                 // Signed distance from centerline
  vec2 position;             // World position
  vec2 tangent;              // Path tangent
  vec2 normal;               // Path normal
  float thickness;           // Edge thickness
  float aaWidth;             // Anti-aliasing width
  float edgeLength;          // Total path length
  float tStart;              // Clamped start t
  float tEnd;                // Clamped end t
  float distanceFromSource;  // Arc distance from source
  float distanceToTarget;    // Arc distance to target
};

EdgeContext context;

// Alpha "over" compositing for layer blending
vec4 blendOver(vec4 bg, vec4 fg) {
  float a = fg.a;
  return vec4(mix(bg.rgb, fg.rgb, a), bg.a + a * (1.0 - bg.a));
}

// All path functions
`).concat(Ua(n),`

// Path selector functions
`).concat(Ha(n),`

// All extremity functions
`).concat(Gd(a),`

// Extremity SDF selector (shared pool for head/tail)
`).concat(Wd(a),`

// Layer functions
`).concat(t.map(function(f){return f.glsl}).join(`

`),`

// Helper: Compute arc length using path selector
float computeArcLengthMulti(int pathId, float t0, float t1, vec2 source, vec2 target, int samples) {
  float arcLen = 0.0;
  vec2 prev = queryPathPosition(pathId, t0, source, target);
  for (int i = 1; i <= samples; i++) {
    float t = t0 + (t1 - t0) * float(i) / float(samples);
    vec2 curr = queryPathPosition(pathId, t, source, target);
    arcLen += length(curr - prev);
    prev = curr;
  }
  return arcLen;
}

void main() {
  // Compute normalized t within visible edge (0 = start, 1 = end)
  float tNorm = (v_t - v_tStart) / max(v_tEnd - v_tStart, 0.0001);

  // Edge body half-thickness
  float halfThickness = v_thickness * 0.5;

  // Convert normalized AA width to webGL units (~1 pixel)
  float aaWidthWebGL = v_antialiasingWidth * v_thickness;

  // Distance from centerline based on v_side interpolation
  float zoneWidthFactor = v_zone < 0.5 ? v_tailWidthRatio :
                          v_zone < 1.5 ? 1.0 :
                          v_headWidthRatio;
  // In PICKING_MODE, inflate halfGeometryWidth to match the inflated vertex geometry
  #ifdef PICKING_MODE
    float halfGeometryWidth = halfThickness * zoneWidthFactor + aaWidthWebGL + u_pickingPadding * aaWidthWebGL;
  #else
    float halfGeometryWidth = halfThickness * zoneWidthFactor + aaWidthWebGL;
  #endif
  float distFromCenter = abs(v_side) * halfGeometryWidth;

  // Populate EdgeContext (for layer functions)
  context.t = tNorm;
  context.sdf = distFromCenter - halfThickness;
  context.position = queryPathPosition(v_pathId, v_t, v_source, v_target);
  context.tangent = queryPathTangent(v_pathId, v_t, v_source, v_target);
  context.normal = vec2(-context.tangent.y, context.tangent.x);
  context.thickness = v_thickness;
  context.aaWidth = aaWidthWebGL;
  context.edgeLength = v_edgeLength;
  context.tStart = v_tStart;
  context.tEnd = v_tEnd;

  // Compute arc distances
  float visibleLength = v_edgeLength * (v_tEnd - v_tStart);
  float pathT = v_t;
  float pathTNorm = tNorm;
`).concat(n.every(function(f){return f.linearParameterization})?`  // All paths have linear parameterization: t maps directly to arc distance
  context.distanceFromSource = pathTNorm * visibleLength;
  context.distanceToTarget = (1.0 - pathTNorm) * visibleLength;`:n.every(function(f){return!f.linearParameterization})?`  // No paths have linear parameterization: use numerical integration
  context.distanceFromSource = computeArcLengthMulti(v_pathId, v_tStart, pathT, v_source, v_target, 16);
  context.distanceToTarget = computeArcLengthMulti(v_pathId, pathT, v_tEnd, v_source, v_target, 16);`:`  // Mixed parameterization: use analytical for linear paths, numerical for others
  if (`.concat(n.filter(function(f){return f.linearParameterization}).map(function(f){return"v_pathId == ".concat(n.indexOf(f))}).join(" || "),`) {
    context.distanceFromSource = pathTNorm * visibleLength;
    context.distanceToTarget = (1.0 - pathTNorm) * visibleLength;
  } else {
    context.distanceFromSource = computeArcLengthMulti(v_pathId, v_tStart, pathT, v_source, v_target, 16);
    context.distanceToTarget = computeArcLengthMulti(v_pathId, pathT, v_tEnd, v_source, v_target, 16);
  }`),`

  // Compute SDF based on zone using extremity selector (shared pool)
  float bodySDF = distFromCenter - halfThickness;
  float finalSDF;

`).concat(h?`  // Base ratios, from baseRatioLookup
  float headBaseRatio = `.concat(c("v_headId"),`;
  float tailBaseRatio = `).concat(c("v_tailId"),`;

  if (v_zone < 0.5) {
    // TAIL ZONE: v_zoneT goes 0 (tip) to 1 (base)
    vec2 uv = vec2((1.0 - v_zoneT) * v_tailLengthRatio, v_side * v_tailWidthRatio * 0.5);
    float tailSDF = queryExtremitySDF(v_tailId, uv, v_tailLengthRatio, v_tailWidthRatio) * v_thickness;

    // Apply union only near base (v_zoneT > 1 - baseRatio)
    if (v_zoneT > 1.0 - tailBaseRatio) {
      finalSDF = min(tailSDF, bodySDF);
    } else {
      finalSDF = tailSDF;
    }
  } else if (v_zone < 1.5) {
    // BODY ZONE: distance from centerline
    finalSDF = bodySDF;
  } else {
    // HEAD ZONE: v_zoneT goes 0 (base) to 1 (tip)
    vec2 uv = vec2(v_zoneT * v_headLengthRatio, v_side * v_headWidthRatio * 0.5);
    float headSDF = queryExtremitySDF(v_headId, uv, v_headLengthRatio, v_headWidthRatio) * v_thickness;

    // Apply union only near base (v_zoneT < baseRatio)
    if (v_zoneT < headBaseRatio) {
      finalSDF = min(headSDF, bodySDF);
    } else {
      finalSDF = headSDF;
    }
  }`):`  // No extremity draws tail/head geometry, so every vertex is body zone.
  finalSDF = bodySDF;`,`

  #ifdef PICKING_MODE
    // Picking pass: output edge ID for pixels within the picking area
    if (finalSDF > u_pickingPadding * aaWidthWebGL) discard;
    fragColor = v_id;
  #else
`).concat(e?`    // Visual pass: anti-aliased edge with layers, edge opacity applied once
    float alpha = smoothstep(aaWidthWebGL, -aaWidthWebGL, finalSDF) * v_opacity;`:`    // Visual pass: hard-edged (no anti-aliasing gradient) edge with layers, edge opacity applied once
    float alpha = (finalSDF < 0.0 ? 1.0 : 0.0) * v_opacity;`,`
    if (alpha < 0.01) discard;

    // Apply layers sequentially with "over" compositing
    vec4 color = vec4(0.0);

`).concat(b,`

    // Mix with transparent to fade both color AND alpha (pre-multiplied alpha for correct blending)
    fragColor = mix(vec4(0.0), color, alpha);
  #endif
}
`);return m}function jd(n,a,t){var e=De(a.length)?!0:a.length>0,r=De(t.length)?!0:t.length>0;if(n.generateConstantData){var i=n.generateConstantData();return{data:i.data,attributes:i.attributes,verticesPerEdge:i.verticesPerEdge}}return $d(n.segments,e,r)}function Ia(n){var a,t=Ji(n),e=t.paths,r=t.extremities,i=t.layers,o=(a=n.antialias)!==null&&a!==void 0?a:!0,s=new Map,l=new Map,d=new Map,u=M(e),c;try{for(u.s();!(c=u.n()).done;){var h=c.value,v=M(r),p;try{for(v.s();!(p=v.n()).done;){var b=p.value,m=M(r),f;try{for(m.s();!(f=m.n()).done;){var g=f.value,y="".concat(h.name,":").concat(b.name,":").concat(g.name),x=jd(h,b,g);s.set(y,x.verticesPerEdge),l.set(y,x.data);var _=M(x.attributes),S;try{for(_.s();!(S=_.n()).done;){var D=S.value;d.has(D.name)||d.set(D.name,D)}}catch(j){_.e(j)}finally{_.f()}}}catch(j){m.e(j)}finally{m.f()}}}catch(j){v.e(j)}finally{v.f()}}}catch(j){u.e(j)}finally{u.f()}var E=Array.from(d.values()),A={};E.forEach(function(j,ie){A[j.name]=ie});var L=0,P="",w=M(s),k;try{for(w.s();!(k=w.n()).done;){var R=Q(k.value,2),F=R[0],N=R[1];N>L&&(L=N,P=F)}}catch(j){w.e(j)}finally{w.f()}var I=l.get(P)||[],C=P.split(":"),z=Q(C,1),W=z[0],U=e.find(function(j){return j.name===W}),q=[];U!=null&&U.generateConstantData?q=U.generateConstantData().attributes:q=[{name:"a_zone"},{name:"a_zoneT"},{name:"a_side"}];var Z=I.map(function(j){var ie=new Array(E.length).fill(0);return q.forEach(function(he,be){var Se=A[he.name];Se!==void 0&&be<j.length&&(ie[Se]=j[be])}),ie});return{vertexShader:Vd(e,r,i,E),fragmentShader:qd(e,r,i,o),uniforms:Md(e,r,i),attributes:Xd(),verticesPerEdge:L,constantData:Z,constantAttributes:E,vertexCountsPerCombination:s,constantDataPerCombination:l}}function Xd(n,a,t){return[{name:"a_edgeIndex",size:1,type:qt},{name:"a_color",size:4,type:mi,normalized:!0},{name:"a_id",size:4,type:mi,normalized:!0},{name:"a_opacity",size:1,type:qt}]}var Kd=`#version 300 es
precision highp float;

in vec4 v_clamp;

// RGBA32F target: stores (tStart, tEnd, straightenFactor, pathLength).
out vec4 fragColor;

void main() {
  fragColor = v_clamp;
}
`,to=(function(){function n(a,t){X(this,n),T(this,"uniformLocations",{});var e=t.paths,r=t.extremities,i=t.layers;this.gl=a,this.hasAttributeData=Re([].concat(V(e),V(i))).floatsPerItem>0,this.vertexShader=On(a,Hd(e,r,i)),this.fragmentShader=Bn(a,Kd),this.program=Wn(a,[this.vertexShader,this.fragmentShader]);var o=new Set;this.customUniforms=[];for(var s=0,l=[].concat(V(e),V(r));s<l.length;s++){var d=l[s],u=M(d.uniforms),c;try{for(u.s();!(c=u.n()).done;){var h=c.value;o.has(h.name)||(o.add(h.name),this.customUniforms.push(h))}}catch(f){u.e(f)}finally{u.f()}}var v=["u_sizeRatio","u_correctionRatio","u_cameraAngle","u_minEdgeThickness","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge","u_frameTextureWidth","u_frameTextureHeight"].concat(V(this.customUniforms.map(function(f){return f.name}))),p=M(v),b;try{for(p.s();!(b=p.n()).done;){var m=b.value;this.uniformLocations[m]=a.getUniformLocation(this.program,m)}}catch(f){p.e(f)}finally{p.f()}this.vao=a.createVertexArray()}return K(n,[{key:"run",value:function(t,e,r,i){if(r!==0){var o=this.gl,s=this.uniformLocations;o.useProgram(this.program),o.bindVertexArray(this.vao),s.u_sizeRatio&&o.uniform1f(s.u_sizeRatio,t.sizeRatio),s.u_correctionRatio&&o.uniform1f(s.u_correctionRatio,t.correctionRatio),s.u_cameraAngle&&o.uniform1f(s.u_cameraAngle,t.cameraAngle),s.u_minEdgeThickness&&o.uniform1f(s.u_minEdgeThickness,t.minEdgeThickness),s.u_nodeDataTexture&&o.uniform1i(s.u_nodeDataTexture,t.nodeDataTextureUnit),s.u_nodeDataTextureWidth&&o.uniform1i(s.u_nodeDataTextureWidth,t.nodeDataTextureWidth),s.u_edgeDataTexture&&o.uniform1i(s.u_edgeDataTexture,t.edgeDataTextureUnit),s.u_edgeDataTextureWidth&&o.uniform1i(s.u_edgeDataTextureWidth,t.edgeDataTextureWidth),s.u_frameTextureWidth&&o.uniform1f(s.u_frameTextureWidth,e.getTextureWidth()),s.u_frameTextureHeight&&o.uniform1f(s.u_frameTextureHeight,e.getTextureHeight()),this.hasAttributeData&&i&&(i.bind(Be),s.u_edgeAttributeTexture&&o.uniform1i(s.u_edgeAttributeTexture,Be),s.u_edgeAttributeTextureWidth&&o.uniform1i(s.u_edgeAttributeTextureWidth,i.getTextureWidth()),s.u_edgeAttributeTexelsPerEdge&&o.uniform1i(s.u_edgeAttributeTexelsPerEdge,i.getTexelsPerItem()));var l=M(this.customUniforms),d;try{for(l.s();!(d=l.n()).done;){var u=d.value;Ga(o,this.uniformLocations[u.name],u)}}catch(c){l.e(c)}finally{l.f()}e.bindAsRenderTarget(),o.disable(o.BLEND),o.disable(o.DEPTH_TEST),o.drawArrays(o.POINTS,0,r),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindVertexArray(null)}}},{key:"kill",value:function(){var t=this.gl;t.deleteProgram(this.program),t.deleteShader(this.vertexShader),t.deleteShader(this.fragmentShader),t.deleteVertexArray(this.vao)}}])})();function $t(n,a,t,e,r,i){if(n.length===1)return"".concat(e," ").concat(a,"(int pathId, ").concat(r,`) {
  return path_`).concat(n[0].name,"_").concat(t,"(").concat(i,`);
}`);var o=n.map(function(s,l){return"    case ".concat(l,": return path_").concat(s.name,"_").concat(t,"(").concat(i,");")}).join(`
`);return"".concat(e," ").concat(a,"(int pathId, ").concat(r,`) {
  switch (pathId) {
`).concat(o,`
    default: return path_`).concat(n[0].name,"_").concat(t,"(").concat(i,`);
  }
}`)}var Yd=`
vec3 computeEdgeLabelBodyBounds(
  float tStart, float tEnd, float pathLength,
  float webGLThickness, float headLengthRatio, float tailLengthRatio
) {
  float visibleLength = pathLength * (tEnd - tStart);

  float headLength = headLengthRatio * webGLThickness;
  float tailLength = tailLengthRatio * webGLThickness;
  float totalNeededLength = headLength + tailLength;
  if (totalNeededLength > visibleLength && totalNeededLength > 0.0001) {
    float extremityScale = visibleLength / totalNeededLength;
    headLength *= extremityScale;
    tailLength *= extremityScale;
  }

  float bodyStartDist = tStart * pathLength + tailLength;
  float bodyEndDist = tEnd * pathLength - headLength;
  return vec3(bodyStartDist, bodyEndDist, max(bodyEndDist - bodyStartDist, 0.0));
}
`;function Zd(n,a){var t=J(n),e=J(a);return`
float computeEdgeLabelAlpha(float bodyLength, float textWidthWebGL) {
  float ratio = textWidthWebGL > 0.0001 ? min(bodyLength / textWidthWebGL, 1.0) : 1.0;
  if (ratio < `.concat(t,`) return 0.0;
  if (ratio < `).concat(e,") return (ratio - ").concat(t,") / (").concat(e," - ").concat(t,`);
  return 1.0;
}
`)}var Qd=`
float computeEdgeLabelPerpOffset(
  float positionMode,
  float halfThickness, float marginWebGL, float halfTextHeight,
  vec2 source, vec2 target, mat3 matrix
) {
  float magnitude = halfThickness + marginWebGL + halfTextHeight;
  if (positionMode == 1.0) return magnitude;
  if (positionMode == 2.0) return -magnitude;
  if (positionMode == 3.0) {
    vec3 sc = matrix * vec3(source, 1.0);
    vec3 tc = matrix * vec3(target, 1.0);
    return sc.x < tc.x ? magnitude : -magnitude;
  }
  return 0.0;
}
`;function no(n){var a=n.paths,t=n.minVisibilityThreshold,e=n.fullVisibilityThreshold,r=a.some(function(s){return s.hasSharpCorners}),i=a.map(function(s){return"// --- Path: ".concat(s.name,` ---
`).concat(s.glsl,`

// Tangent/normal functions: analytical if provided, otherwise numerical
`).concat(s.analyticalTangentGlsl||Zi(s.name),`

// Auto-generated fallbacks for any missing path functions
`).concat(Qi(s.name,s.glsl),`

// Corner skip helpers (for paths with sharp corners like step/taxi)
`).concat(s.cornerSkipGlsl||"",`
`)}).join(`
`),o=r?`// Corner function selectors (only some paths have sharp corners)
vec2 queryGetCornerTs(int pathId, vec2 source, vec2 target) {
  switch (pathId) {
`.concat(a.map(function(s,l){return s.hasSharpCorners?"    case ".concat(l,": return path_").concat(s.name,"_getCornerTs(source, target);"):"    case ".concat(l,": return vec2(-1.0, -1.0); // No corners for ").concat(s.name)}).join(`
`),`
    default: return vec2(-1.0, -1.0);
  }
}

vec2 queryGetCornerConcavity(int pathId, vec2 source, vec2 target, float perpOffset) {
  switch (pathId) {
`).concat(a.map(function(s,l){return s.hasSharpCorners?"    case ".concat(l,": return path_").concat(s.name,"_getCornerConcavity(source, target, perpOffset);"):"    case ".concat(l,": return vec2(0.0, 0.0); // No corners for ").concat(s.name)}).join(`
`),`
    default: return vec2(0.0, 0.0);
  }
}`):"";return`
// ============================================================================
// Node data fetch (geometry texel) and per-edge clamp fetch (edge-frame texture)
// ============================================================================

`.concat(Ce,`
`).concat(et,`

// ============================================================================
// Path Functions (one block per path)
// ============================================================================

`).concat(i,`

// ============================================================================
// Path Query Selectors (dispatch by pathId)
// ============================================================================

`).concat($t(a,"queryPathPosition","position","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat($t(a,"queryPathTangent","tangent","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat($t(a,"queryPathNormal","normal","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat($t(a,"queryPathLength","length","float","vec2 source, vec2 target","source, target"),`

`).concat($t(a,"queryPathTAtDistance","t_at_distance","float","float dist, vec2 source, vec2 target","dist, source, target"),`

`).concat(o,`

// ============================================================================
// Shared helpers (body bounds, alpha ramp, perpendicular offset)
// ============================================================================

`).concat(Yd,`
`).concat(Zd(t,e),`
`).concat(Qd,`
`)}var Jd=Le.fontSize,eu=new Map,ao=24,yi=(ao+1)*2;function tu(n){var a=n.paths,t=n.fontSizeMode,e=n.headLengthRatio,r=n.tailLengthRatio,i=n.minVisibilityThreshold,o=n.fullVisibilityThreshold,s=t==="scaled",l=we(),d=Re([].concat(V(a),[l])),u=Kt(d),c=`#version 300 es

// Per-instance attributes
in float a_edgeIndex;
in float a_edgeAttrIndex;
in float a_baseFontSize;
in float a_totalTextWidth;
in float a_positionMode;
in float a_margin;
in float a_padding;
in vec4 a_color;
in vec4 a_id;

// Per-vertex (constant) attribute: strip vertex index
in float a_vertexIndex;

uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_pixelRatio;
uniform float u_cameraAngle;
uniform vec2 u_resolution;
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_edgeDataTexture;
uniform int u_edgeDataTextureWidth;
uniform sampler2D u_edgeFrameTexture; // Per-edge clamp (tStart, tEnd, straightenFactor, pathLength)
uniform int u_edgeFrameTextureWidth;
`.concat(s?"uniform float u_zoomSizeRatio;":"",`

`).concat(u.uniformDeclarations,`

out vec4 v_color;
out vec4 v_id;
out float v_alphaModifier;

const float ATLAS_FONT_SIZE = `).concat(J(Jd),`;
const float HEAD_RATIO = `).concat(J(e),`;
const float TAIL_RATIO = `).concat(J(r),`;
const int RIBBON_SEGMENTS = `).concat(ao,`;

// Path attribute varyings (declared as plain locals since this shader has no FS inputs for them)
`).concat(u.vertexVaryingDeclarations.replace(/out /g,""),`

// Node size variables used by some path functions (self-loops, etc.)
float v_sourceNodeSize;
float v_targetNodeSize;

// Shared preamble: shape SDFs, path functions + selectors, clamp, helpers.
`).concat(no({paths:a,minVisibilityThreshold:i,fullVisibilityThreshold:o}),`

void main() {
  int vIdx = int(a_vertexIndex);
  int pairIdx = vIdx / 2;
  int side = vIdx - pairIdx * 2; // 0 = left/bottom, 1 = right/top

  // --- Fetch edge data (2 texels per edge) ---
  int edgeIdx = int(a_edgeIndex);
  int texel0Idx = edgeIdx * 2;
  int texel1Idx = edgeIdx * 2 + 1;
  ivec2 e0 = ivec2(texel0Idx % u_edgeDataTextureWidth, texel0Idx / u_edgeDataTextureWidth);
  ivec2 e1 = ivec2(texel1Idx % u_edgeDataTextureWidth, texel1Idx / u_edgeDataTextureWidth);
  vec4 edgeData0 = texelFetch(u_edgeDataTexture, e0, 0);
  vec4 edgeData1 = texelFetch(u_edgeDataTexture, e1, 0);

  int srcIdx = int(edgeData0.x);
  int tgtIdx = int(edgeData0.y);
  float thickness = edgeData0.z;
  int pathId = int(edgeData1.z);

  // --- Fetch path attributes (curvature, etc.) ---
  {
    int edgeIdx = int(a_edgeAttrIndex);
`).concat(u.fetchCode,`
`).concat(u.varyingAssignments,`
  }

  // --- Fetch node data: geometry (texel 0) + rotation flags (texel 1) ---
  vec4 srcN = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, srcIdx);
  vec4 tgtN = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, tgtIdx);

  vec2 source = srcN.xy;
  vec2 target = tgtN.xy;
  float sourceSize = srcN.z;
  float targetSize = tgtN.z;
  v_sourceNodeSize = sourceSize;
  v_targetNodeSize = targetSize;

  // --- Pixel-to-graph conversion (fixed font mode) ---
  float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
  float pixelToGraph = 2.0 / (matrixScaleX * u_resolution.x);

  float webGLThickness = thickness * u_correctionRatio / u_sizeRatio;

  // --- Body bounds (shared with edge label shader) ---
  vec4 edgeClamp = readFrameTexel(u_edgeFrameTexture, u_edgeFrameTextureWidth, edgeIdx);
  vec3 bodyBounds = computeEdgeLabelBodyBounds(
    edgeClamp.x, edgeClamp.y, edgeClamp.w,
    webGLThickness, HEAD_RATIO, TAIL_RATIO
  );
  float bodyStartDist = bodyBounds.x;
  float bodyEndDist = bodyBounds.y;
  float bodyLength = bodyBounds.z;

  // --- Text dimensions ---
  float baseFontSize = a_baseFontSize;
  `).concat(s?`float fontScale = baseFontSize / ATLAS_FONT_SIZE * u_zoomSizeRatio;
  float textWidthWebGL = a_totalTextWidth * fontScale * u_correctionRatio / u_sizeRatio;
  float halfTextHeight = baseFontSize * 0.35 * u_zoomSizeRatio * u_correctionRatio / u_sizeRatio;
  float marginWebGL = a_margin * u_zoomSizeRatio * u_correctionRatio / u_sizeRatio;`:`float fontScale = baseFontSize / ATLAS_FONT_SIZE;
  float textWidthWebGL = a_totalTextWidth * fontScale * pixelToGraph;
  float halfTextHeight = baseFontSize * 0.35 * pixelToGraph;
  float marginWebGL = a_margin * pixelToGraph;`,`
  float paddingWebGL = a_padding * pixelToGraph;

  // --- Alpha modifier (shared with edge label shader) ---
  float alphaModifier = computeEdgeLabelAlpha(bodyLength, textWidthWebGL);
  if (alphaModifier <= 0.0 || textWidthWebGL <= 0.0) {
    gl_Position = vec4(2.0, 0.0, 0.0, 1.0);
    v_color = vec4(0.0);
    v_id = vec4(0.0);
    v_alphaModifier = 0.0;
    return;
  }

  // --- Perpendicular offset (shared with edge label shader) ---
  float halfThickness = webGLThickness * 0.5;
  float perpOffset = computeEdgeLabelPerpOffset(
    a_positionMode, halfThickness, marginWebGL, halfTextHeight, source, target, u_matrix
  );

  // --- Ribbon span (clipped to body) ---
  float bodyCenterDist = (bodyStartDist + bodyEndDist) * 0.5;
  float halfTextWebGL = textWidthWebGL * 0.5;
  float labelStartDist = max(bodyCenterDist - halfTextWebGL, bodyStartDist);
  float labelEndDist = min(bodyCenterDist + halfTextWebGL, bodyEndDist);

  // Sample centerline at this pair, then apply perpendicular offset.
  // The ribbon follows the centerline path (simple & robust); for curved edges
  // this closely matches the offset path the characters sit on.
  float u = float(pairIdx) / float(RIBBON_SEGMENTS);
  float arcDist = mix(labelStartDist, labelEndDist, u);
  float t = queryPathTAtDistance(pathId, arcDist, source, target);
  vec2 pos = queryPathPosition(pathId, t, source, target);
  vec2 tan = queryPathTangent(pathId, t, source, target);
  vec2 perp = vec2(-tan.y, tan.x);

  vec2 centerPos = pos + perp * perpOffset;

  float halfRibbon = halfTextHeight + paddingWebGL;
  float sideSign = side == 0 ? -1.0 : 1.0;
  vec2 ribbonPos = centerPos + perp * (sideSign * halfRibbon);

  vec3 clipPos = u_matrix * vec3(ribbonPos, 1.0);
  gl_Position = vec4(clipPos.xy, 0.0, 1.0);

  v_color = a_color;
  v_id = a_id;
  v_alphaModifier = alphaModifier;
}
`);return c}var nu=`#version 300 es
precision highp float;

in vec4 v_color;
in vec4 v_id;
in float v_alphaModifier;

out vec4 fragColor;

void main() {
#ifdef PICKING_MODE
  if (v_alphaModifier <= 0.0) discard;
  fragColor = v_id;
#else
  float alpha = v_color.a * v_alphaModifier;
  if (alpha <= 0.0) discard;
  fragColor = vec4(v_color.rgb * alpha, alpha);
#endif
}
`;function ro(n,a,t,e){var r=e.shaderConfig,i=r.paths,o=r.fontSizeMode;if(i.length===0)throw new Error("createEdgeLabelBackgroundProgram: shaderConfig must declare at least one path");var s=we(),l=Re([].concat(V(i),[s])),d=qn([].concat(V(i),[s]),l),u=tu(r),c=(function(h){function v(p,b,m){var f;return X(this,v),f=ne(this,v,[p,b,m]),T(f,"totalCount",0),T(f,"bufferCapacity",0),T(f,"edgeAttributeTexture",null),f.edgeAttributeTexture=new Vn(p,l),f.packedAttributeData=new Float32Array(l.floatsPerItem),f}return ae(v,h),K(v,[{key:"getDefinition",value:function(){for(var b=WebGL2RenderingContext,m=b.FLOAT,f=b.UNSIGNED_BYTE,g=b.TRIANGLE_STRIP,y=[],x=0;x<yi;x++)y.push([x]);var _=["u_matrix","u_sizeRatio","u_correctionRatio","u_pixelRatio","u_cameraAngle","u_resolution","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth"];return o==="scaled"&&_.push("u_zoomSizeRatio"),l.floatsPerItem>0&&_.push("u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"),{VERTICES:yi,VERTEX_SHADER_SOURCE:u,FRAGMENT_SHADER_SOURCE:nu,METHOD:g,UNIFORMS:_,ATTRIBUTES:[{name:"a_edgeIndex",size:1,type:m},{name:"a_edgeAttrIndex",size:1,type:m},{name:"a_baseFontSize",size:1,type:m},{name:"a_totalTextWidth",size:1,type:m},{name:"a_positionMode",size:1,type:m},{name:"a_margin",size:1,type:m},{name:"a_padding",size:1,type:m},{name:"a_color",size:4,type:f,normalized:!0},{name:"a_id",size:4,type:f,normalized:!0}],CONSTANT_ATTRIBUTES:[{name:"a_vertexIndex",size:1,type:m}],CONSTANT_DATA:y}}},{key:"processEdgeLabelBackground",value:function(b,m,f){var g=0;if(this.edgeAttributeTexture&&l.floatsPerItem>0){g=this.edgeAttributeTexture.allocate(m);var y=this.packedAttributeData;jn(d,f.edgeAttributes,y,"",eu,0),this.edgeAttributeTexture.updateAllAttributes(m,y)}var x=this.floats,_=this.ints,S=b*this.STRIDE;x[S++]=f.edgeIndex,x[S++]=g,x[S++]=f.baseFontSize,x[S++]=f.totalTextWidth,x[S++]=f.positionMode,x[S++]=f.margin,x[S++]=f.padding,x[S++]=f.color,_[S++]=f.id}},{key:"setUniforms",value:function(b,m){var f=m.gl,g=m.uniformLocations;if(f.uniformMatrix3fv(g.u_matrix,!1,b.matrix),f.uniform1f(g.u_sizeRatio,b.sizeRatio),f.uniform1f(g.u_correctionRatio,b.correctionRatio),f.uniform1f(g.u_pixelRatio,b.pixelRatio),f.uniform1f(g.u_cameraAngle,b.cameraAngle),f.uniform2f(g.u_resolution,b.width,b.height),g.u_nodeDataTexture!==void 0&&f.uniform1i(g.u_nodeDataTexture,b.nodeDataTextureUnit),g.u_nodeDataTextureWidth!==void 0&&f.uniform1i(g.u_nodeDataTextureWidth,b.nodeDataTextureWidth),g.u_edgeDataTexture!==void 0&&f.uniform1i(g.u_edgeDataTexture,b.edgeDataTextureUnit),g.u_edgeDataTextureWidth!==void 0&&f.uniform1i(g.u_edgeDataTextureWidth,b.edgeDataTextureWidth),g.u_edgeFrameTexture!==void 0&&f.uniform1i(g.u_edgeFrameTexture,b.edgeFrameTextureUnit),g.u_edgeFrameTextureWidth!==void 0&&f.uniform1i(g.u_edgeFrameTextureWidth,b.edgeFrameTextureWidth),o==="scaled"&&g.u_zoomSizeRatio!==void 0){var y=this.renderer.getSetting("zoomToSizeRatioFunction");f.uniform1f(g.u_zoomSizeRatio,1/y(b.zoomRatio))}this.edgeAttributeTexture&&l.floatsPerItem>0&&g.u_edgeAttributeTexture!==void 0&&(this.edgeAttributeTexture.bind(Be),f.uniform1i(g.u_edgeAttributeTexture,Be),f.uniform1i(g.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),f.uniform1i(g.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem()))}},{key:"renderProgram",value:function(b,m){this.edgeAttributeTexture&&l.floatsPerItem>0&&this.edgeAttributeTexture.upload(),de(v,"renderProgram",this,3)([b,m])}},{key:"kill",value:function(){this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),de(v,"kill",this,3)([])}},{key:"drawWebGL",value:function(b,m){var f=m.gl;this.totalCount!==0&&f.drawArraysInstanced(f.TRIANGLE_STRIP,0,this.VERTICES,this.totalCount)}},{key:"reallocate",value:function(b){this.totalCount=b,b>this.bufferCapacity&&(this.bufferCapacity=Math.max(b,Math.ceil(this.bufferCapacity*1.5)||10),de(v,"reallocate",this,3)([this.bufferCapacity]))}}])})(Ue);return new c(n,a,t)}function io(n){var a,t,e,r,i;return{paths:n.paths,headLengthRatio:(a=n.headLengthRatio)!==null&&a!==void 0?a:0,tailLengthRatio:(t=n.tailLengthRatio)!==null&&t!==void 0?t:0,fontSizeMode:(e=n.fontSizeMode)!==null&&e!==void 0?e:"fixed",minVisibilityThreshold:(r=n.minVisibilityThreshold)!==null&&r!==void 0?r:.7,fullVisibilityThreshold:(i=n.fullVisibilityThreshold)!==null&&i!==void 0?i:.8}}var au=Le.fontSize,ru=17/64;function iu(n){var a=n.paths,t=n.hasBorder,e=t===void 0?!1:t,r=n.fontSizeMode,i=r===void 0?"fixed":r,o=n.minVisibilityThreshold,s=o===void 0?.5:o,l=n.fullVisibilityThreshold,d=l===void 0?.6:l,u=i==="scaled",c=a.some(function(m){return m.hasSharpCorners}),h=we(),v=Re([].concat(V(a),[h])),p=Kt(v),b=`#version 300 es

// ============================================================================
// Attributes - Per Character (Instanced)
// ============================================================================

// Edge geometry: indices for texture lookup
// Edge data (source/target node indices, thickness, head/tail ratios) is fetched from edge data texture
// Edge path attributes (curvature, etc.) are fetched from edge attribute texture
in float a_edgeIndex;       // Index into edge data texture
in float a_edgeAttrIndex;   // Index into edge attribute texture (for curvature, etc.)
in float a_baseFontSize;    // Base font size in pixels (per-label)

// Character metrics (in glyph units = atlas font size pixels)
in vec4 a_charMetrics;      // (charTextOffset, charAdvance, totalTextWidth, positionMode)
in vec4 a_charDims;         // (charSize.x, charSize.y, charOffset.x, charOffset.y)

// Atlas texture coordinates
in vec4 a_texCoords;        // (x, y, width, height) in atlas pixels

// Label parameters
in vec2 a_labelParams;      // (margin, unused)

// Appearance
in vec4 a_color;            // Character color (RGBA, normalized)
`.concat(e?"in vec4 a_borderColor;      // Border color (RGBA, normalized)":"",`

// ============================================================================
// Attributes - Per Vertex (Constant)
// ============================================================================

in vec2 a_quadCorner;       // Quad corner: (0,0), (1,0), (0,1), (1,1)

// ============================================================================
// Uniforms
// ============================================================================

uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_pixelRatio;
uniform float u_cameraAngle;    // Required by node shape SDFs
// u_sdfBufferPixels kept for ABI compatibility but unused in shader
uniform float u_sdfBufferPixels;
uniform vec2 u_resolution;
uniform vec2 u_atlasSize;
uniform sampler2D u_nodeDataTexture; // Shared texture with node position/size/shape data
uniform int u_nodeDataTextureWidth;  // Width of 2D node data texture for coordinate calculation
uniform sampler2D u_edgeDataTexture; // Shared texture with edge data
uniform int u_edgeDataTextureWidth;  // Width of 2D edge data texture for coordinate calculation
uniform sampler2D u_edgeFrameTexture; // Per-edge clamp (tStart, tEnd, straightenFactor, pathLength)
uniform int u_edgeFrameTextureWidth;
`).concat(u?"uniform float u_zoomSizeRatio;  // Zoom-based size ratio from zoomToSizeRatioFunction":"",`

// Edge path attribute texture uniforms (for curvature and other path attributes)
`).concat(p.uniformDeclarations,`

// ============================================================================
// Varyings
// ============================================================================

out vec2 v_texCoord;
out vec4 v_color;
`).concat(e?"out vec4 v_borderColor;":"",`
out float v_edgeFade;  // 0 = fully visible, 1 = fully faded (outside body)
out float v_alphaModifier;  // 0-1 based on label visibility ratio
out float v_fontScale;  // Ratio of rendered font size to atlas font size
`).concat(e?"out float v_positionMode;  // Position mode for conditional border (0=over needs border)":"",`

// ============================================================================
// Constants
// ============================================================================

const float bias = 255.0 / 254.0;
const float FADE_WIDTH_PIXELS = 15.0;  // Width of fade gradient in pixels
const float ATLAS_FONT_SIZE = `).concat(J(au),`;  // Base font size used in SDF atlas
const float VERTICAL_CENTER_RATIO = `).concat(J(ru),`;  // Baseline to visual center ratio

// ============================================================================
// Path Attribute Variables (set in main, used by path functions)
// ============================================================================
// Path attributes are fetched from the edge attribute texture and stored in
// variables with v_ prefix (e.g., v_curvature) for path functions to access.
`).concat(p.vertexVaryingDeclarations.replace(/out /g,""),`

// Node size variables (set in main, used by some path functions like loops).
// These mirror the v_sourceNodeSize / v_targetNodeSize varyings in generator.ts,
// but are plain floats here since the label shader is vertex-only.
float v_sourceNodeSize;
float v_targetNodeSize;

// Shared preamble: shape SDFs, path functions + selectors, clamp, helpers.
`).concat(no({paths:a,minVisibilityThreshold:s,fullVisibilityThreshold:d}),`

// ============================================================================
// Main
// ============================================================================

void main() {
  // -------------------------------------------------------------------------
  // Fetch edge data from edge texture (2 texels per edge)
  // -------------------------------------------------------------------------
  // Texel 0: sourceNodeIndex, targetNodeIndex, thickness, reserved
  // Texel 1: headLengthRatio, tailLengthRatio, pathId, extremityIds
  int edgeIdx = int(a_edgeIndex);
  int texel0Idx = edgeIdx * 2;
  int texel1Idx = edgeIdx * 2 + 1;
  ivec2 edgeTexCoord0 = ivec2(texel0Idx % u_edgeDataTextureWidth, texel0Idx / u_edgeDataTextureWidth);
  ivec2 edgeTexCoord1 = ivec2(texel1Idx % u_edgeDataTextureWidth, texel1Idx / u_edgeDataTextureWidth);
  vec4 edgeData0 = texelFetch(u_edgeDataTexture, edgeTexCoord0, 0);
  vec4 edgeData1 = texelFetch(u_edgeDataTexture, edgeTexCoord1, 0);

  // Unpack edge data
  int srcIdx = int(edgeData0.x);
  int tgtIdx = int(edgeData0.y);
  float thickness = edgeData0.z;
  // edgeData0.w is reserved
  float headLengthRatio = edgeData1.x;
  float tailLengthRatio = edgeData1.y;
  int pathId = int(edgeData1.z);  // Path type for multi-path support
  float baseFontSize = a_baseFontSize;

  // -------------------------------------------------------------------------
  // Fetch path attributes from edge attribute texture
  // -------------------------------------------------------------------------
  // Note: The fetch code uses 'edgeIdx' variable, so we set it to the attribute texture index
  {
    int edgeIdx = int(a_edgeAttrIndex);  // Use attribute texture index for path attributes
`).concat(p.fetchCode,`
`).concat(p.varyingAssignments,`
  }

  // -------------------------------------------------------------------------
  // Fetch node data from node texture (geometry texel + rotation-flags texel)
  // -------------------------------------------------------------------------
  vec4 srcNodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, srcIdx);
  vec4 tgtNodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, tgtIdx);

  vec2 source = srcNodeData.xy;
  vec2 target = tgtNodeData.xy;
  float sourceSize = srcNodeData.z;
  float targetSize = tgtNodeData.z;
  v_sourceNodeSize = sourceSize;
  v_targetNodeSize = targetSize;
  float charTextOffset = a_charMetrics.x;
  float charAdvance = a_charMetrics.y;
  float totalTextWidth = a_charMetrics.z;
  float positionMode = a_charMetrics.w;
  vec2 charSize = a_charDims.xy;
  vec2 charOffset = a_charDims.zw;
  float margin = a_labelParams.x;

  // -------------------------------------------------------------------------
  // Compute pixel-to-graph conversion (for fixed font size mode)
  // -------------------------------------------------------------------------
  // This converts screen pixels to graph units such that N pixels on screen
  // becomes N pixels regardless of zoom level.
  // matrixScaleX is how much the matrix scales graph units to clip space
  float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
  float pixelToGraph = 2.0 / (matrixScaleX * u_resolution.x);

  // -------------------------------------------------------------------------
  // Step 1: Convert thickness to WebGL units
  // -------------------------------------------------------------------------
  float webGLThickness = thickness * u_correctionRatio / u_sizeRatio;

  // -------------------------------------------------------------------------
  // Step 2: Compute body bounds (truncated at node boundaries + extremities)
  // -------------------------------------------------------------------------
  vec4 edgeClamp = readFrameTexel(u_edgeFrameTexture, u_edgeFrameTextureWidth, edgeIdx);
  vec3 bodyBounds = computeEdgeLabelBodyBounds(
    edgeClamp.x, edgeClamp.y, edgeClamp.w,
    webGLThickness, headLengthRatio, tailLengthRatio
  );
  float bodyStartDist = bodyBounds.x;
  float bodyEndDist = bodyBounds.y;
  float bodyLength = bodyBounds.z;

  // -------------------------------------------------------------------------
  // Step 3: Compute font scale and text dimensions
  // -------------------------------------------------------------------------
  // Font size modes:
  // - "fixed": Constant pixel size regardless of zoom, using pixelToGraph conversion
  // - "scaled": Scales with zoom using zoomToSizeRatioFunction
  `).concat(u?`// Scaled mode: font scales with zoom
  float fontScale = baseFontSize / ATLAS_FONT_SIZE * u_zoomSizeRatio;
  // Convert glyph-unit metrics to WebGL units (scales with zoom)
  float textWidthWebGL = totalTextWidth * fontScale * u_correctionRatio / u_sizeRatio;
  float charOffsetWebGL = charTextOffset * fontScale * u_correctionRatio / u_sizeRatio;
  float charAdvanceWebGL = charAdvance * fontScale * u_correctionRatio / u_sizeRatio;`:`// Fixed mode: font stays constant in screen pixels
  float fontScale = baseFontSize / ATLAS_FONT_SIZE;
  // Convert glyph-unit metrics to graph units using pixelToGraph (zoom-independent)
  float textWidthWebGL = totalTextWidth * fontScale * pixelToGraph;
  float charOffsetWebGL = charTextOffset * fontScale * pixelToGraph;
  float charAdvanceWebGL = charAdvance * fontScale * pixelToGraph;`,`

  // Font scale varying for fragment shader gamma scaling.
  // Ratio of rendered font size to atlas font size \u2014 used to tighten the
  // anti-aliasing band for large labels so they stay sharp.
  v_fontScale = fontScale;

  // -------------------------------------------------------------------------
  // Step 4: Alpha modifier from how much of the label fits in the body
  // -------------------------------------------------------------------------
  float alphaModifier = computeEdgeLabelAlpha(bodyLength, textWidthWebGL);

  // -------------------------------------------------------------------------
  // Step 5: Compute character center offset (truncation check moved to after curvature adjustment)
  // -------------------------------------------------------------------------
  // Character center position relative to label center (on centerline, before curvature adjustment)
  float charCenterOffset = charOffsetWebGL + charAdvanceWebGL * 0.5 - textWidthWebGL * 0.5;

  // -------------------------------------------------------------------------
  // Step 6: Compute perpendicular offset based on position mode
  // -------------------------------------------------------------------------
  // Position modes: 0=over, 1=above, 2=below, 3=auto
  // Needed early for curvature-adaptive character spacing in Step 7
  float halfThickness = webGLThickness * 0.5;
  `).concat(u?`// Scaled mode: margin and text height scale with zoom (same factor as font)
  float marginWebGL = margin * u_zoomSizeRatio * u_correctionRatio / u_sizeRatio;
  float halfTextHeight = baseFontSize * 0.35 * u_zoomSizeRatio * u_correctionRatio / u_sizeRatio;`:`// Fixed mode: margin and text height stay constant in screen pixels
  float marginWebGL = margin * pixelToGraph;
  float halfTextHeight = baseFontSize * 0.35 * pixelToGraph;`,`
  float perpOffset = computeEdgeLabelPerpOffset(
    positionMode, halfThickness, marginWebGL, halfTextHeight, source, target, u_matrix
  );

  // -------------------------------------------------------------------------
  // Step 7: Position character on path using offset path traversal
  // -------------------------------------------------------------------------
  // Body center in arc distance
  float bodyCenterDist = (bodyStartDist + bodyEndDist) * 0.5;

  // For "over" mode (perpOffset = 0), use simple centerline placement
  // For above/below modes, walk along the offset path to find correct position
  float charT;

  if (perpOffset == 0.0) {
    // Simple case: place on centerline
    float charArcDist = bodyCenterDist + charCenterOffset;
    charT = queryPathTAtDistance(pathId, charArcDist, source, target);
  } else {
    // Offset path traversal: walk along the offset curve to find character position
    // This ensures even character spacing regardless of curvature

    // Start from body center on offset path
    float centerT = queryPathTAtDistance(pathId, bodyCenterDist, source, target);

    `).concat(c?`// -----------------------------------------------------------------------
    // Corner skip setup for step/taxi edges with above/below labels
    // -----------------------------------------------------------------------
    // At concave corners (inner side of the bend), characters would bunch up
    // because the offset path has near-zero arc length. We detect corner
    // crossings during the offset path traversal and add skip distance.

    // Get corner t values and concavity
    vec2 cornerTs = queryGetCornerTs(pathId, source, target);
    vec2 concavity = queryGetCornerConcavity(pathId, source, target, perpOffset);

    // Skip distance in graph units, proportional to on-screen font size
    // For fixed mode: use pixelToGraph so gap stays constant regardless of zoom
    // For scaled mode: use the same conversion as text width
    `.concat(u?"float skipDistGraph = STEP_INNER_CORNER_SKIP_FACTOR * baseFontSize * u_zoomSizeRatio * u_correctionRatio / u_sizeRatio;":"float skipDistGraph = STEP_INNER_CORNER_SKIP_FACTOR * baseFontSize * pixelToGraph;",`

    // Corner t values for detecting crossings during traversal
    float corner1T = cornerTs.x;
    float corner2T = cornerTs.y;
    bool corner1IsConcave = concavity.x > 0.5;
    bool corner2IsConcave = concavity.y > 0.5;`):"",`

    // Target distance along offset path from center
    float targetOffsetDist = abs(charCenterOffset);

    // Handle center character (charCenterOffset \u2248 0) - no search needed
    if (targetOffsetDist < 0.0001) {
      charT = centerT;
    } else {
      vec2 centerPos = queryPathPosition(pathId, centerT, source, target);
      vec2 centerNormal = queryPathNormal(pathId, centerT, source, target);
      vec2 offsetCenter = centerPos + centerNormal * perpOffset;

      float searchDir = charCenterOffset > 0.0 ? 1.0 : -1.0;

      // Search bounds (t values for body start and end)
      float tBodyStart = queryPathTAtDistance(pathId, bodyStartDist, source, target);
      float tBodyEnd = queryPathTAtDistance(pathId, bodyEndDist, source, target);

      // Walk along offset path to find character position
      float accumDist = 0.0;
      vec2 prevOffsetPos = offsetCenter;
      float prevT = centerT;
      float foundT = centerT;

      // Search range depends on direction
      float tSearchEnd = searchDir > 0.0 ? tBodyEnd : tBodyStart;

      `).concat(c?`// Track which concave corners we've crossed to add skip distance
      bool crossedCorner1 = false;
      bool crossedCorner2 = false;
      float effectiveTargetDist = targetOffsetDist;`:"",`

      const int STEPS = 32;
      for (int i = 1; i <= STEPS; i++) {
        // Step along centerline t, from center toward target
        float stepT = centerT + searchDir * float(i) * abs(tSearchEnd - centerT) / float(STEPS);

        `).concat(c?`// Check for concave corner crossings and add skip distance
        // Corner 1 crossing check
        if (corner1IsConcave && !crossedCorner1) {
          bool crossingCorner1 = (searchDir > 0.0)
            ? (prevT < corner1T && stepT >= corner1T)
            : (prevT > corner1T && stepT <= corner1T);
          if (crossingCorner1) {
            crossedCorner1 = true;
            effectiveTargetDist += skipDistGraph;
          }
        }

        // Corner 2 crossing check
        if (corner2IsConcave && !crossedCorner2) {
          bool crossingCorner2 = (searchDir > 0.0)
            ? (prevT < corner2T && stepT >= corner2T)
            : (prevT > corner2T && stepT <= corner2T);
          if (crossingCorner2) {
            crossedCorner2 = true;
            effectiveTargetDist += skipDistGraph;
          }
        }`:"",`

        // Compute offset position at this t
        vec2 stepPos = queryPathPosition(pathId, stepT, source, target);
        vec2 stepNormal = queryPathNormal(pathId, stepT, source, target);
        vec2 offsetPos = stepPos + stepNormal * perpOffset;

        // Distance along offset path
        float segDist = length(offsetPos - prevOffsetPos);

        `).concat(c?`if (accumDist + segDist >= effectiveTargetDist) {
          // Interpolate within segment to find exact t
          float remaining = effectiveTargetDist - accumDist;
          float segT = remaining / max(segDist, 0.0001);
          foundT = mix(prevT, stepT, segT);
          break;
        }`:`if (accumDist + segDist >= targetOffsetDist) {
          // Interpolate within segment to find exact t
          float remaining = targetOffsetDist - accumDist;
          float segT = remaining / max(segDist, 0.0001);
          foundT = mix(prevT, stepT, segT);
          break;
        }`,`

        accumDist += segDist;
        prevOffsetPos = offsetPos;
        prevT = stepT;
        // Update foundT to last valid position in case loop exhausts without finding target
        foundT = stepT;
      }

      charT = foundT;
    }
  }

  // Get position and tangent at final character position
  vec2 pathPos = queryPathPosition(pathId, charT, source, target);
  vec2 tangent = queryPathTangent(pathId, charT, source, target);

  // Compute perpendicular direction (90 degrees from tangent)
  vec2 perpDir = vec2(-tangent.y, tangent.x);

  // Apply perpendicular offset to path position
  vec2 offsetPathPos = pathPos + perpDir * perpOffset;

  // -------------------------------------------------------------------------
  // Step 8: Build character quad
  // -------------------------------------------------------------------------
  // Character size in screen pixels
  vec2 charSizePixels = charSize * fontScale;

  // Character offset from origin to the atlas region's top-left corner.
  // bearingX/bearingY already include the SDF buffer.
  vec2 charOffsetPixels = charOffset * fontScale;

  // The character's local X offset from pathPos (which is at character center)
  float charLocalX = -charAdvance * 0.5 * fontScale;

  // Build quad position:
  // - Start at character origin (charLocalX on X axis, 0 on Y axis = baseline)
  // - Add bearing offset to get to atlas region corner
  // - Add quad corner * size to get vertex position
  vec2 quadPos;
  quadPos.x = charLocalX + charOffsetPixels.x + a_quadCorner.x * charSizePixels.x;
  // charOffset.y = -bearingY (negated), so -charOffsetPixels.y = bearingY * fontScale
  // (distance from baseline to atlas region top, positive = upward)
  // Quad corner (0,0) = bottom-left, (1,1) = top-right
  quadPos.y = -charOffsetPixels.y - charSizePixels.y * (1.0 - a_quadCorner.y);

  // Center vertically on the path by offsetting by half the visual text height
  // VERTICAL_CENTER_RATIO is the distance from baseline to visual center as a ratio of atlas font size
  float verticalCenterOffset = VERTICAL_CENTER_RATIO * ATLAS_FONT_SIZE * fontScale;
  quadPos.y -= verticalCenterOffset;

  // -------------------------------------------------------------------------
  // Step 9: Rotate quad to align with tangent
  // -------------------------------------------------------------------------
  // Rotation matrix from tangent
  // tangent = (cos(angle), sin(angle)), so we can build rotation directly
  mat2 rotation = mat2(tangent.x, tangent.y, -tangent.y, tangent.x);

  // Convert pixel offset to WebGL units for rotation
  `).concat(u?"vec2 quadPosWebGL = quadPos * u_correctionRatio / u_sizeRatio; // Scaled mode":"vec2 quadPosWebGL = quadPos * pixelToGraph; // Fixed mode: use pixelToGraph for zoom-independent size",`

  // Rotate around character center on path
  vec2 rotatedOffset = rotation * quadPosWebGL;

  // Final position in graph space (using offset path position for above/below modes)
  vec2 worldPos = offsetPathPos + rotatedOffset;

  // -------------------------------------------------------------------------
  // Step 10: Transform to clip space
  // -------------------------------------------------------------------------
  vec3 clipPos = u_matrix * vec3(worldPos, 1.0);
  gl_Position = vec4(clipPos.xy, 0.0, 1.0);

  // -------------------------------------------------------------------------
  // Step 11: Texture coordinates
  // -------------------------------------------------------------------------
  // Flip Y for texture coordinates (texture Y goes down, quad Y goes up)
  vec2 texCorner = vec2(a_quadCorner.x, 1.0 - a_quadCorner.y);
  v_texCoord = (a_texCoords.xy + texCorner * a_texCoords.zw) / u_atlasSize;

  // -------------------------------------------------------------------------
  // Step 12: Pass color, border color, and alpha modifier
  // -------------------------------------------------------------------------
  v_color = a_color;
  v_color.a *= bias;
`).concat(e?`  v_borderColor = a_borderColor;
  v_borderColor.a *= bias;
  v_positionMode = positionMode;`:"",`
  v_alphaModifier = alphaModifier;

  // -------------------------------------------------------------------------
  // Step 13: Compute edge fade for soft truncation
  // -------------------------------------------------------------------------
  // Convert fade width from pixels to WebGL units
  `).concat(u?"float fadeWidthWebGL = FADE_WIDTH_PIXELS * u_correctionRatio / u_sizeRatio;":"float fadeWidthWebGL = FADE_WIDTH_PIXELS * pixelToGraph;",`

  // Compute the arc position of THIS VERTEX (not just character center)
  // The quad extends from charCenter - advance/2 to charCenter + advance/2
  // a_quadCorner.x is 0 for left edge, 1 for right edge
  float vertexLocalOffset = (a_quadCorner.x - 0.5) * charAdvanceWebGL;
  float vertexArcOffset = charCenterOffset + vertexLocalOffset;

  // Compute distance from body edges (positive = inside body, negative = outside)
  float halfBody = bodyLength * 0.5;
  float distFromStart = vertexArcOffset + halfBody;  // Distance from body start edge
  float distFromEnd = halfBody - vertexArcOffset;    // Distance from body end edge
  float distFromEdge = min(distFromStart, distFromEnd);

  // Compute fade: 0 = fully visible (deep inside body), 1 = fully faded (at body edge)
  // Fade goes from 0 (at 2*fadeWidth inside) to 1 (at body edge)
  // This ensures text is fully transparent before reaching extremities
  v_edgeFade = 1.0 - smoothstep(0.0, fadeWidthWebGL * 2.0, distFromEdge);
}
`);return b}function ou(){var n=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},a=n.hasBorder,t=a===void 0?!1:a,e=`#version 300 es
precision highp float;

in vec2 v_texCoord;
in vec4 v_color;
`.concat(t?"in vec4 v_borderColor;":"",`
in float v_edgeFade;  // 0 = fully visible, 1 = fully faded
in float v_alphaModifier;  // 0-1 based on label visibility ratio
in float v_fontScale;  // Ratio of rendered font size to atlas font size
`).concat(t?"in float v_positionMode;  // Position mode (0=over, 1=above, 2=below, 3=auto)":"",`

uniform sampler2D u_atlas;
uniform float u_gamma;
uniform float u_sdfBuffer;
uniform float u_pixelRatio;
`).concat(t?"uniform float u_borderWidth;  // Border width in SDF units (normalized)":"",`

// Fragment output (single target - picking handled via separate pass)
out vec4 fragColor;

void main() {
  #ifdef PICKING_MODE
    // Edge labels are not pickable - discard all fragments in picking mode
    discard;
  #else
  // SDF stores normalized distance: 0.5 = on edge, >0.5 = inside glyph
  float sdfValue = texture(u_atlas, v_texCoord).a;

  // Edge threshold accounting for SDF buffer padding
  float edge = 1.0 - u_sdfBuffer;

  // Scale gamma inversely with font scale so small labels get a wider AA band
  // (smoother) and large labels get a tighter band (sharper).
  float aaWidth = u_gamma / (u_pixelRatio * v_fontScale);

  // Apply edge fade for soft truncation at body boundaries
  // Also apply visibility-based alpha modifier for short edge labels
  float edgeAlpha = (1.0 - v_edgeFade) * v_alphaModifier;

`).concat(t?`  // Fill alpha: fully opaque inside the glyph
  float fillAlpha = smoothstep(edge - aaWidth, edge + aaWidth, sdfValue);

  // Only apply border for "over" position mode (v_positionMode == 0.0)
  // Labels positioned above/below/auto don't overlap the edge line and don't need borders
  if (v_positionMode < 0.5) {
    // Border rendering: compute alpha for both fill and border regions
    // Border extends from (edge - borderWidth) to edge
    float borderEdge = edge - u_borderWidth;

    // Border alpha: opaque in the border region (between borderEdge and edge)
    float borderAlpha = smoothstep(borderEdge - aaWidth, borderEdge + aaWidth, sdfValue);

    // Composite: fill on top of border
    // Border is visible where borderAlpha > 0 but fillAlpha < 1
    vec3 borderColorPremult = v_borderColor.rgb * v_borderColor.a * borderAlpha * edgeAlpha;
    vec3 fillColorPremult = v_color.rgb * v_color.a * fillAlpha * edgeAlpha;

    // Blend fill over border (fill replaces border where fill is opaque)
    float finalBorderAlpha = borderAlpha * (1.0 - fillAlpha);
    vec3 finalColor = fillColorPremult + v_borderColor.rgb * v_borderColor.a * finalBorderAlpha * edgeAlpha;
    float finalAlpha = (v_color.a * fillAlpha + v_borderColor.a * finalBorderAlpha) * edgeAlpha;

    fragColor = vec4(finalColor, finalAlpha);
  } else {
    // No border for above/below/auto positions - simple text rendering
    float finalAlpha = v_color.a * fillAlpha * edgeAlpha;
    fragColor = vec4(v_color.rgb * finalAlpha, finalAlpha);
  }`:`  // Smooth transition from transparent to opaque at glyph edge
  float alpha = smoothstep(edge - aaWidth, edge + aaWidth, sdfValue);

  // Premultiplied alpha output
  float finalAlpha = v_color.a * alpha * edgeAlpha;
  fragColor = vec4(v_color.rgb * finalAlpha, finalAlpha);`,`
  #endif
}
`);return e}function su(n){var a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,t=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"fixed",e=["u_matrix","u_sizeRatio","u_correctionRatio","u_pixelRatio","u_cameraAngle","u_sdfBufferPixels","u_resolution","u_atlasSize","u_atlas","u_gamma","u_sdfBuffer","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"];t==="scaled"&&e.push("u_zoomSizeRatio"),a&&e.push("u_borderWidth");var r=M(n),i;try{for(r.s();!(i=r.n()).done;){var o=i.value,s=M(o.uniforms),l;try{for(s.s();!(l=s.n()).done;){var d=l.value;e.includes(d.name)||e.push(d.name)}}catch(u){s.e(u)}finally{s.f()}}}catch(u){r.e(u)}finally{r.f()}return e}function oo(n){var a=n.hasBorder,t=a===void 0?!1:a,e=n.fontSizeMode,r=e===void 0?"fixed":e;return{vertexShader:iu(n),fragmentShader:ou({hasBorder:t}),uniforms:su(n.paths,t,r)}}var lu=new Map;function du(n){switch(n){case"over":return 0;case"above":return 1;case"below":return 2;case"auto":return 3;default:return 0}}function so(n,a,t,e){var r=e.color,i=e.margin,o=e.textBorder,s=io(e),l=s.paths,d=s.fontSizeMode,u=s.minVisibilityThreshold,c=s.fullVisibilityThreshold,h=!!o,v=oo({paths:l,hasBorder:h,fontSizeMode:d,minVisibilityThreshold:u,fullVisibilityThreshold:c}),p=(function(b){function m(f,g,y){var x;X(this,m),x=ne(this,m,[f,g,y]),T(x,"atlasTexture",null),T(x,"atlasNeedsUpdate",!1),T(x,"labelGlyphCache",new Map),T(x,"edgeAttributeTexture",null);var _=we();if(x.attributeLayout=Re([].concat(V(l),[_])),x.attrDescriptors=qn([].concat(V(l),[_]),x.attributeLayout),x.edgeAttributeTexture=new Vn(f,x.attributeLayout),x.packedAttributeData=new Float32Array(x.attributeLayout.floatsPerItem),x.atlasManager=new Ze,x.gamma=.025,x.sdfBuffer=Le.cutoff,x.atlasTexture=f.createTexture(),!x.atlasTexture)throw new Error("EdgeLabelProgram: failed to create atlas texture");f.bindTexture(f.TEXTURE_2D,x.atlasTexture),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_S,f.CLAMP_TO_EDGE),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_T,f.CLAMP_TO_EDGE),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MIN_FILTER,f.LINEAR),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MAG_FILTER,f.LINEAR),f.bindTexture(f.TEXTURE_2D,null),x.atlasManager.on(Ze.ATLAS_UPDATED_EVENT,function(){x.atlasNeedsUpdate=!0,setTimeout(function(){return x.renderer.refresh()},0)});var S={family:"sans-serif",weight:"normal",style:"normal"};return x.defaultFontKey=x.atlasManager.registerFont(S),x}return ae(m,b),K(m,[{key:"getDefinition",value:function(){var g=WebGL2RenderingContext,y=g.FLOAT,x=g.UNSIGNED_BYTE,_=g.TRIANGLE_STRIP,S=new Set,D=[],E=M(l),A;try{for(E.s();!(A=E.n()).done;){var L=A.value,P=M(L.attributes),w;try{for(P.s();!(w=P.n()).done;){var k=w.value,R=k.name.startsWith("a_")?k.name:"a_".concat(k.name);S.has(R)||(S.add(R),D.push({name:R,size:k.size,type:k.type}))}}catch(F){P.e(F)}finally{P.f()}}}catch(F){E.e(F)}finally{E.f()}return{VERTICES:4,VERTEX_SHADER_SOURCE:v.vertexShader,FRAGMENT_SHADER_SOURCE:v.fragmentShader,METHOD:_,UNIFORMS:v.uniforms,ATTRIBUTES:[{name:"a_edgeIndex",size:1,type:y},{name:"a_edgeAttrIndex",size:1,type:y},{name:"a_baseFontSize",size:1,type:y},{name:"a_charMetrics",size:4,type:y},{name:"a_charDims",size:4,type:y},{name:"a_texCoords",size:4,type:y},{name:"a_labelParams",size:2,type:y},{name:"a_color",size:4,type:x,normalized:!0}].concat(V(h?[{name:"a_borderColor",size:4,type:x,normalized:!0}]:[]),V(D.filter(function(F){return!["a_curvature","curvature"].includes(F.name)}))),CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:y}],CONSTANT_DATA:[[0,0],[1,0],[0,1],[1,1]]}}},{key:"prepareLabelGlyphs",value:function(g,y){if(y.hidden||!y.text){this.labelGlyphCache.delete(g);return}var x=y.text,_=y.fontKey||this.defaultFontKey;this.atlasManager.ensureGlyphs(x,_);var S=[],D=[],E=0,A=M(x),L;try{for(A.s();!(L=A.n()).done;){var P=L.value,w=P.codePointAt(0);if(w===void 0){S.push(void 0),D.push(E);continue}var k=this.atlasManager.getGlyph(w,_);S.push(k),D.push(E),k&&(E+=k.advance)}}catch(R){A.e(R)}finally{A.f()}this.labelGlyphCache.set(g,{glyphs:S,xOffsets:D,totalWidth:E})}},{key:"processCharacter",value:function(g,y,x,_){var S,D,E,A=this.floats,L=this.STRIDE,P=g*L,w=this.labelGlyphCache.get(y.parentKey);if(!w||!w.glyphs[_]){for(var k=0;k<L;k++)A[P+k]=0;return}var R=w.glyphs[_],F=w.xOffsets[_],N=m.labelColor,I=N&&Y(N)==="object"&&"color"in N&&N.color?N.color:y.color,C=ge(I),z=P;A[z++]=y.edgeIndex,A[z++]=(S=(D=this.edgeAttributeTexture)===null||D===void 0?void 0:D.getIndex(y.parentKey))!==null&&S!==void 0?S:0,A[z++]=y.size,A[z++]=F,A[z++]=R.advance,A[z++]=w.totalWidth,A[z++]=du(y.position),A[z++]=R.atlasWidth,A[z++]=R.atlasHeight,A[z++]=R.bearingX,A[z++]=-R.bearingY,A[z++]=R.atlasX,A[z++]=R.atlasY,A[z++]=R.atlasWidth,A[z++]=R.atlasHeight;var W=(E=m.labelMargin)!==null&&E!==void 0?E:y.margin;if(A[z++]=W,A[z++]=0,A[z++]=C,h&&o){var U;typeof o.color=="string"?U=o.color:U=o.color.color||"#ffffff",A[z++]=ge(U)}var q=new Set,Z=M(l),j;try{for(Z.s();!(j=Z.n()).done;){var ie=j.value,he=M(ie.attributes),be;try{for(he.s();!(be=he.n()).done;){var Se=be.value,Ct=Se.name.startsWith("a_")?Se.name.slice(2):Se.name;if(Ct!=="curvature"&&!q.has(Ct)){q.add(Ct);for(var tn=0;tn<Se.size;tn++)A[z++]=0}}}catch(ot){he.e(ot)}finally{he.f()}}}catch(ot){Z.e(ot)}finally{Z.f()}}},{key:"processEdgeLabel",value:function(g,y,x){if(this.prepareLabelGlyphs(g,x),this.edgeAttributeTexture&&!x.hidden&&x.text){this.edgeAttributeTexture.allocate(g);var _=this.packedAttributeData;jn(this.attrDescriptors,x.edgeAttributes,_,"",lu,0),this.edgeAttributeTexture.updateAllAttributes(g,_)}return de(m,"processLabel",this,3)([g,y,x])}},{key:"updateAtlasTexture",value:function(){if(this.atlasNeedsUpdate){var g=this.normalProgram.gl,y=this.atlasManager.getTextures();if(y.length!==0){var x=y[0];g.bindTexture(g.TEXTURE_2D,this.atlasTexture),g.texImage2D(g.TEXTURE_2D,0,g.RGBA,x.width,x.height,0,g.RGBA,g.UNSIGNED_BYTE,x.data),g.bindTexture(g.TEXTURE_2D,null),this.atlasNeedsUpdate=!1}}}},{key:"setUniforms",value:function(g,y){var x=y.gl,_=y.uniformLocations,S=this.atlasManager.getTextures(),D=S.length>0?[S[0].width,S[0].height]:[1,1];if(x.uniformMatrix3fv(_.u_matrix,!1,g.matrix),x.uniform1f(_.u_sizeRatio,g.sizeRatio),x.uniform1f(_.u_correctionRatio,g.correctionRatio),x.uniform1f(_.u_pixelRatio,g.pixelRatio),x.uniform1f(_.u_cameraAngle,g.cameraAngle),x.uniform1f(_.u_sdfBufferPixels,Le.buffer),x.uniform2f(_.u_resolution,g.width,g.height),x.uniform2f(_.u_atlasSize,D[0],D[1]),x.uniform1f(_.u_gamma,this.gamma),x.uniform1f(_.u_sdfBuffer,this.sdfBuffer),x.activeTexture(x.TEXTURE0),x.bindTexture(x.TEXTURE_2D,this.atlasTexture),x.uniform1i(_.u_atlas,0),_.u_nodeDataTexture!==void 0&&x.uniform1i(_.u_nodeDataTexture,g.nodeDataTextureUnit),_.u_nodeDataTextureWidth!==void 0&&x.uniform1i(_.u_nodeDataTextureWidth,g.nodeDataTextureWidth),_.u_edgeDataTexture!==void 0&&x.uniform1i(_.u_edgeDataTexture,g.edgeDataTextureUnit),_.u_edgeDataTextureWidth!==void 0&&x.uniform1i(_.u_edgeDataTextureWidth,g.edgeDataTextureWidth),_.u_edgeFrameTexture!==void 0&&x.uniform1i(_.u_edgeFrameTexture,g.edgeFrameTextureUnit),_.u_edgeFrameTextureWidth!==void 0&&x.uniform1i(_.u_edgeFrameTextureWidth,g.edgeFrameTextureWidth),h&&o&&_.u_borderWidth!==void 0){var E=o.width/Le.buffer*this.sdfBuffer;x.uniform1f(_.u_borderWidth,E)}if(this.edgeAttributeTexture&&_.u_edgeAttributeTexture!==void 0&&(this.edgeAttributeTexture.bind(Be),x.uniform1i(_.u_edgeAttributeTexture,Be),x.uniform1i(_.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),x.uniform1i(_.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem())),d==="scaled"&&_.u_zoomSizeRatio!==void 0){var A=this.renderer.getSetting("zoomToSizeRatioFunction"),L=1/A(g.zoomRatio);x.uniform1f(_.u_zoomSizeRatio,L)}}},{key:"renderProgram",value:function(g,y){this.updateAtlasTexture(),this.atlasManager.hasPendingGlyphs()&&(this.atlasManager.flush(),this.updateAtlasTexture()),this.edgeAttributeTexture&&this.edgeAttributeTexture.upload(),de(m,"renderProgram",this,3)([g,y])}},{key:"registerFont",value:function(g){var y=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"normal",x=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"normal";return this.atlasManager.registerFont({family:g,weight:y,style:x})}},{key:"getAtlasManager",value:function(){return this.atlasManager}},{key:"ensureGlyphsReady",value:function(g,y){var x=y||this.defaultFontKey,_=M(g),S;try{for(_.s();!(S=_.n()).done;){var D=S.value;this.atlasManager.ensureGlyphs(D,x)}}catch(E){_.e(E)}finally{_.f()}this.atlasManager.flush()}},{key:"measureLabelAtlasWidth",value:function(g,y){var x=y||this.defaultFontKey;this.atlasManager.ensureGlyphs(g,x),this.atlasManager.hasPendingGlyphs()&&this.atlasManager.flush();var _=0,S=M(g),D;try{for(S.s();!(D=S.n()).done;){var E=D.value,A=E.codePointAt(0);if(A!==void 0){var L=this.atlasManager.getGlyph(A,x);L&&(_+=L.advance)}}}catch(P){S.e(P)}finally{S.f()}return _}},{key:"measureLabel",value:function(g,y,x){var _=this.measureLabelAtlasWidth(g,x),S=y/Le.fontSize;return{width:_*S,height:y,textHeight:y}}},{key:"kill",value:function(){var g=this.normalProgram.gl;this.atlasTexture&&(g.deleteTexture(this.atlasTexture),this.atlasTexture=null),this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),this.atlasManager.destroy(),this.labelGlyphCache.clear(),de(m,"kill",this,3)([])}}])})(Oa);return T(p,"labelColor",r),T(p,"labelMargin",i),new p(n,a,t)}function uu(){var n=`
// No extremity - always returns positive (outside)
float extremity_none(vec2 uv, float lengthRatio, float widthRatio) {
  return 1.0;
}
`;return{name:"none",glsl:n,length:0,widthFactor:1,margin:0,uniforms:[],attributes:[]}}function $a(n,a,t,e,r){var i,o,s=Ji(e),l=s.paths,d=s.layers,u=s.defaultHead,c=s.defaultTail,h=[uu()].concat(V(s.extremities)),v={},p={};l.forEach(function(P,w){return v[P.name]=w}),h.forEach(function(P,w){return p[P.name]=w});var b=(i=p[u])!==null&&i!==void 0?i:0,m=(o=p[c])!==null&&o!==void 0?o:0,f=null,g=Re([].concat(V(l),V(d))),y=(function(P){function w(k,R,F){var N;X(this,w),f||(f=Ia({paths:l,extremities:h,layers:d,antialias:r})),N=ne(this,w,[k,R,F]),T(N,"layerLifecycles",new Map),T(N,"needsShaderRegeneration",!1),T(N,"edgeAttributeTexture",null),T(N,"layout",g),T(N,"attrDescriptors",[]),T(N,"lifecycleIndexOffset",l.length),N._pickingBuffer=R,N.edgeAttributeTexture=new Vn(k,N.layout),N.packedAttributeData=new Float32Array(N.layout.floatsPerItem),d.forEach(function(C,z){if(C.lifecycle){var W={gl:k,renderer:{refresh:function(){return F.refresh()}},getUniformLocation:function(q){return k.getUniformLocation(N.normalProgram.program,q)},requestShaderRegeneration:function(){N.needsShaderRegeneration=!0},requestRefresh:function(){F.refresh()}};N.layerLifecycles.set(z,C.lifecycle(W))}}),N.layerLifecycles.forEach(function(C){var z;return(z=C.init)===null||z===void 0?void 0:z.call(C)});var I=new Map;return N.layerLifecycles.forEach(function(C,z){C.getAttributeData&&I.set(l.length+z,C)}),N.attrDescriptors=qn([].concat(V(l),V(d)),N.layout,I),N}return ae(w,P),K(w,[{key:"getAttributeTexture",value:function(){return this.edgeAttributeTexture}},{key:"resolveEdgeIds",value:function(R,F,N){var I=R,C=0,z=b,W=m,U=F?I.selfLoopPath:N&&I.parallelPath?I.parallelPath:I.path;U&&v[U]!==void 0&&(C=v[U]),I.head&&I.head!=="none"&&p[I.head]!==void 0&&(z=p[I.head]),I.tail&&I.tail!=="none"&&p[I.tail]!==void 0&&(W=p[I.tail]);var q=h[z],Z=h[W];return{pathId:C,headId:z,tailId:W,headLengthRatio:De(q.length)?0:q.length,tailLengthRatio:De(Z.length)?0:Z.length}}},{key:"getDefinition",value:function(){var R=WebGL2RenderingContext,F=R.TRIANGLE_STRIP,N=F,I=f;return{VERTICES:I.verticesPerEdge,VERTEX_SHADER_SOURCE:I.vertexShader,FRAGMENT_SHADER_SOURCE:I.fragmentShader,METHOD:N,UNIFORMS:I.uniforms,ATTRIBUTES:I.attributes,CONSTANT_ATTRIBUTES:I.constantAttributes,CONSTANT_DATA:I.constantData}}},{key:"maybeRegenerateShaders",value:function(){var R=this;if(this.needsShaderRegeneration){this.needsShaderRegeneration=!1;var F=d.map(function(q,Z){var j=R.layerLifecycles.get(Z);return j!=null&&j.regenerate?j.regenerate():q});f=Ia({paths:l,extremities:h,layers:F,antialias:this.renderer.getSetting("antialiasEdges")});var N=this.normalProgram.gl,I=this.normalProgram,C=I.program,z=I.buffer,W=I.vertexShader,U=I.fragmentShader;N.deleteProgram(C),N.deleteBuffer(z),N.deleteShader(W),N.deleteShader(U),this.normalProgram=this.getProgramInfo("normal",N,f.vertexShader,f.fragmentShader,this._pickingBuffer)}}},{key:"process",value:function(R,F,N,I,C,z){var W=F*this.STRIDE;if(C.visibility==="hidden"||N.visibility==="hidden"||I.visibility==="hidden"){for(var U=W+this.STRIDE;W<U;W++)this.floats[W]=0;this.floats[F*this.STRIDE]=wi;return}this.processVisibleItem(Xe(R),W,N,I,C,z)}},{key:"processVisibleItem",value:function(R,F,N,I,C,z){var W,U=this.floats,q=this.ints;U[F++]=z,U[F++]=ge(C.color),q[F++]=R,U[F++]=(W=C.opacity)!==null&&W!==void 0?W:1;var Z=this.packedAttributeData;jn(this.attrDescriptors,C,Z,C.color,this.layerLifecycles,this.lifecycleIndexOffset),this.edgeAttributeTexture.updateAllAttributesAtRow(z,Z)}},{key:"setUniforms",value:function(R,F){var N=this,I=F.gl,C=F.uniformLocations;C.u_matrix&&I.uniformMatrix3fv(C.u_matrix,!1,R.matrix),C.u_sizeRatio&&I.uniform1f(C.u_sizeRatio,R.sizeRatio),C.u_correctionRatio&&I.uniform1f(C.u_correctionRatio,R.correctionRatio),C.u_zoomRatio&&I.uniform1f(C.u_zoomRatio,R.zoomRatio),C.u_pixelRatio&&I.uniform1f(C.u_pixelRatio,R.pixelRatio),C.u_cameraAngle&&I.uniform1f(C.u_cameraAngle,R.cameraAngle),C.u_feather&&I.uniform1f(C.u_feather,R.antiAliasingFeather),C.u_minEdgeThickness&&I.uniform1f(C.u_minEdgeThickness,R.minEdgeThickness),C.u_pickingPadding&&I.uniform1f(C.u_pickingPadding,R.edgePickingPadding),C.u_nodeDataTexture&&I.uniform1i(C.u_nodeDataTexture,R.nodeDataTextureUnit),C.u_nodeDataTextureWidth&&I.uniform1i(C.u_nodeDataTextureWidth,R.nodeDataTextureWidth),C.u_edgeDataTexture&&I.uniform1i(C.u_edgeDataTexture,R.edgeDataTextureUnit),C.u_edgeDataTextureWidth&&I.uniform1i(C.u_edgeDataTextureWidth,R.edgeDataTextureWidth),C.u_edgeFrameTexture&&I.uniform1i(C.u_edgeFrameTexture,R.edgeFrameTextureUnit),C.u_edgeFrameTextureWidth&&I.uniform1i(C.u_edgeFrameTextureWidth,R.edgeFrameTextureWidth),this.edgeAttributeTexture&&this.layout.floatsPerItem>0&&(this.edgeAttributeTexture.bind(Be),C.u_edgeAttributeTexture&&I.uniform1i(C.u_edgeAttributeTexture,Be),C.u_edgeAttributeTextureWidth&&I.uniform1i(C.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),C.u_edgeAttributeTexelsPerEdge&&I.uniform1i(C.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem()));var z=new Set;l.forEach(function(W){W.uniforms.forEach(function(U){z.has(U.name)||(z.add(U.name),N.setTypedUniform(U,F))})}),h.forEach(function(W){W.uniforms.forEach(function(U){z.has(U.name)||(z.add(U.name),N.setTypedUniform(U,F))})}),d.forEach(function(W){W.uniforms.forEach(function(U){z.has(U.name)||(z.add(U.name),N.setTypedUniform(U,F))})})}},{key:"renderProgram",value:function(R,F){this.maybeRegenerateShaders(),this.layerLifecycles.forEach(function(N){var I;return(I=N.beforeRender)===null||I===void 0?void 0:I.call(N)}),de(w,"renderProgram",this,3)([R,F])}},{key:"uploadAttributeTexture",value:function(){this.edgeAttributeTexture&&this.layout.floatsPerItem>0&&this.edgeAttributeTexture.upload()}},{key:"kill",value:function(){this.layerLifecycles.forEach(function(R){var F;return(F=R.kill)===null||F===void 0?void 0:F.call(R)}),this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),de(w,"kill",this,3)([])}}])})(Ue),x=h[b],_=h[m],S=O({paths:l,headLengthRatio:De(x.length)?0:x.length,tailLengthRatio:De(_.length)?0:_.length},e.label),D=io(S),E=so(n,null,t,S),A=ro(n,a,t,{shaderConfig:D}),L=new to(n,{paths:l,extremities:h,layers:d});return{edgeProgram:new y(n,null,t),labelProgram:E,labelBackgroundProgram:A,framePass:L}}function cu(n){return Y(n)==="object"&&"uniforms"in n&&Array.isArray(n.uniforms)}function hu(n){return Y(n)==="object"&&"uniforms"in n&&"attributes"in n&&"glsl"in n}function fu(n){return Y(n)==="object"&&"uniforms"in n&&"attributes"in n&&"segments"in n}function gu(n){return Y(n)==="object"&&"uniforms"in n&&"attributes"in n&&"length"in n}function pu(n){return Y(n)==="object"&&"uniforms"in n&&"attributes"in n&&"glsl"in n}function vu(n){return Y(n)==="object"&&"glsl"in n&&"name"in n&&!("uniforms"in n)}function mu(n){return Y(n)==="object"&&"glsl"in n&&"name"in n&&!("uniforms"in n)}function bu(n){return Y(n)==="object"&&"glsl"in n&&"name"in n&&!("uniforms"in n)}function yu(n){if(cu(n))return n;if(vu(n))return{name:n.name,glsl:n.glsl,inradiusFactor:n.inradiusFactor,uniforms:[]};throw new Error("Invalid node shape specification: ".concat(JSON.stringify(n)))}function xu(n){if(hu(n))return n;if(Hr(n))return{name:n.name,glsl:n.glsl,uniforms:[],attributes:[]};throw new Error("Invalid node layer specification: ".concat(JSON.stringify(n)))}function _u(n){if(fu(n))return n;if(mu(n))return{name:n.name,glsl:n.glsl,segments:n.segments,uniforms:[],attributes:[]};throw new Error("Invalid edge path specification: ".concat(JSON.stringify(n)))}function Tu(n){if(pu(n))return n;if($r(n))return{name:n.name,glsl:n.glsl,uniforms:[],attributes:[]};throw new Error("Invalid edge layer specification: ".concat(JSON.stringify(n)))}function Su(n){if(gu(n))return n;if(bu(n))return{name:n.name,glsl:n.glsl,length:n.length,widthFactor:n.widthFactor,margin:0,uniforms:[],attributes:[]};throw new Error("Invalid edge extremity specification: ".concat(JSON.stringify(n)))}function Eu(n){var a,t,e=(a=n?.shapes)!==null&&a!==void 0?a:Bt.shapes,r=(t=n?.layers)!==null&&t!==void 0?t:Bt.layers,i=e.map(yu),o=r.map(xu);if(i.length===0)throw new Error("At least one node shape must be specified.");if(o.length===0)throw new Error("At least one node layer must be specified.");return{shapes:i,layers:o}}function Au(n){var a,t,e,r=(a=n?.paths)!==null&&a!==void 0?a:pt.paths,i=(t=n?.extremities)!==null&&t!==void 0?t:pt.extremities,o=(e=n?.layers)!==null&&e!==void 0?e:pt.layers,s=r.map(_u),l=i.map(Su).filter(function(u){return u!==null}),d=o.map(Tu);if(s.length===0)throw new Error("At least one edge path must be specified.");if(d.length===0)throw new Error("At least one edge layer must be specified.");return{paths:s,extremities:l,layers:d}}function lo(n,a,t,e,r){var i=Eu(e),o=i.shapes,s=i.layers,l=e?.variables||{},d=Wa(n,a,t,{shapes:o,layers:s,label:e?.label,backdrop:e?.backdrop,labelAttachments:e?.labelAttachments},r);return O(O({},d),{},{variables:l})}function uo(n,a,t,e,r){var i=Au(e),o=i.paths,s=i.extremities,l=i.layers,d={},u=M(o),c;try{for(u.s();!(c=u.n()).done;){var h=c.value;h.variables&&Object.assign(d,h.variables)}}catch(p){u.e(p)}finally{u.f()}Object.assign(d,e?.variables||{});var v=$a(n,a,t,{paths:o,extremities:s,layers:l,defaultHead:e?.defaultHead,defaultTail:e?.defaultTail,label:e?.label},r);return O(O({},v),{},{variables:d,paths:o})}var Ru=2;function co(n,a,t){var e=arguments.length>3&&arguments[3]!==void 0?arguments[3]:Ru,r=a.canvas,i=r.width,o=r.height,s=t.x,l=t.y,d=t.rowHeight,u=t.maxRowWidth,c={},h=[],v=M(n),p;try{for(v.s();!(p=v.n()).done;){var b=p.value,m=b.width+e,f=b.height+e;if(m>i||f>o||s+m>i&&l+d+f>o){h.push(b);continue}s+m>i&&(u=Math.max(u,s),s=0,l+=d,d=f),b.draw(a,s,l),c[b.key]={x:s,y:l,width:b.width,height:b.height},s+=m,d=Math.max(d,f)}}catch(g){v.e(g)}finally{v.f()}return u=Math.max(u,s),{atlas:c,cursor:{x:s,y:l,rowHeight:d,maxRowWidth:u},remaining:h}}function pe(n,a,t,e){var r=Object.defineProperty;try{r({},"",{})}catch{r=0}pe=function(i,o,s,l){function d(u,c){pe(i,u,function(h){return this._invoke(u,c,h)})}o?r?r(i,o,{value:s,enumerable:!l,configurable:!l,writable:!l}):i[o]=s:(d("next",0),d("throw",1),d("return",2))},pe(n,a,t,e)}function ve(){var n,a,t=typeof Symbol=="function"?Symbol:{},e=t.iterator||"@@iterator",r=t.toStringTag||"@@toStringTag";function i(v,p,b,m){var f=p&&p.prototype instanceof s?p:s,g=Object.create(f.prototype);return pe(g,"_invoke",(function(y,x,_){var S,D,E,A=0,L=_||[],P=!1,w={p:0,n:0,v:n,a:k,f:k.bind(n,4),d:function(R,F){return S=R,D=0,E=n,w.n=F,o}};function k(R,F){for(D=R,E=F,a=0;!P&&A&&!N&&a<L.length;a++){var N,I=L[a],C=w.p,z=I[2];R>3?(N=z===F)&&(E=I[(D=I[4])?5:(D=3,3)],I[4]=I[5]=n):I[0]<=C&&((N=R<2&&C<I[1])?(D=0,w.v=F,w.n=I[1]):C<z&&(N=R<3||I[0]>F||F>z)&&(I[4]=R,I[5]=F,w.n=z,D=0))}if(N||R>1)return o;throw P=!0,F}return function(R,F,N){if(A>1)throw TypeError("Generator is already running");for(P&&F===1&&k(F,N),D=F,E=N;(a=D<2?n:E)||!P;){S||(D?D<3?(D>1&&(w.n=-1),k(D,E)):w.n=E:w.v=E);try{if(A=2,S){if(D||(R="next"),a=S[R]){if(!(a=a.call(S,E)))throw TypeError("iterator result is not an object");if(!a.done)return a;E=a.value,D<2&&(D=0)}else D===1&&(a=S.return)&&a.call(S),D<2&&(E=TypeError("The iterator does not provide a '"+R+"' method"),D=1);S=n}else if((a=(P=w.n<0)?E:y.call(x,w))!==o)break}catch(I){S=n,D=1,E=I}finally{A=1}}return{value:a,done:P}}})(v,b,m),!0),g}var o={};function s(){}function l(){}function d(){}a=Object.getPrototypeOf;var u=[][e]?a(a([][e]())):(pe(a={},e,function(){return this}),a),c=d.prototype=s.prototype=Object.create(u);function h(v){return Object.setPrototypeOf?Object.setPrototypeOf(v,d):(v.__proto__=d,pe(v,r,"GeneratorFunction")),v.prototype=Object.create(c),v}return l.prototype=d,pe(c,"constructor",d),pe(d,"constructor",l),l.displayName="GeneratorFunction",pe(d,r,"GeneratorFunction"),pe(c),pe(c,r,"Generator"),pe(c,e,function(){return this}),pe(c,"toString",function(){return"[object Generator]"}),(ve=function(){return{w:i,m:h}})()}function ho(n,a,t,e,r,i,o){try{var s=n[i](o),l=s.value}catch(d){return void t(d)}s.done?a(l):Promise.resolve(l).then(e,r)}function Tt(n){return function(){var a=this,t=arguments;return new Promise(function(e,r){var i=n.apply(a,t);function o(l){ho(i,e,r,o,s,"next",l)}function s(l){ho(i,e,r,o,s,"throw",l)}o(void 0)})}}var Kn=new Map,fo=!1;function Du(n){return new Promise(function(a,t){var e=new FileReader;e.onload=function(){return a(e.result)},e.onerror=t,e.readAsDataURL(n)})}function wu(n){if(!Kn.has(n)){var a=fetch(n).then(function(t){return t.blob()}).then(Du).catch(function(){return Kn.delete(n),null});Kn.set(n,a)}return Kn.get(n)}function Lu(n){return Va.apply(this,arguments)}function Va(){return Va=Tt(ve().m(function n(a){var t,e,r;return ve().w(function(i){for(;;)switch(i.n){case 0:return t=document.createElement("div"),t.innerHTML=a,e=Array.from(t.querySelectorAll("img[src]")),r=e.filter(function(o){return!o.getAttribute("src").startsWith("data:")}),i.n=1,Promise.all(r.map((function(){var o=Tt(ve().m(function s(l){var d;return ve().w(function(u){for(;;)switch(u.n){case 0:return u.n=1,wu(l.getAttribute("src"));case 1:d=u.v,d&&l.setAttribute("src",d);case 2:return u.a(2)}},s)}));return function(s){return o.apply(this,arguments)}})()));case 1:return i.a(2,t.innerHTML)}},n)})),Va.apply(this,arguments)}function go(n){return qa.apply(this,arguments)}function qa(){return qa=Tt(ve().m(function n(a){var t,e,r,i,o,s,l,d,u,c,h,v,p,b=arguments;return ve().w(function(m){for(;;)switch(m.n){case 0:if(t=b.length>1&&b[1]!==void 0?b[1]:1,e=a instanceof SVGElement?new XMLSerializer().serializeToString(a):a,r=new DOMParser,i=r.parseFromString(e,"image/svg+xml"),o=i.querySelector("svg"),o){m.n=1;break}return m.a(2,null);case 1:if(s=parseFloat(o.getAttribute("width")||""),l=parseFloat(o.getAttribute("height")||""),(!(s>0)||!(l>0))&&(d=o.getAttribute("viewBox"),d&&(u=d.trim().split(/[\s,]+/),s=parseFloat(u[2]),l=parseFloat(u[3]))),!(!(s>0)||!(l>0))){m.n=2;break}return console.warn("Sigma: SVG label attachment has no parseable dimensions \u2014 skipped."),m.a(2,null);case 2:return c=Math.ceil(s*t),h=Math.ceil(l*t),v=new Blob([e],{type:"image/svg+xml"}),p=URL.createObjectURL(v),m.a(2,new Promise(function(f){var g=new Image;g.onload=function(){var y=document.createElement("canvas");y.width=c,y.height=h,y.getContext("2d").drawImage(g,0,0,c,h),URL.revokeObjectURL(p);try{y.getContext("2d").getImageData(0,0,1,1)}catch(x){if(x instanceof DOMException&&x.name==="SecurityError"){fo||(fo=!0,console.warn('Sigma: A label attachment was skipped because the rendered canvas is tainted. SVG with <foreignObject> (used by the "html" attachment type) is blocked in Chromium and Safari. Use type: "canvas" with Canvas 2D rendering instead.')),f(null);return}throw x}f(y)},g.onerror=function(){URL.revokeObjectURL(p),f(null)},g.src=p}))}},n)})),qa.apply(this,arguments)}function Cu(n,a){var t=document.createElement("div");t.style.cssText="position:fixed;left:-99999px;top:0;visibility:hidden;width:max-content;height:max-content",t.innerHTML=(a?"<style>".concat(a,"</style>"):"")+n,document.body.appendChild(t);var e=t.getBoundingClientRect(),r=e.width,i=e.height;return document.body.removeChild(t),{width:Math.ceil(r),height:Math.ceil(i)}}function ku(n,a,t,e){return ja.apply(this,arguments)}function ja(){return ja=Tt(ve().m(function n(a,t,e,r){var i,o,s,l,d,u,c,h,v=arguments;return ve().w(function(p){for(;;)switch(p.n){case 0:return i=v.length>4&&v[4]!==void 0?v[4]:1,o=a instanceof HTMLElement?a.outerHTML:a,p.n=1,Lu(o);case 1:return s=p.v,(e==null||r==null)&&(l=Cu(s,t),e=e??l.width,r=r??l.height),d=Math.ceil(e*i),u=Math.ceil(r*i),c=t?"<style>".concat(t,"</style>"):"",h='<svg xmlns="http://www.w3.org/2000/svg" '+'width="'.concat(d,'" height="').concat(u,'" viewBox="0 0 ').concat(e," ").concat(r,'">')+'<foreignObject width="'.concat(e,'" height="').concat(r,'">')+'<body xmlns="http://www.w3.org/1999/xhtml" style="margin:0;padding:0">'.concat(c).concat(s,"</body>")+"</foreignObject></svg>",p.a(2,go(h,1))}},n)})),ja.apply(this,arguments)}function Pu(n){return Xa.apply(this,arguments)}function Xa(){return Xa=Tt(ve().m(function n(a){var t,e=arguments,r;return ve().w(function(i){for(;;)switch(i.n){case 0:t=e.length>1&&e[1]!==void 0?e[1]:1,r=a.type,i.n=r==="canvas"?1:r==="svg"?2:r==="html"?3:4;break;case 1:return i.a(2,a.canvas);case 2:return i.a(2,go(a.svg,t));case 3:return i.a(2,ku(a.html,a.css,a.width,a.height,t));case 4:return i.a(2)}},n)})),Xa.apply(this,arguments)}var _t=2048,po=(function(){function n(a,t,e){X(this,n),T(this,"cache",new Map),T(this,"pending",new Set),T(this,"atlas",{}),T(this,"glTexture",null),T(this,"dirty",!0),this.gl=a,this.renderers=t,this.scheduleRender=e,this.packCanvas=document.createElement("canvas"),this.packCanvas.width=_t,this.packCanvas.height=_t,this.packCtx=this.packCanvas.getContext("2d")}return K(n,[{key:"renderAttachment",value:function(t,e,r){var i=this,o="".concat(t,":").concat(e);if(!(this.cache.has(o)||this.pending.has(o))){var s=this.renderers[e];if(s){var l=s(r);if(l){this.pending.add(o);var d=r.pixelRatio;Promise.resolve(l).then((function(){var u=Tt(ve().m(function c(h){var v;return ve().w(function(p){for(;;)switch(p.n){case 0:if(i.pending.has(o)){p.n=1;break}return p.a(2);case 1:if(i.pending.delete(o),h){p.n=2;break}return p.a(2);case 2:return p.n=3,Pu(h,d);case 3:if(v=p.v,!(!v||v.width===0||v.height===0)){p.n=4;break}return p.a(2);case 4:i.cache.set(o,{image:v,width:v.width,height:v.height}),i.dirty=!0,i.scheduleRender();case 5:return p.a(2)}},c)}));return function(c){return u.apply(this,arguments)}})())}}}}},{key:"regenerateAtlas",value:function(){if(this.dirty){this.dirty=!1;var t=[];if(this.cache.forEach(function(d,u){t.push({key:u,width:d.width,height:d.height,draw:function(h,v,p){h.drawImage(d.image,v,p)}})}),t.length===0){this.atlas={},this.deleteGLTexture();return}var e={x:0,y:0,rowHeight:0,maxRowWidth:0};this.packCtx.clearRect(0,0,_t,_t);var r=co(t,this.packCtx,e),i=r.atlas,o=r.remaining;this.atlas=i,o.length>0&&console.warn("Sigma: ".concat(o.length," label attachment(s) could not fit in the ").concat(_t,"x").concat(_t," atlas and will not be rendered.")),this.deleteGLTexture();var s=this.gl,l=s.createTexture();s.activeTexture(s.TEXTURE0+Xt),s.bindTexture(s.TEXTURE_2D,l),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,this.packCanvas),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),this.glTexture=l}}},{key:"bindTexture",value:function(t){if(this.glTexture){var e=this.gl;e.activeTexture(e.TEXTURE0+t),e.bindTexture(e.TEXTURE_2D,this.glTexture)}}},{key:"getEntry",value:function(t,e){var r="".concat(t,":").concat(e);return this.atlas[r]||null}},{key:"invalidateNode",value:function(t){var e="".concat(t,":"),r=M(this.cache.keys()),i;try{for(r.s();!(i=r.n()).done;){var o=i.value;o.startsWith(e)&&(this.cache.delete(o),this.dirty=!0)}}catch(u){r.e(u)}finally{r.f()}var s=M(this.pending),l;try{for(s.s();!(l=s.n()).done;){var d=l.value;d.startsWith(e)&&this.pending.delete(d)}}catch(u){s.e(u)}finally{s.f()}}},{key:"restore",value:function(){this.glTexture=null,this.dirty=!0}},{key:"clear",value:function(){this.cache.clear(),this.pending.clear(),this.atlas={},this.dirty=!0,this.deleteGLTexture()}},{key:"kill",value:function(){this.clear(),this.packCanvas=null,this.packCtx=null,this.gl=null}},{key:"deleteGLTexture",value:function(){this.glTexture&&(this.gl.deleteTexture(this.glTexture),this.glTexture=null)}}])})(),Ka=(function(){function n(a){X(this,n),T(this,"buckets",new Map),T(this,"keyDepth",new Map);var t=M(a),e;try{for(t.s();!(e=t.n()).done;){var r=e.value;this.buckets.set(r,new Set)}}catch(i){t.e(i)}finally{t.f()}}return K(n,[{key:"has",value:function(t){return this.keyDepth.has(t)}},{key:"getBucket",value:function(t){return this.buckets.get(t)}},{key:"set",value:function(t,e){var r,i=this.keyDepth.get(t);if(i!==e){var o=this.buckets.get(e);if(!o)throw new Error('Sigma: "'.concat(e,'" is not a declared depth layer'));i!==void 0&&((r=this.buckets.get(i))===null||r===void 0||r.delete(t)),o.add(t),this.keyDepth.set(t,e)}}},{key:"remove",value:function(t){var e=this.keyDepth.get(t);e!==void 0&&(this.buckets.get(e).delete(t),this.keyDepth.delete(t))}},{key:"clearAll",value:function(){var t=M(this.buckets.values()),e;try{for(t.s();!(e=t.n()).done;){var r=e.value;r.clear()}}catch(i){t.e(i)}finally{t.f()}this.keyDepth.clear()}},{key:"getSorted",value:function(t,e){var r=this.buckets.get(t);return!r||r.size===0?[]:V(r).sort(function(i,o){return e(i)-e(o)})}}])})(),vo=(function(n){function a(t,e){return X(this,a),ne(this,a,[t,2,e])}return ae(a,n),K(a,[{key:"updateNode",value:function(e,r,i,o,s,l,d,u){var c=this.indexMap.get(e);if(c===void 0)throw new Error('Node "'.concat(e,'" not allocated in NodeDataTexture'));var h=Me(u),v=Q(h,4),p=v[0],b=v[1],m=v[2],f=v[3],g=c*2*4;this.data[g]=r,this.data[g+1]=i,this.data[g+2]=o,this.data[g+3]=s,this.data[g+4]=l,this.data[g+5]=d,this.data[g+6]=p*65536+b*256+m,this.data[g+7]=f/255,this.markDirty(c)}}])})(jt),Fu=1024,Iu=1.5,Nu=4096,Ya=(function(){function n(a,t){var e;if(X(this,n),T(this,"texture",null),T(this,"framebuffer",null),!a.getExtension("EXT_color_buffer_float"))throw new Error("sigma: EXT_color_buffer_float is required for label/edge placement but is unavailable in this WebGL2 context.");this.gl=a,this.channels=t.channels,this.capacity=this.roundUpToPowerOfTwo((e=t.initialCapacity)!==null&&e!==void 0?e:Fu);var r=this.computeDimensions(this.capacity);this.textureWidth=r.width,this.textureHeight=r.height,this.create()}return K(n,[{key:"roundUpToPowerOfTwo",value:function(t){return Math.pow(2,Math.ceil(Math.log2(Math.max(1,t))))}},{key:"computeDimensions",value:function(t){var e=Math.min(t,Nu),r=Math.ceil(t/e);return{width:e,height:r}}},{key:"create",value:function(){var t=this.gl,e=this.channels===1?t.R32F:t.RGBA32F,r=this.channels===1?t.RED:t.RGBA;if(this.texture=t.createTexture(),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texture),t.texImage2D(t.TEXTURE_2D,0,e,this.textureWidth,this.textureHeight,0,r,t.FLOAT,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),this.framebuffer=t.createFramebuffer(),t.bindFramebuffer(t.FRAMEBUFFER,this.framebuffer),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,this.texture,0),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw new Error("sigma: float framebuffer for frame-pass placement is incomplete.");t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindTexture(t.TEXTURE_2D,null)}},{key:"ensureCapacity",value:function(t){if(!(t<=this.capacity)){var e=this.gl;this.capacity=this.roundUpToPowerOfTwo(Math.ceil(t*Iu));var r=this.computeDimensions(this.capacity);this.textureWidth=r.width,this.textureHeight=r.height,this.texture&&e.deleteTexture(this.texture),this.framebuffer&&e.deleteFramebuffer(this.framebuffer),this.create()}}},{key:"bindAsRenderTarget",value:function(){var t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,this.framebuffer),t.viewport(0,0,this.textureWidth,this.textureHeight)}},{key:"bind",value:function(t){var e=this.gl;e.activeTexture(e.TEXTURE0+t),e.bindTexture(e.TEXTURE_2D,this.texture)}},{key:"getTexture",value:function(){return this.texture}},{key:"getTextureWidth",value:function(){return this.textureWidth}},{key:"getTextureHeight",value:function(){return this.textureHeight}},{key:"restore",value:function(){this.gl.getExtension("EXT_color_buffer_float"),this.create()}},{key:"kill",value:function(){var t=this.gl;this.texture&&(t.deleteTexture(this.texture),this.texture=null),this.framebuffer&&(t.deleteFramebuffer(this.framebuffer),this.framebuffer=null)}}])})(),mo=(function(n){function a(t,e){return X(this,a),ne(this,a,[t,2,e])}return ae(a,n),K(a,[{key:"updateEdge",value:function(e,r,i,o,s,l){var d=arguments.length>6&&arguments[6]!==void 0?arguments[6]:0,u=arguments.length>7&&arguments[7]!==void 0?arguments[7]:0,c=arguments.length>8&&arguments[8]!==void 0?arguments[8]:0,h=this.indexMap.get(e);if(h===void 0)throw new Error('Edge "'.concat(e,'" not allocated in EdgeDataTexture'));var v=h*this.TEXELS_PER_ITEM*4;this.data[v+0]=r,this.data[v+1]=i,this.data[v+2]=o,this.data[v+3]=0,this.data[v+4]=s,this.data[v+5]=l,this.data[v+6]=d,this.data[v+7]=(u&15)<<4|c&15,this.markDirty(h)}}])})(jt);var lf=Pe(qe()),df=Pe(Rn());function zu(n,a){if(n==null)return{};var t={};for(var e in n)if({}.hasOwnProperty.call(n,e)){if(a.indexOf(e)!==-1)continue;t[e]=n[e]}return t}function bo(n,a){if(n==null)return{};var t,e,r=zu(n,a);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(n);for(e=0;e<i.length;e++)t=i[e],a.indexOf(t)===-1&&{}.propertyIsEnumerable.call(n,t)&&(r[t]=n[t])}return r}var Mu=["factor"],Gu=["factor"],yo=1.5,Za={x:.5,y:.5,angle:0,ratio:1},xo=(function(n){function a(){var t;X(this,a);for(var e=arguments.length,r=new Array(e),i=0;i<e;i++)r[i]=arguments[i];return t=ne(this,a,[].concat(r)),T(t,"minRatio",null),T(t,"maxRatio",null),T(t,"enabled",!0),T(t,"enabledZooming",!0),T(t,"enabledPanning",!0),T(t,"enabledRotation",!0),T(t,"constrainState",null),T(t,"state",O({},Za)),T(t,"previousState",O({},Za)),T(t,"nextFrame",null),T(t,"currentAnimationFrom",null),T(t,"currentAnimationTo",null),T(t,"animationCallback",null),t}return ae(a,n),K(a,[{key:"x",get:function(){return this.state.x}},{key:"y",get:function(){return this.state.y}},{key:"angle",get:function(){return this.state.angle}},{key:"ratio",get:function(){return this.state.ratio}},{key:"getState",value:function(){return O({},this.state)}},{key:"getPreviousState",value:function(){return O({},this.previousState)}},{key:"getBoundedRatio",value:function(e){var r=e;return typeof this.minRatio=="number"&&(r=Math.max(r,this.minRatio)),typeof this.maxRatio=="number"&&(r=Math.min(r,this.maxRatio)),r}},{key:"validateState",value:function(e){var r=this.getState();return this.enabledPanning&&typeof e.x=="number"&&(r.x=e.x),this.enabledPanning&&typeof e.y=="number"&&(r.y=e.y),this.enabledZooming&&typeof e.ratio=="number"&&(r.ratio=this.getBoundedRatio(e.ratio)),this.enabledRotation&&typeof e.angle=="number"&&(r.angle=e.angle),this.constrainState?this.constrainState(r):r}},{key:"isAnimating",value:function(){return this.nextFrame!==null}},{key:"setState",value:function(e){if(!this.enabled)return this;var r=this.validateState(e);return si(this.state,r)?this:(this.previousState=this.state,this.state=r,this.emit("updated",this.getState()),this)}},{key:"updateState",value:function(e){return this.setState(e(this.getState())),this}},{key:"animate",value:function(e,r){var i=this;return this.enabled?new Promise(function(o){return i.runAnimation(e,O(O({},ui),r),o)}):Promise.resolve()}},{key:"cancelAnimation",value:function(){return this.nextFrame!==null&&(cancelAnimationFrame(this.nextFrame),this.nextFrame=null),this.resolveAnimation(),this.emitAnimationEnd(!1),this}},{key:"zoomIn",value:function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},r=e.factor,i=r===void 0?yo:r,o=bo(e,Mu);return this.animate({ratio:this.ratio/i},o)}},{key:"zoomOut",value:function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},r=e.factor,i=r===void 0?yo:r,o=bo(e,Gu);return this.animate({ratio:this.ratio*i},o)}},{key:"reset",value:function(e){return this.animate(Za,e)}},{key:"runAnimation",value:function(e,r,i){var o=this,s=_n(r.easing),l=Date.now(),d=this.getState(),u=this.validateState(e),c=function(){if(!o.enabled){o.cancelAnimation();return}var v=r.duration>0?(Date.now()-l)/r.duration:1;if(v>=1){o.nextFrame=null,o.setState(u),o.resolveAnimation(),o.emitAnimationEnd(!0);return}var p=s(v);o.setState({x:d.x+(u.x-d.x)*p,y:d.y+(u.y-d.y)*p,angle:d.angle+(u.angle-d.angle)*p,ratio:d.ratio+(u.ratio-d.ratio)*p}),o.nextFrame=requestAnimationFrame(c)};this.cancelAnimation(),this.currentAnimationFrom=d,this.currentAnimationTo=u,this.animationCallback=i,this.emit("animationStart",{from:d,to:u}),c()}},{key:"resolveAnimation",value:function(){var e=this.animationCallback;this.animationCallback=null,e&&e()}},{key:"emitAnimationEnd",value:function(e){var r=this.currentAnimationFrom,i=this.currentAnimationTo;!r||!i||(this.currentAnimationFrom=null,this.currentAnimationTo=null,this.emit("animationEnd",{from:r,to:i,completed:e}))}}],[{key:"from",value:function(e){var r=new a;return r.setState(e)}}])})(An);function me(n,a){var t=a.getBoundingClientRect();return{x:n.clientX-t.left,y:n.clientY-t.top}}function ke(n,a){var t=O(O({},me(n,a)),{},{sigmaDefaultPrevented:!1,preventSigmaDefault:function(){t.sigmaDefaultPrevented=!0},original:n});return t}function tt(n){var a="x"in n?n:O(O({},n.touches[0]||n.previousTouches[0]),{},{original:n.original,sigmaDefaultPrevented:n.sigmaDefaultPrevented,preventSigmaDefault:function(){n.sigmaDefaultPrevented=!0,a.sigmaDefaultPrevented=!0}});return a}function Ou(n,a){var t=ke(n,a);return t.delta=Io(n),t}var Bu=2;function Zn(n){for(var a=[],t=0,e=Math.min(n.length,Bu);t<e;t++)a.push(n[t]);return a}function Yt(n,a,t){var e={touches:Zn(n.touches).map(function(r){return me(r,t)}),previousTouches:a.map(function(r){return me(r,t)}),sigmaDefaultPrevented:!1,preventSigmaDefault:function(){e.sigmaDefaultPrevented=!0},original:n};return e}function Io(n){if(typeof n.deltaY<"u")return n.deltaY*-3/360;if(typeof n.detail<"u")return n.detail/-9;throw new Error("Captor: could not extract delta from event.")}var No=(function(n){function a(t,e){var r;return X(this,a),r=ne(this,a),r.container=t,r.renderer=e,r}return ae(a,n),K(a)})(An),Wu=["doubleClickTimeout","doubleClickZoomingDuration","doubleClickZoomingRatio","dragTimeout","draggedEventsTolerance","enableCameraMouseRotation","gestureTarget","inertiaDuration","inertiaRatio","zoomDuration","zoomingRatio"],Uu=Wu.reduce(function(n,a){return O(O({},n),{},T({},a,Ln[a]))},{});function Zt(n){return n instanceof PointerEvent&&n.pointerType==="touch"}var Hu=(function(n){function a(t,e){var r;return X(this,a),r=ne(this,a,[t,e]),T(r,"enabled",!0),T(r,"draggedEvents",0),T(r,"downStartTime",null),T(r,"lastMouseX",null),T(r,"lastMouseY",null),T(r,"isMouseDown",!1),T(r,"isMoving",!1),T(r,"isPanningStage",!1),T(r,"movingTimeout",null),T(r,"startCameraState",null),T(r,"clicks",0),T(r,"doubleClickTimeout",null),T(r,"isRightMouseDown",!1),T(r,"startRotationAngle",null),T(r,"startCameraAngle",null),T(r,"currentWheelDirection",0),T(r,"lastWheelAnimationId",0),T(r,"settings",Uu),r.handleRightClick=r.handleRightClick.bind(r),r.handleDown=r.handleDown.bind(r),r.handleUp=r.handleUp.bind(r),r.handleMove=r.handleMove.bind(r),r.handleWheel=r.handleWheel.bind(r),r.handleLeave=r.handleLeave.bind(r),r.handleEnter=r.handleEnter.bind(r),t.addEventListener("contextmenu",r.handleRightClick,{capture:!1}),t.addEventListener("pointerdown",r.handleDown,{capture:!1}),t.addEventListener("wheel",r.handleWheel,{capture:!1,passive:!1}),t.addEventListener("pointerleave",r.handleLeave,{capture:!1}),t.addEventListener("pointerenter",r.handleEnter,{capture:!1}),document.addEventListener("pointermove",r.handleMove,{capture:!1}),document.addEventListener("pointerup",r.handleUp,{capture:!1}),r}return ae(a,n),K(a,[{key:"kill",value:function(){var e=this.container;e.removeEventListener("contextmenu",this.handleRightClick),e.removeEventListener("pointerdown",this.handleDown),e.removeEventListener("wheel",this.handleWheel),e.removeEventListener("pointerleave",this.handleLeave),e.removeEventListener("pointerenter",this.handleEnter),document.removeEventListener("pointermove",this.handleMove),document.removeEventListener("pointerup",this.handleUp)}},{key:"handleClick",value:function(e){var r=this;if(this.enabled){if(this.clicks++,this.clicks===2)return this.clicks=0,typeof this.doubleClickTimeout=="number"&&(clearTimeout(this.doubleClickTimeout),this.doubleClickTimeout=null),this.handleDoubleClick(e);setTimeout(function(){r.clicks=0,r.doubleClickTimeout=null},this.settings.doubleClickTimeout),this.draggedEvents<this.settings.draggedEventsTolerance&&this.emit("click",ke(e,this.container))}}},{key:"handleRightClick",value:function(e){this.enabled&&(this.settings.enableCameraMouseRotation&&e.preventDefault(),this.emit("rightClick",ke(e,this.container)))}},{key:"handleDoubleClick",value:function(e){if(this.enabled){e.preventDefault(),e.stopPropagation();var r=ke(e,this.container);if(this.emit("doubleClick",r),!r.sigmaDefaultPrevented){var i=this.renderer.getCamera(),o=i.getBoundedRatio(i.getState().ratio/this.settings.doubleClickZoomingRatio);i.animate(this.renderer.getViewportZoomedState(me(e,this.container),o),{easing:"quadraticInOut",duration:this.settings.doubleClickZoomingDuration})}}}},{key:"handleDown",value:function(e){if(!(!this.enabled||Zt(e))){if(e.button===0){this.startCameraState=this.renderer.getCamera().getState();var r=me(e,this.container),i=r.x,o=r.y;this.lastMouseX=i,this.lastMouseY=o,this.draggedEvents=0,this.downStartTime=Date.now(),this.isMouseDown=!0}if(e.button===2&&this.settings.enableCameraMouseRotation){var s=me(e,this.container),l=s.x,d=s.y,u=this.container.offsetWidth/2,c=this.container.offsetHeight/2;this.startRotationAngle=Math.atan2(d-c,l-u),this.startCameraAngle=this.renderer.getCamera().getState().angle,this.isRightMouseDown=!0}this.emit("mousedown",ke(e,this.container))}}},{key:"handleUp",value:function(e){var r=this;if(!(!this.enabled||Zt(e)||!this.isMouseDown&&!this.isRightMouseDown)){if(this.isRightMouseDown){this.isRightMouseDown=!1,this.startRotationAngle=null,this.startCameraAngle=null,this.emit("mouseup",ke(e,this.container));return}var i=this.renderer.getCamera();this.isMouseDown=!1,this.isPanningStage&&(this.isPanningStage=!1,this.renderer._setPanning(!1)),typeof this.movingTimeout=="number"&&(clearTimeout(this.movingTimeout),this.movingTimeout=null);var o=me(e,this.container),s=o.x,l=o.y,d=i.getState(),u=i.getPreviousState();this.isMoving?i.animate({x:d.x+this.settings.inertiaRatio*(d.x-u.x),y:d.y+this.settings.inertiaRatio*(d.y-u.y)},{duration:this.settings.inertiaDuration,easing:"quadraticOut"}):(this.lastMouseX!==s||this.lastMouseY!==l)&&i.setState({x:d.x,y:d.y}),this.isMoving=!1,setTimeout(function(){var c=r.draggedEvents>0;r.draggedEvents=0,c&&r.renderer.getSetting("hideEdgesOnMove")&&r.renderer.refresh()},0),this.emit("mouseup",ke(e,this.container)),(e.target===this.container||e.composedPath()[0]===this.container)&&this.handleClick(e)}}},{key:"handleMove",value:function(e){var r=this;if(!(!this.enabled||Zt(e))){var i=ke(e,this.container);if(this.emit("mousemovebody",i),(e.target===this.container||e.composedPath()[0]===this.container)&&this.emit("mousemove",i),this.isMouseDown&&this.draggedEvents++,!i.sigmaDefaultPrevented){if(this.isMouseDown){this.isMoving=!0,typeof this.movingTimeout=="number"&&clearTimeout(this.movingTimeout),this.movingTimeout=window.setTimeout(function(){r.movingTimeout=null,r.isMoving=!1},this.settings.dragTimeout);var o=this.renderer.getCamera(),s=me(e,this.container),l=s.x,d=s.y,u=this.renderer.viewportToFramedGraph({x:this.lastMouseX,y:this.lastMouseY}),c=this.renderer.viewportToFramedGraph({x:l,y:d}),h=u.x-c.x,v=u.y-c.y,p=o.getState(),b=p.x+h,m=p.y+v;this.isPanningStage||(this.isPanningStage=!0,this.renderer._setPanning(!0)),o.setState({x:b,y:m}),this.lastMouseX=l,this.lastMouseY=d,e.preventDefault(),e.stopPropagation()}if(this.isRightMouseDown){var f=me(e,this.container),g=f.x,y=f.y,x=this.container.offsetWidth/2,_=this.container.offsetHeight/2,S=Math.atan2(y-_,g-x),D=S-this.startRotationAngle,E=this.renderer.getCamera();E.setState({angle:this.startCameraAngle+D}),e.preventDefault(),e.stopPropagation()}}}}},{key:"handleLeave",value:function(e){Zt(e)||this.emit("mouseleave",ke(e,this.container))}},{key:"handleEnter",value:function(e){Zt(e)||this.emit("mouseenter",ke(e,this.container))}},{key:"handleWheel",value:function(e){var r=this,i=this.renderer.getCamera();if(!(!this.enabled||!i.enabledZooming)){var o=Ou(e,this.container);if(this.emit("wheel",o),!o.sigmaDefaultPrevented){var s=this.settings.gestureTarget;if(s!=="page"){if(s==="shared"&&!e.ctrlKey&&!e.metaKey){this.renderer._showGestureHint("wheel");return}var l=Io(e);if(l){e.preventDefault(),e.stopPropagation();var d=i.getState().ratio,u=l>0?1/this.settings.zoomingRatio:this.settings.zoomingRatio,c=i.getBoundedRatio(d*u),h=l>0?1:-1,v=Date.now();if(d!==c&&!(this.currentWheelDirection===h&&this.lastWheelTriggerTime&&v-this.lastWheelTriggerTime<this.settings.zoomDuration/5)){var p=++this.lastWheelAnimationId;i.animate(this.renderer.getViewportZoomedState(me(e,this.container),c),{easing:"quadraticOut",duration:this.settings.zoomDuration}).then(function(){r.lastWheelAnimationId===p&&(r.currentWheelDirection=0)}),this.currentWheelDirection=h,this.lastWheelTriggerTime=v}}}}}}},{key:"setSettings",value:function(e){this.settings=e}}])})(No),$u=["dragTimeout","gestureTarget","inertiaDuration","inertiaRatio","doubleClickTimeout","doubleClickZoomingRatio","doubleClickZoomingDuration","tapMoveTolerance"],Vu=$u.reduce(function(n,a){return O(O({},n),{},T({},a,Ln[a]))},{}),qu=(function(n){function a(t,e){var r;return X(this,a),r=ne(this,a,[t,e]),T(r,"enabled",!0),T(r,"isMoving",!1),T(r,"hasMoved",!1),T(r,"isPanningStage",!1),T(r,"isZoomingStage",!1),T(r,"touchMode",0),T(r,"startTouchesPositions",[]),T(r,"lastTouches",[]),T(r,"lastTap",null),T(r,"settings",Vu),r.handleStart=r.handleStart.bind(r),r.handleLeave=r.handleLeave.bind(r),r.handleMove=r.handleMove.bind(r),t.addEventListener("touchstart",r.handleStart,{capture:!1}),t.addEventListener("touchcancel",r.handleLeave,{capture:!1}),document.addEventListener("touchend",r.handleLeave,{capture:!1,passive:!1}),document.addEventListener("touchmove",r.handleMove,{capture:!1,passive:!1}),r}return ae(a,n),K(a,[{key:"kill",value:function(){var e=this.container;e.removeEventListener("touchstart",this.handleStart),e.removeEventListener("touchcancel",this.handleLeave),document.removeEventListener("touchend",this.handleLeave),document.removeEventListener("touchmove",this.handleMove)}},{key:"getDimensions",value:function(){return{width:this.container.offsetWidth,height:this.container.offsetHeight}}},{key:"doesCapture",value:function(e){var r=this.settings.gestureTarget;return r==="graph"?!0:r==="page"?!1:e>=2}},{key:"syncStageFlags",value:function(){var e=this.touchMode===1&&this.hasMoved,r=this.touchMode===2;e!==this.isPanningStage&&(this.isPanningStage=e,this.renderer._setPanning(e)),r!==this.isZoomingStage&&(this.isZoomingStage=r,this.renderer._setZooming(r))}},{key:"handleStart",value:function(e){var r=this;if(this.enabled){var i=Zn(e.touches);if(this.touchMode=i.length,this.startCameraState=this.renderer.getCamera().getState(),this.startTouchesPositions=i.map(function(v){return me(v,r.container)}),this.touchMode===2){var o=Q(this.startTouchesPositions,2),s=o[0],l=s.x,d=s.y,u=o[1],c=u.x,h=u.y;this.startTouchesAngle=Math.atan2(h-d,c-l),this.startTouchesDistance=Math.sqrt(Math.pow(c-l,2)+Math.pow(h-d,2))}this.syncStageFlags(),this.emit("touchdown",Yt(e,this.lastTouches,this.container)),this.lastTouches=i,this.lastTouchesPositions=this.startTouchesPositions,e.cancelable&&(this.doesCapture(e.touches.length)||this.renderer._hasNodeDrag())&&e.preventDefault()}}},{key:"handleLeave",value:function(e){if(!(!this.enabled||!this.startTouchesPositions.length)){switch(e.cancelable&&this.doesCapture(this.touchMode)&&e.preventDefault(),this.movingTimeout&&(this.isMoving=!1,clearTimeout(this.movingTimeout)),this.touchMode){case 2:if(e.touches.length===1){this.handleStart(e);break}case 1:if(this.isMoving){var r=this.renderer.getCamera(),i=r.getState(),o=r.getPreviousState();r.animate({x:i.x+this.settings.inertiaRatio*(i.x-o.x),y:i.y+this.settings.inertiaRatio*(i.y-o.y)},{duration:this.settings.inertiaDuration,easing:"quadraticOut"})}this.hasMoved=!1,this.isMoving=!1,this.touchMode=0;break}if(this.syncStageFlags(),this.emit("touchup",Yt(e,this.lastTouches,this.container)),!e.touches.length){var s=me(this.lastTouches[0],this.container),l=this.startTouchesPositions[0],d=Math.pow(s.x-l.x,2)+Math.pow(s.y-l.y,2);if(!e.touches.length&&d<Math.pow(this.settings.tapMoveTolerance,2))if(this.lastTap&&Date.now()-this.lastTap.time<this.settings.doubleClickTimeout){var u=Yt(e,this.lastTouches,this.container);if(this.emit("doubletap",u),this.lastTap=null,!u.sigmaDefaultPrevented&&this.settings.gestureTarget!=="page"){var c=this.renderer.getCamera(),h=c.getBoundedRatio(c.getState().ratio/this.settings.doubleClickZoomingRatio);c.animate(this.renderer.getViewportZoomedState(s,h),{easing:"quadraticInOut",duration:this.settings.doubleClickZoomingDuration})}}else{var v=Yt(e,this.lastTouches,this.container);this.emit("tap",v),this.lastTap={time:Date.now(),position:v.touches[0]||v.previousTouches[0]}}}this.lastTouches=Zn(e.touches),this.startTouchesPositions=[]}}},{key:"handleMove",value:function(e){var r=this;if(!(!this.enabled||!this.startTouchesPositions.length)){var i=this.doesCapture(e.touches.length);i&&e.preventDefault();var o=Zn(e.touches),s=o.map(function(q){return me(q,r.container)}),l=this.lastTouches;this.lastTouches=o,this.lastTouchesPositions=s;var d=Yt(e,l,this.container);if(this.emit("touchmove",d),!d.sigmaDefaultPrevented&&(this.hasMoved||(this.hasMoved=s.some(function(q,Z){var j=r.startTouchesPositions[Z];return j&&(q.x!==j.x||q.y!==j.y)})),!!this.hasMoved)){if(!i){this.settings.gestureTarget==="shared"&&this.renderer._showGestureHint("touch");return}this.isMoving=!0,this.syncStageFlags(),this.movingTimeout&&clearTimeout(this.movingTimeout),this.movingTimeout=window.setTimeout(function(){r.isMoving=!1},this.settings.dragTimeout);var u=this.renderer.getCamera(),c=this.startCameraState,h=this.renderer.getSetting("stagePadding");switch(this.touchMode){case 1:{var v=this.renderer.viewportToFramedGraph((this.startTouchesPositions||[])[0]),p=v.x,b=v.y,m=this.renderer.viewportToFramedGraph(s[0]),f=m.x,g=m.y;u.setState({x:c.x+p-f,y:c.y+b-g});break}case 2:{var y={x:.5,y:.5,angle:0,ratio:1},x=s[0],_=x.x,S=x.y,D=s[1],E=D.x,A=D.y,L=Math.atan2(A-S,E-_)-this.startTouchesAngle,P=Math.hypot(A-S,E-_)/this.startTouchesDistance,w=u.getBoundedRatio(c.ratio/P);y.ratio=w,y.angle=c.angle+L;var k=this.getDimensions(),R=this.renderer.viewportToFramedGraph((this.startTouchesPositions||[])[0],{cameraState:c}),F=Math.min(k.width,k.height)-2*h,N=F/k.width,I=F/k.height,C=w/F,z=_-F/2/N,W=S-F/2/I,U=pn({x:z,y:W},y.angle);z=U.x,W=U.y,y.x=R.x-z*C,y.y=R.y+W*C,u.setState(y);break}}}}}},{key:"setSettings",value:function(e){this.settings=e}}])})(No),ju=(function(){function n(a,t,e,r){X(this,n),T(this,"pendingNode",null),T(this,"session",null),this.graph=a,this.viewportToGraph=t,this.setNodesState=e,this.emit=r}return K(n,[{key:"start",value:function(t,e,r,i,o){var s=r(t),l=!1;if(this.emit("nodeDragStart",{node:t,allDraggedNodes:s,event:e,preventSigmaDefault:function(){l=!0}}),l)return!1;var d=new Map,u=M(s),c;try{for(u.s();!(c=u.n()).done;){var h=c.value;d.set(h,{x:this.graph.getNodeAttribute(h,i),y:this.graph.getNodeAttribute(h,o)})}}catch(v){u.e(v)}finally{u.f()}return this.session={node:t,allNodes:s,startPosition:this.viewportToGraph(e),startNodePositions:d,xAttr:i,yAttr:o},this.setNodesState(s,{isDragged:!0}),!0}},{key:"applyMove",value:function(t,e){var r=this.session,i=r.allNodes,o=r.startNodePositions,s=r.startPosition,l=r.xAttr,d=r.yAttr,u=this.viewportToGraph(t),c={x:u.x-s.x,y:u.y-s.y},h=M(i),v;try{for(h.s();!(v=h.n()).done;){var p=v.value,b=o.get(p);if(!(!b||!this.graph.hasNode(p))){var m={x:b.x+c.x,y:b.y+c.y};e?this.graph.mergeNodeAttributes(p,e(m,p)):(this.graph.setNodeAttribute(p,l,m.x),this.graph.setNodeAttribute(p,d,m.y))}}}catch(f){h.e(f)}finally{h.f()}}},{key:"end",value:function(){if(this.pendingNode=null,!this.session)return null;var t=this.session,e=t.node,r=t.allNodes;return this.setNodesState(r,{isDragged:!1}),this.session=null,{node:e,allNodes:r}}},{key:"removeNode",value:function(t){t===this.pendingNode&&(this.pendingNode=null),this.session&&(this.session.node===t?(this.setNodesState(this.session.allNodes,{isDragged:!1}),this.session=null):this.session.allNodes.includes(t)&&(this.session.allNodes=this.session.allNodes.filter(function(e){return e!==t}),this.session.startNodePositions.delete(t)))}},{key:"clear",value:function(){this.pendingNode=null,this.session=null}}])})(),Xu=(function(){function n(a,t){X(this,n),T(this,"groups",new Map),T(this,"edgeToGroupKey",new Map),this.graph=a,this.onGroupChanged=t}return K(n,[{key:"getGroupKey",value:function(t){var e=this.graph.source(t),r=this.graph.target(t);return e<r?"".concat(e,"\0").concat(r):"".concat(r,"\0").concat(e)}},{key:"sortGroup",value:function(t,e){var r=this,i=e.split("\0")[0];t.sort(function(o,s){var l=r.graph.source(o)===i||!r.graph.isDirected(o)?0:1,d=r.graph.source(s)===i||!r.graph.isDirected(s)?0:1;return l-d})}},{key:"register",value:function(t){var e=this.getGroupKey(t),r=this.groups.get(e);r||(r=[],this.groups.set(e,r)),r.includes(t)||r.push(t),this.edgeToGroupKey.set(t,e),this.sortGroup(r,e),this.onGroupChanged(r,r.length)}},{key:"unregister",value:function(t){var e=this.edgeToGroupKey.get(t);if(e){this.edgeToGroupKey.delete(t);var r=this.groups.get(e);if(r){var i=r.indexOf(t);i!==-1&&r.splice(i,1),r.length===0?this.groups.delete(e):this.onGroupChanged(r,r.length)}}}},{key:"getGroup",value:function(t){var e,r=this.edgeToGroupKey.get(t);return r?(e=this.groups.get(r))!==null&&e!==void 0?e:[]:[]}},{key:"getSiblings",value:function(t){return this.getGroup(t).filter(function(e){return e!==t})}},{key:"rebuild",value:function(){var t=this;this.groups.clear(),this.edgeToGroupKey.clear(),this.graph.forEachEdge(function(l){var d=t.getGroupKey(l),u=t.groups.get(d);u||(u=[],t.groups.set(d,u)),u.push(l),t.edgeToGroupKey.set(l,d)});var e=M(this.groups),r;try{for(e.s();!(r=e.n()).done;){var i=Q(r.value,2),o=i[0],s=i[1];this.sortGroup(s,o),this.onGroupChanged(s,s.length)}}catch(l){e.e(l)}finally{e.f()}}},{key:"clear",value:function(){this.groups.clear(),this.edgeToGroupKey.clear()}}])})();function _o(n,a){var t;if(n===!1||n==="extend"||n==="separate")return n;var e=n[a];return e!==void 0?e:(t=n.default)!==null&&t!==void 0?t:!1}function To(n){return n===!1?!1:n==="extend"||n==="separate"?!0:Object.values(n).some(function(a){return a==="extend"||a==="separate"})}function So(n){return n==="separate"?!0:n===!1||n==="extend"?!1:n.default==="separate"?!0:Object.values(n).includes("separate")}var ue={node:{parent:null,eventSuffix:"Node",payloadKey:"node",isEnabled:function(){return!0},writesPickingThisFrame:function(){return!0},setHover:function(a,t,e){return a.setNodeState(t,{isHovered:e})},getCursor:function(a,t){var e;return(e=a.nodeDataCache[t])===null||e===void 0?void 0:e.cursor},isHitValid:function(a,t){var e;return((e=a.nodeDataCache[t])===null||e===void 0?void 0:e.visibility)!=="hidden"}},edge:{parent:null,eventSuffix:"Edge",payloadKey:"edge",isEnabled:function(a){return!!a.settings.enableEdgeEvents},writesPickingThisFrame:function(a){return!!a.settings.enableEdgeEvents},setHover:function(a,t,e){return a.setEdgeState(t,{isHovered:e})},getCursor:function(a,t){var e;return(e=a.edgeDataCache[t])===null||e===void 0?void 0:e.cursor}},nodeLabel:{parent:"node",eventSuffix:"NodeLabel",payloadKey:"node",isEnabled:function(a){return So(a.settings.nodeLabelEvents)},writesPickingThisFrame:function(a){return To(a.settings.nodeLabelEvents)},setHover:function(a,t,e){return a.setNodeState(t,{isLabelHovered:e})},getCursor:function(a,t){var e;return(e=a.nodeDataCache[t])===null||e===void 0?void 0:e.labelCursor},resolveForVerb:function(a,t,e){var r=_o(e.settings.nodeLabelEvents,t);return r===!1?null:r==="extend"?{kind:"node",key:a.key}:a}},edgeLabel:{parent:"edge",eventSuffix:"EdgeLabel",payloadKey:"edge",isEnabled:function(a){return So(a.settings.edgeLabelEvents)},writesPickingThisFrame:function(a){return To(a.settings.edgeLabelEvents)},setHover:function(a,t,e){return a.setEdgeState(t,{isLabelHovered:e})},getCursor:function(a,t){var e;return(e=a.edgeDataCache[t])===null||e===void 0?void 0:e.labelCursor},resolveForVerb:function(a,t,e){var r=_o(e.settings.edgeLabelEvents,t);return r===!1?null:r==="extend"?{kind:"edge",key:a.key}:a}}},rt=["node","edge","nodeLabel","edgeLabel"];function Ku(){return{lookup:[null],idsByKind:{node:new Map,edge:new Map,nodeLabel:new Map,edgeLabel:new Map},nextId:1}}function at(n,a,t){var e;return(e=n.idsByKind[a].get(t))!==null&&e!==void 0?e:0}function Qa(n,a){var t=M(rt),e;try{for(t.s();!(e=t.n()).done;){var r=e.value;if(r===a||ue[r].parent===a){var i=M(n.idsByKind[r].values()),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;n.lookup[s]=null}}catch(h){i.e(h)}finally{i.f()}n.idsByKind[r]=new Map}}}catch(h){t.e(h)}finally{t.f()}var l=1,d=M(rt),u;try{for(d.s();!(u=d.n()).done;){var c=u.value;if(c===a)break;l+=n.idsByKind[c].size}}catch(h){d.e(h)}finally{d.f()}n.nextId=l}function Eo(n,a,t){var e=n.nextId++;return n.idsByKind[a].set(t,e),n.lookup[e]={kind:a,key:t},e}function Yu(n,a){var t=M(rt),e;try{for(t.s();!(e=t.n()).done;){var r=e.value;if(ue[r].parent!==null){var i=M(n.idsByKind[r].values()),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;n.lookup[s]=null}}catch(_){i.e(_)}finally{i.f()}n.idsByKind[r]=new Map}}}catch(_){t.e(_)}finally{t.f()}n.nextId=1;var l=M(rt),d;try{for(l.s();!(d=l.n()).done;){var u=d.value;if(ue[u].parent===null){var c=M(n.idsByKind[u].values()),h;try{for(c.s();!(h=c.n()).done;){var v=h.value;v>=n.nextId&&(n.nextId=v+1)}}catch(_){c.e(_)}finally{c.f()}}}}catch(_){l.e(_)}finally{l.f()}var p=M(rt),b;try{for(p.s();!(b=p.n()).done;){var m=b.value,f=ue[m];if(!(f.parent===null||!f.isEnabled(a))){var g=M(n.idsByKind[f.parent].keys()),y;try{for(g.s();!(y=g.n()).done;){var x=y.value;n.idsByKind[m].set(x,n.nextId),n.lookup[n.nextId]={kind:m,key:x},n.nextId++}}catch(_){g.e(_)}finally{g.f()}}}}catch(_){p.e(_)}finally{p.f()}}function Zu(n,a){var t=M(rt),e;try{for(t.s();!(e=t.n()).done;){var r=e.value,i=n[r],o=a[r];if(i!==o){if(i.size!==o.size)return!1;var s=M(i),l;try{for(s.s();!(l=s.n()).done;){var d=Q(l.value,2),u=d[0],c=d[1];if(o.get(u)!==c)return!1}}catch(h){s.e(h)}finally{s.f()}}}}catch(h){t.e(h)}finally{t.f()}return!0}function Ao(n,a,t){ue[a.kind].setHover(n,a.key,t)}function Qu(n,a){return ue[a.kind].getCursor(n,a.key)}function Qt(n,a){return"".concat(a).concat(ue[n].eventSuffix)}function Jt(n,a){return O(O({},a),{},T({},ue[n.kind].payloadKey,n.key))}function Ju(n,a,t){var e=ue[a.kind].resolveForVerb;return e?e(a,t,n):a}function ec(n,a){var t=ue[a.kind].isHitValid;return t?t(n,a.key):!0}function Ja(n){return rt.filter(function(a){return a===n||ue[a].parent===n})}function zo(n,a,t){return a&&(a=Ju(n,a,t)),a&&!ec(n,a)&&(a=null),a}function er(n,a,t){var e=t==="wheel"?n.stateManager.hovered:n.getHitAtPosition(a);return zo(n,e,t)}function tc(n,a){return!n||!a?n===a:n.kind===a.kind&&n.key===a.key}function Mo(n,a,t){var e={event:t,preventSigmaDefault:function(){return t.preventSigmaDefault()}},r=n.dragManager.session,i=r?{kind:"node",key:r.node}:zo(n,a,"enter"),o=n.stateManager,s=o.hovered;tc(s,i)||(s&&(Ao(n,s,!1),n.emit(Qt(s.kind,"leave"),Jt(s,e))),o.setHovered(i),i&&(Ao(n,i,!0),n.emit(Qt(i.kind,"enter"),Jt(i,e))),n.updateContainerCursor())}function nc(n,a,t,e){e.handleResize=function(){return n.scheduleRefresh()},window.addEventListener("resize",e.handleResize),e.handleMove=function(i){n.hoverResolver.pointerMoved(tt(i))},e.handleMoveBody=function(i){var o=tt(i),s=n.dragManager;if(s.pendingNode&&!s.session){var l=n.nodeStyleAnalysis,d=l.xAttribute,u=l.yAttribute,c=n.settings;s.start(s.pendingNode,o,c.getDraggedNodes,d||"x",u||"y"),s.pendingNode=null}s.session&&(s.applyMove(o,n.settings.dragPositionToAttributes),n.emit("nodeDrag",{node:s.session.node,allDraggedNodes:s.session.allNodes,event:o}),o.preventSigmaDefault()),n.emit("moveBody",{event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}})},e.handleLeave=function(i){var o=tt(i),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}};n.hoverResolver.pointerLeft(),Mo(n,null,o),n.emit("leaveStage",s)},e.handleEnter=function(i){var o=tt(i);n.emit("enterStage",{event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}})};var r=function(o){return function(s){var l=tt(s),d={event:l,preventSigmaDefault:function(){return l.preventSigmaDefault()}},u=er(n,l,o);if(u){n.emit(Qt(u.kind,o),Jt(u,d));return}n.emit("".concat(o,"Stage"),d)}};e.handleClick=r("click"),e.handleRightClick=r("rightClick"),e.handleDoubleClick=r("doubleClick"),e.handleWheel=r("wheel"),e.handleDown=function(i){var o=tt(i),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}},l=er(n,o,"down");if(l){l.kind==="node"&&n.settings.enableNodeDrag&&(n.dragManager.pendingNode=l.key),n.emit(Qt(l.kind,"down"),Jt(l,s));return}n.emit("downStage",s)},e.handleUp=function(i){var o=tt(i),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}},l=n.dragManager.end();l&&n.emit("nodeDragEnd",O({node:l.node,allDraggedNodes:l.allNodes},s));var d=er(n,o,"up");if(d){n.emit(Qt(d.kind,"up"),Jt(d,s));return}n.emit("upStage",s)},a.on("mousemove",e.handleMove),a.on("mousemovebody",e.handleMoveBody),a.on("click",e.handleClick),a.on("rightClick",e.handleRightClick),a.on("doubleClick",e.handleDoubleClick),a.on("wheel",e.handleWheel),a.on("mousedown",e.handleDown),a.on("mouseup",e.handleUp),a.on("mouseleave",e.handleLeave),a.on("mouseenter",e.handleEnter),t.on("touchdown",e.handleDown),t.on("touchdown",e.handleMove),t.on("touchup",e.handleUp),t.on("touchmove",e.handleMove),t.on("tap",e.handleClick),t.on("doubletap",e.handleDoubleClick),t.on("touchmove",e.handleMoveBody)}function ac(n,a){var t=n.graph,e=new Set(["x","y","zIndex","type"]);a.eachNodeAttributesUpdatedGraphUpdate=function(r){var i,o=(i=r.hints)===null||i===void 0?void 0:i.attributes,s=!o||o.some(function(l){return e.has(l)});n.refresh({partialGraph:{nodes:t.nodes()},skipIndexation:!s,schedule:!0})},a.eachEdgeAttributesUpdatedGraphUpdate=function(r){var i,o=(i=r.hints)===null||i===void 0?void 0:i.attributes,s=o&&["zIndex","type"].some(function(l){return o?.includes(l)});n.refresh({partialGraph:{edges:t.edges()},skipIndexation:!s,schedule:!0})},a.addNodeGraphUpdate=function(r){n.addNode(r.key),n.refresh({partialGraph:{nodes:[r.key]},skipIndexation:!1,schedule:!0})},a.updateNodeGraphUpdate=function(r){n.refresh({partialGraph:{nodes:[r.key]},skipIndexation:!1,schedule:!0})},a.dropNodeGraphUpdate=function(r){n.removeNode(r.key),n.refresh({schedule:!0})},a.addEdgeGraphUpdate=function(r){var i=r.key;n.edgeGroups.register(i),n.addEdge(i);var o=n.edgeGroups.getSiblings(i),s=M(o),l;try{for(s.s();!(l=s.n()).done;){var d=l.value;n.addEdge(d)}}catch(u){s.e(u)}finally{s.f()}n.refresh({partialGraph:{edges:[i].concat(V(o))},schedule:!0})},a.updateEdgeGraphUpdate=function(r){n.refresh({partialGraph:{edges:[r.key]},skipIndexation:!1,schedule:!0})},a.dropEdgeGraphUpdate=function(r){var i=r.key,o=n.edgeGroups.getSiblings(i);n.edgeGroups.unregister(i),n.removeEdge(i);var s=M(o),l;try{for(s.s();!(l=s.n()).done;){var d=l.value;n.addEdge(d)}}catch(u){s.e(u)}finally{s.f()}n.refresh({schedule:!0})},a.clearEdgesGraphUpdate=function(){n.clearEdgeState(),n.clearEdgeIndices(),n.refresh({schedule:!0})},a.clearGraphUpdate=function(){n.clearEdgeState(),n.clearNodeState(),n.clearEdgeIndices(),n.clearNodeIndices(),n.refresh({schedule:!0})},t.on("nodeAdded",a.addNodeGraphUpdate),t.on("nodeDropped",a.dropNodeGraphUpdate),t.on("nodeAttributesUpdated",a.updateNodeGraphUpdate),t.on("eachNodeAttributesUpdated",a.eachNodeAttributesUpdatedGraphUpdate),t.on("edgeAdded",a.addEdgeGraphUpdate),t.on("edgeDropped",a.dropEdgeGraphUpdate),t.on("edgeAttributesUpdated",a.updateEdgeGraphUpdate),t.on("eachEdgeAttributesUpdated",a.eachEdgeAttributesUpdatedGraphUpdate),t.on("edgesCleared",a.clearEdgesGraphUpdate),t.on("cleared",a.clearGraphUpdate)}function rc(n,a){n.removeListener("nodeAdded",a.addNodeGraphUpdate),n.removeListener("nodeDropped",a.dropNodeGraphUpdate),n.removeListener("nodeAttributesUpdated",a.updateNodeGraphUpdate),n.removeListener("eachNodeAttributesUpdated",a.eachNodeAttributesUpdatedGraphUpdate),n.removeListener("edgeAdded",a.addEdgeGraphUpdate),n.removeListener("edgeDropped",a.dropEdgeGraphUpdate),n.removeListener("edgeAttributesUpdated",a.updateEdgeGraphUpdate),n.removeListener("eachEdgeAttributesUpdated",a.eachEdgeAttributesUpdatedGraphUpdate),n.removeListener("edgesCleared",a.clearEdgesGraphUpdate),n.removeListener("cleared",a.clearGraphUpdate)}var ic={x:.5,y:.5,angle:0,ratio:1},oc=8,sc=.001;function lc(n){var a=n.coords,t=n.nodeData,e=n.dimensions,r=n.stagePadding,i=n.zoomToSizeRatioFunction,o=n.itemSizesReference,s=n.fitLabels,l=n.nodeLabelBox,d=Object.keys(a);if(!d.length)return n.extent;for(var u=i(1)||1,c=o==="positions",h=e.width,v=e.height,p=n.extent,b=0;b<oc;b++){for(var m=wn(p),f={width:p.x[1]-p.x[0]||1,height:p.y[1]-p.y[0]||1},g=ze(ic,e,f,r),y=Ro(g,m({x:0,y:0}),h,v),x=Ro(g,m({x:1,y:0}),h,v),_=Math.hypot(x.x-y.x,x.y-y.y)||1,S=1/0,D=-1/0,E=1/0,A=-1/0,L=0,P=d.length;L<P;L++){var w=d[L],k=t[w],R=k.size/u*(c?_:1),F=-R,N=R,I=-R,C=R;if(s){var z=l(k,R);z&&(z.minX<F&&(F=z.minX),z.maxX>N&&(N=z.maxX),z.minY<I&&(I=z.minY),z.maxY>C&&(C=z.maxY))}var W=a[w],U=W.x,q=W.y;S=Math.min(S,U+F/_),D=Math.max(D,U+N/_),E=Math.min(E,q-C/_),A=Math.max(A,q-I/_)}var Z={x:[S,D],y:[E,A]},j=Math.max(Z.x[1]-Z.x[0],Z.y[1]-Z.y[0])||1,ie=Math.max(Math.abs(Z.x[0]-p.x[0]),Math.abs(Z.x[1]-p.x[1]),Math.abs(Z.y[0]-p.y[0]),Math.abs(Z.y[1]-p.y[1]));if(p=Z,ie/j<sc)break}return p}function Ro(n,a,t,e){var r=je(n,a);return{x:(1+r.x)*t/2,y:(1-r.y)*e/2}}var dc=typeof navigator<"u"&&/Mac|iP(hone|ad|od)/.test(navigator.platform),uc=1500,cc=`.sigma-gesture-hint {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 1em;
  background: #00000066;
  color: #ffffff;
  font-size: 1em;
  pointer-events: none;
  transition: opacity 0.1s;
}`;function Do(n){var a,t,e=bt("style");e.textContent=n,document.head.appendChild(e);var r=((a=(t=e.sheet)===null||t===void 0?void 0:t.cssRules.length)!==null&&a!==void 0?a:0)>0;return e.remove(),r}var nt=null;function hc(){return nt===null&&(nt=cc,Do("@scope {}")&&(nt=`@scope {
`.concat(nt,`
}`)),Do("@layer sigma-gesture-hint {}")&&(nt=`@layer sigma-gesture-hint {
`.concat(nt,`
}`))),nt}var fc=(function(){function n(a){X(this,n),T(this,"hideTimeout",null),this.styleElement=bt("style"),this.styleElement.textContent=hc(),a.appendChild(this.styleElement),this.element=bt("div",{opacity:"0"},{class:"sigma-gesture-hint"}),a.appendChild(this.element)}return K(n,[{key:"show",value:function(t,e){var r=this,i=t==="touch"?e.sharedGestureTouchMessage:dc?e.sharedGestureAppleWheelMessage:e.sharedGestureWheelMessage;i&&(this.element.textContent=i,this.element.style.opacity="1",typeof this.hideTimeout=="number"&&clearTimeout(this.hideTimeout),this.hideTimeout=window.setTimeout(function(){r.hideTimeout=null,r.element.style.opacity="0"},uc))}},{key:"kill",value:function(){typeof this.hideTimeout=="number"&&clearTimeout(this.hideTimeout),this.styleElement.remove(),this.element.remove()}}])})(),gc=(function(){function n(a){X(this,n),T(this,"readBuffer",null),T(this,"fence",null),T(this,"result",new Uint8Array(4)),T(this,"generation",0),T(this,"readGeneration",0),T(this,"lastEvent",null),T(this,"active",!1),T(this,"dirty",!1),T(this,"rafId",null),T(this,"killed",!1),this.options=a}return K(n,[{key:"pointerMoved",value:function(t){this.lastEvent=t,this.active=!0,this.request()}},{key:"pointerLeft",value:function(){this.active=!1,this.dirty=!1}},{key:"frameRendered",value:function(){this.request()}},{key:"invalidate",value:function(){this.generation++}},{key:"request",value:function(){if(!(this.killed||!this.active||!this.lastEvent)){if(this.fence){this.dirty=!0;return}this.startRead()}}},{key:"startRead",value:function(){var t=this.options,e=t.gl,r=t.getFrameBuffer,i=t.getPixelRatio,o=t.getDownSizingRatio;this.readGeneration=this.generation;var s=this.lastEvent,l=vn(e,s.x,s.y,i(),o()),d=Q(l,2),u=d[0],c=d[1];this.readBuffer||(this.readBuffer=e.createBuffer()),e.bindFramebuffer(e.FRAMEBUFFER,r()),e.bindBuffer(e.PIXEL_PACK_BUFFER,this.readBuffer),e.bufferData(e.PIXEL_PACK_BUFFER,4,e.STREAM_READ),e.readPixels(u,c,1,1,e.RGBA,e.UNSIGNED_BYTE,0),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),e.bindFramebuffer(e.FRAMEBUFFER,null),this.fence=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),e.flush(),this.schedulePoll(s)}},{key:"schedulePoll",value:function(t){var e=this;this.rafId=requestAnimationFrame(function(){e.rafId=null,e.poll(t)})}},{key:"poll",value:function(t){var e=this.options,r=e.gl,i=e.onIndex;if(!(this.killed||!this.fence)){var o=r.clientWaitSync(this.fence,0,0);if(o===r.TIMEOUT_EXPIRED){this.schedulePoll(t);return}if(r.deleteSync(this.fence),this.fence=null,o!==r.WAIT_FAILED&&this.readGeneration===this.generation){r.bindBuffer(r.PIXEL_PACK_BUFFER,this.readBuffer),r.getBufferSubData(r.PIXEL_PACK_BUFFER,0,this.result),r.bindBuffer(r.PIXEL_PACK_BUFFER,null);var s=Q(this.result,4),l=s[0],d=s[1],u=s[2],c=s[3];this.active&&i(mn(l,d,u,c),t)}this.dirty&&(this.dirty=!1,this.active&&this.lastEvent&&this.startRead())}}},{key:"reset",value:function(){this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=null,this.fence=null,this.readBuffer=null,this.dirty=!1}},{key:"kill",value:function(){this.killed=!0,this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=null;var t=this.options.gl;this.fence&&t.deleteSync(this.fence),this.fence=null,this.readBuffer&&t.deleteBuffer(this.readBuffer),this.readBuffer=null}}])})(),wo=(function(){function n(a,t){X(this,n),this.key=a,this.size=t}return K(n,null,[{key:"compare",value:function(t,e){return t.size>e.size?-1:t.size<e.size||t.key>e.key?1:-1}}])})(),Yn=(function(){function n(){X(this,n),T(this,"width",0),T(this,"height",0),T(this,"cellSize",0),T(this,"columns",0),T(this,"rows",0),T(this,"cells",{})}return K(n,[{key:"resizeAndClear",value:function(t,e){this.width=t.width,this.height=t.height,this.cellSize=e,this.columns=Math.ceil(t.width/e),this.rows=Math.ceil(t.height/e),this.cells={}}},{key:"getIndex",value:function(t){var e=Math.floor(t.x/this.cellSize),r=Math.floor(t.y/this.cellSize);return r*this.columns+e}},{key:"add",value:function(t,e,r){var i=new wo(t,e),o=this.getIndex(r),s=this.cells[o];s||(s=[],this.cells[o]=s),s.push(i)}},{key:"organize",value:function(){for(var t in this.cells){var e=this.cells[t];e.sort(wo.compare)}}},{key:"getLabelsToDisplay",value:function(t,e,r){var i=this.cellSize*this.cellSize,o=i/t/t,s=o*e/i,l=Math.ceil(s),d=[];if(r)for(var u=Math.max(0,Math.floor(r.x1/this.cellSize)),c=Math.min(this.columns-1,Math.floor(r.x2/this.cellSize)),h=Math.max(0,Math.floor(r.y1/this.cellSize)),v=Math.min(this.rows-1,Math.floor(r.y2/this.cellSize)),p=h;p<=v;p++)for(var b=u;b<=c;b++){var m=p*this.columns+b,f=this.cells[m];if(f)for(var g=0;g<Math.min(l,f.length);g++)d.push(f[g].key)}else for(var y in this.cells)for(var x=this.cells[y],_=0;_<Math.min(l,x.length);_++)d.push(x[_].key);return d}}])})();function pc(n){var a=n.graph,t=n.hoveredNode,e=n.highlightedNodes,r=n.displayedNodeLabels,i=new Set,o=new Set(e);t&&o.add(t);var s=M(o),l;try{for(s.s();!(l=s.n()).done;){var d=l.value;a.hasNode(d)&&a.forEachEdge(d,function(v){i.add(v)})}}catch(v){s.e(v)}finally{s.f()}var u=M(r),c;try{var h=function(){var p=c.value;if(o.has(p))return 1;a.forEachEdge(p,function(b,m,f,g){var y=f===p?g:f;r.has(y)&&i.add(b)})};for(u.s();!(c=u.n()).done;)h()}catch(v){u.e(v)}finally{u.f()}return Array.from(i)}var St=150,Et=50,vc={both:0,node:1,label:2},mc={over:0,above:1,below:2,auto:3},Lo=12,bc=3,yc=(function(){function n(a){X(this,n),T(this,"labelGrid",new Yn),T(this,"edgeAnchorGrid",new Yn),T(this,"displayedNodeLabels",new Set),T(this,"displayedEdgeLabels",new Set),T(this,"edgeLabelCandidates",[]),T(this,"renderedNodeLabels",new Set),T(this,"labelSizeCache",new Map),T(this,"framePassPoints",new Float32Array(0)),this.internals=a}return K(n,[{key:"resetFrame",value:function(){this.displayedNodeLabels=new Set,this.renderedNodeLabels=new Set,this.labelSizeCache.clear()}},{key:"clearEdgeLabels",value:function(){this.displayedEdgeLabels=new Set}},{key:"resetLabelGrid",value:function(){this.labelGrid=new Yn,this.edgeAnchorGrid=new Yn}},{key:"processWebGLLabels",value:function(t){for(var e,r=this.internals,i=r.labelProgram,o=r.primitives,s=r.nodeDataCache,l=(o==null||(e=o.nodes)===null||e===void 0||(e=e.label)===null||e===void 0||(e=e.font)===null||e===void 0?void 0:e.family)||"sans-serif",d=new Map,u=0,c=t.length;u<c;u++){var h=t[u],v=s[h];if(!(v.visibility==="hidden"||!v.label)){var p=v.labelFont||l,b=d.get(p);b?b.push(v.label):d.set(p,[v.label])}}var m=M(d),f;try{for(m.s();!(f=m.n()).done;){var g=Q(f.value,2),y=g[0],x=g[1],_=kn(y),S=_.family,D=_.weight,E=_.style,A=i.registerFont(S,D,E);i.ensureGlyphsReady(x,A)}}catch(L){m.e(L)}finally{m.f()}}},{key:"measureNodeLabel",value:function(t){var e,r;if(!t.label)return{width:0,height:0,textHeight:0};var i=this.internals,o=i.labelProgram,s=i.primitives,l=(e=t.labelSize)!==null&&e!==void 0?e:14,d=t.labelFont||(s==null||(r=s.nodes)===null||r===void 0||(r=r.label)===null||r===void 0||(r=r.font)===null||r===void 0?void 0:r.family)||"sans-serif",u="".concat(t.label,"|").concat(l,"|").concat(d);if(this.labelSizeCache.has(u))return this.labelSizeCache.get(u);var c=kn(d),h=c.family,v=c.weight,p=c.style,b=o.registerFont(h,v,p),m=o.measureLabel(t.label,l,b);return this.labelSizeCache.set(u,m),m}},{key:"nodeLabelBox",value:function(t,e){var r,i,o,s,l;if(t.visibility==="hidden"||t.labelVisibility==="hidden")return null;var d=this.measureNodeLabel(t),u=d.width,c=d.height,h=d.textHeight;if(!u)return null;var v=(r=(i=this.internals.primitives)===null||i===void 0||(i=i.nodes)===null||i===void 0||(i=i.label)===null||i===void 0?void 0:i.margin)!==null&&r!==void 0?r:Je,p=e+v,b=t.labelBackgroundColor?(o=t.labelBackgroundPadding)!==null&&o!==void 0?o:Un:0,m=u/2,f=c/2,g=m+b,y=f+b,x=h/2,_=0,S=0;switch((s=t.labelPosition)!==null&&s!==void 0?s:"right"){case"left":_=-(p+m);break;case"above":S=-(p+x);break;case"below":S=p+x;break;case"over":break;default:_=p+m}var D=(l=t.labelAngle)!==null&&l!==void 0?l:0,E=pn({x:_,y:S},D),A=E.x,L=E.y,P=Math.abs(Math.cos(D)),w=Math.abs(Math.sin(D)),k=P*g+w*y,R=w*g+P*y;return{minX:A-k,maxX:A+k,minY:L-R,maxY:L+R}}},{key:"computeDisplayedNodeLabels",value:function(){var t=this.internals.getCameraState(),e=this.internals.getDimensions(),r=e.width,i=e.height,o=this.internals.viewportToFramedGraph({x:-St,y:-Et}),s=this.internals.viewportToFramedGraph({x:r+St,y:-Et}),l=this.internals.viewportToFramedGraph({x:-St,y:i+Et}),d=this.internals.viewportToFramedGraph({x:r+St,y:i+Et}),u=Math.min(o.x,s.x,l.x,d.x),c=Math.max(o.x,s.x,l.x,d.x),h=Math.min(o.y,s.y,l.y,d.y),v=Math.max(o.y,s.y,l.y,d.y),p=ze({x:.5,y:.5,ratio:1,angle:0},{width:r,height:i},this.internals.getGraphDimensions(),this.internals.getStagePadding()),b=function(z){var W=je(p,z);return{x:(1+W.x)*r/2,y:(1-W.y)*i/2}},m=b({x:u,y:h}),f=b({x:c,y:h}),g=b({x:u,y:v}),y=b({x:c,y:v}),x={x1:Math.min(m.x,f.x,g.x,y.x),y1:Math.min(m.y,f.y,g.y,y.y),x2:Math.max(m.x,f.x,g.x,y.x),y2:Math.max(m.y,f.y,g.y,y.y)},_=this.internals,S=_.settings,D=_.nodeDataCache,E=_.nodesWithForcedLabels,A=this.labelGrid.getLabelsToDisplay(t.ratio,S.labelDensity,x);Da(A,E);for(var L=0,P=A.length;L<P;L++){var w=A[L],k=D[w];if(!this.displayedNodeLabels.has(w)&&!(k.visibility==="hidden"||k.labelVisibility==="hidden")&&k.label&&!(k.x<u||k.x>c||k.y<h||k.y>v)){var R=this.internals.framedGraphToViewport(k),F=R.x,N=R.y,I=this.internals.scaleSize(k.size);!Oe(k)&&I<S.labelRenderedSizeThreshold||F<-St-I||F>r+St+I||N<-Et-I||N>i+Et+I||this.displayedNodeLabels.add(w)}}}},{key:"buildFramePassPoints",value:function(){var t=this.internals,e=t.nodeDataCache,r=t.nodeDataTexture;if(!r)return{data:this.framePassPoints,count:0};var i=this.displayedNodeLabels.size*3;this.framePassPoints.length<i&&(this.framePassPoints=new Float32Array(i));var o=this.framePassPoints,s=0,l=M(this.displayedNodeLabels),d;try{for(l.s();!(d=l.n()).done;){var u,c,h=d.value,v=e[h];if(v){var p=r.getIndex(h);p<0||(o[s*3]=p,o[s*3+1]=(u=Qe[v.labelPosition||Ge.labelPosition])!==null&&u!==void 0?u:0,o[s*3+2]=(c=v.labelAngle)!==null&&c!==void 0?c:0,s++)}}}catch(b){l.e(b)}finally{l.f()}return{data:o,count:s}}},{key:"renderWebGLLabels",value:function(t,e){var r,i,o,s=this.internals,l=s.nodeDataCache,d=s.labelProgram,u=s.primitives,c=s.nodeDataTexture,h=[],v=M(this.displayedNodeLabels),p;try{for(v.s();!(p=v.n()).done;){var b=p.value;if(!this.renderedNodeLabels.has(b)){var m=l[b];e&&m.labelDepth!==e||(this.renderedNodeLabels.add(b),h.push(b))}}}catch(be){v.e(be)}finally{v.f()}for(var f=0,g=0,y=h.length;g<y;g++){var x=l[h[g]];f+=x.label.length}d.reallocate(f);for(var _=14,S=(r=u==null||(i=u.nodes)===null||i===void 0||(i=i.label)===null||i===void 0?void 0:i.margin)!==null&&r!==void 0?r:Je,D=Ge.labelPosition,E=(u==null||(o=u.nodes)===null||o===void 0||(o=o.label)===null||o===void 0||(o=o.font)===null||o===void 0?void 0:o.family)||"sans-serif",A=new Map,L=0,P=0,w=h.length;P<w;P++){var k,R,F,N,I=h[P],C=l[I],z=C.labelFont||E,W=A.get(z);if(W===void 0){var U=kn(z),q=U.family,Z=U.weight,j=U.style;W=d.registerFont(q,Z,j),A.set(z,W)}var ie={text:C.label,x:C.x,y:C.y,size:(k=C.labelSize)!==null&&k!==void 0?k:_,color:C.labelColor,nodeSize:C.size,margin:S,position:(R=C.labelPosition)!==null&&R!==void 0?R:D,hidden:!1,forceLabel:Oe(C),type:"default",zIndex:(F=C.zIndex)!==null&&F!==void 0?F:0,parentType:"node",parentKey:I,fontKey:W,labelAngle:(N=C.labelAngle)!==null&&N!==void 0?N:0,nodeIndex:c.getIndex(I)},he=d.processLabel(I,L,ie);L+=he}d.invalidateBuffers(),d.render(t)}},{key:"renderBackdrops",value:function(t,e){var r=this.internals,i=r.backdropProgram,o=r.nodeDataCache,s=r.nodesWithBackdrop,l=r.attachmentManager,d=r.pixelRatio,u=r.nodeDataTexture,c=[],h=M(s),v;try{for(h.s();!(v=h.n()).done;){var p,b=v.value,m=o[b];if(!(!m||m.visibility==="hidden")&&!(e&&m.depth!==e)){var f=(p=u?.getIndex(b))!==null&&p!==void 0?p:-1;f<0||c.push({key:b,nodeIndex:f})}}}catch(Ve){h.e(Ve)}finally{h.f()}if(c.length!==0){i.reallocate(c.length);for(var g=0;g<c.length;g++){var y,x,_,S,D,E,A,L,P=c[g],w=P.key,k=P.nodeIndex,R=o[w],F=this.displayedNodeLabels.has(w),N=F?this.measureNodeLabel(R):{width:0,height:0,textHeight:0},I=N.textHeight,C=N.width,z=N.height,W=0,U=0;if(F&&R.labelAttachment&&l){var q=l.getEntry(w,R.labelAttachment);if(q){var Z=R.labelAttachmentPlacement||"below";if(Z==="below"||Z==="above"){var j=q.height/d;z+=j+He,C=Math.max(C,q.width/d),U=Z==="below"?(j+He)/2:-(j+He)/2}else{var ie=q.width/d;C+=ie+He,z=Math.max(z,q.height/d),W=Z==="right"?(ie+He)/2:-(ie+He)/2}}}var he=R.backdropColor?Me(R.backdropColor):[255,255,255,255],be=R.backdropShadowColor?Me(R.backdropShadowColor):[0,0,0,128],Se=he.map(function(Ve){return Ve/255}),Ct=be.map(function(Ve){return Ve/255}),tn=(y=R.backdropShadowBlur)!==null&&y!==void 0?y:12,ot=(x=R.backdropPadding)!==null&&x!==void 0?x:6,ss=R.backdropBorderColor?Me(R.backdropBorderColor):[0,0,0,0],ls=ss.map(function(Ve){return Ve/255}),ds=(_=R.backdropBorderWidth)!==null&&_!==void 0?_:0,us=(S=R.backdropCornerRadius)!==null&&S!==void 0?S:0,dr=(D=R.backdropLabelPadding)!==null&&D!==void 0?D:-1,cs=dr<0?ot:dr,hs=(E=vc[(A=R.backdropArea)!==null&&A!==void 0?A:"both"])!==null&&E!==void 0?E:0,fs={key:w,nodeIndex:k,label:R.label,labelWidth:C,labelHeight:z,textHeight:I,type:"default",position:R.labelPosition||Ge.labelPosition,labelAngle:(L=R.labelAngle)!==null&&L!==void 0?L:0,backdropColor:Se,backdropShadowColor:Ct,backdropShadowBlur:tn,backdropPadding:ot,backdropBorderColor:ls,backdropBorderWidth:ds,backdropCornerRadius:us,backdropLabelPadding:cs,backdropArea:hs,labelBoxOffset:[W,U]};i.processBackdrop(g,fs)}i.invalidateBuffers(),i.render(t)}}},{key:"renderLabelBackgrounds",value:function(t,e){var r=this.internals,i=r.labelBackgroundProgram,o=r.nodeDataCache,s=r.nodeDataTexture,l=ue.nodeLabel.writesPickingThisFrame(this.internals),d=[],u=M(this.displayedNodeLabels),c;try{for(u.s();!(c=u.n()).done;){var h=c.value,v=o[h];!v||v.visibility==="hidden"||e&&v.labelDepth!==e||!l&&!v.labelBackgroundColor||d.push(h)}}catch(k){u.e(k)}finally{u.f()}if(d.length!==0){i.reallocate(d.length);for(var p=0;p<d.length;p++){var b,m,f,g,y=d[p],x=o[y],_=(b=s?.getIndex(y))!==null&&b!==void 0?b:-1;if(!(_<0)){var S=this.measureNodeLabel(x),D=S.width,E=S.height,A=S.textHeight,L=at(this.internals.pickingState,"nodeLabel",y)||at(this.internals.pickingState,"node",y),P=x.labelBackgroundColor?ge(x.labelBackgroundColor):ge("transparent"),w={nodeIndex:_,id:Xe(L),color:P,labelWidth:D,labelHeight:E,textHeight:A,positionMode:(m=Qe[x.labelPosition||Ge.labelPosition])!==null&&m!==void 0?m:0,labelAngle:(f=x.labelAngle)!==null&&f!==void 0?f:0,padding:(g=x.labelBackgroundPadding)!==null&&g!==void 0?g:Un};i.processLabelBackground(p,w)}}i.invalidateBuffers(),i.render(t)}}},{key:"cacheAttachments",value:function(t){var e=this.internals,r=e.attachmentManager,i=e.pixelRatio,o=e.nodeDataCache,s=e.nodesWithBackdrop,l=e.graph;if(r){var d=M(s),u;try{for(d.s();!(u=d.n()).done;){var c=u.value;if(this.displayedNodeLabels.has(c)){var h=o[c];if(!(!h||h.visibility==="hidden")&&!(t&&h.depth!==t)&&h.labelAttachment){var v=l.getNodeAttributes(c),p=this.measureNodeLabel(h),b=p.width,m=p.height,f={node:c,attributes:v,pixelRatio:i,labelWidth:b,labelHeight:m};r.renderAttachment(c,h.labelAttachment,f)}}}}catch(g){d.e(g)}finally{d.f()}r.regenerateAtlas()}}},{key:"renderAttachments",value:function(t,e){var r=this.internals,i=r.attachmentManager,o=r.attachmentProgram,s=r.nodeDataCache,l=r.nodesWithBackdrop,d=r.pixelRatio,u=r.nodeDataTexture;if(!(!i||!o)){var c=0;o.reallocateAttachments(l.size);var h=M(l),v;try{for(h.s();!(v=h.n()).done;){var p,b,m,f,g=v.value;if(this.displayedNodeLabels.has(g)){var y=s[g];if(!(!y||y.visibility==="hidden")&&!(e&&y.labelDepth!==e)&&y.labelAttachment){var x=i.getEntry(g,y.labelAttachment);if(x){var _=(p=u?.getIndex(g))!==null&&p!==void 0?p:-1;if(!(_<0)){var S=this.measureNodeLabel(y),D=S.width,E=S.height,A=S.textHeight,L=(b=zi[y.labelAttachmentPlacement||"below"])!==null&&b!==void 0?b:0;o.processAttachment(c,{nodeIndex:_,atlasX:x.x,atlasY:x.y,atlasW:x.width,atlasH:x.height,attachWidth:x.width/d,attachHeight:x.height/d,positionMode:(m=Qe[y.labelPosition||Ge.labelPosition])!==null&&m!==void 0?m:0,attachmentPlacement:L,labelWidth:D,labelHeight:E,textHeight:A,labelAngle:(f=y.labelAngle)!==null&&f!==void 0?f:0}),c++}}}}}}catch(P){h.e(P)}finally{h.f()}c!==0&&(o.reallocateAttachments(c),i.bindTexture(Xt),o.invalidateBuffers(),o.render(t))}}},{key:"computeDisplayedEdgeLabels",value:function(){var t=this.internals,e=t.graph,r=t.stateManager,i=t.settings,o=t.edgesWithForcedLabels,s=r.getHighlightedNodes(),l=i.edgeLabelAnchors==="allNodes"?new Set(this.edgeAnchorGrid.getLabelsToDisplay(this.internals.getCameraState().ratio,i.labelDensity)):this.displayedNodeLabels,d=r.hovered,u=pc({graph:e,hoveredNode:d?.kind==="node"?d.key:null,displayedNodeLabels:l,highlightedNodes:s});Da(u,o),this.edgeLabelCandidates=u,this.displayedEdgeLabels=new Set}},{key:"filterEdgeLabelsForDepth",value:function(t){for(var e=this.internals,r=e.graph,i=e.nodeDataCache,o=e.edgeDataCache,s=[],l=new Set,d=0,u=this.edgeLabelCandidates.length;d<u;d++){var c=this.edgeLabelCandidates[d];if(!l.has(c)){l.add(c);var h=r.extremities(c),v=i[h[0]],p=i[h[1]],b=o[c];!b||!v||!p||b.visibility==="hidden"||b.labelVisibility==="hidden"||v.visibility==="hidden"||p.visibility==="hidden"||t&&b.labelDepth!==t||b.label&&s.push(c)}}return s}},{key:"renderEdgeLabels",value:function(t,e){var r,i,o=this.internals,s=o.graph,l=o.nodeDataCache,d=o.edgeDataCache,u=o.primitives,c=o.edgeLabelProgram,h=o.nodeDataTexture,v=o.edgeDataTexture,p=this.filterEdgeLabelsForDepth(e),b=0,m=M(p),f;try{for(m.s();!(f=m.n()).done;){var g=f.value;b+=d[g].label.length}}catch(q){m.e(q)}finally{m.f()}c.reallocate(b);var y=(r=u==null||(i=u.edges)===null||i===void 0||(i=i.label)===null||i===void 0?void 0:i.margin)!==null&&r!==void 0?r:5,x="over",_=0,S=M(p),D;try{for(S.s();!(D=S.n()).done;){var E,A,L=D.value,P=s.extremities(L),w=P[0],k=P[1],R=l[w],F=l[k],N=d[L],I=h.getIndex(w),C=h.getIndex(k),z=v.getIndex(L),W={text:N.label,x:(R.x+F.x)/2,y:(R.y+F.y)/2,size:Lo,color:N.labelColor,nodeSize:0,nodeIndex:-1,margin:y,position:(E=N.labelPosition)!==null&&E!==void 0?E:x,hidden:!1,forceLabel:Oe(N),type:"default",zIndex:(A=N.zIndex)!==null&&A!==void 0?A:0,parentType:"edge",parentKey:L,fontKey:"",labelAngle:0,sourceX:R.x,sourceY:R.y,targetX:F.x,targetY:F.y,sourceSize:R.size,targetSize:F.size,sourceShape:R.shape||"circle",targetShape:F.shape||"circle",edgeSize:N.size,offset:0,edgeAttributes:N,sourceNodeIndex:I,targetNodeIndex:C,edgeIndex:z},U=c.processEdgeLabel(L,_,W);_+=U,this.displayedEdgeLabels.add(L)}}catch(q){S.e(q)}finally{S.f()}c.invalidateBuffers(),c.render(t)}},{key:"renderEdgeLabelBackgrounds",value:function(t,e){var r,i,o=this.internals,s=o.edgeLabelBackgroundProgram,l=o.edgeLabelProgram,d=o.edgeDataCache,u=o.primitives,c=o.edgeDataTexture;if(c){var h=ue.edgeLabel.writesPickingThisFrame(this.internals),v=(r=u==null||(i=u.edges)===null||i===void 0||(i=i.label)===null||i===void 0?void 0:i.margin)!==null&&r!==void 0?r:5,p="over",b=this.filterEdgeLabelsForDepth(e),m=[],f=M(b),g;try{for(f.s();!(g=f.n()).done;){var y=g.value;!h&&!d[y].labelBackgroundColor||m.push(y)}}catch(I){f.e(I)}finally{f.f()}if(m.length!==0){s.reallocate(m.length);for(var x=0;x<m.length;x++){var _,S,D,E=m[x],A=d[E],L=A.label,P=l.measureLabelAtlasWidth(L),w=(_=A.labelPosition)!==null&&_!==void 0?_:p,k=typeof w=="string"&&(S=mc[w])!==null&&S!==void 0?S:0,R=at(this.internals.pickingState,"edgeLabel",E)||at(this.internals.pickingState,"edge",E),F=A.labelBackgroundColor?ge(A.labelBackgroundColor):ge("transparent"),N={edgeIndex:c.getIndex(E),baseFontSize:Lo,totalTextWidth:P,positionMode:k,margin:v,padding:(D=A.labelBackgroundPadding)!==null&&D!==void 0?D:bc,color:F,id:Xe(R),edgeAttributes:A};s.processEdgeLabelBackground(x,E,N)}s.invalidateBuffers(),s.render(t)}}}}])})(),xc=(function(){function n(a,t,e,r){X(this,n),T(this,"nodeStates",new Map),T(this,"edgeStates",new Map),T(this,"hovered",null),T(this,"dirtyNodes",new Set),T(this,"dirtyEdges",new Set),T(this,"graphStateChanged",!1),T(this,"graphStateFlagsDirty",!1),this.scheduleRefresh=a,this.customNodeStateDefaults=t,this.customEdgeStateDefaults=e,this.customGraphStateDefaults=r,this.graphState=xa(r)}return K(n,[{key:"getNodeState",value:function(t){var e=this.nodeStates.get(t);return e||(e=Jr(this.customNodeStateDefaults),this.nodeStates.set(t,e)),e}},{key:"getEdgeState",value:function(t){var e=this.edgeStates.get(t);return e||(e=ei(this.customEdgeStateDefaults),this.edgeStates.set(t,e)),e}},{key:"getGraphState",value:function(){return this.flushGraphStateFlags(),this.graphState}},{key:"getHighlightedNodes",value:function(){var t=new Set,e=M(this.nodeStates),r;try{for(e.s();!(r=e.n()).done;){var i=Q(r.value,2),o=i[0],s=i[1];s.isHighlighted&&t.add(o)}}catch(l){e.e(l)}finally{e.f()}return t}},{key:"setNodeState",value:function(t,e){var r=this.getNodeState(t);if(mt(r,e)){var i=O(O({},r),e);this.nodeStates.set(t,i),this.dirtyNodes.add(t),this.updateHoveredNodeTracking(t,r,i),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}}},{key:"setEdgeState",value:function(t,e){var r=this.getEdgeState(t);if(mt(r,e)){var i=O(O({},r),e);this.edgeStates.set(t,i),this.dirtyEdges.add(t),this.updateHoveredEdgeTracking(t,r,i),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}}},{key:"setGraphState",value:function(t){if(mt(this.graphState,t)){var e=O(O({},this.graphState),t);e.isIdle=!e.isPanning&&!e.isZooming&&!e.isDragging,this.graphState=e,this.graphStateChanged=!0,this.scheduleRefresh()}}},{key:"setNodesState",value:function(t,e){var r=!1,i=M(t),o;try{for(i.s();!(o=i.n()).done;){var s=o.value,l=this.getNodeState(s);if(mt(l,e)){var d=O(O({},l),e);this.nodeStates.set(s,d),this.dirtyNodes.add(s),this.updateHoveredNodeTracking(s,l,d),r=!0}}}catch(u){i.e(u)}finally{i.f()}r&&(this.graphStateFlagsDirty=!0,this.scheduleRefresh())}},{key:"setEdgesState",value:function(t,e){var r=!1,i=M(t),o;try{for(i.s();!(o=i.n()).done;){var s=o.value,l=this.getEdgeState(s);if(mt(l,e)){var d=O(O({},l),e);this.edgeStates.set(s,d),this.dirtyEdges.add(s),this.updateHoveredEdgeTracking(s,l,d),r=!0}}}catch(u){i.e(u)}finally{i.f()}r&&(this.graphStateFlagsDirty=!0,this.scheduleRefresh())}},{key:"removeNode",value:function(t){this.nodeStates.delete(t),this.dirtyNodes.delete(t),this.clearHoveredFor("node",t)}},{key:"removeEdge",value:function(t){this.edgeStates.delete(t),this.dirtyEdges.delete(t),this.clearHoveredFor("edge",t)}},{key:"pruneNodes",value:function(t){var e=M(this.nodeStates.keys()),r;try{for(e.s();!(r=e.n()).done;){var i=r.value;t(i)||this.removeNode(i)}}catch(o){e.e(o)}finally{e.f()}}},{key:"pruneEdges",value:function(t){var e=M(this.edgeStates.keys()),r;try{for(e.s();!(r=e.n()).done;){var i=r.value;t(i)||this.removeEdge(i)}}catch(o){e.e(o)}finally{e.f()}}},{key:"clearNodes",value:function(){this.nodeStates.clear(),this.dirtyNodes.clear(),this.clearHoveredForKinds(Ja("node"))}},{key:"clearEdges",value:function(){this.edgeStates.clear(),this.dirtyEdges.clear(),this.clearHoveredForKinds(Ja("edge"))}},{key:"resetGraphState",value:function(){this.graphState=xa(this.customGraphStateDefaults),this.graphStateChanged=!1,this.graphStateFlagsDirty=!1}},{key:"clearDirtyTracking",value:function(){this.dirtyNodes.clear(),this.dirtyEdges.clear(),this.graphStateChanged=!1}},{key:"setHovered",value:function(t){this.hovered=t}},{key:"clearHoveredFor",value:function(t,e){this.hovered&&this.hovered.key===e&&Ja(t).includes(this.hovered.kind)&&(this.hovered=null)}},{key:"clearHoveredForKinds",value:function(t){this.hovered&&t.includes(this.hovered.kind)&&(this.hovered=null)}},{key:"updateGraphStateFromNodes",value:function(){var t,e=!1,r=!1,i=!1,o=M(this.nodeStates),s;try{for(o.s();!(s=o.n()).done;){var l=Q(s.value,2),d=l[1];if(d.isHovered&&(e=!0),d.isHighlighted&&(r=!0),d.isDragged&&(i=!0),e&&r&&i)break}}catch(c){o.e(c)}finally{o.f()}!e&&((t=this.hovered)===null||t===void 0?void 0:t.kind)==="edge"&&(e=!0);var u=!this.graphState.isPanning&&!this.graphState.isZooming&&!i;(this.graphState.hasHovered!==e||this.graphState.hasHighlighted!==r||this.graphState.isDragging!==i||this.graphState.isIdle!==u)&&(this.graphStateChanged=!0),this.graphState=O(O({},this.graphState),{},{hasHovered:e,hasHighlighted:r,isDragging:i,isIdle:u})}},{key:"updateGraphStateFromEdges",value:function(){var t,e=((t=this.hovered)===null||t===void 0?void 0:t.kind)==="node";if(!e){var r=M(this.edgeStates),i;try{for(r.s();!(i=r.n()).done;){var o=Q(i.value,2),s=o[1];if(s.isHovered){e=!0;break}}}catch(l){r.e(l)}finally{r.f()}}this.graphState.hasHovered!==e&&(this.graphStateChanged=!0),this.graphState=O(O({},this.graphState),{},{hasHovered:e})}},{key:"flushGraphStateFlags",value:function(){this.graphStateFlagsDirty&&(this.updateGraphStateFromNodes(),this.updateGraphStateFromEdges(),this.graphStateFlagsDirty=!1)}},{key:"updateHoveredNodeTracking",value:function(t,e,r){var i;if(e.isHovered!==r.isHovered)if(r.isHovered){var o;if(((o=this.hovered)===null||o===void 0?void 0:o.kind)==="node"&&this.hovered.key!==t){var s=this.hovered.key,l=this.getNodeState(s);this.nodeStates.set(s,O(O({},l),{},{isHovered:!1})),this.dirtyNodes.add(s)}this.hovered={kind:"node",key:t}}else((i=this.hovered)===null||i===void 0?void 0:i.kind)==="node"&&this.hovered.key===t&&(this.hovered=null)}},{key:"updateHoveredEdgeTracking",value:function(t,e,r){var i;if(e.isHovered!==r.isHovered)if(r.isHovered){var o;if(((o=this.hovered)===null||o===void 0?void 0:o.kind)==="edge"&&this.hovered.key!==t){var s=this.hovered.key,l=this.getEdgeState(s);this.edgeStates.set(s,O(O({},l),{},{isHovered:!1})),this.dirtyEdges.add(s)}this.hovered={kind:"edge",key:t}}else((i=this.hovered)===null||i===void 0?void 0:i.kind)==="edge"&&this.hovered.key===t&&(this.hovered=null)}}])})(),Co=1,ko=2,Po=3,Fo=4,_c=(function(n){function a(t,e){var r,i,o,s,l,d=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};X(this,a),l=ne(this,a),T(l,"nodeReducer",null),T(l,"edgeReducer",null),T(l,"stageCanvas",null),T(l,"mouseLayer",null),T(l,"gestureHint",null),T(l,"extraElements",{}),T(l,"webGLContext",null),T(l,"pickingFrameBuffer",null),T(l,"pickingTexture",null),T(l,"pickingDepthBuffer",null),T(l,"activeListeners",{}),T(l,"nodeVariableEntries",[]),T(l,"edgeVariableEntries",[]),T(l,"edgePathsByName",new Map),T(l,"nodeProgramIndex",{}),T(l,"edgeProgramIndex",{}),T(l,"edgeTextureIndexCache",{}),T(l,"nodeGraphCoords",{}),T(l,"nodeExtent",{x:[0,1],y:[0,1]}),T(l,"matrix",fe()),T(l,"invMatrix",fe()),T(l,"correctionRatio",1),T(l,"frameId",0),T(l,"customBBox",null),T(l,"gpuTimerExt",void 0),T(l,"activeGpuTimerQuery",null),T(l,"pendingGpuTimerQueries",[]),T(l,"normalizationFunction",wn({x:[0,1],y:[0,1]})),T(l,"graphToViewportRatio",1),T(l,"pickingState",Ku()),T(l,"prevNodeVisibilities",{}),T(l,"width",0),T(l,"height",0),T(l,"autoRescaleFrozen",!1),T(l,"stylesDeclaration",null),T(l,"resolvedStageStyle",{}),T(l,"renderFrame",null),T(l,"contextLost",!1),T(l,"pendingProcess","full"),T(l,"needToRefreshState",!1),T(l,"checkEdgesEventsFrame",null),T(l,"edgeStyleAnalysis",{dependency:"static",xAttribute:null,yAttribute:null}),T(l,"depthLayers",V(xn)),T(l,"customLayerPrograms",new Map),T(l,"nodeShapeSlug",null),T(l,"sdfAtlas",null),T(l,"depthRanges",{nodes:{},edges:{}}),T(l,"nodeBaseDepth",{}),T(l,"edgeBaseDepth",{});var u=d.primitives,c=d.styles,h=d.settings,v=h===void 0?{}:h,p=d.nodeReducer,b=d.edgeReducer,m=d.customNodeState,f=d.customEdgeState,g=d.customGraphState;l.stateManager=new xc(function(){return l.scheduleStateRefresh()},m,f,g);var y=u??ii;l.stylesDeclaration=c?{nodes:(r=c.nodes)!==null&&r!==void 0?r:Wt.nodes,edges:(i=c.edges)!==null&&i!==void 0?i:Wt.edges,stage:c.stage}:Wt,l.nodeReducer=p??null,l.edgeReducer=b??null;var x=_a(l.stylesDeclaration.nodes);l.nodeReducer&&(x.dependency="graph-state"),l.edgeStyleAnalysis=_a(l.stylesDeclaration.edges),l.edgeReducer&&(l.edgeStyleAnalysis.dependency="graph-state"),l.stylesDeclaration.stage&&(l.resolvedStageStyle=Ra(l.stylesDeclaration.stage,l.stateManager.graphState));var _=hi(v);if(Cn(_),_.enableNodeDrag){var S=x.xAttribute,D=x.yAttribute;if((!S||!D)&&!_.dragPositionToAttributes)throw new Error('Sigma: `enableNodeDrag` is true but position attribute names could not be inferred from styles. Either use attribute bindings for x/y in your node styles (e.g. `x: { attribute: "x" }`), or provide a `dragPositionToAttributes` setting.')}if(ci(t),!(e instanceof HTMLElement))throw new Error("Sigma: container should be an html element.");l.container=e,l.edgeGroups=new Xu(t,function(C,z){for(var W=0;W<C.length;W++){var U=l.stateManager.getEdgeState(C[W]);U.parallelIndex=W,U.parallelCount=z}});var E=new ju(t,l.viewportToGraph.bind(l),l.setNodesState.bind(l),function(C,z){return l.emit(C,z)});if(l.depthLayers=(o=y.depthLayers)!==null&&o!==void 0?o:V(xn),!(c!=null&&c.nodes)&&!bn.every(function(C){return l.depthLayers.includes(C)}))throw new Error("Sigma: depthLayers must include ".concat(bn.join(", ")," for the built-in node styles."));if(!(c!=null&&c.edges)&&!yn.every(function(C){return l.depthLayers.includes(C)}))throw new Error("Sigma: depthLayers must include ".concat(yn.join(", ")," for the built-in edge styles."));l.itemBuckets={nodes:new Ka(l.depthLayers),edges:new Ka(l.depthLayers)},l.initWebGLContext(),l.mouseLayer=bt("div",{position:"absolute",touchAction:"none",userSelect:"none"},{class:"sigma-mouse"}),l.container.appendChild(l.mouseLayer),l.resolvedStageStyle.background&&(l.container.style.backgroundColor=l.resolvedStageStyle.background),l.resolvedStageStyle.cursor&&(l.container.style.cursor=l.resolvedStageStyle.cursor);var A=new vo(l.webGLContext),L=new Ya(l.webGLContext,{channels:1}),P=new mo(l.webGLContext),w=new Ya(l.webGLContext,{channels:4}),k=l.webGLContext,R=new gc({gl:k,getFrameBuffer:function(){return l.pickingFrameBuffer},getPixelRatio:function(){return l.internals.pixelRatio},getDownSizingRatio:function(){return l.internals.settings.pickingDownSizingRatio},onIndex:function(z,W){var U;return Mo(l.internals,(U=l.pickingState.lookup[z])!==null&&U!==void 0?U:null,W)}}),F=l.initPrograms(y,_),N=y==null||(s=y.nodes)===null||s===void 0?void 0:s.labelAttachments,I=null;return N&&Object.keys(N).length>0&&(I=new po(k,N,function(){return l.scheduleRender()})),l.internals=O(O({nodeDataCache:{},edgeDataCache:{},nodesWithForcedLabels:new Set,nodesWithBackdrop:new Set,edgesWithForcedLabels:new Set,settings:_,primitives:y,pixelRatio:Ut(),graph:t,stateManager:l.stateManager,dragManager:E,hoverResolver:R,nodeStyleAnalysis:x,pickingState:l.pickingState},F),{},{attachmentManager:I,nodeDataTexture:A,nodeFrameTexture:L,edgeDataTexture:P,edgeFrameTexture:w,getDimensions:function(){return l.getDimensions()},getGraphDimensions:function(){return l.getGraphDimensions()},getStagePadding:function(){return l.getStagePadding()},getCameraState:function(){return l.camera.getState()},getHitAtPosition:function(z){return l.getHitAtPosition(z)},setNodeState:function(z,W){return l.setNodeState(z,W)},setEdgeState:function(z,W){return l.setEdgeState(z,W)},updateContainerCursor:function(){return l.updateContainerCursor()},scheduleRefresh:function(){return l.scheduleRefresh()},viewportToFramedGraph:function(z){return l.viewportToFramedGraph(z)},viewportToGraph:function(z){return l.viewportToGraph(z)},framedGraphToViewport:function(z){return l.framedGraphToViewport(z)},scaleSize:function(z){return l.scaleSize(z)},emit:function(z,W){return l.emit(z,W)}}),l.labelRenderer=new yc(l.internals),l.resize(),l.initializeWebGLLabels(),l.camera=new xo,l.bindCameraHandlers(),l.mouseCaptor=new Hu(l.mouseLayer,l),l.mouseCaptor.setSettings(l.internals.settings),l.touchCaptor=new qu(l.mouseLayer,l),l.touchCaptor.setSettings(l.internals.settings),l.bindEventHandlers(),l.bindGraphHandlers(),l.handleSettingsUpdate(),l.refresh(),l}return ae(a,n),K(a,[{key:"initializeWebGLLabels",value:function(){this.sdfAtlas=new Ze,this.sdfAtlas.registerFont({family:"sans-serif",weight:"normal",style:"normal"})}},{key:"resetWebGLTexture",value:function(){var e=this.webGLContext;if(!this.pickingFrameBuffer)return this;var r=Math.ceil(this.width*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio),i=Math.ceil(this.height*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio);e.bindFramebuffer(e.FRAMEBUFFER,this.pickingFrameBuffer),this.pickingTexture&&e.deleteTexture(this.pickingTexture);var o=e.createTexture();o&&(e.bindTexture(e.TEXTURE_2D,o),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,r,i,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,o,0),this.pickingTexture=o),this.pickingDepthBuffer&&e.deleteRenderbuffer(this.pickingDepthBuffer);var s=e.createRenderbuffer();return s&&(e.bindRenderbuffer(e.RENDERBUFFER,s),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT16,r,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,s),this.pickingDepthBuffer=s),e.bindFramebuffer(e.FRAMEBUFFER,null),this}},{key:"bindCameraHandlers",value:function(){var e=this;return this.activeListeners.camera=function(){e.refreshMatrices(),e.scheduleRender()},this.activeListeners.cameraAnimationStart=function(r){var i=r.from,o=r.to;i.ratio!==o.ratio&&e.stateManager.setGraphState({isZooming:!0})},this.activeListeners.cameraAnimationEnd=function(){e.stateManager.setGraphState({isZooming:!1})},this.camera.on("updated",this.activeListeners.camera),this.camera.on("animationStart",this.activeListeners.cameraAnimationStart),this.camera.on("animationEnd",this.activeListeners.cameraAnimationEnd),this}},{key:"unbindCameraHandlers",value:function(){return this.camera.removeListener("updated",this.activeListeners.camera),this.camera.removeListener("animationStart",this.activeListeners.cameraAnimationStart),this.camera.removeListener("animationEnd",this.activeListeners.cameraAnimationEnd),this}},{key:"getHitAtPosition",value:function(e){var r;if(this.contextLost)return null;var i=this.webGLContext;i.bindFramebuffer(i.FRAMEBUFFER,this.pickingFrameBuffer);var o=ha(i,this.pickingFrameBuffer,e.x,e.y,this.internals.pixelRatio,this.internals.settings.pickingDownSizingRatio),s=mn.apply(void 0,V(o));return(r=this.pickingState.lookup[s])!==null&&r!==void 0?r:null}},{key:"bindEventHandlers",value:function(){return nc(this.internals,this.mouseCaptor,this.touchCaptor,this.activeListeners),this}},{key:"bindGraphHandlers",value:function(){return ac({graph:this.internals.graph,edgeGroups:this.edgeGroups,addNode:this.addNode.bind(this),updateNode:this.updateNode.bind(this),removeNode:this.removeNode.bind(this),addEdge:this.addEdge.bind(this),updateEdge:this.updateEdge.bind(this),removeEdge:this.removeEdge.bind(this),clearEdgeState:this.clearEdgeState.bind(this),clearNodeState:this.clearNodeState.bind(this),clearEdgeIndices:this.clearEdgeIndices.bind(this),clearNodeIndices:this.clearNodeIndices.bind(this),refresh:this.refresh.bind(this)},this.activeListeners),this}},{key:"unbindGraphHandlers",value:function(){rc(this.internals.graph,this.activeListeners)}},{key:"getNodeShapeId",value:function(e){return this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&e.shape&&e.shape in this.internals.nodeShapeMap?this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[e.shape]]:yt(e.shape||"circle")}},{key:"processNodes",value:function(){var e=this,r=this.internals.graph,i=this.internals.settings,o=this.getDimensions(),s=i.autoRescale,l=i.autoRescaleContent,d=this.nodeExtent;if(s===!1){var u=o.width,c=o.height;d={x:[-u/2,u/2],y:[-c/2,c/2]}}else(s!=="once"||!this.autoRescaleFrozen)&&(d=this.computeNodeExtent(),l!=="positions"&&!this.customBBox&&(d=lc({extent:d,coords:this.nodeGraphCoords,nodeData:this.internals.nodeDataCache,dimensions:o,stagePadding:this.getStagePadding(),zoomToSizeRatioFunction:i.zoomToSizeRatioFunction,itemSizesReference:i.itemSizesReference,fitLabels:l==="labels",nodeLabelBox:function(U,q){return e.labelRenderer.nodeLabelBox(U,q)}})),s==="once"&&(this.autoRescaleFrozen=!0));this.nodeExtent=d,this.normalizationFunction=wn(this.customBBox||this.nodeExtent);var h=new xo,v=ze(h.getState(),o,this.getGraphDimensions(),this.getStagePadding());this.labelRenderer.labelGrid.resizeAndClear(o,i.labelGridCellSize),this.labelRenderer.edgeAnchorGrid.resizeAndClear(o,i.labelGridCellSize);var p=i.renderEdgeLabels&&i.edgeLabelAnchors==="allNodes",b=!1;Qa(this.pickingState,"node");for(var m=r.nodes(),f=0,g=m.length;f<g;f++){var y=m[f],x=this.internals.nodeDataCache[y],_=this.nodeGraphCoords[y];x.x=_.x,x.y=_.y,this.normalizationFunction.applyTo(x),x.visibility!==this.prevNodeVisibilities[y]&&(b=!0),typeof x.label=="string"&&x.visibility!=="hidden"&&x.labelVisibility!=="hidden"&&this.labelRenderer.labelGrid.add(y,x.size,this.framedGraphToViewport(x,{matrix:v})),p&&x.visibility!=="hidden"&&this.labelRenderer.edgeAnchorGrid.add(y,x.size,this.framedGraphToViewport(x,{matrix:v}))}this.labelRenderer.labelGrid.organize(),this.labelRenderer.edgeAnchorGrid.organize(),this.nodeProgram.reallocate(m.length);var S=0;this.depthRanges.nodes={},this.nodeBaseDepth={};var D=this.internals.nodeDataCache,E=M(this.depthLayers),A;try{for(E.s();!(A=E.n()).done;){var L=A.value,P=this.itemBuckets.nodes.getSorted(L,function(W){return D[W].zIndex});if(P.length!==0){this.depthRanges.nodes[L]=[{offset:S,count:P.length}];var w=M(P),k;try{for(w.s();!(k=w.n()).done;){var R=k.value;this.nodeBaseDepth[R]=L,this.nodeProgram.allocateNode(R),Eo(this.pickingState,"node",R),this.addNodeToProgram(R,S++)}}catch(W){w.e(W)}finally{w.f()}}}}catch(W){E.e(W)}finally{E.f()}this.nodeProgram.invalidateBuffers();for(var F=0,N=m.length;F<N;F++)this.prevNodeVisibilities[m[F]]=this.internals.nodeDataCache[m[F]].visibility;this.labelRenderer.processWebGLLabels(m);var I=M(this.customLayerPrograms.values()),C;try{for(I.s();!(C=I.n()).done;){var z=C.value.program;z.cacheData&&z.cacheData()}}catch(W){I.e(W)}finally{I.f()}return b}},{key:"processEdges",value:function(){var e=this.internals.graph,r=e.edges();this.edgeProgram.reallocate(r.length);var i=0;Qa(this.pickingState,"edge"),this.depthRanges.edges={},this.edgeBaseDepth={};var o=this.internals.edgeDataCache,s=M(this.depthLayers),l;try{for(s.s();!(l=s.n()).done;){var d=l.value,u=this.itemBuckets.edges.getSorted(d,function(p){return o[p].zIndex});if(u.length!==0){this.depthRanges.edges[d]=[{offset:i,count:u.length}];var c=M(u),h;try{for(c.s();!(h=c.n()).done;){var v=h.value;this.edgeBaseDepth[v]=d,Eo(this.pickingState,"edge",v),this.addEdgeToProgram(v,i++)}}catch(p){c.e(p)}finally{c.f()}}}}catch(p){s.e(p)}finally{s.f()}this.edgeProgram.invalidateBuffers()}},{key:"updateNodeDepthRanges",value:function(e,r,i){var o=this.nodeProgramIndex[e];o!==void 0&&(La(this.depthRanges.nodes,r,o),Ca(this.depthRanges.nodes,i,o))}},{key:"updateEdgeDepthRanges",value:function(e,r,i){var o=this.edgeProgramIndex[e];o!==void 0&&(La(this.depthRanges.edges,r,o),Ca(this.depthRanges.edges,i,o))}},{key:"handleSettingsUpdate",value:function(){var e=this,r=this.internals.settings;return this.camera.minRatio=r.minCameraRatio,this.camera.maxRatio=r.maxCameraRatio,this.camera.enabledZooming=r.enableCameraZooming,this.camera.enabledPanning=r.enableCameraPanning,this.camera.enabledRotation=r.enableCameraRotation,r.cameraPanBoundaries?this.camera.constrainState=function(i){return e.cleanCameraState(i,r.cameraPanBoundaries&&Y(r.cameraPanBoundaries)==="object"?r.cameraPanBoundaries:{})}:this.camera.constrainState=null,this.camera.setState(this.camera.getState()),this.mouseLayer.style.touchAction=r.gestureTarget==="graph"?"none":r.gestureTarget==="shared"?"pan-x pan-y":"auto",r.gestureTarget!=="shared"&&this.gestureHint&&(this.gestureHint.kill(),this.gestureHint=null),this.mouseCaptor.setSettings(this.internals.settings),this.touchCaptor.setSettings(this.internals.settings),this}},{key:"cleanCameraState",value:function(e){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=r.tolerance,o=i===void 0?0:i,s=r.boundaries,l=O({},e),d=s||this.nodeExtent,u=Q(d.x,2),c=u[0],h=u[1],v=Q(d.y,2),p=v[0],b=v[1],m=[this.graphToViewport({x:c,y:p},{cameraState:e}),this.graphToViewport({x:h,y:p},{cameraState:e}),this.graphToViewport({x:c,y:b},{cameraState:e}),this.graphToViewport({x:h,y:b},{cameraState:e})],f=1/0,g=-1/0,y=1/0,x=-1/0;m.forEach(function(R){var F=R.x,N=R.y;f=Math.min(f,F),g=Math.max(g,F),y=Math.min(y,N),x=Math.max(x,N)});var _=g-f,S=x-y,D=this.getDimensions(),E=D.width,A=D.height,L=0,P=0;if(_>=E?g<E-o?L=g-(E-o):f>o&&(L=f-o):g>E+o?L=g-(E+o):f<-o&&(L=f+o),S>=A?x<A-o?P=x-(A-o):y>o&&(P=y-o):x>A+o?P=x-(A+o):y<-o&&(P=y+o),L||P){var w=this.viewportToFramedGraph({x:0,y:0},{cameraState:e}),k=this.viewportToFramedGraph({x:L,y:P},{cameraState:e});L=k.x-w.x,P=k.y-w.y,l.x+=L,l.y+=P}return l}},{key:"refreshMatrices",value:function(){var e=this.camera.getState(),r=this.getDimensions(),i=this.getGraphDimensions(),o=this.getStagePadding();this.matrix=ze(e,r,i,o),this.invMatrix=ze(e,r,i,o,!0),this.correctionRatio=ca(this.matrix,e,r),this.graphToViewportRatio=this.getGraphToViewportRatio()}},{key:"processData",value:function(){var e;this.emit("beforeProcess"),(e=this.internals.attachmentManager)===null||e===void 0||e.clear();var r=O({},this.pickingState.idsByKind),i=this.processNodes();(this.pendingProcess==="full"||i)&&this.processEdges(),Yu(this.pickingState,this.internals),Zu(r,this.pickingState.idsByKind)||this.internals.hoverResolver.invalidate(),this.pendingProcess="none",this.emit("afterProcess")}},{key:"render",value:function(){var e=this;if(this.contextLost)return this;this.emit("beforeRender");var r=function(){return e.internals.hoverResolver.frameRendered(),e.emit("afterRender"),e};if(this.renderFrame&&(cancelAnimationFrame(this.renderFrame),this.renderFrame=null),this.resize(),this.pendingProcess!=="none"&&this.processData(),this.needToRefreshState&&this.refreshState(),this.needToRefreshState=!1,this.stateManager.clearDirtyTracking(),this.pendingProcess!=="none"&&this.processData(),this.clear(),this.resetWebGLTexture(),!this.internals.graph.order)return r();var i=this.mouseCaptor,o=this.camera.isAnimating()||i.isMoving||i.draggedEvents||i.currentWheelDirection;this.refreshMatrices(),this.frameId++;var s=this.internals.settings.DEBUG_logRenderStats?this.getDebugPrograms():null;s&&s.forEach(function(U){return U.resetDebugStats()}),this.internals.settings.DEBUG_gpuTimerQueries&&this.beginGpuTimerQuery(),this.internals.nodeFrameTexture.ensureCapacity(this.internals.nodeDataTexture.getCapacity()),this.internals.edgeFrameTexture.ensureCapacity(this.internals.edgeDataTexture.getCapacity());var l=this.getRenderParams(),d=ue.edge.writesPickingThisFrame(this.internals)?l:O(O({},l),{},{pickingFrameBuffer:null});this.labelRenderer.resetFrame();var u=this.webGLContext,c=Math.ceil(this.width*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio),h=Math.ceil(this.height*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio);if(u.bindFramebuffer(u.FRAMEBUFFER,this.pickingFrameBuffer),u.viewport(0,0,c,h),u.clear(u.COLOR_BUFFER_BIT|u.DEPTH_BUFFER_BIT),u.bindFramebuffer(u.FRAMEBUFFER,null),u.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio),u.clear(u.COLOR_BUFFER_BIT|u.DEPTH_BUFFER_BIT),this.internals.nodeDataTexture.upload(),this.internals.edgeDataTexture.upload(),this.nodeProgram.uploadLayerTexture(),this.edgeProgram.uploadAttributeTexture(),this.emit("afterTexturesUpload"),this.internals.nodeDataTexture.bind(Po),this.internals.edgeDataTexture.bind(Fo),this.edgeFramePass.run(l,this.internals.edgeFrameTexture,this.internals.edgeDataTexture.getHighWaterMark(),this.edgeProgram.getAttributeTexture()),this.internals.edgeFrameTexture.bind(Co),this.internals.settings.renderLabels){this.labelRenderer.computeDisplayedNodeLabels();var v=this.labelRenderer.buildFramePassPoints(),p=v.data,b=v.count;this.nodeFramePass.run(p,b,this.internals.nodeFrameTexture,l),this.internals.nodeFrameTexture.bind(ko)}this.internals.settings.renderEdgeLabels&&this.labelRenderer.computeDisplayedEdgeLabels();var m=M(this.customLayerPrograms.values()),f;try{for(m.s();!(f=m.n()).done;){var g=f.value.program;g.preRender&&g.preRender(l)}}catch(U){m.e(U)}finally{m.f()}u.bindFramebuffer(u.FRAMEBUFFER,null),u.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio),u.blendFunc(u.ONE,u.ONE_MINUS_SRC_ALPHA);var y=M(this.depthLayers),x;try{for(y.s();!(x=y.n()).done;){var _=x.value,S=M(this.customLayerPrograms.values()),D;try{for(S.s();!(D=S.n()).done;){var E=D.value;E.depth===_&&E.program.render(l)}}catch(U){S.e(U)}finally{S.f()}var A=this.depthRanges.edges[_];if(A&&(!this.internals.settings.hideEdgesOnMove||!o)){var L=M(A),P;try{for(L.s();!(P=L.n()).done;){var w=P.value,k=w.offset,R=w.count;R>0&&this.edgeProgram.render(d,k,R)}}catch(U){L.e(U)}finally{L.f()}}this.internals.settings.renderEdgeLabels&&(!this.internals.settings.hideLabelsOnMove||!o)&&(this.labelRenderer.renderEdgeLabelBackgrounds(ue.edgeLabel.writesPickingThisFrame(this.internals)?l:O(O({},l),{},{pickingFrameBuffer:null}),_),this.labelRenderer.renderEdgeLabels(l,_)),this.labelRenderer.cacheAttachments(_),this.labelRenderer.renderBackdrops(O(O({},l),{},{pickingFrameBuffer:null}),_);var F=this.depthRanges.nodes[_];if(F){var N=M(F),I;try{for(N.s();!(I=N.n()).done;){var C=I.value,z=C.offset,W=C.count;W>0&&this.nodeProgram.render(l,z,W)}}catch(U){N.e(U)}finally{N.f()}}this.labelRenderer.renderAttachments(O(O({},l),{},{pickingFrameBuffer:null}),_),this.labelRenderer.renderLabelBackgrounds(ue.nodeLabel.writesPickingThisFrame(this.internals)?l:O(O({},l),{},{pickingFrameBuffer:null}),_),this.internals.settings.renderLabels&&this.labelRenderer.renderWebGLLabels(l,_)}}catch(U){y.e(U)}finally{y.f()}return this.internals.settings.DEBUG_displayPickingLayer&&(u.bindFramebuffer(u.READ_FRAMEBUFFER,this.pickingFrameBuffer),u.bindFramebuffer(u.DRAW_FRAMEBUFFER,null),u.blitFramebuffer(0,0,c,h,0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio,u.COLOR_BUFFER_BIT,u.NEAREST)),this.internals.settings.DEBUG_gpuTimerQueries&&this.endGpuTimerQuery(),this.pollGpuTimerQueries(),s&&this.logRenderStats(s),this.internals.settings.hideLabelsOnMove&&o,r()}},{key:"getDebugPrograms",value:function(){return[this.nodeProgram,this.edgeProgram,this.internals.labelProgram,this.internals.edgeLabelProgram,this.internals.edgeLabelBackgroundProgram,this.internals.backdropProgram,this.internals.labelBackgroundProgram,this.internals.attachmentProgram].filter(function(e){return e!==null})}},{key:"logRenderStats",value:function(e){var r={},i=M(e),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;r[s.constructor.name]=O({},s.debugStats)}}catch(l){i.e(l)}finally{i.f()}console.log("[sigma] DEBUG_logRenderStats: frame #".concat(this.frameId)),console.table(r)}},{key:"getGpuTimerExtension",value:function(){return this.gpuTimerExt===void 0&&(this.gpuTimerExt=this.webGLContext.getExtension("EXT_disjoint_timer_query_webgl2"),this.gpuTimerExt||console.warn("Sigma: DEBUG_gpuTimerQueries is enabled, but this browser/driver doesn't support EXT_disjoint_timer_query_webgl2.")),this.gpuTimerExt}},{key:"beginGpuTimerQuery",value:function(){var e=this.getGpuTimerExtension();if(e){var r=this.webGLContext,i=r.createQuery();i&&(r.beginQuery(e.TIME_ELAPSED_EXT,i),this.activeGpuTimerQuery=i)}}},{key:"endGpuTimerQuery",value:function(){!this.gpuTimerExt||!this.activeGpuTimerQuery||(this.webGLContext.endQuery(this.gpuTimerExt.TIME_ELAPSED_EXT),this.pendingGpuTimerQueries.push({query:this.activeGpuTimerQuery,frameId:this.frameId}),this.activeGpuTimerQuery=null)}},{key:"pollGpuTimerQueries",value:function(){if(this.pendingGpuTimerQueries.length!==0){var e=this.webGLContext,r=this.gpuTimerExt;if(!r){this.pendingGpuTimerQueries.forEach(function(c){var h=c.query;return e.deleteQuery(h)}),this.pendingGpuTimerQueries=[];return}var i=e.getParameter(r.GPU_DISJOINT_EXT),o=[],s=M(this.pendingGpuTimerQueries),l;try{for(s.s();!(l=s.n()).done;){var d=l.value;if(!e.getQueryParameter(d.query,e.QUERY_RESULT_AVAILABLE)){o.push(d);continue}if(!i){var u=e.getQueryParameter(d.query,e.QUERY_RESULT);console.log("[sigma] DEBUG_gpuTimerQueries: frame #".concat(d.frameId," GPU time = ").concat((u/1e6).toFixed(2),"ms"))}e.deleteQuery(d.query)}}catch(c){s.e(c)}finally{s.f()}this.pendingGpuTimerQueries=o}}},{key:"postEvaluateNode",value:function(e,r,i){var o=e;o.x===void 0&&(o.x=r.x),o.y===void 0&&(o.y=r.y),e.highlighted=i.isHighlighted;for(var s=0,l=this.nodeVariableEntries.length;s<l;s++){var d,u,c=Q(this.nodeVariableEntries[s],2),h=c[0],v=c[1];o[h]=(d=(u=o[h])!==null&&u!==void 0?u:r[h])!==null&&d!==void 0?d:v.default}}},{key:"addNode",value:function(e){var r=this.internals.graph.getNodeAttributes(e),i=this.stateManager.getNodeState(e),o=this.internals.nodeDataCache[e]||{};if(Ea(this.stylesDeclaration.nodes,r,i,this.stateManager.graphState,this.internals.graph,o),this.postEvaluateNode(o,r,i),this.nodeReducer){var s=this.nodeReducer(e,o,r,i,this.stateManager.graphState,this.internals.graph);o=O(O({},o),s)}if(typeof o.x!="number"||typeof o.y!="number")throw new Error('Sigma: could not find a valid position (x, y) for node "'.concat(e,'". ')+"Provide coordinates via node attributes, styles, or a nodeReducer.");this.internals.nodeShapeMap?(!o.shape||!(o.shape in this.internals.nodeShapeMap))&&(o.shape=Object.keys(this.internals.nodeShapeMap)[0]):this.nodeShapeSlug&&(o.shape=this.nodeShapeSlug),this.internals.nodeDataCache[e]=o,this.nodeGraphCoords[e]={x:o.x,y:o.y},Ye(this.internals.nodesWithForcedLabels,e,Oe(o)),Ye(this.internals.nodesWithBackdrop,e,wa(o)),this.itemBuckets.nodes.set(e,o.depth)}},{key:"updateNode",value:function(e){this.addNode(e);var r=this.internals.nodeDataCache[e];this.normalizationFunction.applyTo(r)}},{key:"removeNode",value:function(e){this.itemBuckets.nodes.remove(e),delete this.internals.nodeDataCache[e],delete this.nodeGraphCoords[e],delete this.nodeProgramIndex[e],this.internals.dragManager.removeNode(e),this.stateManager.removeNode(e),this.internals.nodesWithForcedLabels.delete(e),this.internals.nodesWithBackdrop.delete(e)}},{key:"postEvaluateEdge",value:function(e,r){for(var i=e,o=0,s=this.edgeVariableEntries.length;o<s;o++){var l,d,u=Q(this.edgeVariableEntries[o],2),c=u[0],h=u[1];i[c]=(l=(d=i[c])!==null&&d!==void 0?d:r[c])!==null&&l!==void 0?l:h.default}}},{key:"applyEdgeSpread",value:function(e,r,i){var o;if(!(i.parallelCount<=1)){var s=this.internals.graph.source(e),l=this.internals.graph.target(e),d=s===l,u=d?r.selfLoopPath||r.path:r.parallelPath||r.path,c=u?this.edgePathsByName.get(u):void 0;if(c!=null&&c.spread){var h=(o=r.parallelSpread)!==null&&o!==void 0?o:.25,v=c.spread.compute(i.parallelIndex,i.parallelCount,h);!d&&this.internals.graph.isDirected(e)&&s>l&&(v=-v),r[c.spread.variable]=v}}}},{key:"addEdge",value:function(e){var r=this.internals.graph.getEdgeAttributes(e),i=this.stateManager.getEdgeState(e),o={};if(Aa(this.stylesDeclaration.edges,r,i,this.stateManager.graphState,this.internals.graph,o),this.postEvaluateEdge(o,r),this.edgeReducer){var s=this.edgeReducer(e,o,r,i,this.stateManager.graphState,this.internals.graph);o=O(O({},o),s)}this.applyEdgeSpread(e,o,i),this.internals.edgeDataCache[e]=o,Ye(this.internals.edgesWithForcedLabels,e,Oe(o)),this.itemBuckets.edges.set(e,o.depth)}},{key:"updateEdge",value:function(e){this.addEdge(e)}},{key:"removeEdge",value:function(e){this.itemBuckets.edges.remove(e),delete this.internals.edgeDataCache[e],delete this.edgeProgramIndex[e],delete this.edgeTextureIndexCache[e],this.internals.edgeDataTexture.free(e),this.stateManager.removeEdge(e),this.internals.edgesWithForcedLabels.delete(e)}},{key:"clearNodeIndices",value:function(){this.labelRenderer.resetLabelGrid(),this.autoRescaleFrozen||(this.nodeExtent={x:[0,1],y:[0,1]}),this.internals.nodeDataCache={},this.nodeGraphCoords={},this.edgeProgramIndex={},this.internals.nodesWithForcedLabels.clear(),this.internals.nodesWithBackdrop.clear(),this.prevNodeVisibilities={},this.itemBuckets.nodes.clearAll(),this.depthRanges.nodes={},this.nodeBaseDepth={}}},{key:"clearEdgeIndices",value:function(){this.internals.edgeDataCache={},this.edgeProgramIndex={},this.edgeTextureIndexCache={},this.internals.edgesWithForcedLabels.clear(),Qa(this.pickingState,"edge"),this.itemBuckets.edges.clearAll(),this.depthRanges.edges={},this.edgeBaseDepth={},this.edgeGroups.clear()}},{key:"clearIndices",value:function(){this.clearEdgeIndices(),this.clearNodeIndices()}},{key:"clearNodeState",value:function(){this.labelRenderer.resetFrame(),this.internals.nodesWithBackdrop.clear(),this.internals.dragManager.clear(),this.autoRescaleFrozen=!1,this.stateManager.clearNodes()}},{key:"clearEdgeState",value:function(){this.labelRenderer.clearEdgeLabels(),this.stateManager.clearEdges()}},{key:"clearState",value:function(){this.clearEdgeState(),this.clearNodeState(),this.stateManager.resetGraphState()}},{key:"addNodeToProgram",value:function(e,r){var i,o=this.internals.nodeDataCache[e];this.internals.nodeDataTexture.allocate(e),(i=this.internals.nodeDataTexture).updateNode.apply(i,[e,o.x,o.y,o.size,this.getNodeShapeId(o)].concat(V(Dn(o)),[o.color]));var s=this.internals.nodeDataTexture.getIndex(e);this.nodeProgram.process(at(this.pickingState,"node",e),r,o,s,e),this.nodeProgramIndex[e]=r}},{key:"addEdgeToProgram",value:function(e,r){var i,o,s=this.internals.edgeDataCache[e],l=this.internals.graph.source(e),d=this.internals.graph.target(e),u=this.internals.edgeDataTexture.allocate(e);this.edgeTextureIndexCache[e]=u;var c=l===d,h=!c&&((i=(o=this.stateManager.getEdgeState(e))===null||o===void 0?void 0:o.parallelCount)!==null&&i!==void 0?i:1)>1,v=this.edgeProgram.resolveEdgeIds(s,c,h),p=v.pathId,b=v.headId,m=v.tailId,f=v.headLengthRatio,g=v.tailLengthRatio;this.internals.edgeDataTexture.updateEdge(e,this.internals.nodeDataTexture.getIndex(l),this.internals.nodeDataTexture.getIndex(d),s.size,f,g,p,b,m),this.edgeProgram.process(at(this.pickingState,"edge",e),r,this.internals.nodeDataCache[l],this.internals.nodeDataCache[d],s,u),this.edgeProgramIndex[e]=r}},{key:"getRenderParams",value:function(){return{frameId:this.frameId,matrix:this.matrix,invMatrix:this.invMatrix,width:this.width,height:this.height,pixelRatio:this.internals.pixelRatio,zoomRatio:this.camera.ratio,cameraAngle:this.camera.angle,sizeRatio:1/this.scaleSize(),correctionRatio:this.correctionRatio,downSizingRatio:this.internals.settings.pickingDownSizingRatio,minEdgeThickness:this.internals.settings.minEdgeThickness,antiAliasingFeather:this.internals.settings.antiAliasingFeather,nodePickingPadding:this.internals.settings.nodePickingPadding,edgePickingPadding:this.internals.settings.edgePickingPadding,labelPickingPadding:this.internals.settings.labelPickingPadding,nodeDataTextureUnit:Po,nodeDataTextureWidth:this.internals.nodeDataTexture.getTextureWidth(),nodeFrameTextureUnit:ko,nodeFrameTextureWidth:this.internals.nodeFrameTexture.getTextureWidth(),edgeDataTextureUnit:Fo,edgeDataTextureWidth:this.internals.edgeDataTexture.getTextureWidth(),edgeFrameTextureUnit:Co,edgeFrameTextureWidth:this.internals.edgeFrameTexture.getTextureWidth(),pickingFrameBuffer:this.pickingFrameBuffer,labelPixelSnapping:this.internals.settings.labelPixelSnapping?1:0}}},{key:"getStagePadding",value:function(){var e=this.internals.settings,r=e.stagePadding,i=e.autoRescale;return i&&r||0}},{key:"getLayerElement",value:function(e){if(e==="mouse")return this.mouseLayer;var r=this.extraElements[e];if(!r)throw new Error('Sigma: layer "'.concat(e,'" does not exist'));return r}},{key:"initWebGLContext",value:function(){var e=this,r=this.createWebGLContext("stage");this.stageCanvas=this.extraElements.stage,this.webGLContext=r,this.stageCanvas.addEventListener("webglcontextlost",function(i){e.webGLContext&&(i.preventDefault(),e.contextLost=!0,e.renderFrame&&(cancelAnimationFrame(e.renderFrame),e.renderFrame=null),e.gpuTimerExt=void 0,e.activeGpuTimerQuery=null,e.pendingGpuTimerQueries=[],e.emit("webglContextLost"))}),this.stageCanvas.addEventListener("webglcontextrestored",function(){requestAnimationFrame(function(){e.webGLContext&&!e.webGLContext.isContextLost()&&e.restoreWebGLContext()})}),this.initPickingFramebuffer()}},{key:"initPickingFramebuffer",value:function(){var e=this.webGLContext,r=e.createFramebuffer();if(!r)throw new Error("Sigma: cannot create picking frame buffer");e.bindFramebuffer(e.FRAMEBUFFER,r);var i=e.createTexture();if(!i)throw new Error("Sigma: cannot create picking texture");e.bindTexture(e.TEXTURE_2D,i),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,i,0);var o=e.createRenderbuffer();if(!o)throw new Error("Sigma: cannot create picking depth buffer");if(e.bindRenderbuffer(e.RENDERBUFFER,o),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT16,1,1),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,o),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw new Error("Sigma: picking framebuffer is not complete");e.bindFramebuffer(e.FRAMEBUFFER,null),this.pickingFrameBuffer=r,this.pickingTexture=i,this.pickingDepthBuffer=o}},{key:"initPrograms",value:function(e,r){var i=this,o=this.webGLContext,s=lo(o,this.pickingFrameBuffer,i,e?.nodes,r.antialiasNodes),l=s.nodeProgram,d=s.labelProgram,u=s.backdropProgram,c=s.labelBackgroundProgram,h=s.attachmentProgram,v=s.framePass,p=s.shapeSlug,b=s.shapeNameToIndex,m=s.shapeGlobalIds,f=s.variables;this.nodeProgram=l,this.nodeFramePass=v,this.nodeVariableEntries=Object.entries(f),p&&(this.nodeShapeSlug=p);var g=uo(o,this.pickingFrameBuffer,i,e?.edges,r.antialiasEdges),y=g.edgeProgram,x=g.labelProgram,_=g.labelBackgroundProgram,S=g.framePass,D=g.variables,E=g.paths;return this.edgeProgram=y,this.edgeFramePass=S,this.edgeVariableEntries=Object.entries(D),this.edgePathsByName=new Map(E.map(function(A){return[A.name,A]})),{labelProgram:d,edgeLabelProgram:x,edgeLabelBackgroundProgram:_,backdropProgram:u,labelBackgroundProgram:c,attachmentProgram:h,nodeShapeMap:b??null,nodeGlobalShapeIds:m??null}}},{key:"restoreWebGLContext",value:function(){var e,r,i,o,s,l=this.internals;this.initPickingFramebuffer(),(e=l.nodeDataTexture)===null||e===void 0||e.restore(),(r=l.nodeFrameTexture)===null||r===void 0||r.restore(),(i=l.edgeDataTexture)===null||i===void 0||i.restore(),(o=l.edgeFrameTexture)===null||o===void 0||o.restore(),(s=l.attachmentManager)===null||s===void 0||s.restore(),l.hoverResolver.reset(),Object.assign(l,this.initPrograms(l.primitives,l.settings));var d=M(this.customLayerPrograms.values()),u;try{for(d.s();!(u=d.n()).done;){var c=u.value;c.program.kill(),c.program=c.factory(this.webGLContext)}}catch(h){d.e(h)}finally{d.f()}this.contextLost=!1,this.emit("webglContextRestored"),this.refresh()}},{key:"createLayer",value:function(e,r){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};if(this.extraElements[e])throw new Error('Sigma: a layer named "'.concat(e,'" already exists'));var o=bt(r,{position:"absolute"},{class:"sigma-".concat(e)});return i.style&&Object.assign(o.style,i.style),this.extraElements[e]=o,"beforeLayer"in i&&i.beforeLayer?this.getLayerElement(i.beforeLayer).before(o):"afterLayer"in i&&i.afterLayer?this.getLayerElement(i.afterLayer).after(o):this.container.appendChild(o),o}},{key:"createCanvas",value:function(e){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.createLayer(e,"canvas",r)}},{key:"createWebGLContext",value:function(e){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=this.createCanvas(e,r);r.hidden&&i.remove();var o=i.getContext("webgl2",O({preserveDrawingBuffer:!1,antialias:!1,depth:!0},r));if(!o)throw new Error("Sigma: WebGL 2 is not supported by your browser. Please use a modern browser (Chrome 56+, Firefox 51+, Safari 15+, Edge 79+).");return o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),o}},{key:"killLayer",value:function(e){if(e==="stage"||e==="mouse")throw new Error('Sigma: cannot kill built-in layer "'.concat(e,'"'));var r=this.extraElements[e];if(!r)throw new Error("Sigma: cannot kill layer ".concat(e,", which does not exist"));return r.remove(),delete this.extraElements[e],this}},{key:"getWebGLContext",value:function(){if(!this.webGLContext)throw new Error("Sigma: WebGL context is not available");return this.webGLContext}},{key:"getNodeDataTexture",value:function(){if(!this.internals.nodeDataTexture)throw new Error("Sigma: node data texture is not available");return this.internals.nodeDataTexture}},{key:"getNormalizationFunction",value:function(){return this.normalizationFunction}},{key:"addCustomLayerProgram",value:function(e,r,i){var o;if(!this.depthLayers.includes(r))throw new Error('Sigma: cannot add custom layer program at depth "'.concat(r,'", ')+"it must be declared in primitives.depthLayers. Current layers: ".concat(this.depthLayers.join(", ")));return(o=this.customLayerPrograms.get(e))===null||o===void 0||o.program.kill(),this.customLayerPrograms.set(e,{depth:r,factory:i,program:i(this.webGLContext)}),this.refresh(),this}},{key:"removeCustomLayerProgram",value:function(e){var r=this.customLayerPrograms.get(e);return r&&(r.program.kill(),this.customLayerPrograms.delete(e),this.scheduleRender()),this}},{key:"getCamera",value:function(){return this.camera}},{key:"setCamera",value:function(e){return this.camera.cancelAnimation(),this.unbindCameraHandlers(),this.camera=e,this.bindCameraHandlers(),this.scheduleRender(),this}},{key:"getContainer",value:function(){return this.container}},{key:"getGraph",value:function(){return this.internals.graph}},{key:"setGraph",value:function(e){return e===this.internals.graph?this:(this.stateManager.pruneNodes(function(r){return e.hasNode(r)}),this.stateManager.pruneEdges(function(r){return e.hasEdge(r)}),this.unbindGraphHandlers(),this.checkEdgesEventsFrame!==null&&(cancelAnimationFrame(this.checkEdgesEventsFrame),this.checkEdgesEventsFrame=null),this.internals.graph=e,this.autoRescaleFrozen=!1,this.bindGraphHandlers(),this.refresh(),this)}},{key:"getMouseCaptor",value:function(){return this.mouseCaptor}},{key:"getTouchCaptor",value:function(){return this.touchCaptor}},{key:"getDimensions",value:function(){return{width:this.width,height:this.height}}},{key:"getGraphDimensions",value:function(){var e=this.customBBox||this.nodeExtent;return{width:e.x[1]-e.x[0]||1,height:e.y[1]-e.y[0]||1}}},{key:"getNodeDisplayData",value:function(e){var r=this.internals.nodeDataCache[e];return r?Object.assign({},r):void 0}},{key:"getEdgeDisplayData",value:function(e){var r=this.internals.edgeDataCache[e];return r?Object.assign({},r):void 0}},{key:"getNodeState",value:function(e){return this.stateManager.getNodeState(e)}},{key:"getEdgeState",value:function(e){return this.stateManager.getEdgeState(e)}},{key:"getGraphState",value:function(){return this.stateManager.getGraphState()}},{key:"setNodeState",value:function(e,r){return this.stateManager.setNodeState(e,r),this}},{key:"setEdgeState",value:function(e,r){return this.stateManager.setEdgeState(e,r),this}},{key:"setGraphState",value:function(e){return this.stateManager.setGraphState(e),this}},{key:"_setPanning",value:function(e){this.stateManager.setGraphState({isPanning:e})}},{key:"_setZooming",value:function(e){this.stateManager.setGraphState({isZooming:e})}},{key:"_hasNodeDrag",value:function(){var e=this.internals.dragManager;return!!(e.pendingNode||e.session)}},{key:"_showGestureHint",value:function(e){var r=this.internals.settings;r.gestureTarget==="shared"&&(this.gestureHint=this.gestureHint||new fc(this.container),this.gestureHint.show(e,r))}},{key:"setNodesState",value:function(e,r){return this.stateManager.setNodesState(e,r),this}},{key:"setEdgesState",value:function(e,r){return this.stateManager.setEdgesState(e,r),this}},{key:"updateContainerCursor",value:function(){var e=this.stateManager.hovered,r=this.resolvedStageStyle.cursor||"";this.container.style.cursor=e&&Qu(this.internals,e)||r}},{key:"refreshStageStyle",value:function(){this.resolvedStageStyle=Ra(this.stylesDeclaration.stage,this.stateManager.graphState),this.resolvedStageStyle.background!==void 0&&(this.container.style.backgroundColor=this.resolvedStageStyle.background),this.updateContainerCursor()}},{key:"getNodeDisplayedLabels",value:function(){return new Set(this.labelRenderer.displayedNodeLabels)}},{key:"getEdgeDisplayedLabels",value:function(){return new Set(this.labelRenderer.displayedEdgeLabels)}},{key:"getSettings",value:function(){return O({},this.internals.settings)}},{key:"getSetting",value:function(e){return this.internals.settings[e]}},{key:"getStyles",value:function(){return O({},this.stylesDeclaration)}},{key:"getPrimitives",value:function(){return O({},this.internals.primitives)}},{key:"setSetting",value:function(e,r){return this.internals.settings[e]=r,Cn(this.internals.settings),this.handleSettingsUpdate(),this.scheduleRefresh(),this}},{key:"updateSetting",value:function(e,r){return this.setSetting(e,r(this.internals.settings[e])),this}},{key:"setSettings",value:function(e){return this.internals.settings=O(O({},this.internals.settings),e),Cn(this.internals.settings),this.handleSettingsUpdate(),this.scheduleRefresh(),this}},{key:"resize",value:function(e){var r=this.width,i=this.height;if(this.width=this.container.offsetWidth,this.height=this.container.offsetHeight,this.internals.pixelRatio=Ut(),this.width===0)if(this.internals.settings.allowInvalidContainer)this.width=1;else throw new Error("Sigma: Container has no width. You can set the allowInvalidContainer setting to true to stop seeing this error.");if(this.height===0)if(this.internals.settings.allowInvalidContainer)this.height=1;else throw new Error("Sigma: Container has no height. You can set the allowInvalidContainer setting to true to stop seeing this error.");if(!e&&r===this.width&&i===this.height)return this;for(var o=0,s=[this.mouseLayer].concat(V(Object.values(this.extraElements)));o<s.length;o++){var l=s[o];l.style.width=this.width+"px",l.style.height=this.height+"px"}return this.webGLContext&&(this.stageCanvas.setAttribute("width",this.width*this.internals.pixelRatio+"px"),this.stageCanvas.setAttribute("height",this.height*this.internals.pixelRatio+"px"),this.webGLContext.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio)),this.emit("resize"),this}},{key:"clear",value:function(){return this.emit("beforeClear"),this.webGLContext.bindFramebuffer(WebGLRenderingContext.FRAMEBUFFER,null),this.webGLContext.clear(WebGLRenderingContext.COLOR_BUFFER_BIT),this.emit("afterClear"),this}},{key:"scheduleStateRefresh",value:function(){this.needToRefreshState=!0,this.scheduleRender()}},{key:"refreshState",value:function(){var e=this,r;this.stateManager.flushGraphStateFlags();var i=this.stateManager.graphStateChanged&&this.internals.nodeStyleAnalysis.dependency==="graph-state",o=this.stateManager.graphStateChanged&&this.edgeStyleAnalysis.dependency==="graph-state",s=!1;if(i)this.internals.graph.forEachNode(function(p){e.refreshNodeState(p)&&(s=!0)});else if(this.internals.nodeStyleAnalysis.dependency!=="static"){var l=M(this.stateManager.dirtyNodes),d;try{for(l.s();!(d=l.n()).done;){var u=d.value;this.refreshNodeState(u)&&(s=!0)}}catch(p){l.e(p)}finally{l.f()}}if(o)this.internals.graph.forEachEdge(function(p){e.refreshEdgeState(p)&&(s=!0)});else if(this.edgeStyleAnalysis.dependency!=="static"){var c=M(this.stateManager.dirtyEdges),h;try{for(c.s();!(h=c.n()).done;){var v=h.value;this.refreshEdgeState(v)&&(s=!0)}}catch(p){c.e(p)}finally{c.f()}}this.stateManager.graphStateChanged&&(r=this.stylesDeclaration)!==null&&r!==void 0&&r.stage&&this.refreshStageStyle(),this.stateManager.clearDirtyTracking(),s&&(this.pendingProcess="full")}},{key:"refreshNodeState",value:function(e){var r=this.internals.nodeDataCache[e];if(!r||this.nodeReducer){var i,o,s,l,d=(i=this.internals.nodeDataCache[e])===null||i===void 0?void 0:i.depth,u=(o=this.internals.nodeDataCache[e])===null||o===void 0?void 0:o.zIndex,c=(s=this.internals.nodeDataCache[e])===null||s===void 0?void 0:s.labelAttachment;this.updateNode(e);var h=this.internals.nodeDataCache[e];this.internals.attachmentManager&&h.labelAttachment!==c&&this.internals.attachmentManager.invalidateNode(e);var v;this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&h.shape&&h.shape in this.internals.nodeShapeMap?v=this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[h.shape]]:v=yt(h.shape||"circle"),(l=this.internals.nodeDataTexture).updateNode.apply(l,[e,h.x,h.y,h.size,v].concat(V(Dn(h)),[h.color])),d&&h.depth!==d&&this.updateNodeDepthRanges(e,d,h.depth);var p=this.nodeProgramIndex[e];return p!==void 0&&(this.addNodeToProgram(e,p),this.nodeProgram.invalidateBuffers()),u!==void 0&&h.zIndex!==u}var b=this.internals.graph.getNodeAttributes(e),m=this.stateManager.getNodeState(e),f=r.size,g=r.shape,y=r.depth,x=r.zIndex,_=r.labelAttachment,S=r.rotationAlignment,D=r.labelRotationAlignment,E=r.color;Ea(this.stylesDeclaration.nodes,b,m,this.stateManager.graphState,this.internals.graph,r),this.postEvaluateNode(r,b,m);var A=this.nodeGraphCoords[e],L=r.x!==A.x||r.y!==A.y;if(L&&(A.x=r.x,A.y=r.y),this.normalizationFunction.applyTo(r),this.internals.nodeShapeMap?(!r.shape||!(r.shape in this.internals.nodeShapeMap))&&(r.shape=Object.keys(this.internals.nodeShapeMap)[0]):this.nodeShapeSlug&&(r.shape=this.nodeShapeSlug),this.internals.attachmentManager&&r.labelAttachment!==_&&this.internals.attachmentManager.invalidateNode(e),Ye(this.internals.nodesWithForcedLabels,e,Oe(r)),Ye(this.internals.nodesWithBackdrop,e,wa(r)),L||r.size!==f||r.shape!==g||r.rotationAlignment!==S||r.labelRotationAlignment!==D||r.color!==E){var P,w;this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&r.shape&&r.shape in this.internals.nodeShapeMap?w=this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[r.shape]]:w=yt(r.shape||"circle"),(P=this.internals.nodeDataTexture).updateNode.apply(P,[e,r.x,r.y,r.size,w].concat(V(Dn(r)),[r.color]))}this.itemBuckets.nodes.set(e,r.depth),r.depth!==y&&this.updateNodeDepthRanges(e,y,r.depth);var k=this.nodeProgramIndex[e];return k!==void 0&&(this.addNodeToProgram(e,k),this.nodeProgram.invalidateBuffers()),r.zIndex!==x}},{key:"refreshEdgeState",value:function(e){var r=this.internals.edgeDataCache[e];if(!r||this.edgeReducer){var i=r?.depth,o=r?.zIndex;this.updateEdge(e);var s=this.internals.edgeDataCache[e];i&&s.depth!==i&&this.updateEdgeDepthRanges(e,i,s.depth);var l=this.edgeProgramIndex[e];return l!==void 0&&(this.addEdgeToProgram(e,l),this.edgeProgram.invalidateBuffers()),o!==void 0&&s.zIndex!==o}var d=this.internals.graph.getEdgeAttributes(e),u=this.stateManager.getEdgeState(e),c=r.depth,h=r.zIndex,v=r.size,p=r.path,b=r.selfLoopPath,m=r.parallelPath,f=r.head,g=r.tail;Aa(this.stylesDeclaration.edges,d,u,this.stateManager.graphState,this.internals.graph,r),this.postEvaluateEdge(r,d),this.applyEdgeSpread(e,r,u),Ye(this.internals.edgesWithForcedLabels,e,Oe(r)),this.itemBuckets.edges.set(e,r.depth),r.depth!==c&&this.updateEdgeDepthRanges(e,c,r.depth);var y=this.edgeProgramIndex[e];if(y!==void 0){var x=r.size!==v||r.path!==p||r.selfLoopPath!==b||r.parallelPath!==m||r.head!==f||r.tail!==g;if(x)this.addEdgeToProgram(e,y),this.edgeProgram.invalidateBuffers();else{var _=this.internals.graph.source(e),S=this.internals.graph.target(e),D=this.internals.nodeDataCache[_],E=this.internals.nodeDataCache[S],A=this.edgeTextureIndexCache[e];this.edgeProgram.process(at(this.pickingState,"edge",e),y,D,E,r,A),this.edgeProgram.invalidateBuffers()}}return r.zIndex!==h}},{key:"refresh",value:function(e){var r=this,i=e?.skipIndexation!==void 0?e?.skipIndexation:!1,o=e?.schedule!==void 0?e.schedule:!1,s=!e||!e.partialGraph;if(s)this.clearEdgeIndices(),this.clearNodeIndices(),this.internals.graph.forEachNode(function(D){return r.addNode(D)}),this.edgeGroups.rebuild(),this.internals.graph.forEachEdge(function(D){return r.addEdge(D)}),this.pendingProcess="full";else{for(var l,d,u=((l=e.partialGraph)===null||l===void 0?void 0:l.nodes)||[],c=0,h=u?.length||0;c<h;c++){var v,p,b=u[c],m=(v=this.internals.nodeDataCache[b])===null||v===void 0?void 0:v.labelAttachment;if(this.updateNode(b),this.internals.attachmentManager&&((p=this.internals.nodeDataCache[b])!==null&&p!==void 0&&p.labelAttachment||m)&&this.internals.attachmentManager.invalidateNode(b),i){var f=this.nodeProgramIndex[b];if(f===void 0)throw new Error('Sigma: node "'.concat(b,`" can't be repaint`));this.addNodeToProgram(b,f)}}i&&u.length>0&&this.nodeProgram.invalidateBuffers();for(var g=(e==null||(d=e.partialGraph)===null||d===void 0?void 0:d.edges)||[],y=0,x=g.length;y<x;y++){var _=g[y];if(this.updateEdge(_),i){var S=this.edgeProgramIndex[_];if(S===void 0)throw new Error('Sigma: edge "'.concat(_,`" can't be repaint`));this.addEdgeToProgram(_,S)}}i&&g.length>0&&this.edgeProgram.invalidateBuffers(),!i&&this.pendingProcess!=="full"&&(this.pendingProcess=g.length>0?"full":"nodes")}return o?this.scheduleRender():this.render(),this}},{key:"scheduleRender",value:function(){var e=this;return this.renderFrame||(this.renderFrame=requestAnimationFrame(function(){e.render()})),this}},{key:"scheduleRefresh",value:function(e){return this.refresh(O(O({},e),{},{schedule:!0}))}},{key:"getViewportZoomedState",value:function(e,r){var i=this.camera.getState(),o=i.ratio,s=i.angle,l=i.x,d=i.y,u=this.internals.settings,c=u.minCameraRatio,h=u.maxCameraRatio;typeof h=="number"&&(r=Math.min(r,h)),typeof c=="number"&&(r=Math.max(r,c));var v=r/o,p={x:this.width/2,y:this.height/2},b=this.viewportToFramedGraph(e),m=this.viewportToFramedGraph(p);return{angle:s,x:(b.x-m.x)*(1-v)+l,y:(b.y-m.y)*(1-v)+d,ratio:r}}},{key:"viewRectangle",value:function(){var e=this.viewportToFramedGraph({x:0,y:0}),r=this.viewportToFramedGraph({x:this.width,y:0}),i=this.viewportToFramedGraph({x:0,y:this.height});return{x1:e.x,y1:e.y,x2:r.x,y2:r.y,height:r.y-i.y}}},{key:"framedGraphToViewport",value:function(e){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=!!r.cameraState||!!r.viewportDimensions||!!r.graphDimensions||!!r.padding,o=r.matrix||(i?ze(r.cameraState||this.camera.getState(),r.viewportDimensions||this.getDimensions(),r.graphDimensions||this.getGraphDimensions(),r.padding||this.getStagePadding()):this.matrix),s=je(o,e);return{x:(1+s.x)*this.width/2,y:(1-s.y)*this.height/2}}},{key:"viewportToFramedGraph",value:function(e){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=!!r.cameraState||!!r.viewportDimensions||!!r.graphDimensions||!!r.padding,o=r.matrix||(i?ze(r.cameraState||this.camera.getState(),r.viewportDimensions||this.getDimensions(),r.graphDimensions||this.getGraphDimensions(),r.padding||this.getStagePadding(),!0):this.invMatrix),s=je(o,{x:e.x/this.width*2-1,y:1-e.y/this.height*2});return isNaN(s.x)&&(s.x=0),isNaN(s.y)&&(s.y=0),s}},{key:"viewportToGraph",value:function(e){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.normalizationFunction.inverse(this.viewportToFramedGraph(e,r))}},{key:"graphToViewport",value:function(e){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.framedGraphToViewport(this.normalizationFunction(e),r)}},{key:"graphToFramedGraph",value:function(e){return this.normalizationFunction(e)}},{key:"framedGraphToGraph",value:function(e){return this.normalizationFunction.inverse(e)}},{key:"getGraphToViewportRatio",value:function(){var e={x:0,y:0},r={x:1,y:1},i=Math.sqrt(Math.pow(e.x-r.x,2)+Math.pow(e.y-r.y,2)),o=this.graphToViewport(e),s=this.graphToViewport(r),l=Math.sqrt(Math.pow(o.x-s.x,2)+Math.pow(o.y-s.y,2));return l/i}},{key:"computeNodeExtent",value:function(){var e=this.nodeGraphCoords,r=Object.keys(e);if(!r.length)return{x:[0,1],y:[0,1]};for(var i=1/0,o=-1/0,s=1/0,l=-1/0,d=0,u=r.length;d<u;d++){var c=e[r[d]],h=c.x,v=c.y;h<i&&(i=h),h>o&&(o=h),v<s&&(s=v),v>l&&(l=v)}return{x:[i,o],y:[s,l]}}},{key:"getBBox",value:function(){return this.nodeExtent}},{key:"getCustomBBox",value:function(){return this.customBBox}},{key:"setCustomBBox",value:function(e){return this.customBBox=e,this.scheduleRender(),this}},{key:"kill",value:function(){var e,r,i;this.emit("kill"),this.removeAllListeners(),this.camera.cancelAnimation(),this.unbindCameraHandlers(),window.removeEventListener("resize",this.activeListeners.handleResize),this.mouseCaptor.kill(),this.touchCaptor.kill(),this.internals.hoverResolver.kill(),this.unbindGraphHandlers(),this.clearIndices(),this.clearState(),this.internals.nodeDataCache={},this.internals.edgeDataCache={},this.renderFrame&&(cancelAnimationFrame(this.renderFrame),this.renderFrame=null);for(var o=this.container;o.firstChild;)o.removeChild(o.firstChild);this.nodeProgram.kill(),this.nodeFramePass.kill(),this.edgeProgram.kill(),this.edgeFramePass.kill(),this.internals.labelProgram.kill(),this.internals.edgeLabelProgram.kill(),this.internals.edgeLabelBackgroundProgram.kill(),this.internals.backdropProgram.kill(),this.internals.labelBackgroundProgram.kill(),(e=this.internals.attachmentProgram)===null||e===void 0||e.kill(),(r=this.internals.attachmentManager)===null||r===void 0||r.kill(),this.internals.attachmentProgram=null,this.internals.attachmentManager=null;var s=M(this.customLayerPrograms.values()),l;try{for(s.s();!(l=s.n()).done;){var d=l.value.program;d.kill()}}catch(h){s.e(h)}finally{s.f()}if(this.customLayerPrograms.clear(),this.sdfAtlas&&(this.sdfAtlas=null),this.internals.nodeDataTexture&&(this.internals.nodeDataTexture.kill(),this.internals.nodeDataTexture=null),this.internals.nodeFrameTexture&&(this.internals.nodeFrameTexture.kill(),this.internals.nodeFrameTexture=null),this.internals.edgeDataTexture&&(this.internals.edgeDataTexture.kill(),this.internals.edgeDataTexture=null),this.internals.edgeFrameTexture&&(this.internals.edgeFrameTexture.kill(),this.internals.edgeFrameTexture=null),this.webGLContext){var u;(u=this.webGLContext.getExtension("WEBGL_lose_context"))===null||u===void 0||u.loseContext(),this.webGLContext=null}(i=this.gestureHint)===null||i===void 0||i.kill(),this.gestureHint=null,this.mouseLayer.remove();for(var c in this.extraElements)this.extraElements[c].remove();this.extraElements={}}},{key:"scaleSize",value:function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:1,r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:this.camera.ratio;return e/this.internals.settings.zoomToSizeRatioFunction(r)*(this.getSetting("itemSizesReference")==="positions"?r*this.graphToViewportRatio:1)}},{key:"getStageCanvas",value:function(){return this.stageCanvas}},{key:"getMouseLayer",value:function(){return this.mouseLayer}}])})(An),Go=_c;var xf=Pe(qe());function Oo(n,a){return typeof n=="number"?n:(Y(n)==="object"&&n!==null&&"attribute"in n,a)}function Bo(n){var a=n??{},t=a.cornerRadius,e=a.rotation,r=Oo(t,0),i=Oo(e,0),o=`
`.concat(Hn,`
float sdf_square(vec2 uv, float size, float cornerRadius, float rotation) {
  // Apply rotation if needed
  vec2 p = uv;
  if (rotation != 0.0) {
    p = rotate2D(rotation) * p;
  }

  // Distance to box with given corner radius
  // Based on Inigo Quilez's box SDF: https://iquilezles.org/articles/distfunctions2d/
  vec2 d = abs(p) - vec2(size - cornerRadius);
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - cornerRadius;
}
`);return{name:"square",glsl:o,uniforms:[{name:"u_cornerRadius",type:"float",value:r},{name:"u_rotation",type:"float",value:i}],inradiusFactor:Math.SQRT1_2}}function Wo(n){var a=n??{},t=a.segments,e=t===void 0?16:t,r=`
// Compute control point from curvature
// Control point is placed perpendicular to the midpoint of source-target line
vec2 computeControlPoint(vec2 source, vec2 target, float curvature) {
  vec2 midpoint = 0.5 * (source + target);
  vec2 delta = target - source;
  // Perpendicular direction (rotated 90 degrees)
  vec2 perp = vec2(-delta.y, delta.x);
  float len = length(perp);
  if (len < 0.0001) return midpoint;
  perp = perp / len;
  // Offset by curvature * edge length
  return midpoint + perp * curvature * len;
}

// Position at parameter t \u2208 [0, 1]
vec2 path_curved_position(float t, vec2 source, vec2 target) {
  float curvature = v_curvature;
  vec2 control = computeControlPoint(source, target, curvature);
  float u = 1.0 - t;
  return u * u * source + 2.0 * u * t * control + t * t * target;
}

// Derivative of quadratic Bezier (for efficient arc length computation)
vec2 path_curved_derivative(float t, vec2 source, vec2 target) {
  float curvature = v_curvature;
  vec2 control = computeControlPoint(source, target, curvature);
  // B'(t) = 2(1-t)(P1-P0) + 2t(P2-P1)
  return 2.0 * (1.0 - t) * (control - source) + 2.0 * t * (target - control);
}

// Approximate arc length using 5-point Gauss-Legendre quadrature
float path_curved_length(vec2 source, vec2 target) {
  // Gauss-Legendre 5-point weights and abscissae
  const float x1 = 0.9061798459, x2 = 0.5384693101;
  const float w1 = 0.2369268850, w2 = 0.4786286705, w3 = 0.5688888889;

  // Transform from [-1,1] to [0,1]: t = 0.5 * (x + 1)
  float t1a = 0.5 * (-x1 + 1.0), t1b = 0.5 * (x1 + 1.0);
  float t2a = 0.5 * (-x2 + 1.0), t2b = 0.5 * (x2 + 1.0);

  // Evaluate derivative magnitudes at sample points
  float d1a = length(path_curved_derivative(t1a, source, target));
  float d1b = length(path_curved_derivative(t1b, source, target));
  float d2a = length(path_curved_derivative(t2a, source, target));
  float d2b = length(path_curved_derivative(t2b, source, target));
  float d3 = length(path_curved_derivative(0.5, source, target));

  // Sum weighted samples (factor of 0.5 for interval transformation)
  return 0.5 * (w1 * (d1a + d1b) + w2 * (d2a + d2b) + w3 * d3);
}
`;return{name:"curved",segments:e,glsl:r,uniforms:[],attributes:[{name:"curvature",size:1,type:WebGL2RenderingContext.FLOAT}],variables:{curvature:{type:"number",default:0}},spread:{variable:"curvature",compute:function(o,s,l){return(o-(s-1)/2)*l}}}}function Uo(n){var a=n??{},t=a.lengthRatio,e=t===void 0?5:t,r=a.widthRatio,i=r===void 0?4:r,o=a.margin,s=o===void 0?0:o,l=`
// Arrow SDF: triangle with base at x=0, tip at x=lengthRatio
// uv.x: 0 (base) to lengthRatio (tip), uv.y: [-halfW, +halfW]
// Returns signed distance (negative inside, positive outside)
float extremity_arrow(vec2 uv, float lengthRatio, float widthRatio) {
  float x = uv.x;
  float y = abs(uv.y);
  float halfW = widthRatio * 0.5;

  // Past the tip: euclidean distance to tip point
  if (x > lengthRatio) {
    return length(vec2(x - lengthRatio, y));
  }

  // Back edge: signed distance to x=0 line
  float backDist = -x;

  // Side edge: signed distance to sloped triangle edge
  float clampedX = max(0.0, x);
  float maxY = halfW * (1.0 - clampedX / lengthRatio);
  float sideDist = y - maxY;

  // Convex shape SDF = max of half-plane distances
  return max(backDist, sideDist);
}
`;return{name:"arrow",glsl:l,length:e,widthFactor:i,margin:s,uniforms:[],attributes:[]}}var Ef=Pe(Rn());var Df=Pe(qe());function Ho(n,a){return{type:"number",default:n,variable:a?.variable}}function $o(n,a){return{type:"color",default:n,variable:a?.variable}}function Vo(n,a){return{type:"boolean",default:n,variable:a?.variable}}function qo(n,a){return{type:{enum:n},default:a,variable:!1}}function jo(n,a){return{type:"array",items:n,minItems:a?.minItems}}function tr(n,a){(a==null||a>n.length)&&(a=n.length);for(var t=0,e=Array(a);t<a;t++)e[t]=n[t];return e}function Tc(n){if(Array.isArray(n))return tr(n)}function Sc(n){if(typeof Symbol<"u"&&n[Symbol.iterator]!=null||n["@@iterator"]!=null)return Array.from(n)}function Ec(n,a){if(n){if(typeof n=="string")return tr(n,a);var t={}.toString.call(n).slice(8,-1);return t==="Object"&&n.constructor&&(t=n.constructor.name),t==="Map"||t==="Set"?Array.from(n):t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?tr(n,a):void 0}}function Ac(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function At(n){return Tc(n)||Sc(n)||Ec(n)||Ac()}function Jn(n){"@babel/helpers - typeof";return Jn=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(a){return typeof a}:function(a){return a&&typeof Symbol=="function"&&a.constructor===Symbol&&a!==Symbol.prototype?"symbol":typeof a},Jn(n)}function nr(n){return Jn(n)==="object"&&n!==null&&"attribute"in n}function Xo(n){return typeof n=="string"}function Qn(n){return Jn(n)==="object"&&n!==null&&"attribute"in n}function Rc(n){var a=n.filter(function(m){return m.fill}).length,t=J(a||1),e=n.flatMap(function(m,f){if(m.fill)return[];var g=m.size,y=m.mode,x=y==="pixels",_;return Qn(g)?_="v_borderSize_".concat(f+1):_=J(typeof g=="number"?g:0),x?["  float borderSize_".concat(f+1," = ").concat(_," * context.pixelToUV;")]:["  float borderSize_".concat(f+1," = context.shapeHalfSize * ").concat(_,";")]}).join(`
`),r=n.flatMap(function(m,f){return m.fill?[]:["borderSize_".concat(f+1)]}).join(" + "),i=r||"0.0",o=n.flatMap(function(m,f){return m.fill?["  float borderSize_".concat(f+1," = fillBorderSize;")]:[]}).join(`
`),s=n.map(function(m,f){return"  float boundary_".concat(f+1," = boundary_").concat(f," - borderSize_").concat(f+1,";")}).join(`
`),l=n.map(function(m,f){var g=m.color;return nr(g)?"  vec4 borderColor_".concat(f+1," = v_borderColor_").concat(f+1,";"):"  vec4 borderColor_".concat(f+1," = u_borderColor_").concat(f+1,";")}).join(`
`),d=n.map(function(m,f){return"  borderColor_".concat(f+1,`.a *= bias;
  if (borderSize_`).concat(f+1," <= 2.0 * context.aaWidth) { borderColor_").concat(f+1," = ").concat(f===0?"borderColor_1":"borderColor_".concat(f),"; }")}).join(`
`),u=n.map(function(m,f){return f===0?`if (context.sdf > boundary_1) {
    color = borderColor_1;
  } else `:"if (context.sdf > boundary_".concat(f,` - 2.0 * context.aaWidth) {
    color = mix(borderColor_`).concat(f+1,", borderColor_").concat(f,", (context.sdf - boundary_").concat(f,` + 2.0 * context.aaWidth) / (2.0 * context.aaWidth));
  } else if (context.sdf > boundary_`).concat(f+1,`) {
    color = borderColor_`).concat(f+1,`;
  } else `)}).join(""),c=[].concat(At(n.flatMap(function(m,f){var g=m.color;return nr(g)?["vec4 v_borderColor_".concat(f+1)]:[]})),At(n.flatMap(function(m,f){var g=m.size;return Qn(g)?["float v_borderSize_".concat(f+1)]:[]}))),h=n.flatMap(function(m,f){var g=m.color;return Xo(g)?["vec4 u_borderColor_".concat(f+1)]:[]}),v=[].concat(At(c),At(h)).join(", "),p=Qn(n[0].size),b=`
vec4 layer_border(`.concat(v,`) {
  const float bias = 255.0 / 254.0;

  // Calculate border sizes (using context.shapeSize and context.pixelSize)
`).concat(e,`
`).concat(p?`
  // Early return if first border size is effectively zero (layer disabled)
  if (borderSize_1 <= context.aaWidth) {
    return vec4(0.0);
  }
`:"",`
  // Calculate fill border size (distribute remaining space)
  // Use inradiusFactor to get actual shape depth from the bounding size
  // For circle/square (inradiusFactor=1.0), this equals shapeSize
  // For triangle (inradiusFactor=0.5), this is half of shapeSize
  float shapeDepth = context.shapeSize * context.inradiusFactor;
  float fillBorderSize = (shapeDepth - (`).concat(i,")) / ").concat(t,`;
`).concat(o,`

  // Calculate cumulative boundaries (from outside to inside in SDF space)
  float boundary_0 = 0.0;  // Shape edge at context.sdf=0
`).concat(s,`

  // Set up colors
`).concat(l,`
`).concat(d,`

  // Select color based on SDF position with antialiasing
  // Note: outer edge AA (context.sdf > 0 transition) is handled by the composed generator's smoothstep
  vec4 color = vec4(0.0);
  `).concat(u,"{ color = borderColor_").concat(n.length,`; }

  return color;
}
`);return b}function Ko(n){var a,t=(a=n?.borders)!==null&&a!==void 0?a:[];if(t.length===0)return{name:"border",uniforms:[],attributes:[],glsl:"vec4 layer_border() { return vec4(0.0); }"};var e=WebGL2RenderingContext,r=e.UNSIGNED_BYTE,i=e.FLOAT,o=t.flatMap(function(l,d){var u=l.color;return Xo(u)?[{name:"u_borderColor_".concat(d+1),type:"vec4",value:Mt(u)}]:[]}),s=[].concat(At(t.flatMap(function(l,d){var u=l.color;return nr(u)?[{name:"borderColor_".concat(d+1),size:4,type:r,normalized:!0,source:u.attribute,defaultValue:u.default}]:[]})),At(t.flatMap(function(l,d){var u=l.size;return Qn(u)?[{name:"borderSize_".concat(d+1),size:1,type:i,source:u.attribute,defaultValue:u.default}]:[]})));return{name:"border",uniforms:o,attributes:s,glsl:Rc(t)}}var Pf={borders:jo({size:Ho(.1,{variable:!0}),color:$o("#000000",{variable:!0}),mode:qo(["relative","pixels"],"relative"),fill:Vo(!1)})};var en=[{id:"nagash",code:"NAG",roman:"I",title:"Nagash",path:"../research/nagash/index.html",x:4},{id:"glottkin",code:"GLO",roman:"II",title:"Glottkin",path:"../research/glottkin/index.html",x:60},{id:"khaine",code:"KHA",roman:"III",title:"Khaine",path:"../research/khaine/index.html",x:116},{id:"thanquol",code:"THA",roman:"IV",title:"Thanquol",path:"../research/thanquol/index.html",x:172},{id:"archaon",code:"ARC",roman:"V",title:"Archaon",path:"../research/archaon/index.html",x:228}],re="https://jeremyglebe.com/site.whfb8.mallobaude-english-edition/guide.html",na="end-times-story-graph-positions:v3",ar=["MAL-S01","MAL-S02","MAL-S03","MAL-S04","MAL-S05","MAL-S06","MAL-S07","MAL-S10","MAL-END-01"],Dc=new Set(ar.slice(0,-1).map((n,a)=>`${n}:${ar[a+1]}`)),wc=[{id:"MAL-S01",title:"1. The Year of Woe",x:-210,y:6,kind:"playable",url:`${re}#stage-1`,route:"The optional Daemonic prelude leads into the revolt."},{id:"MAL-S02",title:"2. The Revolt",x:-191,y:6,kind:"playable",url:`${re}#stage-2`,route:"The struggle can repeat across Dukedoms until Aquitaine is selected."},{id:"MAL-REPEAT-S02",title:"Repeat The Revolt",label:"\u21BB",x:-191,y:24.5,kind:"route",routeForKind:"playable",url:`${re}#stage-2`,summary:"The campaign may return to The Revolt in another Dukedom."},{id:"MAL-S03",title:"3. The Battle of Ch\xE2lons",x:-174,y:6,kind:"playable",url:`${re}#stage-3`},{id:"MAL-S04",title:"4. The Betrayal",x:-157,y:6,kind:"playable",url:`${re}#stage-4`},{id:"MAL-S05",title:"5. The Conquest",x:-140,y:6,kind:"playable",url:`${re}#stage-5`,route:"The struggle can repeat until Quenelles is selected. The Revelation may occur from this point onward."},{id:"MAL-REPEAT-S05",title:"Repeat The Conquest",label:"\u21BB",x:-140,y:24.5,kind:"route",routeForKind:"playable",url:`${re}#stage-5`,summary:"The campaign may return to The Conquest in another Dukedom."},{id:"MAL-REVELATION",title:"The Revelation",x:-143,y:-17.5,kind:"event",url:`${re}#revelation`,route:"Mallobaude's true nature changes the armies and unlocks two campaign interludes."},{id:"MAL-RED-DUKE",title:"The Red Duke",x:-143,y:-42,kind:"playable",url:`${re}#red-duke`,route:"An optional interlude; play returns to the interrupted campaign stage."},{id:"MAL-ASRAI",title:"The Asrai",x:-163,y:-17.5,kind:"event",url:`${re}#asrai`,route:"The alliance changes, then play returns to the interrupted campaign stage."},{id:"MAL-S06",title:"6. The Battle of Quenelles",x:-122,y:6,kind:"playable",url:`${re}#stage-6`,route:"Mallobaude's victory opens the Road to Couronne; Louen's victory begins the Serpent's Flight."},{id:"MAL-S07",title:"7. The Road to Couronne",x:-104,y:18,kind:"playable",url:`${re}#stage-7`,route:"The route can repeat, detour through La Maisontaal, or advance to Couronne."},{id:"MAL-REPEAT-S07",title:"Repeat The Road to Couronne",label:"\u21BB",x:-99,y:8.5,kind:"route",routeForKind:"playable",url:`${re}#stage-7`,summary:"The campaign may return to the Road to Couronne through another Dukedom."},{id:"MAL-S08",title:"8. The Twelfth Battle of La Maisontaal",x:-117,y:24.5,kind:"playable",url:`${re}#stage-8`,route:"A Rebel victory opens the duel for Alakanash; a Loyalist victory returns to the road."},{id:"MAL-S09",title:"9. The Duel for Alakanash",x:-102,y:31,kind:"playable",url:`${re}#stage-9`,route:"After the duel, the campaign returns to the Road to Couronne."},{id:"MAL-S10",title:"10. The Battle of Couronne",x:-85,y:29,kind:"playable",url:`${re}#stage-10`,route:"Its result selects the Coronation of Gilles or the Vampire King conclusion."},{id:"MAL-S11",title:"11. The Serpent's Flight",x:-104,y:-9.5,kind:"playable",url:`${re}#stage-11`,route:"The pursuit can repeat until Mousillon is selected."},{id:"MAL-REPEAT-S11",title:"Continue The Serpent's Flight",label:"\u21BB",x:-119,y:-9.5,kind:"route",routeForKind:"playable",url:`${re}#stage-11`,summary:"The pursuit may continue before Mousillon is selected."},{id:"MAL-S12",title:"12. The Siege of Mousillon",x:-75,y:-9.5,kind:"playable",url:`${re}#stage-12`,route:"Its result selects one of the campaign's three written conclusions."},{id:"MAL-END-01",title:"The Coronation of Gilles",x:-32,y:46,kind:"ending",url:`${re}#conclusion-1`,route:"The published canonical conclusion joins the opening record in Nagash."},{id:"MAL-END-02",title:"The Triumph of Louen",x:-32,y:-37,kind:"ending",url:`${re}#conclusion-2`},{id:"MAL-END-03",title:"The Vampire King",x:-32,y:13.5,kind:"ending",url:`${re}#conclusion-3`}],Lc=[{source:"MAL-S01",target:"MAL-S02",label:"Continue"},{source:"MAL-S02",target:"MAL-REPEAT-S02",label:"Another Dukedom",curvature:.24},{source:"MAL-REPEAT-S02",target:"MAL-S02",label:"Try again",curvature:.24},{source:"MAL-S02",target:"MAL-S03",label:"Aquitaine selected"},{source:"MAL-S03",target:"MAL-S04",label:"Continue"},{source:"MAL-S04",target:"MAL-S05",label:"Continue"},{source:"MAL-S05",target:"MAL-REPEAT-S05",label:"Another Dukedom",curvature:.24},{source:"MAL-REPEAT-S05",target:"MAL-S05",label:"Try again",curvature:.24},{source:"MAL-S05",target:"MAL-REVELATION",label:"Reveal Mallobaude"},{source:"MAL-REVELATION",target:"MAL-S05",label:"Return",curvature:.2},{source:"MAL-REVELATION",target:"MAL-RED-DUKE",label:"Optional interlude"},{source:"MAL-RED-DUKE",target:"MAL-REVELATION",label:"Return",curvature:.2},{source:"MAL-REVELATION",target:"MAL-ASRAI",label:"Alliance changes"},{source:"MAL-ASRAI",target:"MAL-REVELATION",label:"Return",curvature:.2},{source:"MAL-S05",target:"MAL-S06",label:"Quenelles selected"},{source:"MAL-S06",target:"MAL-S07",label:"Mallobaude wins"},{source:"MAL-S06",target:"MAL-S11",label:"Louen wins"},{source:"MAL-S07",target:"MAL-REPEAT-S07",label:"Another Dukedom",curvature:.24},{source:"MAL-REPEAT-S07",target:"MAL-S07",label:"Try again",curvature:.24},{source:"MAL-S07",target:"MAL-S08",label:"La Maisontaal detour"},{source:"MAL-S08",target:"MAL-S09",label:"Rebels win"},{source:"MAL-S08",target:"MAL-S07",label:"Loyalists win",curvature:.35},{source:"MAL-S09",target:"MAL-S07",label:"Return",curvature:.22},{source:"MAL-S07",target:"MAL-S10",label:"Couronne selected"},{source:"MAL-S11",target:"MAL-REPEAT-S11",label:"Continue pursuit",curvature:.24},{source:"MAL-REPEAT-S11",target:"MAL-S11",label:"Continue pursuit",curvature:.24},{source:"MAL-S11",target:"MAL-S12",label:"Mousillon selected"},{source:"MAL-S10",target:"MAL-END-01",label:"Loyalists win"},{source:"MAL-S10",target:"MAL-END-03",label:"Mallobaude wins"},{source:"MAL-S12",target:"MAL-END-01",label:"Gilles returns",curvature:.35},{source:"MAL-S12",target:"MAL-END-02",label:"Louen survives"},{source:"MAL-S12",target:"MAL-END-03",label:"Mallobaude wins",curvature:-.35}],Te={event:"#5f594f",battle:"#9f3027",playable:"#c7a45b",ending:"#d6ba76",route:"#58789b",dim:"#2c2925",edge:"#524a41",edgeActive:"#c7a45b",prelude:"#58789b",sacred:"#e0b85b"},Cc={event:"Story event",battle:"Narrative battle",playable:"Playable battle",ending:"Official alternate",route:"Repeat route"},G={graph:null,renderer:null,nodes:new Map,activeVolumes:new Set(["prelude",...en.map(n=>n.id)]),activeKinds:new Set(["event","battle","playable","ending"]),selectedNode:null,hoveredNode:null,hoveredEdge:null,selectedNeighbors:new Set,authoredPositions:new Map,sacredTimeline:!0,sacredNodes:new Set,sacredEdges:new Set,sacredCanvas:null},it=document.querySelector("#story-graph"),rr=document.querySelector("#graph-loading"),ir=document.querySelector("#graph-details"),wt=document.querySelector("#graph-search"),$e=document.querySelector("#search-results");kc().catch(n=>{console.error(n),rr.innerHTML="<p>Unable to assemble the graph. The research pages remain available from the navigation above.</p>",rr.classList.add("graph-load-error")});async function kc(){let n=await Promise.all(en.map(Pc)),a=new te({type:"directed",multi:!0,allowSelfLoops:!0});G.graph=a,Mc(a,wc);let t=null,e=[];n.forEach(({book:r,events:i,battles:o})=>{let s=Nc(i,o);i.forEach((l,d)=>{let u=s.get(l.id)||[],h=u.some(b=>b.playable)?"playable":u.length?"battle":"event",v=zc(r,d),p={...l,kind:h,battles:u,book:r,volume:r.id,provenance:"canon",x:v.x,y:v.y,url:`${r.path}#${l.chapterId}`};if(G.nodes.set(p.id,p),e.push(p),a.addNode(p.id,{x:p.x,y:p.y,size:lr(h),color:Te[h],label:p.title,shape:"circle",kind:h,volume:r.id,provenance:"canon",...Bc()}),d>0){let b=i[d-1].id;a.addDirectedEdgeWithKey(`sequence:${b}:${p.id}`,b,p.id,{path:"line",head:"arrow",color:Te.edge,size:1.05,label:"Then",relation:"sequence"})}}),t&&i[0]&&a.addDirectedEdgeWithKey(`volume:${t}:${i[0].id}`,t,i[0].id,{path:"curved",head:"arrow",curvature:.12,color:"#806b3f",size:1.4,label:`Continue to ${r.title}`,relation:"volume"}),t=i.at(-1)?.id||t}),Gc(a),Oc(a),Hc(a),Xc(a),Kc(a),$c(a),nh(),ch(e),(location.hostname==="127.0.0.1"||location.hostname==="localhost")&&(document.documentElement.dataset.graphDiagnostics=JSON.stringify([...G.nodes.values()].map(r=>({id:r.id,title:r.title,volume:r.volume,kind:r.kind,battles:(r.battles||[]).map(i=>i.id)})))),rr.hidden=!0}async function Pc(n){let a=await fetch(n.path);if(!a.ok)throw new Error(`Could not load ${n.title}: ${a.status}`);let t=await a.text(),e=new DOMParser().parseFromString(t,"text/html");return{book:n,events:Fc(e,n),battles:Ic(e,n)}}function Fc(n,a){let t=[];return n.querySelectorAll(".chapter-block").forEach((e,r)=>{let i=e.id,o=ce(e.querySelector(".chapter-heading h3")),s=ce(e.querySelector(".chapter-heading span")),l=ce(e.querySelector(".chapter-heading > p"));e.querySelectorAll(".chronology-entry").forEach((d,u)=>{let c=ce(d.querySelector(".entry-index small")),h=[...d.querySelectorAll(".source-list li")].map(ce);t.push({id:c,title:ce(d.querySelector(".entry-body > h3")),summary:ce(d.querySelector(".entry-body > p")),consequence:ce(d.querySelector(".consequence p")),sources:h,chapterId:i,chapterKey:c.replace(/-E\d+$/i,""),chapterTitle:o,chapterLabel:s,dateBand:l,chapterIndex:r,eventIndex:u,pagesI:Rt(h,"I"),pagesII:Rt(h,"II"),volume:a.id})})}),t}function Ic(n,a){let t=n.querySelector('section[aria-labelledby="battles-title"]');if(!t)return[];let e=[...t.querySelectorAll(".battle-card")];return e.length?e.map(r=>{let i={};r.querySelectorAll("dl > div").forEach(u=>{i[ce(u.querySelector("dt")).toLowerCase()]=ce(u.querySelector("dd"))});let o=ce(r.querySelector(".battle-card-header > span")),s=[...r.querySelectorAll(".source-list li")].map(ce),l=i["official support"]||"",d=[...s,l];return{id:o,title:ce(r.querySelector(".battle-card-header h3")),location:ce(r.querySelector(".battle-card-header p")),outcome:i["canonical result"]||"",officialSupport:l,sources:s,chapterKey:o.replace(/-B\d+$/i,""),pagesI:Rt(d,"I"),pagesII:Rt(d,"II"),playable:Zo(l),volume:a.id}}):[...t.querySelectorAll(".scenario-table tbody tr")].map(r=>{let i=[...r.querySelectorAll("td")].map(ce),[o,s,l,d]=i,u=[d||""];return{id:o,title:s,location:"",outcome:l,officialSupport:d,sources:d?[d]:[],chapterKey:o.replace(/-B\d+$/i,""),pagesI:Rt(u,"I"),pagesII:Rt(u,"II"),playable:Zo(d),volume:a.id}}).filter(r=>/-B\d+$/i.test(r.id))}function Nc(n,a){let t=new Map;return a.forEach(e=>{let i=n.filter(l=>l.chapterKey===e.chapterKey).map(l=>({event:l,score:Yo(l,e)})).filter(({score:l})=>Number.isFinite(l)).sort((l,d)=>d.score-l.score||l.event.eventIndex-d.event.eventIndex);i.length||(i=n.map(l=>({event:l,score:Yo(l,e)})).filter(({score:l})=>Number.isFinite(l)).sort((l,d)=>d.score-l.score||l.event.chapterIndex-d.event.chapterIndex||l.event.eventIndex-d.event.eventIndex));let o=i[0]?.event;if(!o)return;let s=t.get(o.id)||[];s.push(e),t.set(o.id,s)}),t}function Yo(n,a){let t=ta(n.pagesI,a.pagesI),e=ta(n.pagesII,a.pagesII),r=ea(n.title),i=ea(`${n.title} ${n.summary}`),o=ea(a.title),s=ea(`${a.title} ${a.location}`),l=ta(r,o),d=ta(i,s),u=Lt(`${n.title} ${n.summary}`),c=Lt(a.title.replace(/^(battle|siege|defence|defense|fall) (of|at) /i,"")),h=c.length>5&&u.includes(c)?45:0;return!t&&!e&&!l&&!d&&!h?Number.NEGATIVE_INFINITY:e*120+t*4+l*24+d*6+h}function Rt(n,a){let t=new Set;return n.forEach(e=>{let r=String(e),i=a==="I"?/(?:Book\s+I\b[^0-9]*|(?:^|[;·])\s*I(?!I)\s+)([0-9][0-9\s,–—-]*)/i:/(?:Book\s+II\b[^0-9]*|(?:^|[;·])\s*II\s+)([0-9][0-9\s,–—-]*)/i,o=r.match(i);if(!o)return;o[1].split(",").forEach(l=>{let d=l.trim().match(/^(\d+)\s*[–—-]\s*(\d+)$/);if(d){let c=Number(d[1]),h=Number(d[2]);for(let v=c;v<=h;v+=1)t.add(v);return}let u=l.trim().match(/^\d+$/);u&&t.add(Number(u[0]))})}),t}function Zo(n=""){let a=n.toLowerCase();return!a||/no (?:dedicated |naval |battlefield |playable )?scenario|reported after the fact|scenario prologue only|briefly reported/.test(a)||/threshold recap/.test(a)?!1:/scenario|campaign|linked framework/.test(a)}function zc(n,a){let e=Math.floor(a/6),r=a%6,i=e%2===0?r:5-r;return{x:n.x+i*5.5,y:46-e*9.5}}function Mc(n,a){a.forEach(t=>{let e={...t,volume:"prelude",provenance:"prelude",book:{id:"prelude",roman:"P",title:"The Revolt of Mallobaude"},chapterLabel:t.kind==="route"?"Campaign routing":"Standalone campaign prelude",chapterTitle:t.kind==="route"?"Repeat route":"The Bretonnian Civil War",summary:t.summary||"This campaign stage remains on the standalone Revolt of Mallobaude site.",sources:[],battles:[]};G.nodes.set(t.id,e),n.addNode(t.id,{x:t.x,y:t.y,size:t.kind==="ending"?9:lr(t.kind),color:Te[t.kind],label:t.label||t.title,shape:"circle",kind:t.kind,routeForKind:t.routeForKind,volume:"prelude",provenance:"prelude",labelVisibility:t.kind==="route"?"visible":"auto",...Wc()})}),Lc.forEach(({source:t,target:e,label:r,curvature:i},o)=>{n.addDirectedEdgeWithKey(`prelude:${o}:${t}:${e}`,t,e,{path:i===void 0?"line":"curved",head:"arrow",...i===void 0?{}:{curvature:i},color:"#496681",size:1.2,label:r,relation:"prelude"})})}function Gc(n){let a="ARC-OFFICIAL-ALT-01",t=n.hasNode("ARC-C5-E01")?n.getNodeAttributes("ARC-C5-E01"):{x:en.at(-1).x,y:0},e={id:a,title:"The apocalypse is halted",summary:"In the published Halting the Apocalypse campaign, an Incarnate Host victory explicitly averts the world's ending, at least for an unknown time.",consequence:"The official rules stop here; what follows is deliberately left unresolved.",sources:["Archaon Book II \xB7 PDF pp. 11\u201312, 79\u201380"],chapterId:"scenarios-title",chapterLabel:"Official rules branch",chapterTitle:"Halting the Apocalypse",kind:"ending",battles:[],book:en.at(-1),volume:"archaon",provenance:"official-alternate",x:t.x+15,y:t.y-12,url:"../research/archaon/#scenarios-title"};G.nodes.set(a,e),n.addNode(a,{x:e.x,y:e.y,size:lr("ending"),color:Te.ending,label:e.title,shape:"square",kind:"ending",volume:"archaon",provenance:"official-alternate",...Uc()}),n.hasNode("ARC-C5-E01")&&n.addDirectedEdgeWithKey("official-alt:archaon","ARC-C5-E01",a,{path:"curved",head:"arrow",curvature:-.24,color:Te.edgeActive,size:1.6,relation:"official-alternate",label:"Incarnate Host victory"})}function Oc(n){!n.hasNode("MAL-END-01")||!n.hasNode("NAG-P-E04")||n.addDirectedEdgeWithKey("prelude-to-nagash","MAL-END-01","NAG-P-E04",{path:"curved",head:"arrow",curvature:.15,color:"#9b824d",size:1.5,relation:"source-bridge",label:"Continues in Nagash"})}function or(n,a,t,e,r,i){return{borderOuterSize:n,borderOuterColor:a,borderMiddleSize:t,borderMiddleColor:e,borderInnerSize:r,borderInnerColor:i}}function Bc(){return or(.11,"#f0e6d0",.07,"#0b0b0b",.07,"#f0e6d0")}function Wc(){return or(.16,Te.prelude,.07,"#0b0b0b",0,Te.prelude)}function Uc(){return or(.08,"#f0e6d0",.04,"#0b0b0b",0,"#f0e6d0")}function Hc(n){let a=new Set(ar);G.sacredNodes=new Set,G.sacredEdges=new Set,n.forEachNode((t,e)=>{(e.provenance==="canon"||a.has(t))&&(G.sacredNodes.add(t),n.setNodeAttribute(t,"sacred",!0))}),n.forEachEdge((t,e,r,i)=>{let o=e.relation==="sequence"||e.relation==="volume",s=e.relation==="prelude"&&Dc.has(`${r}:${i}`),l=e.relation==="source-bridge";(o||s||l)&&(G.sacredEdges.add(t),n.setEdgeAttribute(t,"sacred",!0))})}function $c(n){let a=new Go(n,it,{primitives:{depthLayers:["edges","sacredEdges","nodes","topEdges","sacredNodes","topNodes"],nodes:{shapes:[gt(),Bo({cornerRadius:0})],variables:{borderOuterSize:{type:"number",default:.11},borderOuterColor:{type:"color",default:"#f0e6d0"},borderMiddleSize:{type:"number",default:.07},borderMiddleColor:{type:"color",default:"#0b0b0b"},borderInnerSize:{type:"number",default:.07},borderInnerColor:{type:"color",default:"#f0e6d0"}},layers:[Ko({borders:[{size:{attribute:"borderOuterSize"},color:{attribute:"borderOuterColor"},mode:"relative"},{size:{attribute:"borderMiddleSize"},color:{attribute:"borderMiddleColor"},mode:"relative"},{size:{attribute:"borderInnerSize"},color:{attribute:"borderInnerColor"},mode:"relative"},{size:0,color:{attribute:"color"},fill:!0}]})],label:{font:{family:"Georgia, serif",size:13,weight:"normal"},color:"#e6ddca",margin:4},backdrop:{color:{attribute:"backdropColor",default:"rgba(11, 11, 11, 0.94)"},shadowColor:{attribute:"backdropShadowColor",default:"rgba(0, 0, 0, 0.65)"},shadowBlur:{attribute:"backdropShadowBlur",default:12},padding:{attribute:"backdropPadding",default:5}}},edges:{paths:[Gt(),Wo(),Ot()],extremities:[Uo({lengthRatio:5,widthRatio:3.4})],layers:[we()],defaultHead:"arrow",defaultTail:"none",label:{font:{family:"Georgia, serif",size:11,weight:"normal"},color:"#ded2bc",position:"auto",margin:5}}},styles:{nodes:[Sn.nodes,{shape:{attribute:"shape",defaultValue:"circle"},borderOuterSize:{attribute:"borderOuterSize",defaultValue:.11},borderOuterColor:{attribute:"borderOuterColor",defaultValue:"#f0e6d0"},borderMiddleSize:{attribute:"borderMiddleSize",defaultValue:.07},borderMiddleColor:{attribute:"borderMiddleColor",defaultValue:"#0b0b0b"},borderInnerSize:{attribute:"borderInnerSize",defaultValue:.07},borderInnerColor:{attribute:"borderInnerColor",defaultValue:"#f0e6d0"},labelColor:"#e6ddca",labelFont:"Georgia, serif",labelSize:13,depth:"nodes",cursor:"grab",backdropArea:"node",backdropVisibility:"hidden"}],edges:[Sn.edges,{path:{attribute:"path",defaultValue:"line"},head:{attribute:"head",defaultValue:"arrow"},tail:"none",curvature:{attribute:"curvature",defaultValue:0},labelColor:"#ded2bc",labelFont:"Georgia, serif",labelSize:11,labelPosition:"auto",depth:"edges",cursor:"pointer"}]},settings:{allowInvalidContainer:!1,itemSizesReference:"screen",autoRescale:"once",labelDensity:.08,labelGridCellSize:110,labelRenderedSizeThreshold:14,renderEdgeLabels:!0,minEdgeThickness:.8,enableEdgeEvents:!0,enableNodeDrag:!0,enableCameraMouseRotation:!1,minCameraRatio:.04,maxCameraRatio:2.5},nodeReducer:(t,e,r)=>eh(t,e,r),edgeReducer:(t,e,r)=>th(t,e,r)});G.renderer=a,a.setCustomBBox(a.getBBox()),qc(a,n),a.on("enterNode",({node:t})=>{G.hoveredNode=t,it.classList.add("is-node-hovered"),a.refresh()}),a.on("leaveNode",()=>{G.hoveredNode=null,it.classList.contains("is-dragging-node")||it.classList.remove("is-node-hovered"),a.refresh()}),a.on("enterEdge",({edge:t})=>{G.hoveredEdge=t,a.refresh()}),a.on("leaveEdge",()=>{G.hoveredEdge=null,a.refresh()}),a.on("clickNode",({node:t})=>sr(t,!0)),a.on("clickStage",()=>as()),Vc(a,n)}function Vc(n,a){n.on("nodeDragStart",()=>{it.classList.add("is-dragging-node")}),n.on("nodeDrag",({allDraggedNodes:t})=>{t.forEach(e=>{let r=a.getNodeAttributes(e),i=G.nodes.get(e);i&&Object.assign(i,{x:r.x,y:r.y})})}),n.on("nodeDragEnd",()=>{Yc(a),it.classList.remove("is-dragging-node"),it.classList.remove("is-node-hovered")})}function qc(n,a){let t=n.createCanvas("sacred-timeline",{beforeLayer:"stage",style:{inset:"0",pointerEvents:"none"}});G.sacredCanvas=t;let e=()=>jc(n,a,t);n.on("afterRender",e),n.on("resize",e),requestAnimationFrame(e)}function jc(n,a,t){let e=t.getContext("2d");if(!e)return;let{width:r,height:i}=n.getDimensions(),o=window.devicePixelRatio||1,s=Math.max(1,Math.round(r*o)),l=Math.max(1,Math.round(i*o));if((t.width!==s||t.height!==l)&&(t.width=s,t.height=l,t.style.width=`${r}px`,t.style.height=`${i}px`),e.setTransform(o,0,0,o,0,0),e.clearRect(0,0,r,i),!G.sacredTimeline)return;let d=[...G.sacredEdges].filter(u=>{let c=a.source(u),h=a.target(u);return Dt(a.getNodeAttributes(c))&&Dt(a.getNodeAttributes(h))});e.save(),e.globalCompositeOperation="lighter",e.lineCap="round",e.lineJoin="round",e.strokeStyle="rgba(224, 184, 91, 0.13)",e.lineWidth=5,e.shadowColor="rgba(255, 213, 105, 0.65)",e.shadowBlur=10,Qo(e,n,a,d),e.stroke(),e.strokeStyle="rgba(255, 232, 160, 0.23)",e.lineWidth=1.8,e.shadowBlur=4,Qo(e,n,a,d),e.stroke(),e.strokeStyle="rgba(255, 222, 128, 0.2)",e.lineWidth=1.25,e.shadowBlur=6,G.sacredNodes.forEach(u=>{if(!a.hasNode(u))return;let c=a.getNodeAttributes(u);if(!Dt(c))return;let h=n.getNodeDisplayData(u);if(!h||h.visibility==="hidden")return;let v=n.graphToViewport({x:c.x,y:c.y}),p=Math.max(3,n.scaleSize(h.size)+3.5);e.beginPath(),e.arc(v.x,v.y,p,0,Math.PI*2),e.stroke()}),e.restore()}function Qo(n,a,t,e){n.beginPath(),e.forEach(r=>{let i=t.getNodeAttributes(t.source(r)),o=t.getNodeAttributes(t.target(r)),s=t.getEdgeAttributes(r),l=a.graphToViewport({x:i.x,y:i.y}),d=a.graphToViewport({x:o.x,y:o.y});if(n.moveTo(l.x,l.y),s.path==="curved"){let u=Number(s.curvature)||0,c=d.x-l.x,h=d.y-l.y,v=(l.x+d.x)/2,p=(l.y+d.y)/2,b=v-h*u,m=p+c*u;n.quadraticCurveTo(b,m,d.x,d.y);return}n.lineTo(d.x,d.y)})}function Xc(n){n.forEachNode((a,t)=>{G.authoredPositions.set(a,{x:t.x,y:t.y})})}function Kc(n){let a=Zc();Object.entries(a).forEach(([t,e])=>{if(!n.hasNode(t)||!Qc(e))return;n.mergeNodeAttributes(t,{x:e.x,y:e.y});let r=G.nodes.get(t);r&&Object.assign(r,e)})}function Yc(n){let a={};n.forEachNode((t,e)=>{let r=G.authoredPositions.get(t);!r||Math.abs(e.x-r.x)<.001&&Math.abs(e.y-r.y)<.001||(a[t]={x:e.x,y:e.y})});try{Object.keys(a).length?localStorage.setItem(na,JSON.stringify(a)):localStorage.removeItem(na)}catch{}}function Zc(){try{let n=JSON.parse(localStorage.getItem(na)||"{}");return n&&typeof n=="object"&&!Array.isArray(n)?n:{}}catch{return{}}}function Qc(n){return n&&Number.isFinite(n.x)&&Number.isFinite(n.y)}function Jc(){G.graph.updateEachNodeAttributes((n,a)=>{let t=G.authoredPositions.get(n);if(!t)return a;let e=G.nodes.get(n);return e&&Object.assign(e,t),{...a,x:t.x,y:t.y}},{attributes:["x","y"]});try{localStorage.removeItem(na)}catch{}G.renderer.setCustomBBox(null),G.renderer.refresh(),G.renderer.setCustomBBox(G.renderer.getBBox())}function eh(n,a,t){let e={...a};if(!Dt(t))return e.visibility="hidden",e;let r=G.selectedNode===n,i=G.hoveredNode===n;return G.sacredTimeline&&G.sacredNodes.has(n)&&(e.borderOuterColor=Te.sacred,e.depth="sacredNodes"),G.selectedNode&&!r&&!G.selectedNeighbors.has(n)&&(e.color=Te.dim,e.label="",e.labelVisibility="hidden"),(r||i)&&(e.size=a.size*(r?1.55:1.3),e.labelVisibility="visible",e.backdropVisibility="visible",e.backdropColor="rgba(11, 11, 11, 0.92)",e.backdropShadowColor=r?"rgba(224, 184, 91, 0.72)":"rgba(0, 0, 0, 0.72)",e.backdropShadowBlur=r?18:12,e.backdropPadding=5,e.depth="topNodes",e.zIndex=10),e}function th(n,a,t){let e={...a},r=G.graph.source(n),i=G.graph.target(n),o=G.graph.getNodeAttributes(r),s=G.graph.getNodeAttributes(i);if(!Dt(o)||!Dt(s))return e.visibility="hidden",e;let l=G.selectedNode&&(r===G.selectedNode||i===G.selectedNode),d=G.hoveredNode&&(r===G.hoveredNode||i===G.hoveredNode),u=G.hoveredEdge===n,c=u;if(G.sacredTimeline&&G.sacredEdges.has(n)&&(e.color=Te.sacred,e.size=Math.max(1.45,a.size||1),e.depth="sacredEdges",e.zIndex=2),G.selectedNode){let h=l;e.color=h?Te.edgeActive:"#25231f",e.size=h?Math.max(1.8,a.size||1):.35,e.depth=h?"topEdges":"edges",e.zIndex=h?5:0}return!G.selectedNode&&d&&(e.color=Te.edgeActive,e.size=Math.max(1.55,a.size||1),e.depth="topEdges",e.zIndex=4),u&&(e.color="#f0e6d0",e.size=Math.max(2.2,a.size||1),e.depth="topEdges",e.zIndex=7),e.labelVisibility=c?"visible":"hidden",c||(e.label=""),e}function Dt(n){let a=n.kind==="route"?G.activeKinds.has(n.routeForKind):G.activeKinds.has(n.kind);return G.activeVolumes.has(n.volume)&&a}function nh(){document.querySelectorAll('input[name="volume"]').forEach(n=>{n.addEventListener("change",()=>{ns(G.activeVolumes,n.value,n.checked),G.renderer.refresh()})}),document.querySelectorAll('input[name="kind"]').forEach(n=>{n.addEventListener("change",()=>{ns(G.activeKinds,n.value,n.checked),G.renderer.refresh()})}),document.querySelector("#sacred-timeline").addEventListener("change",n=>{G.sacredTimeline=n.currentTarget.checked,G.renderer.refresh()}),wt.addEventListener("input",ah),wt.addEventListener("keydown",n=>{if(n.key==="Escape"&&ts(),n.key==="Enter"){let a=$e.querySelector("button");a&&a.click()}}),document.querySelector("#clear-search").addEventListener("click",ts),document.querySelector("#reset-graph").addEventListener("click",uh)}function ah(){let n=Lt(wt.value);if($e.replaceChildren(),n.length<2)return;let a=[...G.nodes.values()].map(t=>({node:t,score:rh(t,n)})).filter(({score:t})=>t>0).sort((t,e)=>e.score-t.score||t.node.title.localeCompare(e.node.title));if(a.slice(0,8).forEach(({node:t})=>{let e=document.createElement("button");e.type="button",e.className="search-result",e.innerHTML=`<strong>${se(t.title)}</strong><small>${se(rs(t))} \xB7 ${se(is(t))}</small>`,e.addEventListener("click",()=>{dh(t),sr(t.id,!0),$e.replaceChildren()}),$e.append(e)}),!a.length)$e.innerHTML='<p class="search-more">No matching event</p>';else if(a.length>8){let t=document.createElement("p");t.className="search-more",t.textContent=`${a.length-8} more matches\u2014keep typing to narrow the list.`,$e.append(t)}}function rh(n,a){let t=Lt(n.title),e=Lt([n.summary,n.consequence,n.chapterTitle,n.dateBand,...(n.battles||[]).flatMap(r=>[r.title,r.location,r.outcome])].join(" "));return t===a?100:t.startsWith(a)?70:t.includes(a)?50:e.includes(a)?20:0}function sr(n,a=!1){let t=G.nodes.get(n);if(t&&(G.selectedNode=n,G.selectedNeighbors=new Set(G.graph.neighbors(n)),ih(t),G.renderer.refresh(),a)){let e=G.renderer.getNodeDisplayData(n);if(e){let r=G.graph.degree(n),i=r>=5?.29:r>=3?.23:.18;G.renderer.getCamera().animate({x:e.x,y:e.y,ratio:i},{duration:550})}}}function as(){G.selectedNode=null,G.hoveredEdge=null,G.selectedNeighbors=new Set,lh(),G.renderer.refresh()}function ih(n){let a=n.provenance==="canon"?"Published canon":n.provenance==="prelude"?"Standalone fan-book prelude":"Official noncanonical result",t=n.provenance==="prelude"?"prelude-source":"",e=(n.battles||[]).map(s=>`
    <div class="battle-reference">
      <strong>${se(s.title)}</strong>
      ${s.outcome?`<p>${se(s.outcome)}</p>`:""}
      ${s.officialSupport?`<p class="battle-support">${se(s.officialSupport)}</p>`:""}
    </div>
  `).join(""),r=(n.sources||[]).map(s=>`<li>${se(s)}</li>`).join(""),i=n.provenance==="prelude"?"Open this stage on the Mallobaude site \u2192":"Open the complete research entry \u2192",o=oh(n.id);ir.innerHTML=`
    <div class="details-content">
      <div class="details-meta">
        <span class="kind-${se(n.kind)}">${se(is(n))}</span>
        <span class="${t}">${se(a)}</span>
        <span>${se(rs(n))}</span>
      </div>
      <p class="details-id">${se(n.id)}</p>
      <h2>${se(n.title)}</h2>
      <p class="details-summary">${se(n.summary)}</p>
      ${n.route?`<div class="details-section"><h3>Campaign route</h3><p>${se(n.route)}</p></div>`:""}
      ${o}
      ${n.consequence?`<div class="details-section"><h3>State change</h3><p>${se(n.consequence)}</p></div>`:""}
      ${e?`<div class="details-section"><h3>Recorded conflict support</h3>${e}</div>`:""}
      ${r?`<div class="details-section"><h3>Sources</h3><ul class="details-sources">${r}</ul></div>`:""}
      <a class="details-link" href="${os(n.url)}"${n.provenance==="prelude"?' target="_blank" rel="noopener"':""}>${i}</a>
    </div>
  `,ir.querySelectorAll("[data-connection-node]").forEach(s=>{s.addEventListener("click",()=>sr(s.dataset.connectionNode,!0))})}function oh(n){let a=G.graph.outEdges(n).map(i=>Jo(i,"outgoing")),t=G.graph.inEdges(n).filter(i=>G.graph.source(i)!==n).map(i=>Jo(i,"incoming"));if(!a.length&&!t.length)return"";let e=a.map(es).join(""),r=t.map(es).join("");return`
    <div class="details-section details-connections">
      <h3>Connections</h3>
      ${r?`<p class="connection-group-label">Arrives from</p>${r}`:""}
      ${e?`<p class="connection-group-label">Leads to</p>${e}`:""}
    </div>
  `}function Jo(n,a){let t=G.graph.getEdgeAttributes(n),e=G.graph.source(n),r=G.graph.target(n),i=e===r,o=a==="outgoing"?r:e;return{direction:a,label:sh(t,a,i),neighborId:o,neighbor:G.nodes.get(o),selfLoop:i}}function sh(n,a,t){return t?`${n.label||"Repeat"} \xB7 loops back here`:n.relation==="sequence"?a==="outgoing"?"Next in the published chronology":"Previous in the published chronology":n.relation==="volume"&&a==="incoming"?"Previous End Times volume":n.label||(a==="outgoing"?"Then":"Previously")}function es(n){let a=n.direction==="outgoing"?"\u2192":"\u2190",t=n.selfLoop?"This event may repeat":n.neighbor?.title||n.neighborId,e=n.selfLoop?"div":"button",r=n.selfLoop?'class="connection-link connection-loop"':`class="connection-link" type="button" data-connection-node="${os(n.neighborId)}"`;return`
    <${e} ${r}>
      <span class="connection-arrow" aria-hidden="true">${a}</span>
      <span><strong>${se(n.label)}</strong><small>${se(t)}</small></span>
    </${e}>
  `}function lh(){ir.innerHTML=`
    <div class="details-empty">
      <p class="eyebrow">Select a node</p>
      <h2>The record opens here.</h2>
      <p>Choose any point in the graph\u2014or search by title, place, or character\u2014to see what leads into it, what follows it, and the complete supporting record.</p>
      <div class="details-principle"><span>Visual grammar</span><p>Arrows point forward, every possible route remains visible, and any node can be dragged into a clearer position. Color answers <em>what can be played?</em></p></div>
    </div>
  `}function dh(n){let a=n.kind==="route"?n.routeForKind:n.kind;G.activeVolumes.add(n.volume),G.activeKinds.add(a);let t=document.querySelector(`input[name="volume"][value="${n.volume}"]`),e=document.querySelector(`input[name="kind"][value="${a}"]`);t&&(t.checked=!0),e&&(e.checked=!0)}function ts(){wt.value="",$e.replaceChildren(),wt.focus()}function uh(){document.querySelectorAll('input[name="volume"], input[name="kind"]').forEach(n=>{n.checked=!0}),document.querySelector("#sacred-timeline").checked=!0,G.activeVolumes=new Set(["prelude",...en.map(n=>n.id)]),G.activeKinds=new Set(["event","battle","playable","ending"]),G.sacredTimeline=!0,wt.value="",$e.replaceChildren(),as(),Jc(),G.renderer.getCamera().reset({duration:500})}function ch(n){let a=[...G.nodes.values()].filter(r=>r.kind!=="route"),t=a.filter(r=>r.kind==="battle"||r.kind==="playable").length,e=a.filter(r=>r.kind==="playable").length;document.querySelector('[data-total="events"]').textContent=a.length,document.querySelector('[data-total="battles"]').textContent=t,document.querySelector('[data-total="playable"]').textContent=e,document.documentElement.dataset.endTimesEvents=String(n.length)}function lr(n){return n==="route"?4.2:n==="playable"?9:n==="battle"?7:n==="ending"?11:4.8}function ea(n){let a=new Set(["the","and","against","battle","of","at","in","to","a","an","for","on","with","from"]);return new Set(Lt(n).split(" ").filter(t=>t.length>3&&!a.has(t)))}function ta(n,a){if(!n?.size||!a?.size)return 0;let t=0;for(let e of n)a.has(e)&&(t+=1);return t}function ns(n,a,t){t?n.add(a):n.delete(a)}function ce(n){return n?.textContent.replace(/\s+/g," ").trim()||""}function Lt(n){return String(n||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim()}function rs(n){return n.volume==="prelude"?"Prelude \xB7 Mallobaude":`Volume ${n.book.roman} \xB7 ${n.book.title}`}function is(n){return n.provenance==="prelude"&&n.kind==="ending"?"Campaign conclusion":Cc[n.kind]}function se(n){return String(n??"").replace(/[&<>'"]/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"})[a])}function os(n){return se(n).replace(/`/g,"&#96;")}
/*! Bundled license information:

sigma/dist/edge-data-texture-e3cddc8b.esm.js:
  (*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE *)
*/
