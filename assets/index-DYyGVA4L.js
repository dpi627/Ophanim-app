var Mc=Object.defineProperty;var Sc=(a,t,n)=>t in a?Mc(a,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):a[t]=n;var vt=(a,t,n)=>Sc(a,typeof t!="symbol"?t+"":t,n);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))e(r);new MutationObserver(r=>{for(const i of r)if(i.type==="childList")for(const s of i.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&e(s)}).observe(document,{childList:!0,subtree:!0});function n(r){const i={};return r.integrity&&(i.integrity=r.integrity),r.referrerPolicy&&(i.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?i.credentials="include":r.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function e(r){if(r.ep)return;r.ep=!0;const i=n(r);fetch(r.href,i)}})();function vn(a){if(a===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return a}function qa(a,t){a.prototype=Object.create(t.prototype),a.prototype.constructor=a,a.__proto__=t}/*!
 * GSAP 3.15.0
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Ie={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},yi={duration:.5,overwrite:!1,delay:0},To,ee,_t,Ye=1e8,ut=1/Ye,Xs=Math.PI*2,Pc=Xs/4,Ac=0,Ga=Math.sqrt,Oc=Math.cos,Ec=Math.sin,Zt=function(t){return typeof t=="string"},Ot=function(t){return typeof t=="function"},Cn=function(t){return typeof t=="number"},Mo=function(t){return typeof t>"u"},pn=function(t){return typeof t=="object"},be=function(t){return t!==!1},So=function(){return typeof window<"u"},Li=function(t){return Ot(t)||Zt(t)},Za=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},ce=Array.isArray,Dc=/random\([^)]+\)/g,Fc=/,\s*/g,Jo=/(?:-?\.?\d|\.)+/gi,Ka=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Ar=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Cs=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Qa=/[+-]=-?[.\d]+/,Rc=/[^,'"\[\]\s]+/gi,zc=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Ct,on,Us,Po,He={},os={},Ja,tl=function(t){return(os=jr(t,He))&&Te},Ao=function(t,n){return console.warn("Invalid property",t,"set to",n,"Missing plugin? gsap.registerPlugin()")},ki=function(t,n){return!n&&console.warn(t)},el=function(t,n){return t&&(He[t]=n)&&os&&(os[t]=n)||He},Ci=function(){return 0},Bc={suppressEvents:!0,isStart:!0,kill:!1},Ki={suppressEvents:!0,kill:!1},Lc={suppressEvents:!0},Oo={},Ln=[],qs={},nl,Ee={},Ts={},ta=30,Qi=[],Eo="",Do=function(t){var n=t[0],e,r;if(pn(n)||Ot(n)||(t=[t]),!(e=(n._gsap||{}).harness)){for(r=Qi.length;r--&&!Qi[r].targetTest(n););e=Qi[r]}for(r=t.length;r--;)t[r]&&(t[r]._gsap||(t[r]._gsap=new Cl(t[r],e)))||t.splice(r,1);return t},sr=function(t){return t._gsap||Do(Xe(t))[0]._gsap},rl=function(t,n,e){return(e=t[n])&&Ot(e)?t[n]():Mo(e)&&t.getAttribute&&t.getAttribute(n)||e},ye=function(t,n){return(t=t.split(",")).forEach(n)||t},zt=function(t){return Math.round(t*1e5)/1e5||0},kt=function(t){return Math.round(t*1e7)/1e7||0},Fr=function(t,n){var e=n.charAt(0),r=parseFloat(n.substr(2));return t=parseFloat(t),e==="+"?t+r:e==="-"?t-r:e==="*"?t*r:t/r},Ic=function(t,n){for(var e=n.length,r=0;t.indexOf(n[r])<0&&++r<e;);return r<e},as=function(){var t=Ln.length,n=Ln.slice(0),e,r;for(qs={},Ln.length=0,e=0;e<t;e++)r=n[e],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},Fo=function(t){return!!(t._initted||t._startAt||t.add)},il=function(t,n,e,r){Ln.length&&!ee&&as(),t.render(n,e,!!(ee&&n<0&&Fo(t))),Ln.length&&!ee&&as()},sl=function(t){var n=parseFloat(t);return(n||n===0)&&(t+"").match(Rc).length<2?n:Zt(t)?t.trim():t},ol=function(t){return t},Ne=function(t,n){for(var e in n)e in t||(t[e]=n[e]);return t},Hc=function(t){return function(n,e){for(var r in e)r in n||r==="duration"&&t||r==="ease"||(n[r]=e[r])}},jr=function(t,n){for(var e in n)t[e]=n[e];return t},ea=function a(t,n){for(var e in n)e!=="__proto__"&&e!=="constructor"&&e!=="prototype"&&(t[e]=pn(n[e])?a(t[e]||(t[e]={}),n[e]):n[e]);return t},ls=function(t,n){var e={},r;for(r in t)r in n||(e[r]=t[r]);return e},di=function(t){var n=t.parent||Ct,e=t.keyframes?Hc(ce(t.keyframes)):Ne;if(be(t.inherit))for(;n;)e(t,n.vars.defaults),n=n.parent||n._dp;return t},Nc=function(t,n){for(var e=t.length,r=e===n.length;r&&e--&&t[e]===n[e];);return e<0},al=function(t,n,e,r,i){var s=t[r],o;if(i)for(o=n[i];s&&s[i]>o;)s=s._prev;return s?(n._next=s._next,s._next=n):(n._next=t[e],t[e]=n),n._next?n._next._prev=n:t[r]=n,n._prev=s,n.parent=n._dp=t,n},_s=function(t,n,e,r){e===void 0&&(e="_first"),r===void 0&&(r="_last");var i=n._prev,s=n._next;i?i._next=s:t[e]===n&&(t[e]=s),s?s._prev=i:t[r]===n&&(t[r]=i),n._next=n._prev=n.parent=null},jn=function(t,n){t.parent&&(!n||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},or=function(t,n){if(t&&(!n||n._end>t._dur||n._start<0))for(var e=t;e;)e._dirty=1,e=e.parent;return t},jc=function(t){for(var n=t.parent;n&&n.parent;)n._dirty=1,n.totalDuration(),n=n.parent;return t},Gs=function(t,n,e,r){return t._startAt&&(ee?t._startAt.revert(Ki):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(n,!0,r))},Vc=function a(t){return!t||t._ts&&a(t.parent)},na=function(t){return t._repeat?Vr(t._tTime,t=t.duration()+t._rDelay)*t:0},Vr=function(t,n){var e=Math.floor(t=kt(t/n));return t&&e===t?e-1:e},cs=function(t,n){return(t-n._start)*n._ts+(n._ts>=0?0:n._dirty?n.totalDuration():n._tDur)},xs=function(t){return t._end=kt(t._start+(t._tDur/Math.abs(t._ts||t._rts||ut)||0))},bs=function(t,n){var e=t._dp;return e&&e.smoothChildTiming&&t._ts&&(t._start=kt(e._time-(t._ts>0?n/t._ts:((t._dirty?t.totalDuration():t._tDur)-n)/-t._ts)),xs(t),e._dirty||or(e,t)),t},ll=function(t,n){var e;if((n._time||!n._dur&&n._initted||n._start<t._time&&(n._dur||!n.add))&&(e=cs(t.rawTime(),n),(!n._dur||Fi(0,n.totalDuration(),e)-n._tTime>ut)&&n.render(e,!0)),or(t,n)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(e=t;e._dp;)e.rawTime()>=0&&e.totalTime(e._tTime),e=e._dp;t._zTime=-ut}},ln=function(t,n,e,r){return n.parent&&jn(n),n._start=kt((Cn(e)?e:e||t!==Ct?Ve(t,e,n):t._time)+n._delay),n._end=kt(n._start+(n.totalDuration()/Math.abs(n.timeScale())||0)),al(t,n,"_first","_last",t._sort?"_start":0),Zs(n)||(t._recent=n),r||ll(t,n),t._ts<0&&bs(t,t._tTime),t},cl=function(t,n){return(He.ScrollTrigger||Ao("scrollTrigger",n))&&He.ScrollTrigger.create(n,t)},dl=function(t,n,e,r,i){if(zo(t,n,i),!t._initted)return 1;if(!e&&t._pt&&!ee&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&nl!==Fe.frame)return Ln.push(t),t._lazy=[i,r],1},Wc=function a(t){var n=t.parent;return n&&n._ts&&n._initted&&!n._lock&&(n.rawTime()<0||a(n))},Zs=function(t){var n=t.data;return n==="isFromStart"||n==="isStart"},$c=function(t,n,e,r){var i=t.ratio,s=n<0||!n&&(!t._start&&Wc(t)&&!(!t._initted&&Zs(t))||(t._ts<0||t._dp._ts<0)&&!Zs(t))?0:1,o=t._rDelay,l=0,c,d,p;if(o&&t._repeat&&(l=Fi(0,t._tDur,n),d=Vr(l,o),t._yoyo&&d&1&&(s=1-s),d!==Vr(t._tTime,o)&&(i=1-s,t.vars.repeatRefresh&&t._initted&&t.invalidate())),s!==i||ee||r||t._zTime===ut||!n&&t._zTime){if(!t._initted&&dl(t,n,r,e,l))return;for(p=t._zTime,t._zTime=n||(e?ut:0),e||(e=n&&!p),t.ratio=s,t._from&&(s=1-s),t._time=0,t._tTime=l,c=t._pt;c;)c.r(s,c.d),c=c._next;n<0&&Gs(t,n,e,!0),t._onUpdate&&!e&&Be(t,"onUpdate"),l&&t._repeat&&!e&&t.parent&&Be(t,"onRepeat"),(n>=t._tDur||n<0)&&t.ratio===s&&(s&&jn(t,1),!e&&!ee&&(Be(t,s?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=n)},Yc=function(t,n,e){var r;if(e>n)for(r=t._first;r&&r._start<=e;){if(r.data==="isPause"&&r._start>n)return r;r=r._next}else for(r=t._last;r&&r._start>=e;){if(r.data==="isPause"&&r._start<n)return r;r=r._prev}},Wr=function(t,n,e,r){var i=t._repeat,s=kt(n)||0,o=t._tTime/t._tDur;return o&&!r&&(t._time*=s/t._dur),t._dur=s,t._tDur=i?i<0?1e10:kt(s*(i+1)+t._rDelay*i):s,o>0&&!r&&bs(t,t._tTime=t._tDur*o),t.parent&&xs(t),e||or(t.parent,t),t},ra=function(t){return t instanceof xe?or(t):Wr(t,t._dur)},Xc={_start:0,endTime:Ci,totalDuration:Ci},Ve=function a(t,n,e){var r=t.labels,i=t._recent||Xc,s=t.duration()>=Ye?i.endTime(!1):t._dur,o,l,c;return Zt(n)&&(isNaN(n)||n in r)?(l=n.charAt(0),c=n.substr(-1)==="%",o=n.indexOf("="),l==="<"||l===">"?(o>=0&&(n=n.replace(/=/,"")),(l==="<"?i._start:i.endTime(i._repeat>=0))+(parseFloat(n.substr(1))||0)*(c?(o<0?i:e).totalDuration()/100:1)):o<0?(n in r||(r[n]=s),r[n]):(l=parseFloat(n.charAt(o-1)+n.substr(o+1)),c&&e&&(l=l/100*(ce(e)?e[0]:e).totalDuration()),o>1?a(t,n.substr(0,o-1),e)+l:s+l)):n==null?s:+n},hi=function(t,n,e){var r=Cn(n[1]),i=(r?2:1)+(t<2?0:1),s=n[i],o,l;if(r&&(s.duration=n[1]),s.parent=e,t){for(o=s,l=e;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=be(l.vars.inherit)&&l.parent;s.immediateRender=be(o.immediateRender),t<2?s.runBackwards=1:s.startAt=n[i-1]}return new Nt(n[0],s,n[i+1])},Yn=function(t,n){return t||t===0?n(t):n},Fi=function(t,n,e){return e<t?t:e>n?n:e},ae=function(t,n){return!Zt(t)||!(n=zc.exec(t))?"":n[1]},Uc=function(t,n,e){return Yn(e,function(r){return Fi(t,n,r)})},Ks=[].slice,hl=function(t,n){return t&&pn(t)&&"length"in t&&(!n&&!t.length||t.length-1 in t&&pn(t[0]))&&!t.nodeType&&t!==on},qc=function(t,n,e){return e===void 0&&(e=[]),t.forEach(function(r){var i;return Zt(r)&&!n||hl(r,1)?(i=e).push.apply(i,Xe(r)):e.push(r)})||e},Xe=function(t,n,e){return _t&&!n&&_t.selector?_t.selector(t):Zt(t)&&!e&&(Us||!$r())?Ks.call((n||Po).querySelectorAll(t),0):ce(t)?qc(t,e):hl(t)?Ks.call(t,0):t?[t]:[]},Qs=function(t){return t=Xe(t)[0]||ki("Invalid scope")||{},function(n){var e=t.current||t.nativeElement||t;return Xe(n,e.querySelectorAll?e:e===t?ki("Invalid scope")||Po.createElement("div"):t)}},ul=function(t){return t.sort(function(){return .5-Math.random()})},pl=function(t){if(Ot(t))return t;var n=pn(t)?t:{each:t},e=ar(n.ease),r=n.from||0,i=parseFloat(n.base)||0,s={},o=r>0&&r<1,l=isNaN(r)||o,c=n.axis,d=r,p=r;return Zt(r)?d=p={center:.5,edges:.5,end:1}[r]||0:!o&&l&&(d=r[0],p=r[1]),function(u,h,w){var f=(w||n).length,m=s[f],v,b,y,x,C,O,k,A,P;if(!m){if(P=n.grid==="auto"?0:(n.grid||[1,Ye])[1],!P){for(k=-Ye;k<(k=w[P++].getBoundingClientRect().left)&&P<f;);P<f&&P--}for(m=s[f]=[],v=l?Math.min(P,f)*d-.5:r%P,b=P===Ye?0:l?f*p/P-.5:r/P|0,k=0,A=Ye,O=0;O<f;O++)y=O%P-v,x=b-(O/P|0),m[O]=C=c?Math.abs(c==="y"?x:y):Ga(y*y+x*x),C>k&&(k=C),C<A&&(A=C);r==="random"&&ul(m),m.max=k-A,m.min=A,m.v=f=(parseFloat(n.amount)||parseFloat(n.each)*(P>f?f-1:c?c==="y"?f/P:P:Math.max(P,f/P))||0)*(r==="edges"?-1:1),m.b=f<0?i-f:i,m.u=ae(n.amount||n.each)||0,e=e&&f<0?ad(e):e}return f=(m[u]-m.min)/m.max||0,kt(m.b+(e?e(f):f)*m.v)+m.u}},Js=function(t){var n=Math.pow(10,((t+"").split(".")[1]||"").length);return function(e){var r=kt(Math.round(parseFloat(e)/t)*t*n);return(r-r%1)/n+(Cn(e)?0:ae(e))}},fl=function(t,n){var e=ce(t),r,i;return!e&&pn(t)&&(r=e=t.radius||Ye,t.values?(t=Xe(t.values),(i=!Cn(t[0]))&&(r*=r)):t=Js(t.increment)),Yn(n,e?Ot(t)?function(s){return i=t(s),Math.abs(i-s)<=r?i:s}:function(s){for(var o=parseFloat(i?s.x:s),l=parseFloat(i?s.y:0),c=Ye,d=0,p=t.length,u,h;p--;)i?(u=t[p].x-o,h=t[p].y-l,u=u*u+h*h):u=Math.abs(t[p]-o),u<c&&(c=u,d=p);return d=!r||c<=r?t[d]:s,i||d===s||Cn(s)?d:d+ae(s)}:Js(t))},gl=function(t,n,e,r){return Yn(ce(t)?!n:e===!0?!!(e=0):!r,function(){return ce(t)?t[~~(Math.random()*t.length)]:(e=e||1e-5)&&(r=e<1?Math.pow(10,(e+"").length-2):1)&&Math.floor(Math.round((t-e/2+Math.random()*(n-t+e*.99))/e)*e*r)/r})},Gc=function(){for(var t=arguments.length,n=new Array(t),e=0;e<t;e++)n[e]=arguments[e];return function(r){return n.reduce(function(i,s){return s(i)},r)}},Zc=function(t,n){return function(e){return t(parseFloat(e))+(n||ae(e))}},Kc=function(t,n,e){return ml(t,n,0,1,e)},wl=function(t,n,e){return Yn(e,function(r){return t[~~n(r)]})},Qc=function a(t,n,e){var r=n-t;return ce(t)?wl(t,a(0,t.length),n):Yn(e,function(i){return(r+(i-t)%r)%r+t})},Jc=function a(t,n,e){var r=n-t,i=r*2;return ce(t)?wl(t,a(0,t.length-1),n):Yn(e,function(s){return s=(i+(s-t)%i)%i||0,t+(s>r?i-s:s)})},Ti=function(t){return t.replace(Dc,function(n){var e=n.indexOf("[")+1,r=n.substring(e||7,e?n.indexOf("]"):n.length-1).split(Fc);return gl(e?r:+r[0],e?0:+r[1],+r[2]||1e-5)})},ml=function(t,n,e,r,i){var s=n-t,o=r-e;return Yn(i,function(l){return e+((l-t)/s*o||0)})},td=function a(t,n,e,r){var i=isNaN(t+n)?0:function(h){return(1-h)*t+h*n};if(!i){var s=Zt(t),o={},l,c,d,p,u;if(e===!0&&(r=1)&&(e=null),s)t={p:t},n={p:n};else if(ce(t)&&!ce(n)){for(d=[],p=t.length,u=p-2,c=1;c<p;c++)d.push(a(t[c-1],t[c]));p--,i=function(w){w*=p;var f=Math.min(u,~~w);return d[f](w-f)},e=n}else r||(t=jr(ce(t)?[]:{},t));if(!d){for(l in n)Ro.call(o,t,l,"get",n[l]);i=function(w){return Io(w,o)||(s?t.p:t)}}}return Yn(e,i)},ia=function(t,n,e){var r=t.labels,i=Ye,s,o,l;for(s in r)o=r[s]-n,o<0==!!e&&o&&i>(o=Math.abs(o))&&(l=s,i=o);return l},Be=function(t,n,e){var r=t.vars,i=r[n],s=_t,o=t._ctx,l,c,d;if(i)return l=r[n+"Params"],c=r.callbackScope||t,e&&Ln.length&&as(),o&&(_t=o),d=l?i.apply(c,l):i.call(c),_t=s,d},ri=function(t){return jn(t),t.scrollTrigger&&t.scrollTrigger.kill(!!ee),t.progress()<1&&Be(t,"onInterrupt"),t},Or,vl=[],_l=function(t){if(t)if(t=!t.name&&t.default||t,So()||t.headless){var n=t.name,e=Ot(t),r=n&&!e&&t.init?function(){this._props=[]}:t,i={init:Ci,render:Io,add:Ro,kill:md,modifier:wd,rawVars:0},s={targetTest:0,get:0,getSetter:Lo,aliases:{},register:0};if($r(),t!==r){if(Ee[n])return;Ne(r,Ne(ls(t,i),s)),jr(r.prototype,jr(i,ls(t,s))),Ee[r.prop=n]=r,t.targetTest&&(Qi.push(r),Oo[n]=1),n=(n==="css"?"CSS":n.charAt(0).toUpperCase()+n.substr(1))+"Plugin"}el(n,r),t.register&&t.register(Te,r,ke)}else vl.push(t)},ht=255,ii={aqua:[0,ht,ht],lime:[0,ht,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,ht],navy:[0,0,128],white:[ht,ht,ht],olive:[128,128,0],yellow:[ht,ht,0],orange:[ht,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[ht,0,0],pink:[ht,192,203],cyan:[0,ht,ht],transparent:[ht,ht,ht,0]},Ms=function(t,n,e){return t+=t<0?1:t>1?-1:0,(t*6<1?n+(e-n)*t*6:t<.5?e:t*3<2?n+(e-n)*(2/3-t)*6:n)*ht+.5|0},xl=function(t,n,e){var r=t?Cn(t)?[t>>16,t>>8&ht,t&ht]:0:ii.black,i,s,o,l,c,d,p,u,h,w;if(!r){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),ii[t])r=ii[t];else if(t.charAt(0)==="#"){if(t.length<6&&(i=t.charAt(1),s=t.charAt(2),o=t.charAt(3),t="#"+i+i+s+s+o+o+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return r=parseInt(t.substr(1,6),16),[r>>16,r>>8&ht,r&ht,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),r=[t>>16,t>>8&ht,t&ht]}else if(t.substr(0,3)==="hsl"){if(r=w=t.match(Jo),!n)l=+r[0]%360/360,c=+r[1]/100,d=+r[2]/100,s=d<=.5?d*(c+1):d+c-d*c,i=d*2-s,r.length>3&&(r[3]*=1),r[0]=Ms(l+1/3,i,s),r[1]=Ms(l,i,s),r[2]=Ms(l-1/3,i,s);else if(~t.indexOf("="))return r=t.match(Ka),e&&r.length<4&&(r[3]=1),r}else r=t.match(Jo)||ii.transparent;r=r.map(Number)}return n&&!w&&(i=r[0]/ht,s=r[1]/ht,o=r[2]/ht,p=Math.max(i,s,o),u=Math.min(i,s,o),d=(p+u)/2,p===u?l=c=0:(h=p-u,c=d>.5?h/(2-p-u):h/(p+u),l=p===i?(s-o)/h+(s<o?6:0):p===s?(o-i)/h+2:(i-s)/h+4,l*=60),r[0]=~~(l+.5),r[1]=~~(c*100+.5),r[2]=~~(d*100+.5)),e&&r.length<4&&(r[3]=1),r},bl=function(t){var n=[],e=[],r=-1;return t.split(In).forEach(function(i){var s=i.match(Ar)||[];n.push.apply(n,s),e.push(r+=s.length+1)}),n.c=e,n},sa=function(t,n,e){var r="",i=(t+r).match(In),s=n?"hsla(":"rgba(",o=0,l,c,d,p;if(!i)return t;if(i=i.map(function(u){return(u=xl(u,n,1))&&s+(n?u[0]+","+u[1]+"%,"+u[2]+"%,"+u[3]:u.join(","))+")"}),e&&(d=bl(t),l=e.c,l.join(r)!==d.c.join(r)))for(c=t.replace(In,"1").split(Ar),p=c.length-1;o<p;o++)r+=c[o]+(~l.indexOf(o)?i.shift()||s+"0,0,0,0)":(d.length?d:i.length?i:e).shift());if(!c)for(c=t.split(In),p=c.length-1;o<p;o++)r+=c[o]+i[o];return r+c[p]},In=(function(){var a="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in ii)a+="|"+t+"\\b";return new RegExp(a+")","gi")})(),ed=/hsl[a]?\(/,yl=function(t){var n=t.join(" "),e;if(In.lastIndex=0,In.test(n))return e=ed.test(n),t[1]=sa(t[1],e),t[0]=sa(t[0],e,bl(t[1])),!0},Mi,Fe=(function(){var a=Date.now,t=500,n=33,e=a(),r=e,i=1e3/240,s=i,o=[],l,c,d,p,u,h,w=function f(m){var v=a()-r,b=m===!0,y,x,C,O;if((v>t||v<0)&&(e+=v-n),r+=v,C=r-e,y=C-s,(y>0||b)&&(O=++p.frame,u=C-p.time*1e3,p.time=C=C/1e3,s+=y+(y>=i?4:i-y),x=1),b||(l=c(f)),x)for(h=0;h<o.length;h++)o[h](C,u,O,m)};return p={time:0,frame:0,tick:function(){w(!0)},deltaRatio:function(m){return u/(1e3/(m||60))},wake:function(){Ja&&(!Us&&So()&&(on=Us=window,Po=on.document||{},He.gsap=Te,(on.gsapVersions||(on.gsapVersions=[])).push(Te.version),tl(os||on.GreenSockGlobals||!on.gsap&&on||{}),vl.forEach(_l)),d=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&p.sleep(),c=d||function(m){return setTimeout(m,s-p.time*1e3+1|0)},Mi=1,w(2))},sleep:function(){(d?cancelAnimationFrame:clearTimeout)(l),Mi=0,c=Ci},lagSmoothing:function(m,v){t=m||1/0,n=Math.min(v||33,t)},fps:function(m){i=1e3/(m||240),s=p.time*1e3+i},add:function(m,v,b){var y=v?function(x,C,O,k){m(x,C,O,k),p.remove(y)}:m;return p.remove(m),o[b?"unshift":"push"](y),$r(),y},remove:function(m,v){~(v=o.indexOf(m))&&o.splice(v,1)&&h>=v&&h--},_listeners:o},p})(),$r=function(){return!Mi&&Fe.wake()},nt={},nd=/^[\d.\-M][\d.\-,\s]/,rd=/["']/g,id=function(t){for(var n={},e=t.substr(1,t.length-3).split(":"),r=e[0],i=1,s=e.length,o,l,c;i<s;i++)l=e[i],o=i!==s-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),n[r]=isNaN(c)?c.replace(rd,"").trim():+c,r=l.substr(o+1).trim();return n},sd=function(t){var n=t.indexOf("(")+1,e=t.indexOf(")"),r=t.indexOf("(",n);return t.substring(n,~r&&r<e?t.indexOf(")",e+1):e)},od=function(t){var n=(t+"").split("("),e=nt[n[0]];return e&&n.length>1&&e.config?e.config.apply(null,~t.indexOf("{")?[id(n[1])]:sd(t).split(",").map(sl)):nt._CE&&nd.test(t)?nt._CE("",t):e},ad=function(t){return function(n){return 1-t(1-n)}},ar=function(t,n){return t&&(Ot(t)?t:nt[t]||od(t))||n},mr=function(t,n,e,r){e===void 0&&(e=function(l){return 1-n(1-l)}),r===void 0&&(r=function(l){return l<.5?n(l*2)/2:1-n((1-l)*2)/2});var i={easeIn:n,easeOut:e,easeInOut:r},s;return ye(t,function(o){nt[o]=He[o]=i,nt[s=o.toLowerCase()]=e;for(var l in i)nt[s+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=nt[o+"."+l]=i[l]}),i},kl=function(t){return function(n){return n<.5?(1-t(1-n*2))/2:.5+t((n-.5)*2)/2}},Ss=function a(t,n,e){var r=n>=1?n:1,i=(e||(t?.3:.45))/(n<1?n:1),s=i/Xs*(Math.asin(1/r)||0),o=function(d){return d===1?1:r*Math.pow(2,-10*d)*Ec((d-s)*i)+1},l=t==="out"?o:t==="in"?function(c){return 1-o(1-c)}:kl(o);return i=Xs/i,l.config=function(c,d){return a(t,c,d)},l},Ps=function a(t,n){n===void 0&&(n=1.70158);var e=function(s){return s?--s*s*((n+1)*s+n)+1:0},r=t==="out"?e:t==="in"?function(i){return 1-e(1-i)}:kl(e);return r.config=function(i){return a(t,i)},r};ye("Linear,Quad,Cubic,Quart,Quint,Strong",function(a,t){var n=t<5?t+1:t;mr(a+",Power"+(n-1),t?function(e){return Math.pow(e,n)}:function(e){return e},function(e){return 1-Math.pow(1-e,n)},function(e){return e<.5?Math.pow(e*2,n)/2:1-Math.pow((1-e)*2,n)/2})});nt.Linear.easeNone=nt.none=nt.Linear.easeIn;mr("Elastic",Ss("in"),Ss("out"),Ss());(function(a,t){var n=1/t,e=2*n,r=2.5*n,i=function(o){return o<n?a*o*o:o<e?a*Math.pow(o-1.5/t,2)+.75:o<r?a*(o-=2.25/t)*o+.9375:a*Math.pow(o-2.625/t,2)+.984375};mr("Bounce",function(s){return 1-i(1-s)},i)})(7.5625,2.75);mr("Expo",function(a){return Math.pow(2,10*(a-1))*a+a*a*a*a*a*a*(1-a)});mr("Circ",function(a){return-(Ga(1-a*a)-1)});mr("Sine",function(a){return a===1?1:-Oc(a*Pc)+1});mr("Back",Ps("in"),Ps("out"),Ps());nt.SteppedEase=nt.steps=He.SteppedEase={config:function(t,n){t===void 0&&(t=1);var e=1/t,r=t+(n?0:1),i=n?1:0,s=1-ut;return function(o){return((r*Fi(0,s,o)|0)+i)*e}}};yi.ease=nt["quad.out"];ye("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(a){return Eo+=a+","+a+"Params,"});var Cl=function(t,n){this.id=Ac++,t._gsap=this,this.target=t,this.harness=n,this.get=n?n.get:rl,this.set=n?n.getSetter:Lo},Si=(function(){function a(n){this.vars=n,this._delay=+n.delay||0,(this._repeat=n.repeat===1/0?-2:n.repeat||0)&&(this._rDelay=n.repeatDelay||0,this._yoyo=!!n.yoyo||!!n.yoyoEase),this._ts=1,Wr(this,+n.duration,1,1),this.data=n.data,_t&&(this._ctx=_t,_t.data.push(this)),Mi||Fe.wake()}var t=a.prototype;return t.delay=function(e){return e||e===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+e-this._delay),this._delay=e,this):this._delay},t.duration=function(e){return arguments.length?this.totalDuration(this._repeat>0?e+(e+this._rDelay)*this._repeat:e):this.totalDuration()&&this._dur},t.totalDuration=function(e){return arguments.length?(this._dirty=0,Wr(this,this._repeat<0?e:(e-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(e,r){if($r(),!arguments.length)return this._tTime;var i=this._dp;if(i&&i.smoothChildTiming&&this._ts){for(bs(this,e),!i._dp||i.parent||ll(i,this);i&&i.parent;)i.parent._time!==i._start+(i._ts>=0?i._tTime/i._ts:(i.totalDuration()-i._tTime)/-i._ts)&&i.totalTime(i._tTime,!0),i=i.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&e<this._tDur||this._ts<0&&e>0||!this._tDur&&!e)&&ln(this._dp,this,this._start-this._delay)}return(this._tTime!==e||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===ut||!this._initted&&this._dur&&e||!e&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=e),il(this,e,r)),this},t.time=function(e,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),e+na(this))%(this._dur+this._rDelay)||(e?this._dur:0),r):this._time},t.totalProgress=function(e,r){return arguments.length?this.totalTime(this.totalDuration()*e,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(e,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-e:e)+na(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(e,r){var i=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(e-1)*i,r):this._repeat?Vr(this._tTime,i)+1:1},t.timeScale=function(e,r){if(!arguments.length)return this._rts===-ut?0:this._rts;if(this._rts===e)return this;var i=this.parent&&this._ts?cs(this.parent._time,this):this._tTime;return this._rts=+e||0,this._ts=this._ps||e===-ut?0:this._rts,this.totalTime(Fi(-Math.abs(this._delay),this.totalDuration(),i),r!==!1),xs(this),jc(this)},t.paused=function(e){return arguments.length?(this._ps!==e&&(this._ps=e,e?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):($r(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==ut&&(this._tTime-=ut)))),this):this._ps},t.startTime=function(e){if(arguments.length){this._start=kt(e);var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&ln(r,this,this._start-this._delay),this}return this._start},t.endTime=function(e){return this._start+(be(e)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(e){var r=this.parent||this._dp;return r?e&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?cs(r.rawTime(e),this):this._tTime:this._tTime},t.revert=function(e){e===void 0&&(e=Lc);var r=ee;return ee=e,Fo(this)&&(this.timeline&&this.timeline.revert(e),this.totalTime(-.01,e.suppressEvents)),this.data!=="nested"&&e.kill!==!1&&this.kill(),ee=r,this},t.globalTime=function(e){for(var r=this,i=arguments.length?e:r.rawTime();r;)i=r._start+i/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(e):i},t.repeat=function(e){return arguments.length?(this._repeat=e===1/0?-2:e,ra(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(e){if(arguments.length){var r=this._time;return this._rDelay=e,ra(this),r?this.time(r):this}return this._rDelay},t.yoyo=function(e){return arguments.length?(this._yoyo=e,this):this._yoyo},t.seek=function(e,r){return this.totalTime(Ve(this,e),be(r))},t.restart=function(e,r){return this.play().totalTime(e?-this._delay:0,be(r)),this._dur||(this._zTime=-ut),this},t.play=function(e,r){return e!=null&&this.seek(e,r),this.reversed(!1).paused(!1)},t.reverse=function(e,r){return e!=null&&this.seek(e||this.totalDuration(),r),this.reversed(!0).paused(!1)},t.pause=function(e,r){return e!=null&&this.seek(e,r),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(e){return arguments.length?(!!e!==this.reversed()&&this.timeScale(-this._rts||(e?-ut:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-ut,this},t.isActive=function(){var e=this.parent||this._dp,r=this._start,i;return!!(!e||this._ts&&this._initted&&e.isActive()&&(i=e.rawTime(!0))>=r&&i<this.endTime(!0)-ut)},t.eventCallback=function(e,r,i){var s=this.vars;return arguments.length>1?(r?(s[e]=r,i&&(s[e+"Params"]=i),e==="onUpdate"&&(this._onUpdate=r)):delete s[e],this):s[e]},t.then=function(e){var r=this,i=r._prom;return new Promise(function(s){var o=Ot(e)?e:ol,l=function(){var d=r.then;r.then=null,i&&i(),Ot(o)&&(o=o(r))&&(o.then||o===r)&&(r.then=d),s(o),r.then=d};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?l():r._prom=l})},t.kill=function(){ri(this)},a})();Ne(Si.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-ut,_prom:0,_ps:!1,_rts:1});var xe=(function(a){qa(t,a);function t(e,r){var i;return e===void 0&&(e={}),i=a.call(this,e)||this,i.labels={},i.smoothChildTiming=!!e.smoothChildTiming,i.autoRemoveChildren=!!e.autoRemoveChildren,i._sort=be(e.sortChildren),Ct&&ln(e.parent||Ct,vn(i),r),e.reversed&&i.reverse(),e.paused&&i.paused(!0),e.scrollTrigger&&cl(vn(i),e.scrollTrigger),i}var n=t.prototype;return n.to=function(r,i,s){return hi(0,arguments,this),this},n.from=function(r,i,s){return hi(1,arguments,this),this},n.fromTo=function(r,i,s,o){return hi(2,arguments,this),this},n.set=function(r,i,s){return i.duration=0,i.parent=this,di(i).repeatDelay||(i.repeat=0),i.immediateRender=!!i.immediateRender,new Nt(r,i,Ve(this,s),1),this},n.call=function(r,i,s){return ln(this,Nt.delayedCall(0,r,i),s)},n.staggerTo=function(r,i,s,o,l,c,d){return s.duration=i,s.stagger=s.stagger||o,s.onComplete=c,s.onCompleteParams=d,s.parent=this,new Nt(r,s,Ve(this,l)),this},n.staggerFrom=function(r,i,s,o,l,c,d){return s.runBackwards=1,di(s).immediateRender=be(s.immediateRender),this.staggerTo(r,i,s,o,l,c,d)},n.staggerFromTo=function(r,i,s,o,l,c,d,p){return o.startAt=s,di(o).immediateRender=be(o.immediateRender),this.staggerTo(r,i,o,l,c,d,p)},n.render=function(r,i,s){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,d=r<=0?0:kt(r),p=this._zTime<0!=r<0&&(this._initted||!c),u,h,w,f,m,v,b,y,x,C,O,k;if(this!==Ct&&d>l&&r>=0&&(d=l),d!==this._tTime||s||p){if(o!==this._time&&c&&(d+=this._time-o,r+=this._time-o),u=d,x=this._start,y=this._ts,v=!y,p&&(c||(o=this._zTime),(r||!i)&&(this._zTime=r)),this._repeat){if(O=this._yoyo,m=c+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(m*100+r,i,s);if(u=kt(d%m),d===l?(f=this._repeat,u=c):(C=kt(d/m),f=~~C,f&&f===C&&(u=c,f--),u>c&&(u=c)),C=Vr(this._tTime,m),!o&&this._tTime&&C!==f&&this._tTime-C*m-this._dur<=0&&(C=f),O&&f&1&&(u=c-u,k=1),f!==C&&!this._lock){var A=O&&C&1,P=A===(O&&f&1);if(f<C&&(A=!A),o=A?0:d%c?c:d,this._lock=1,this.render(o||(k?0:kt(f*m)),i,!c)._lock=0,this._tTime=d,!i&&this.parent&&Be(this,"onRepeat"),this.vars.repeatRefresh&&!k&&(this.invalidate()._lock=1,C=f),o&&o!==this._time||v!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,P&&(this._lock=2,o=A?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!k&&this.invalidate()),this._lock=0,!this._ts&&!v)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(b=Yc(this,kt(o),kt(u)),b&&(d-=u-(u=b._start))),this._tTime=d,this._time=u,this._act=!!y,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,o=0),!o&&d&&c&&!i&&!C&&(Be(this,"onStart"),this._tTime!==d))return this;if(u>=o&&r>=0)for(h=this._first;h;){if(w=h._next,(h._act||u>=h._start)&&h._ts&&b!==h){if(h.parent!==this)return this.render(r,i,s);if(h.render(h._ts>0?(u-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(u-h._start)*h._ts,i,s),u!==this._time||!this._ts&&!v){b=0,w&&(d+=this._zTime=-ut);break}}h=w}else{h=this._last;for(var S=r<0?r:u;h;){if(w=h._prev,(h._act||S<=h._end)&&h._ts&&b!==h){if(h.parent!==this)return this.render(r,i,s);if(h.render(h._ts>0?(S-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(S-h._start)*h._ts,i,s||ee&&Fo(h)),u!==this._time||!this._ts&&!v){b=0,w&&(d+=this._zTime=S?-ut:ut);break}}h=w}}if(b&&!i&&(this.pause(),b.render(u>=o?0:-ut)._zTime=u>=o?1:-1,this._ts))return this._start=x,xs(this),this.render(r,i,s);this._onUpdate&&!i&&Be(this,"onUpdate",!0),(d===l&&this._tTime>=this.totalDuration()||!d&&o)&&(x===this._start||Math.abs(y)!==Math.abs(this._ts))&&(this._lock||((r||!c)&&(d===l&&this._ts>0||!d&&this._ts<0)&&jn(this,1),!i&&!(r<0&&!o)&&(d||o||!l)&&(Be(this,d===l&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom())))}return this},n.add=function(r,i){var s=this;if(Cn(i)||(i=Ve(this,i,r)),!(r instanceof Si)){if(ce(r))return r.forEach(function(o){return s.add(o,i)}),this;if(Zt(r))return this.addLabel(r,i);if(Ot(r))r=Nt.delayedCall(0,r);else return this}return this!==r?ln(this,r,i):this},n.getChildren=function(r,i,s,o){r===void 0&&(r=!0),i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=-Ye);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof Nt?i&&l.push(c):(s&&l.push(c),r&&l.push.apply(l,c.getChildren(!0,i,s)))),c=c._next;return l},n.getById=function(r){for(var i=this.getChildren(1,1,1),s=i.length;s--;)if(i[s].vars.id===r)return i[s]},n.remove=function(r){return Zt(r)?this.removeLabel(r):Ot(r)?this.killTweensOf(r):(r.parent===this&&_s(this,r),r===this._recent&&(this._recent=this._last),or(this))},n.totalTime=function(r,i){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=kt(Fe.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),a.prototype.totalTime.call(this,r,i),this._forcing=0,this):this._tTime},n.addLabel=function(r,i){return this.labels[r]=Ve(this,i),this},n.removeLabel=function(r){return delete this.labels[r],this},n.addPause=function(r,i,s){var o=Nt.delayedCall(0,i||Ci,s);return o.data="isPause",this._hasPause=1,ln(this,o,Ve(this,r))},n.removePause=function(r){var i=this._first;for(r=Ve(this,r);i;)i._start===r&&i.data==="isPause"&&jn(i),i=i._next},n.killTweensOf=function(r,i,s){for(var o=this.getTweensOf(r,s),l=o.length;l--;)Dn!==o[l]&&o[l].kill(r,i);return this},n.getTweensOf=function(r,i){for(var s=[],o=Xe(r),l=this._first,c=Cn(i),d;l;)l instanceof Nt?Ic(l._targets,o)&&(c?(!Dn||l._initted&&l._ts)&&l.globalTime(0)<=i&&l.globalTime(l.totalDuration())>i:!i||l.isActive())&&s.push(l):(d=l.getTweensOf(o,i)).length&&s.push.apply(s,d),l=l._next;return s},n.tweenTo=function(r,i){i=i||{};var s=this,o=Ve(s,r),l=i,c=l.startAt,d=l.onStart,p=l.onStartParams,u=l.immediateRender,h,w=Nt.to(s,Ne({ease:i.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:i.duration||Math.abs((o-(c&&"time"in c?c.time:s._time))/s.timeScale())||ut,onStart:function(){if(s.pause(),!h){var m=i.duration||Math.abs((o-(c&&"time"in c?c.time:s._time))/s.timeScale());w._dur!==m&&Wr(w,m,0,1).render(w._time,!0,!0),h=1}d&&d.apply(w,p||[])}},i));return u?w.render(0):w},n.tweenFromTo=function(r,i,s){return this.tweenTo(i,Ne({startAt:{time:Ve(this,r)}},s))},n.recent=function(){return this._recent},n.nextLabel=function(r){return r===void 0&&(r=this._time),ia(this,Ve(this,r))},n.previousLabel=function(r){return r===void 0&&(r=this._time),ia(this,Ve(this,r),1)},n.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+ut)},n.shiftChildren=function(r,i,s){s===void 0&&(s=0);var o=this._first,l=this.labels,c;for(r=kt(r);o;)o._start>=s&&(o._start+=r,o._end+=r),o=o._next;if(i)for(c in l)l[c]>=s&&(l[c]+=r);return or(this)},n.invalidate=function(r){var i=this._first;for(this._lock=0;i;)i.invalidate(r),i=i._next;return a.prototype.invalidate.call(this,r)},n.clear=function(r){r===void 0&&(r=!0);for(var i=this._first,s;i;)s=i._next,this.remove(i),i=s;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),or(this)},n.totalDuration=function(r){var i=0,s=this,o=s._last,l=Ye,c,d,p;if(arguments.length)return s.timeScale((s._repeat<0?s.duration():s.totalDuration())/(s.reversed()?-r:r));if(s._dirty){for(p=s.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),d=o._start,d>l&&s._sort&&o._ts&&!s._lock?(s._lock=1,ln(s,o,d-o._delay,1)._lock=0):l=d,d<0&&o._ts&&(i-=d,(!p&&!s._dp||p&&p.smoothChildTiming)&&(s._start+=kt(d/s._ts),s._time-=d,s._tTime-=d),s.shiftChildren(-d,!1,-1/0),l=0),o._end>i&&o._ts&&(i=o._end),o=c;Wr(s,s===Ct&&s._time>i?s._time:i,1,1),s._dirty=0}return s._tDur},t.updateRoot=function(r){if(Ct._ts&&(il(Ct,cs(r,Ct)),nl=Fe.frame),Fe.frame>=ta){ta+=Ie.autoSleep||120;var i=Ct._first;if((!i||!i._ts)&&Ie.autoSleep&&Fe._listeners.length<2){for(;i&&!i._ts;)i=i._next;i||Fe.sleep()}}},t})(Si);Ne(xe.prototype,{_lock:0,_hasPause:0,_forcing:0});var ld=function(t,n,e,r,i,s,o){var l=new ke(this._pt,t,n,0,1,Ol,null,i),c=0,d=0,p,u,h,w,f,m,v,b;for(l.b=e,l.e=r,e+="",r+="",(v=~r.indexOf("random("))&&(r=Ti(r)),s&&(b=[e,r],s(b,t,n),e=b[0],r=b[1]),u=e.match(Cs)||[];p=Cs.exec(r);)w=p[0],f=r.substring(c,p.index),h?h=(h+1)%5:f.substr(-5)==="rgba("&&(h=1),w!==u[d++]&&(m=parseFloat(u[d-1])||0,l._pt={_next:l._pt,p:f||d===1?f:",",s:m,c:w.charAt(1)==="="?Fr(m,w)-m:parseFloat(w)-m,m:h&&h<4?Math.round:0},c=Cs.lastIndex);return l.c=c<r.length?r.substring(c,r.length):"",l.fp=o,(Qa.test(r)||v)&&(l.e=0),this._pt=l,l},Ro=function(t,n,e,r,i,s,o,l,c,d){Ot(r)&&(r=r(i||0,t,s));var p=t[n],u=e!=="get"?e:Ot(p)?c?t[n.indexOf("set")||!Ot(t["get"+n.substr(3)])?n:"get"+n.substr(3)](c):t[n]():p,h=Ot(p)?c?pd:Pl:Bo,w;if(Zt(r)&&(~r.indexOf("random(")&&(r=Ti(r)),r.charAt(1)==="="&&(w=Fr(u,r)+(ae(u)||0),(w||w===0)&&(r=w))),!d||u!==r||to)return!isNaN(u*r)&&r!==""?(w=new ke(this._pt,t,n,+u||0,r-(u||0),typeof p=="boolean"?gd:Al,0,h),c&&(w.fp=c),o&&w.modifier(o,this,t),this._pt=w):(!p&&!(n in t)&&Ao(n,r),ld.call(this,t,n,u,r,h,l||Ie.stringFilter,c))},cd=function(t,n,e,r,i){if(Ot(t)&&(t=ui(t,i,n,e,r)),!pn(t)||t.style&&t.nodeType||ce(t)||Za(t))return Zt(t)?ui(t,i,n,e,r):t;var s={},o;for(o in t)s[o]=ui(t[o],i,n,e,r);return s},Tl=function(t,n,e,r,i,s){var o,l,c,d;if(Ee[t]&&(o=new Ee[t]).init(i,o.rawVars?n[t]:cd(n[t],r,i,s,e),e,r,s)!==!1&&(e._pt=l=new ke(e._pt,i,t,0,1,o.render,o,0,o.priority),e!==Or))for(c=e._ptLookup[e._targets.indexOf(i)],d=o._props.length;d--;)c[o._props[d]]=l;return o},Dn,to,zo=function a(t,n,e){var r=t.vars,i=r.ease,s=r.startAt,o=r.immediateRender,l=r.lazy,c=r.onUpdate,d=r.runBackwards,p=r.yoyoEase,u=r.keyframes,h=r.autoRevert,w=t._dur,f=t._startAt,m=t._targets,v=t.parent,b=v&&v.data==="nested"?v.vars.targets:m,y=t._overwrite==="auto"&&!To,x=t.timeline,C=r.easeReverse||p,O,k,A,P,S,M,T,I,F,N,z,B,H;if(x&&(!u||!i)&&(i="none"),t._ease=ar(i,yi.ease),t._rEase=C&&(ar(C)||t._ease),t._from=!x&&!!r.runBackwards,t._from&&(t.ratio=1),!x||u&&!r.stagger){if(I=m[0]?sr(m[0]).harness:0,B=I&&r[I.prop],O=ls(r,Oo),f&&(f._zTime<0&&f.progress(1),n<0&&d&&o&&!h?f.render(-1,!0):f.revert(d&&w?Ki:Bc),f._lazy=0),s){if(jn(t._startAt=Nt.set(m,Ne({data:"isStart",overwrite:!1,parent:v,immediateRender:!0,lazy:!f&&be(l),startAt:null,delay:0,onUpdate:c&&function(){return Be(t,"onUpdate")},stagger:0},s))),t._startAt._dp=0,t._startAt._sat=t,n<0&&(ee||!o&&!h)&&t._startAt.revert(Ki),o&&w&&n<=0&&e<=0){n&&(t._zTime=n);return}}else if(d&&w&&!f){if(n&&(o=!1),A=Ne({overwrite:!1,data:"isFromStart",lazy:o&&!f&&be(l),immediateRender:o,stagger:0,parent:v},O),B&&(A[I.prop]=B),jn(t._startAt=Nt.set(m,A)),t._startAt._dp=0,t._startAt._sat=t,n<0&&(ee?t._startAt.revert(Ki):t._startAt.render(-1,!0)),t._zTime=n,!o)a(t._startAt,ut,ut);else if(!n)return}for(t._pt=t._ptCache=0,l=w&&be(l)||l&&!w,k=0;k<m.length;k++){if(S=m[k],T=S._gsap||Do(m)[k]._gsap,t._ptLookup[k]=N={},qs[T.id]&&Ln.length&&as(),z=b===m?k:b.indexOf(S),I&&(F=new I).init(S,B||O,t,z,b)!==!1&&(t._pt=P=new ke(t._pt,S,F.name,0,1,F.render,F,0,F.priority),F._props.forEach(function(E){N[E]=P}),F.priority&&(M=1)),!I||B)for(A in O)Ee[A]&&(F=Tl(A,O,t,z,S,b))?F.priority&&(M=1):N[A]=P=Ro.call(t,S,A,"get",O[A],z,b,0,r.stringFilter);t._op&&t._op[k]&&t.kill(S,t._op[k]),y&&t._pt&&(Dn=t,Ct.killTweensOf(S,N,t.globalTime(n)),H=!t.parent,Dn=0),t._pt&&l&&(qs[T.id]=1)}M&&El(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!H,u&&n<=0&&x.render(Ye,!0,!0)},dd=function(t,n,e,r,i,s,o,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[n],d,p,u,h;if(!c)for(c=t._ptCache[n]=[],u=t._ptLookup,h=t._targets.length;h--;){if(d=u[h][n],d&&d.d&&d.d._pt)for(d=d.d._pt;d&&d.p!==n&&d.fp!==n;)d=d._next;if(!d)return to=1,t.vars[n]="+=0",zo(t,o),to=0,l?ki(n+" not eligible for reset. Try splitting into individual properties"):1;c.push(d)}for(h=c.length;h--;)p=c[h],d=p._pt||p,d.s=(r||r===0)&&!i?r:d.s+(r||0)+s*d.c,d.c=e-d.s,p.e&&(p.e=zt(e)+ae(p.e)),p.b&&(p.b=d.s+ae(p.b))},hd=function(t,n){var e=t[0]?sr(t[0]).harness:0,r=e&&e.aliases,i,s,o,l;if(!r)return n;i=jr({},n);for(s in r)if(s in i)for(l=r[s].split(","),o=l.length;o--;)i[l[o]]=i[s];return i},ud=function(t,n,e,r){var i=n.ease||r||"power1.inOut",s,o;if(ce(n))o=e[t]||(e[t]=[]),n.forEach(function(l,c){return o.push({t:c/(n.length-1)*100,v:l,e:i})});else for(s in n)o=e[s]||(e[s]=[]),s==="ease"||o.push({t:parseFloat(t),v:n[s],e:i})},ui=function(t,n,e,r,i){return Ot(t)?t.call(n,e,r,i):Zt(t)&&~t.indexOf("random(")?Ti(t):t},Ml=Eo+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Sl={};ye(Ml+",id,stagger,delay,duration,paused,scrollTrigger",function(a){return Sl[a]=1});var Nt=(function(a){qa(t,a);function t(e,r,i,s){var o;typeof r=="number"&&(i.duration=r,r=i,i=null),o=a.call(this,s?r:di(r))||this;var l=o.vars,c=l.duration,d=l.delay,p=l.immediateRender,u=l.stagger,h=l.overwrite,w=l.keyframes,f=l.defaults,m=l.scrollTrigger,v=r.parent||Ct,b=(ce(e)||Za(e)?Cn(e[0]):"length"in r)?[e]:Xe(e),y,x,C,O,k,A,P,S;if(o._targets=b.length?Do(b):ki("GSAP target "+e+" not found. https://gsap.com",!Ie.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=h,w||u||Li(c)||Li(d)){r=o.vars;var M=r.easeReverse||r.yoyoEase;if(y=o.timeline=new xe({data:"nested",defaults:f||{},targets:v&&v.data==="nested"?v.vars.targets:b}),y.kill(),y.parent=y._dp=vn(o),y._start=0,u||Li(c)||Li(d)){if(O=b.length,P=u&&pl(u),pn(u))for(k in u)~Ml.indexOf(k)&&(S||(S={}),S[k]=u[k]);for(x=0;x<O;x++)C=ls(r,Sl),C.stagger=0,M&&(C.easeReverse=M),S&&jr(C,S),A=b[x],C.duration=+ui(c,vn(o),x,A,b),C.delay=(+ui(d,vn(o),x,A,b)||0)-o._delay,!u&&O===1&&C.delay&&(o._delay=d=C.delay,o._start+=d,C.delay=0),y.to(A,C,P?P(x,A,b):0),y._ease=nt.none;y.duration()?c=d=0:o.timeline=0}else if(w){di(Ne(y.vars.defaults,{ease:"none"})),y._ease=ar(w.ease||r.ease||"none");var T=0,I,F,N;if(ce(w))w.forEach(function(z){return y.to(b,z,">")}),y.duration();else{C={};for(k in w)k==="ease"||k==="easeEach"||ud(k,w[k],C,w.easeEach);for(k in C)for(I=C[k].sort(function(z,B){return z.t-B.t}),T=0,x=0;x<I.length;x++)F=I[x],N={ease:F.e,duration:(F.t-(x?I[x-1].t:0))/100*c},N[k]=F.v,y.to(b,N,T),T+=N.duration;y.duration()<c&&y.to({},{duration:c-y.duration()})}}c||o.duration(c=y.duration())}else o.timeline=0;return h===!0&&!To&&(Dn=vn(o),Ct.killTweensOf(b),Dn=0),ln(v,vn(o),i),r.reversed&&o.reverse(),r.paused&&o.paused(!0),(p||!c&&!w&&o._start===kt(v._time)&&be(p)&&Vc(vn(o))&&v.data!=="nested")&&(o._tTime=-ut,o.render(Math.max(0,-d)||0)),m&&cl(vn(o),m),o}var n=t.prototype;return n.render=function(r,i,s){var o=this._time,l=this._tDur,c=this._dur,d=r<0,p=r>l-ut&&!d?l:r<ut?0:r,u,h,w,f,m,v,b,y;if(!c)$c(this,r,i,s);else if(p!==this._tTime||!r||s||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==d||this._lazy){if(u=p,y=this.timeline,this._repeat){if(f=c+this._rDelay,this._repeat<-1&&d)return this.totalTime(f*100+r,i,s);if(u=kt(p%f),p===l?(w=this._repeat,u=c):(m=kt(p/f),w=~~m,w&&w===m?(u=c,w--):u>c&&(u=c)),v=this._yoyo&&w&1,v&&(u=c-u),m=Vr(this._tTime,f),u===o&&!s&&this._initted&&w===m)return this._tTime=p,this;w!==m&&this.vars.repeatRefresh&&!v&&!this._lock&&u!==f&&this._initted&&(this._lock=s=1,this.render(kt(f*w),!0).invalidate()._lock=0)}if(!this._initted){if(dl(this,d?r:u,s,i,p))return this._tTime=0,this;if(o!==this._time&&!(s&&this.vars.repeatRefresh&&w!==m))return this;if(c!==this._dur)return this.render(r,i,s)}if(this._rEase){var x=u<o;if(x!==this._inv){var C=x?o:c-o;this._inv=x,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=C?(x?-1:1)/C:0,this._invScale=x?-this.ratio:1-this.ratio,this._invEase=x?this._rEase:this._ease}this.ratio=b=this._invRatio+this._invScale*this._invEase((u-this._invTime)*this._invRecip)}else this.ratio=b=this._ease(u/c);if(this._from&&(this.ratio=b=1-b),this._tTime=p,this._time=u,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&p&&!i&&!m&&(Be(this,"onStart"),this._tTime!==p))return this;for(h=this._pt;h;)h.r(b,h.d),h=h._next;y&&y.render(r<0?r:y._dur*y._ease(u/this._dur),i,s)||this._startAt&&(this._zTime=r),this._onUpdate&&!i&&(d&&Gs(this,r,i,s),Be(this,"onUpdate")),this._repeat&&w!==m&&this.vars.onRepeat&&!i&&this.parent&&Be(this,"onRepeat"),(p===this._tDur||!p)&&this._tTime===p&&(d&&!this._onUpdate&&Gs(this,r,!0,!0),(r||!c)&&(p===this._tDur&&this._ts>0||!p&&this._ts<0)&&jn(this,1),!i&&!(d&&!o)&&(p||o||v)&&(Be(this,p===l?"onComplete":"onReverseComplete",!0),this._prom&&!(p<l&&this.timeScale()>0)&&this._prom()))}return this},n.targets=function(){return this._targets},n.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),a.prototype.invalidate.call(this,r)},n.resetTo=function(r,i,s,o,l){Mi||Fe.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),d;return this._initted||zo(this,c),d=this._ease(c/this._dur),dd(this,r,i,s,o,d,c,l)?this.resetTo(r,i,s,o,1):(bs(this,0),this.parent||al(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},n.kill=function(r,i){if(i===void 0&&(i="all"),!r&&(!i||i==="all"))return this._lazy=this._pt=0,this.parent?ri(this):this.scrollTrigger&&this.scrollTrigger.kill(!!ee),this;if(this.timeline){var s=this.timeline.totalDuration();return this.timeline.killTweensOf(r,i,Dn&&Dn.vars.overwrite!==!0)._first||ri(this),this.parent&&s!==this.timeline.totalDuration()&&Wr(this,this._dur*this.timeline._tDur/s,0,1),this}var o=this._targets,l=r?Xe(r):o,c=this._ptLookup,d=this._pt,p,u,h,w,f,m,v;if((!i||i==="all")&&Nc(o,l))return i==="all"&&(this._pt=0),ri(this);for(p=this._op=this._op||[],i!=="all"&&(Zt(i)&&(f={},ye(i,function(b){return f[b]=1}),i=f),i=hd(o,i)),v=o.length;v--;)if(~l.indexOf(o[v])){u=c[v],i==="all"?(p[v]=i,w=u,h={}):(h=p[v]=p[v]||{},w=i);for(f in w)m=u&&u[f],m&&((!("kill"in m.d)||m.d.kill(f)===!0)&&_s(this,m,"_pt"),delete u[f]),h!=="all"&&(h[f]=1)}return this._initted&&!this._pt&&d&&ri(this),this},t.to=function(r,i){return new t(r,i,arguments[2])},t.from=function(r,i){return hi(1,arguments)},t.delayedCall=function(r,i,s,o){return new t(i,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:i,onReverseComplete:i,onCompleteParams:s,onReverseCompleteParams:s,callbackScope:o})},t.fromTo=function(r,i,s){return hi(2,arguments)},t.set=function(r,i){return i.duration=0,i.repeatDelay||(i.repeat=0),new t(r,i)},t.killTweensOf=function(r,i,s){return Ct.killTweensOf(r,i,s)},t})(Si);Ne(Nt.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});ye("staggerTo,staggerFrom,staggerFromTo",function(a){Nt[a]=function(){var t=new xe,n=Ks.call(arguments,0);return n.splice(a==="staggerFromTo"?5:4,0,0),t[a].apply(t,n)}});var Bo=function(t,n,e){return t[n]=e},Pl=function(t,n,e){return t[n](e)},pd=function(t,n,e,r){return t[n](r.fp,e)},fd=function(t,n,e){return t.setAttribute(n,e)},Lo=function(t,n){return Ot(t[n])?Pl:Mo(t[n])&&t.setAttribute?fd:Bo},Al=function(t,n){return n.set(n.t,n.p,Math.round((n.s+n.c*t)*1e6)/1e6,n)},gd=function(t,n){return n.set(n.t,n.p,!!(n.s+n.c*t),n)},Ol=function(t,n){var e=n._pt,r="";if(!t&&n.b)r=n.b;else if(t===1&&n.e)r=n.e;else{for(;e;)r=e.p+(e.m?e.m(e.s+e.c*t):Math.round((e.s+e.c*t)*1e4)/1e4)+r,e=e._next;r+=n.c}n.set(n.t,n.p,r,n)},Io=function(t,n){for(var e=n._pt;e;)e.r(t,e.d),e=e._next},wd=function(t,n,e,r){for(var i=this._pt,s;i;)s=i._next,i.p===r&&i.modifier(t,n,e),i=s},md=function(t){for(var n=this._pt,e,r;n;)r=n._next,n.p===t&&!n.op||n.op===t?_s(this,n,"_pt"):n.dep||(e=1),n=r;return!e},vd=function(t,n,e,r){r.mSet(t,n,r.m.call(r.tween,e,r.mt),r)},El=function(t){for(var n=t._pt,e,r,i,s;n;){for(e=n._next,r=i;r&&r.pr>n.pr;)r=r._next;(n._prev=r?r._prev:s)?n._prev._next=n:i=n,(n._next=r)?r._prev=n:s=n,n=e}t._pt=i},ke=(function(){function a(n,e,r,i,s,o,l,c,d){this.t=e,this.s=i,this.c=s,this.p=r,this.r=o||Al,this.d=l||this,this.set=c||Bo,this.pr=d||0,this._next=n,n&&(n._prev=this)}var t=a.prototype;return t.modifier=function(e,r,i){this.mSet=this.mSet||this.set,this.set=vd,this.m=e,this.mt=i,this.tween=r},a})();ye(Eo+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(a){return Oo[a]=1});He.TweenMax=He.TweenLite=Nt;He.TimelineLite=He.TimelineMax=xe;Ct=new xe({sortChildren:!1,defaults:yi,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Ie.stringFilter=yl;var lr=[],Ji={},_d=[],oa=0,xd=0,As=function(t){return(Ji[t]||_d).map(function(n){return n()})},eo=function(){var t=Date.now(),n=[];t-oa>2&&(As("matchMediaInit"),lr.forEach(function(e){var r=e.queries,i=e.conditions,s,o,l,c;for(o in r)s=on.matchMedia(r[o]).matches,s&&(l=1),s!==i[o]&&(i[o]=s,c=1);c&&(e.revert(),l&&n.push(e))}),As("matchMediaRevert"),n.forEach(function(e){return e.onMatch(e,function(r){return e.add(null,r)})}),oa=t,As("matchMedia"))},Dl=(function(){function a(n,e){this.selector=e&&Qs(e),this.data=[],this._r=[],this.isReverted=!1,this.id=xd++,n&&this.add(n)}var t=a.prototype;return t.add=function(e,r,i){Ot(e)&&(i=r,r=e,e=Ot);var s=this,o=function(){var c=_t,d=s.selector,p;return c&&c!==s&&c.data.push(s),i&&(s.selector=Qs(i)),_t=s,p=r.apply(s,arguments),Ot(p)&&s._r.push(p),_t=c,s.selector=d,s.isReverted=!1,p};return s.last=o,e===Ot?o(s,function(l){return s.add(null,l)}):e?s[e]=o:o},t.ignore=function(e){var r=_t;_t=null,e(this),_t=r},t.getTweens=function(){var e=[];return this.data.forEach(function(r){return r instanceof a?e.push.apply(e,r.getTweens()):r instanceof Nt&&!(r.parent&&r.parent.data==="nested")&&e.push(r)}),e},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(e,r){var i=this;if(e?(function(){for(var o=i.getTweens(),l=i.data.length,c;l--;)c=i.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(d){return o.splice(o.indexOf(d),1)}));for(o.map(function(d){return{g:d._dur||d._delay||d._sat&&!d._sat.vars.immediateRender?d.globalTime(0):-1/0,t:d}}).sort(function(d,p){return p.g-d.g||-1/0}).forEach(function(d){return d.t.revert(e)}),l=i.data.length;l--;)c=i.data[l],c instanceof xe?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Nt)&&c.revert&&c.revert(e);i._r.forEach(function(d){return d(e,i)}),i.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),r)for(var s=lr.length;s--;)lr[s].id===this.id&&lr.splice(s,1)},t.revert=function(e){this.kill(e||{})},a})(),bd=(function(){function a(n){this.contexts=[],this.scope=n,_t&&_t.data.push(this)}var t=a.prototype;return t.add=function(e,r,i){pn(e)||(e={matches:e});var s=new Dl(0,i||this.scope),o=s.conditions={},l,c,d;_t&&!s.selector&&(s.selector=_t.selector),this.contexts.push(s),r=s.add("onMatch",r),s.queries=e;for(c in e)c==="all"?d=1:(l=on.matchMedia(e[c]),l&&(lr.indexOf(s)<0&&lr.push(s),(o[c]=l.matches)&&(d=1),l.addListener?l.addListener(eo):l.addEventListener("change",eo)));return d&&r(s,function(p){return s.add(null,p)}),this},t.revert=function(e){this.kill(e||{})},t.kill=function(e){this.contexts.forEach(function(r){return r.kill(e,!0)})},a})(),ds={registerPlugin:function(){for(var t=arguments.length,n=new Array(t),e=0;e<t;e++)n[e]=arguments[e];n.forEach(function(r){return _l(r)})},timeline:function(t){return new xe(t)},getTweensOf:function(t,n){return Ct.getTweensOf(t,n)},getProperty:function(t,n,e,r){Zt(t)&&(t=Xe(t)[0]);var i=sr(t||{}).get,s=e?ol:sl;return e==="native"&&(e=""),t&&(n?s((Ee[n]&&Ee[n].get||i)(t,n,e,r)):function(o,l,c){return s((Ee[o]&&Ee[o].get||i)(t,o,l,c))})},quickSetter:function(t,n,e){if(t=Xe(t),t.length>1){var r=t.map(function(d){return Te.quickSetter(d,n,e)}),i=r.length;return function(d){for(var p=i;p--;)r[p](d)}}t=t[0]||{};var s=Ee[n],o=sr(t),l=o.harness&&(o.harness.aliases||{})[n]||n,c=s?function(d){var p=new s;Or._pt=0,p.init(t,e?d+e:d,Or,0,[t]),p.render(1,p),Or._pt&&Io(1,Or)}:o.set(t,l);return s?c:function(d){return c(t,l,e?d+e:d,o,1)}},quickTo:function(t,n,e){var r,i=Te.to(t,Ne((r={},r[n]="+=0.1",r.paused=!0,r.stagger=0,r),e||{})),s=function(l,c,d){return i.resetTo(n,l,c,d)};return s.tween=i,s},isTweening:function(t){return Ct.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=ar(t.ease,yi.ease)),ea(yi,t||{})},config:function(t){return ea(Ie,t||{})},registerEffect:function(t){var n=t.name,e=t.effect,r=t.plugins,i=t.defaults,s=t.extendTimeline;(r||"").split(",").forEach(function(o){return o&&!Ee[o]&&!He[o]&&ki(n+" effect requires "+o+" plugin.")}),Ts[n]=function(o,l,c){return e(Xe(o),Ne(l||{},i),c)},s&&(xe.prototype[n]=function(o,l,c){return this.add(Ts[n](o,pn(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,n){nt[t]=ar(n)},parseEase:function(t,n){return arguments.length?ar(t,n):nt},getById:function(t){return Ct.getById(t)},exportRoot:function(t,n){t===void 0&&(t={});var e=new xe(t),r,i;for(e.smoothChildTiming=be(t.smoothChildTiming),Ct.remove(e),e._dp=0,e._time=e._tTime=Ct._time,r=Ct._first;r;)i=r._next,(n||!(!r._dur&&r instanceof Nt&&r.vars.onComplete===r._targets[0]))&&ln(e,r,r._start-r._delay),r=i;return ln(Ct,e,0),e},context:function(t,n){return t?new Dl(t,n):_t},matchMedia:function(t){return new bd(t)},matchMediaRefresh:function(){return lr.forEach(function(t){var n=t.conditions,e,r;for(r in n)n[r]&&(n[r]=!1,e=1);e&&t.revert()})||eo()},addEventListener:function(t,n){var e=Ji[t]||(Ji[t]=[]);~e.indexOf(n)||e.push(n)},removeEventListener:function(t,n){var e=Ji[t],r=e&&e.indexOf(n);r>=0&&e.splice(r,1)},utils:{wrap:Qc,wrapYoyo:Jc,distribute:pl,random:gl,snap:fl,normalize:Kc,getUnit:ae,clamp:Uc,splitColor:xl,toArray:Xe,selector:Qs,mapRange:ml,pipe:Gc,unitize:Zc,interpolate:td,shuffle:ul},install:tl,effects:Ts,ticker:Fe,updateRoot:xe.updateRoot,plugins:Ee,globalTimeline:Ct,core:{PropTween:ke,globals:el,Tween:Nt,Timeline:xe,Animation:Si,getCache:sr,_removeLinkedListItem:_s,reverting:function(){return ee},context:function(t){return t&&_t&&(_t.data.push(t),t._ctx=_t),_t},suppressOverwrites:function(t){return To=t}}};ye("to,from,fromTo,delayedCall,set,killTweensOf",function(a){return ds[a]=Nt[a]});Fe.add(xe.updateRoot);Or=ds.to({},{duration:0});var yd=function(t,n){for(var e=t._pt;e&&e.p!==n&&e.op!==n&&e.fp!==n;)e=e._next;return e},kd=function(t,n){var e=t._targets,r,i,s;for(r in n)for(i=e.length;i--;)s=t._ptLookup[i][r],s&&(s=s.d)&&(s._pt&&(s=yd(s,r)),s&&s.modifier&&s.modifier(n[r],t,e[i],r))},Os=function(t,n){return{name:t,headless:1,rawVars:1,init:function(r,i,s){s._onInit=function(o){var l,c;if(Zt(i)&&(l={},ye(i,function(d){return l[d]=1}),i=l),n){l={};for(c in i)l[c]=n(i[c]);i=l}kd(o,i)}}}},Te=ds.registerPlugin({name:"attr",init:function(t,n,e,r,i){var s,o,l;this.tween=e;for(s in n)l=t.getAttribute(s)||"",o=this.add(t,"setAttribute",(l||0)+"",n[s],r,i,0,0,s),o.op=s,o.b=l,this._props.push(s)},render:function(t,n){for(var e=n._pt;e;)ee?e.set(e.t,e.p,e.b,e):e.r(t,e.d),e=e._next}},{name:"endArray",headless:1,init:function(t,n){for(var e=n.length;e--;)this.add(t,e,t[e]||0,n[e],0,0,0,0,0,1)}},Os("roundProps",Js),Os("modifiers"),Os("snap",fl))||ds;Nt.version=xe.version=Te.version="3.15.0";Ja=1;So()&&$r();nt.Power0;nt.Power1;nt.Power2;nt.Power3;nt.Power4;nt.Linear;nt.Quad;nt.Cubic;nt.Quart;nt.Quint;nt.Strong;nt.Elastic;nt.Back;nt.SteppedEase;nt.Bounce;nt.Sine;nt.Expo;nt.Circ;/*!
 * CSSPlugin 3.15.0
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var aa,Fn,Rr,Ho,rr,la,No,Cd=function(){return typeof window<"u"},Tn={},tr=180/Math.PI,zr=Math.PI/180,br=Math.atan2,ca=1e8,jo=/([A-Z])/g,Td=/(left|right|width|margin|padding|x)/i,Md=/[\s,\(]\S/,cn={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},no=function(t,n){return n.set(n.t,n.p,Math.round((n.s+n.c*t)*1e4)/1e4+n.u,n)},Sd=function(t,n){return n.set(n.t,n.p,t===1?n.e:Math.round((n.s+n.c*t)*1e4)/1e4+n.u,n)},Pd=function(t,n){return n.set(n.t,n.p,t?Math.round((n.s+n.c*t)*1e4)/1e4+n.u:n.b,n)},Ad=function(t,n){return n.set(n.t,n.p,t===1?n.e:t?Math.round((n.s+n.c*t)*1e4)/1e4+n.u:n.b,n)},Od=function(t,n){var e=n.s+n.c*t;n.set(n.t,n.p,~~(e+(e<0?-.5:.5))+n.u,n)},Fl=function(t,n){return n.set(n.t,n.p,t?n.e:n.b,n)},Rl=function(t,n){return n.set(n.t,n.p,t!==1?n.b:n.e,n)},Ed=function(t,n,e){return t.style[n]=e},Dd=function(t,n,e){return t.style.setProperty(n,e)},Fd=function(t,n,e){return t._gsap[n]=e},Rd=function(t,n,e){return t._gsap.scaleX=t._gsap.scaleY=e},zd=function(t,n,e,r,i){var s=t._gsap;s.scaleX=s.scaleY=e,s.renderTransform(i,s)},Bd=function(t,n,e,r,i){var s=t._gsap;s[n]=e,s.renderTransform(i,s)},Tt="transform",Ce=Tt+"Origin",Ld=function a(t,n){var e=this,r=this.target,i=r.style,s=r._gsap;if(t in Tn&&i){if(this.tfm=this.tfm||{},t!=="transform")t=cn[t]||t,~t.indexOf(",")?t.split(",").forEach(function(o){return e.tfm[o]=_n(r,o)}):this.tfm[t]=s.x?s[t]:_n(r,t),t===Ce&&(this.tfm.zOrigin=s.zOrigin);else return cn.transform.split(",").forEach(function(o){return a.call(e,o,n)});if(this.props.indexOf(Tt)>=0)return;s.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(Ce,n,"")),t=Tt}(i||n)&&this.props.push(t,n,i[t])},zl=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},Id=function(){var t=this.props,n=this.target,e=n.style,r=n._gsap,i,s;for(i=0;i<t.length;i+=3)t[i+1]?t[i+1]===2?n[t[i]](t[i+2]):n[t[i]]=t[i+2]:t[i+2]?e[t[i]]=t[i+2]:e.removeProperty(t[i].substr(0,2)==="--"?t[i]:t[i].replace(jo,"-$1").toLowerCase());if(this.tfm){for(s in this.tfm)r[s]=this.tfm[s];r.svg&&(r.renderTransform(),n.setAttribute("data-svg-origin",this.svgo||"")),i=No(),(!i||!i.isStart)&&!e[Tt]&&(zl(e),r.zOrigin&&e[Ce]&&(e[Ce]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},Bl=function(t,n){var e={target:t,props:[],revert:Id,save:Ld};return t._gsap||Te.core.getCache(t),n&&t.style&&t.nodeType&&n.split(",").forEach(function(r){return e.save(r)}),e},Ll,ro=function(t,n){var e=Fn.createElementNS?Fn.createElementNS((n||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):Fn.createElement(t);return e&&e.style?e:Fn.createElement(t)},Le=function a(t,n,e){var r=getComputedStyle(t);return r[n]||r.getPropertyValue(n.replace(jo,"-$1").toLowerCase())||r.getPropertyValue(n)||!e&&a(t,Yr(n)||n,1)||""},da="O,Moz,ms,Ms,Webkit".split(","),Yr=function(t,n,e){var r=n||rr,i=r.style,s=5;if(t in i&&!e)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);s--&&!(da[s]+t in i););return s<0?null:(s===3?"ms":s>=0?da[s]:"")+t},io=function(){Cd()&&window.document&&(aa=window,Fn=aa.document,Rr=Fn.documentElement,rr=ro("div")||{style:{}},ro("div"),Tt=Yr(Tt),Ce=Tt+"Origin",rr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Ll=!!Yr("perspective"),No=Te.core.reverting,Ho=1)},ha=function(t){var n=t.ownerSVGElement,e=ro("svg",n&&n.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),r=t.cloneNode(!0),i;r.style.display="block",e.appendChild(r),Rr.appendChild(e);try{i=r.getBBox()}catch{}return e.removeChild(r),Rr.removeChild(e),i},ua=function(t,n){for(var e=n.length;e--;)if(t.hasAttribute(n[e]))return t.getAttribute(n[e])},Il=function(t){var n,e;try{n=t.getBBox()}catch{n=ha(t),e=1}return n&&(n.width||n.height)||e||(n=ha(t)),n&&!n.width&&!n.x&&!n.y?{x:+ua(t,["x","cx","x1"])||0,y:+ua(t,["y","cy","y1"])||0,width:0,height:0}:n},Hl=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&Il(t))},Vn=function(t,n){if(n){var e=t.style,r;n in Tn&&n!==Ce&&(n=Tt),e.removeProperty?(r=n.substr(0,2),(r==="ms"||n.substr(0,6)==="webkit")&&(n="-"+n),e.removeProperty(r==="--"?n:n.replace(jo,"-$1").toLowerCase())):e.removeAttribute(n)}},Rn=function(t,n,e,r,i,s){var o=new ke(t._pt,n,e,0,1,s?Rl:Fl);return t._pt=o,o.b=r,o.e=i,t._props.push(e),o},pa={deg:1,rad:1,turn:1},Hd={grid:1,flex:1},Wn=function a(t,n,e,r){var i=parseFloat(e)||0,s=(e+"").trim().substr((i+"").length)||"px",o=rr.style,l=Td.test(n),c=t.tagName.toLowerCase()==="svg",d=(c?"client":"offset")+(l?"Width":"Height"),p=100,u=r==="px",h=r==="%",w,f,m,v;if(r===s||!i||pa[r]||pa[s])return i;if(s!=="px"&&!u&&(i=a(t,n,e,"px")),v=t.getCTM&&Hl(t),(h||s==="%")&&(Tn[n]||~n.indexOf("adius")))return w=v?t.getBBox()[l?"width":"height"]:t[d],zt(h?i/w*p:i/100*w);if(o[l?"width":"height"]=p+(u?s:r),f=r!=="rem"&&~n.indexOf("adius")||r==="em"&&t.appendChild&&!c?t:t.parentNode,v&&(f=(t.ownerSVGElement||{}).parentNode),(!f||f===Fn||!f.appendChild)&&(f=Fn.body),m=f._gsap,m&&h&&m.width&&l&&m.time===Fe.time&&!m.uncache)return zt(i/m.width*p);if(h&&(n==="height"||n==="width")){var b=t.style[n];t.style[n]=p+r,w=t[d],b?t.style[n]=b:Vn(t,n)}else(h||s==="%")&&!Hd[Le(f,"display")]&&(o.position=Le(t,"position")),f===t&&(o.position="static"),f.appendChild(rr),w=rr[d],f.removeChild(rr),o.position="absolute";return l&&h&&(m=sr(f),m.time=Fe.time,m.width=f[d]),zt(u?w*i/p:w&&i?p/w*i:0)},_n=function(t,n,e,r){var i;return Ho||io(),n in cn&&n!=="transform"&&(n=cn[n],~n.indexOf(",")&&(n=n.split(",")[0])),Tn[n]&&n!=="transform"?(i=Ai(t,r),i=n!=="transformOrigin"?i[n]:i.svg?i.origin:us(Le(t,Ce))+" "+i.zOrigin+"px"):(i=t.style[n],(!i||i==="auto"||r||~(i+"").indexOf("calc("))&&(i=hs[n]&&hs[n](t,n,e)||Le(t,n)||rl(t,n)||(n==="opacity"?1:0))),e&&!~(i+"").trim().indexOf(" ")?Wn(t,n,i,e)+e:i},Nd=function(t,n,e,r){if(!e||e==="none"){var i=Yr(n,t,1),s=i&&Le(t,i,1);s&&s!==e?(n=i,e=s):n==="borderColor"&&(e=Le(t,"borderTopColor"))}var o=new ke(this._pt,t.style,n,0,1,Ol),l=0,c=0,d,p,u,h,w,f,m,v,b,y,x,C;if(o.b=e,o.e=r,e+="",r+="",r.substring(0,6)==="var(--"&&(r=Le(t,r.substring(4,r.indexOf(")")))),r==="auto"&&(f=t.style[n],t.style[n]=r,r=Le(t,n)||r,f?t.style[n]=f:Vn(t,n)),d=[e,r],yl(d),e=d[0],r=d[1],u=e.match(Ar)||[],C=r.match(Ar)||[],C.length){for(;p=Ar.exec(r);)m=p[0],b=r.substring(l,p.index),w?w=(w+1)%5:(b.substr(-5)==="rgba("||b.substr(-5)==="hsla(")&&(w=1),m!==(f=u[c++]||"")&&(h=parseFloat(f)||0,x=f.substr((h+"").length),m.charAt(1)==="="&&(m=Fr(h,m)+x),v=parseFloat(m),y=m.substr((v+"").length),l=Ar.lastIndex-y.length,y||(y=y||Ie.units[n]||x,l===r.length&&(r+=y,o.e+=y)),x!==y&&(h=Wn(t,n,f,y)||0),o._pt={_next:o._pt,p:b||c===1?b:",",s:h,c:v-h,m:w&&w<4||n==="zIndex"?Math.round:0});o.c=l<r.length?r.substring(l,r.length):""}else o.r=n==="display"&&r==="none"?Rl:Fl;return Qa.test(r)&&(o.e=0),this._pt=o,o},fa={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},jd=function(t){var n=t.split(" "),e=n[0],r=n[1]||"50%";return(e==="top"||e==="bottom"||r==="left"||r==="right")&&(t=e,e=r,r=t),n[0]=fa[e]||e,n[1]=fa[r]||r,n.join(" ")},Vd=function(t,n){if(n.tween&&n.tween._time===n.tween._dur){var e=n.t,r=e.style,i=n.u,s=e._gsap,o,l,c;if(i==="all"||i===!0)r.cssText="",l=1;else for(i=i.split(","),c=i.length;--c>-1;)o=i[c],Tn[o]&&(l=1,o=o==="transformOrigin"?Ce:Tt),Vn(e,o);l&&(Vn(e,Tt),s&&(s.svg&&e.removeAttribute("transform"),r.scale=r.rotate=r.translate="none",Ai(e,1),s.uncache=1,zl(r)))}},hs={clearProps:function(t,n,e,r,i){if(i.data!=="isFromStart"){var s=t._pt=new ke(t._pt,n,e,0,0,Vd);return s.u=r,s.pr=-10,s.tween=i,t._props.push(e),1}}},Pi=[1,0,0,1,0,0],Nl={},jl=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},ga=function(t){var n=Le(t,Tt);return jl(n)?Pi:n.substr(7).match(Ka).map(zt)},Vo=function(t,n){var e=t._gsap||sr(t),r=t.style,i=ga(t),s,o,l,c;return e.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,i=[l.a,l.b,l.c,l.d,l.e,l.f],i.join(",")==="1,0,0,1,0,0"?Pi:i):(i===Pi&&!t.offsetParent&&t!==Rr&&!e.svg&&(l=r.display,r.display="block",s=t.parentNode,(!s||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,o=t.nextElementSibling,Rr.appendChild(t)),i=ga(t),l?r.display=l:Vn(t,"display"),c&&(o?s.insertBefore(t,o):s?s.appendChild(t):Rr.removeChild(t))),n&&i.length>6?[i[0],i[1],i[4],i[5],i[12],i[13]]:i)},so=function(t,n,e,r,i,s){var o=t._gsap,l=i||Vo(t,!0),c=o.xOrigin||0,d=o.yOrigin||0,p=o.xOffset||0,u=o.yOffset||0,h=l[0],w=l[1],f=l[2],m=l[3],v=l[4],b=l[5],y=n.split(" "),x=parseFloat(y[0])||0,C=parseFloat(y[1])||0,O,k,A,P;e?l!==Pi&&(k=h*m-w*f)&&(A=x*(m/k)+C*(-f/k)+(f*b-m*v)/k,P=x*(-w/k)+C*(h/k)-(h*b-w*v)/k,x=A,C=P):(O=Il(t),x=O.x+(~y[0].indexOf("%")?x/100*O.width:x),C=O.y+(~(y[1]||y[0]).indexOf("%")?C/100*O.height:C)),r||r!==!1&&o.smooth?(v=x-c,b=C-d,o.xOffset=p+(v*h+b*f)-v,o.yOffset=u+(v*w+b*m)-b):o.xOffset=o.yOffset=0,o.xOrigin=x,o.yOrigin=C,o.smooth=!!r,o.origin=n,o.originIsAbsolute=!!e,t.style[Ce]="0px 0px",s&&(Rn(s,o,"xOrigin",c,x),Rn(s,o,"yOrigin",d,C),Rn(s,o,"xOffset",p,o.xOffset),Rn(s,o,"yOffset",u,o.yOffset)),t.setAttribute("data-svg-origin",x+" "+C)},Ai=function(t,n){var e=t._gsap||new Cl(t);if("x"in e&&!n&&!e.uncache)return e;var r=t.style,i=e.scaleX<0,s="px",o="deg",l=getComputedStyle(t),c=Le(t,Ce)||"0",d,p,u,h,w,f,m,v,b,y,x,C,O,k,A,P,S,M,T,I,F,N,z,B,H,E,g,D,X,Mt,st,lt;return d=p=u=f=m=v=b=y=x=0,h=w=1,e.svg=!!(t.getCTM&&Hl(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(r[Tt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Tt]!=="none"?l[Tt]:"")),r.scale=r.rotate=r.translate="none"),k=Vo(t,e.svg),e.svg&&(e.uncache?(H=t.getBBox(),c=e.xOrigin-H.x+"px "+(e.yOrigin-H.y)+"px",B=""):B=!n&&t.getAttribute("data-svg-origin"),so(t,B||c,!!B||e.originIsAbsolute,e.smooth!==!1,k)),C=e.xOrigin||0,O=e.yOrigin||0,k!==Pi&&(M=k[0],T=k[1],I=k[2],F=k[3],d=N=k[4],p=z=k[5],k.length===6?(h=Math.sqrt(M*M+T*T),w=Math.sqrt(F*F+I*I),f=M||T?br(T,M)*tr:0,b=I||F?br(I,F)*tr+f:0,b&&(w*=Math.abs(Math.cos(b*zr))),e.svg&&(d-=C-(C*M+O*I),p-=O-(C*T+O*F))):(lt=k[6],Mt=k[7],g=k[8],D=k[9],X=k[10],st=k[11],d=k[12],p=k[13],u=k[14],A=br(lt,X),m=A*tr,A&&(P=Math.cos(-A),S=Math.sin(-A),B=N*P+g*S,H=z*P+D*S,E=lt*P+X*S,g=N*-S+g*P,D=z*-S+D*P,X=lt*-S+X*P,st=Mt*-S+st*P,N=B,z=H,lt=E),A=br(-I,X),v=A*tr,A&&(P=Math.cos(-A),S=Math.sin(-A),B=M*P-g*S,H=T*P-D*S,E=I*P-X*S,st=F*S+st*P,M=B,T=H,I=E),A=br(T,M),f=A*tr,A&&(P=Math.cos(A),S=Math.sin(A),B=M*P+T*S,H=N*P+z*S,T=T*P-M*S,z=z*P-N*S,M=B,N=H),m&&Math.abs(m)+Math.abs(f)>359.9&&(m=f=0,v=180-v),h=zt(Math.sqrt(M*M+T*T+I*I)),w=zt(Math.sqrt(z*z+lt*lt)),A=br(N,z),b=Math.abs(A)>2e-4?A*tr:0,x=st?1/(st<0?-st:st):0),e.svg&&(B=t.getAttribute("transform"),e.forceCSS=t.setAttribute("transform","")||!jl(Le(t,Tt)),B&&t.setAttribute("transform",B))),Math.abs(b)>90&&Math.abs(b)<270&&(i?(h*=-1,b+=f<=0?180:-180,f+=f<=0?180:-180):(w*=-1,b+=b<=0?180:-180)),n=n||e.uncache,e.x=d-((e.xPercent=d&&(!n&&e.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-d)?-50:0)))?t.offsetWidth*e.xPercent/100:0)+s,e.y=p-((e.yPercent=p&&(!n&&e.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-p)?-50:0)))?t.offsetHeight*e.yPercent/100:0)+s,e.z=u+s,e.scaleX=zt(h),e.scaleY=zt(w),e.rotation=zt(f)+o,e.rotationX=zt(m)+o,e.rotationY=zt(v)+o,e.skewX=b+o,e.skewY=y+o,e.transformPerspective=x+s,(e.zOrigin=parseFloat(c.split(" ")[2])||!n&&e.zOrigin||0)&&(r[Ce]=us(c)),e.xOffset=e.yOffset=0,e.force3D=Ie.force3D,e.renderTransform=e.svg?$d:Ll?Vl:Wd,e.uncache=0,e},us=function(t){return(t=t.split(" "))[0]+" "+t[1]},Es=function(t,n,e){var r=ae(n);return zt(parseFloat(n)+parseFloat(Wn(t,"x",e+"px",r)))+r},Wd=function(t,n){n.z="0px",n.rotationY=n.rotationX="0deg",n.force3D=0,Vl(t,n)},Kn="0deg",Kr="0px",Qn=") ",Vl=function(t,n){var e=n||this,r=e.xPercent,i=e.yPercent,s=e.x,o=e.y,l=e.z,c=e.rotation,d=e.rotationY,p=e.rotationX,u=e.skewX,h=e.skewY,w=e.scaleX,f=e.scaleY,m=e.transformPerspective,v=e.force3D,b=e.target,y=e.zOrigin,x="",C=v==="auto"&&t&&t!==1||v===!0;if(y&&(p!==Kn||d!==Kn)){var O=parseFloat(d)*zr,k=Math.sin(O),A=Math.cos(O),P;O=parseFloat(p)*zr,P=Math.cos(O),s=Es(b,s,k*P*-y),o=Es(b,o,-Math.sin(O)*-y),l=Es(b,l,A*P*-y+y)}m!==Kr&&(x+="perspective("+m+Qn),(r||i)&&(x+="translate("+r+"%, "+i+"%) "),(C||s!==Kr||o!==Kr||l!==Kr)&&(x+=l!==Kr||C?"translate3d("+s+", "+o+", "+l+") ":"translate("+s+", "+o+Qn),c!==Kn&&(x+="rotate("+c+Qn),d!==Kn&&(x+="rotateY("+d+Qn),p!==Kn&&(x+="rotateX("+p+Qn),(u!==Kn||h!==Kn)&&(x+="skew("+u+", "+h+Qn),(w!==1||f!==1)&&(x+="scale("+w+", "+f+Qn),b.style[Tt]=x||"translate(0, 0)"},$d=function(t,n){var e=n||this,r=e.xPercent,i=e.yPercent,s=e.x,o=e.y,l=e.rotation,c=e.skewX,d=e.skewY,p=e.scaleX,u=e.scaleY,h=e.target,w=e.xOrigin,f=e.yOrigin,m=e.xOffset,v=e.yOffset,b=e.forceCSS,y=parseFloat(s),x=parseFloat(o),C,O,k,A,P;l=parseFloat(l),c=parseFloat(c),d=parseFloat(d),d&&(d=parseFloat(d),c+=d,l+=d),l||c?(l*=zr,c*=zr,C=Math.cos(l)*p,O=Math.sin(l)*p,k=Math.sin(l-c)*-u,A=Math.cos(l-c)*u,c&&(d*=zr,P=Math.tan(c-d),P=Math.sqrt(1+P*P),k*=P,A*=P,d&&(P=Math.tan(d),P=Math.sqrt(1+P*P),C*=P,O*=P)),C=zt(C),O=zt(O),k=zt(k),A=zt(A)):(C=p,A=u,O=k=0),(y&&!~(s+"").indexOf("px")||x&&!~(o+"").indexOf("px"))&&(y=Wn(h,"x",s,"px"),x=Wn(h,"y",o,"px")),(w||f||m||v)&&(y=zt(y+w-(w*C+f*k)+m),x=zt(x+f-(w*O+f*A)+v)),(r||i)&&(P=h.getBBox(),y=zt(y+r/100*P.width),x=zt(x+i/100*P.height)),P="matrix("+C+","+O+","+k+","+A+","+y+","+x+")",h.setAttribute("transform",P),b&&(h.style[Tt]=P)},Yd=function(t,n,e,r,i){var s=360,o=Zt(i),l=parseFloat(i)*(o&&~i.indexOf("rad")?tr:1),c=l-r,d=r+c+"deg",p,u;return o&&(p=i.split("_")[1],p==="short"&&(c%=s,c!==c%(s/2)&&(c+=c<0?s:-s)),p==="cw"&&c<0?c=(c+s*ca)%s-~~(c/s)*s:p==="ccw"&&c>0&&(c=(c-s*ca)%s-~~(c/s)*s)),t._pt=u=new ke(t._pt,n,e,r,c,Sd),u.e=d,u.u="deg",t._props.push(e),u},wa=function(t,n){for(var e in n)t[e]=n[e];return t},Xd=function(t,n,e){var r=wa({},e._gsap),i="perspective,force3D,transformOrigin,svgOrigin",s=e.style,o,l,c,d,p,u,h,w;r.svg?(c=e.getAttribute("transform"),e.setAttribute("transform",""),s[Tt]=n,o=Ai(e,1),Vn(e,Tt),e.setAttribute("transform",c)):(c=getComputedStyle(e)[Tt],s[Tt]=n,o=Ai(e,1),s[Tt]=c);for(l in Tn)c=r[l],d=o[l],c!==d&&i.indexOf(l)<0&&(h=ae(c),w=ae(d),p=h!==w?Wn(e,l,c,w):parseFloat(c),u=parseFloat(d),t._pt=new ke(t._pt,o,l,p,u-p,no),t._pt.u=w||0,t._props.push(l));wa(o,r)};ye("padding,margin,Width,Radius",function(a,t){var n="Top",e="Right",r="Bottom",i="Left",s=(t<3?[n,e,r,i]:[n+i,n+e,r+e,r+i]).map(function(o){return t<2?a+o:"border"+o+a});hs[t>1?"border"+a:a]=function(o,l,c,d,p){var u,h;if(arguments.length<4)return u=s.map(function(w){return _n(o,w,c)}),h=u.join(" "),h.split(u[0]).length===5?u[0]:h;u=(d+"").split(" "),h={},s.forEach(function(w,f){return h[w]=u[f]=u[f]||u[(f-1)/2|0]}),o.init(l,h,p)}});var Wl={name:"css",register:io,targetTest:function(t){return t.style&&t.nodeType},init:function(t,n,e,r,i){var s=this._props,o=t.style,l=e.vars.startAt,c,d,p,u,h,w,f,m,v,b,y,x,C,O,k,A,P;Ho||io(),this.styles=this.styles||Bl(t),A=this.styles.props,this.tween=e;for(f in n)if(f!=="autoRound"&&(d=n[f],!(Ee[f]&&Tl(f,n,e,r,t,i)))){if(h=typeof d,w=hs[f],h==="function"&&(d=d.call(e,r,t,i),h=typeof d),h==="string"&&~d.indexOf("random(")&&(d=Ti(d)),w)w(this,t,f,d,e)&&(k=1);else if(f.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(f)+"").trim(),d+="",In.lastIndex=0,In.test(c)||(m=ae(c),v=ae(d),v?m!==v&&(c=Wn(t,f,c,v)+v):m&&(d+=m)),this.add(o,"setProperty",c,d,r,i,0,0,f),s.push(f),A.push(f,0,o[f]);else if(h!=="undefined"){if(l&&f in l?(c=typeof l[f]=="function"?l[f].call(e,r,t,i):l[f],Zt(c)&&~c.indexOf("random(")&&(c=Ti(c)),ae(c+"")||c==="auto"||(c+=Ie.units[f]||ae(_n(t,f))||""),(c+"").charAt(1)==="="&&(c=_n(t,f))):c=_n(t,f),u=parseFloat(c),b=h==="string"&&d.charAt(1)==="="&&d.substr(0,2),b&&(d=d.substr(2)),p=parseFloat(d),f in cn&&(f==="autoAlpha"&&(u===1&&_n(t,"visibility")==="hidden"&&p&&(u=0),A.push("visibility",0,o.visibility),Rn(this,o,"visibility",u?"inherit":"hidden",p?"inherit":"hidden",!p)),f!=="scale"&&f!=="transform"&&(f=cn[f],~f.indexOf(",")&&(f=f.split(",")[0]))),y=f in Tn,y){if(this.styles.save(f),P=d,h==="string"&&d.substring(0,6)==="var(--"){if(d=Le(t,d.substring(4,d.indexOf(")"))),d.substring(0,5)==="calc("){var S=t.style.perspective;t.style.perspective=d,d=Le(t,"perspective"),S?t.style.perspective=S:Vn(t,"perspective")}p=parseFloat(d)}if(x||(C=t._gsap,C.renderTransform&&!n.parseTransform||Ai(t,n.parseTransform),O=n.smoothOrigin!==!1&&C.smooth,x=this._pt=new ke(this._pt,o,Tt,0,1,C.renderTransform,C,0,-1),x.dep=1),f==="scale")this._pt=new ke(this._pt,C,"scaleY",C.scaleY,(b?Fr(C.scaleY,b+p):p)-C.scaleY||0,no),this._pt.u=0,s.push("scaleY",f),f+="X";else if(f==="transformOrigin"){A.push(Ce,0,o[Ce]),d=jd(d),C.svg?so(t,d,0,O,0,this):(v=parseFloat(d.split(" ")[2])||0,v!==C.zOrigin&&Rn(this,C,"zOrigin",C.zOrigin,v),Rn(this,o,f,us(c),us(d)));continue}else if(f==="svgOrigin"){so(t,d,1,O,0,this);continue}else if(f in Nl){Yd(this,C,f,u,b?Fr(u,b+d):d);continue}else if(f==="smoothOrigin"){Rn(this,C,"smooth",C.smooth,d);continue}else if(f==="force3D"){C[f]=d;continue}else if(f==="transform"){Xd(this,d,t);continue}}else f in o||(f=Yr(f)||f);if(y||(p||p===0)&&(u||u===0)&&!Md.test(d)&&f in o)m=(c+"").substr((u+"").length),p||(p=0),v=ae(d)||(f in Ie.units?Ie.units[f]:m),m!==v&&(u=Wn(t,f,c,v)),this._pt=new ke(this._pt,y?C:o,f,u,(b?Fr(u,b+p):p)-u,!y&&(v==="px"||f==="zIndex")&&n.autoRound!==!1?Od:no),this._pt.u=v||0,y&&P!==d?(this._pt.b=c,this._pt.e=P,this._pt.r=Ad):m!==v&&v!=="%"&&(this._pt.b=c,this._pt.r=Pd);else if(f in o)Nd.call(this,t,f,c,b?b+d:d);else if(f in t)this.add(t,f,c||t[f],b?b+d:d,r,i);else if(f!=="parseTransform"){Ao(f,d);continue}y||(f in o?A.push(f,0,o[f]):typeof t[f]=="function"?A.push(f,2,t[f]()):A.push(f,1,c||t[f])),s.push(f)}}k&&El(this)},render:function(t,n){if(n.tween._time||!No())for(var e=n._pt;e;)e.r(t,e.d),e=e._next;else n.styles.revert()},get:_n,aliases:cn,getSetter:function(t,n,e){var r=cn[n];return r&&r.indexOf(",")<0&&(n=r),n in Tn&&n!==Ce&&(t._gsap.x||_n(t,"x"))?e&&la===e?n==="scale"?Rd:Fd:(la=e||{})&&(n==="scale"?zd:Bd):t.style&&!Mo(t.style[n])?Ed:~n.indexOf("-")?Dd:Lo(t,n)},core:{_removeProperty:Vn,_getMatrix:Vo}};Te.utils.checkPrefix=Yr;Te.core.getStyleSaver=Bl;(function(a,t,n,e){var r=ye(a+","+t+","+n,function(i){Tn[i]=1});ye(t,function(i){Ie.units[i]="deg",Nl[i]=1}),cn[r[13]]=a+","+t,ye(e,function(i){var s=i.split(":");cn[s[1]]=r[s[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");ye("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(a){Ie.units[a]="px"});Te.registerPlugin(Wl);var At=Te.registerPlugin(Wl)||Te;At.core.Tween;function Ud(a,t){for(var n=0;n<t.length;n++){var e=t[n];e.enumerable=e.enumerable||!1,e.configurable=!0,"value"in e&&(e.writable=!0),Object.defineProperty(a,e.key,e)}}function qd(a,t,n){return t&&Ud(a.prototype,t),a}/*!
 * Observer 3.15.0
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var te,ts,Re,zn,Bn,Br,$l,er,Lr,Yl,bn,tn,Xl,Ul=function(){return te||typeof window<"u"&&(te=window.gsap)&&te.registerPlugin&&te},ql=1,Er=[],K=[],un=[],pi=Date.now,oo=function(t,n){return n},Gd=function(){var t=Lr.core,n=t.bridge||{},e=t._scrollers,r=t._proxies;e.push.apply(e,K),r.push.apply(r,un),K=e,un=r,oo=function(s,o){return n[s](o)}},Hn=function(t,n){return~un.indexOf(t)&&un[un.indexOf(t)+1][n]},fi=function(t){return!!~Yl.indexOf(t)},ue=function(t,n,e,r,i){return t.addEventListener(n,e,{passive:r!==!1,capture:!!i})},he=function(t,n,e,r){return t.removeEventListener(n,e,!!r)},Ii="scrollLeft",Hi="scrollTop",ao=function(){return bn&&bn.isPressed||K.cache++},ps=function(t,n){var e=function r(i){if(i||i===0){ql&&(Re.history.scrollRestoration="manual");var s=bn&&bn.isPressed;i=r.v=Math.round(i)||(bn&&bn.iOS?1:0),t(i),r.cacheID=K.cache,s&&oo("ss",i)}else(n||K.cache!==r.cacheID||oo("ref"))&&(r.cacheID=K.cache,r.v=t());return r.v+r.offset};return e.offset=0,t&&e},we={s:Ii,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:ps(function(a){return arguments.length?Re.scrollTo(a,Wt.sc()):Re.pageXOffset||zn[Ii]||Bn[Ii]||Br[Ii]||0})},Wt={s:Hi,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:we,sc:ps(function(a){return arguments.length?Re.scrollTo(we.sc(),a):Re.pageYOffset||zn[Hi]||Bn[Hi]||Br[Hi]||0})},_e=function(t,n){return(n&&n._ctx&&n._ctx.selector||te.utils.toArray)(t)[0]||(typeof t=="string"&&te.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},Zd=function(t,n){for(var e=n.length;e--;)if(n[e]===t||n[e].contains(t))return!0;return!1},$n=function(t,n){var e=n.s,r=n.sc;fi(t)&&(t=zn.scrollingElement||Bn);var i=K.indexOf(t),s=r===Wt.sc?1:2;!~i&&(i=K.push(t)-1),K[i+s]||ue(t,"scroll",ao);var o=K[i+s],l=o||(K[i+s]=ps(Hn(t,e),!0)||(fi(t)?r:ps(function(c){return arguments.length?t[e]=c:t[e]})));return l.target=t,o||(l.smooth=te.getProperty(t,"scrollBehavior")==="smooth"),l},lo=function(t,n,e){var r=t,i=t,s=pi(),o=s,l=n||50,c=Math.max(500,l*3),d=function(w,f){var m=pi();f||m-s>l?(i=r,r=w,o=s,s=m):e?r+=w:r=i+(w-i)/(m-o)*(s-o)},p=function(){i=r=e?0:r,o=s=0},u=function(w){var f=o,m=i,v=pi();return(w||w===0)&&w!==r&&d(w),s===o||v-o>c?0:(r+(e?m:-m))/((e?v:s)-f)*1e3};return{update:d,reset:p,getVelocity:u}},Qr=function(t,n){return n&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},ma=function(t){var n=Math.max.apply(Math,t),e=Math.min.apply(Math,t);return Math.abs(n)>=Math.abs(e)?n:e},Gl=function(){Lr=te.core.globals().ScrollTrigger,Lr&&Lr.core&&Gd()},Zl=function(t){return te=t||Ul(),!ts&&te&&typeof document<"u"&&document.body&&(Re=window,zn=document,Bn=zn.documentElement,Br=zn.body,Yl=[Re,zn,Bn,Br],te.utils.clamp,Xl=te.core.context||function(){},er="onpointerenter"in Br?"pointer":"mouse",$l=Bt.isTouch=Re.matchMedia&&Re.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Re||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,tn=Bt.eventTypes=("ontouchstart"in Bn?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Bn?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return ql=0},500),ts=1),Lr||Gl(),ts};we.op=Wt;K.cache=0;var Bt=(function(){function a(n){this.init(n)}var t=a.prototype;return t.init=function(e){ts||Zl(te)||console.warn("Please gsap.registerPlugin(Observer)"),Lr||Gl();var r=e.tolerance,i=e.dragMinimum,s=e.type,o=e.target,l=e.lineHeight,c=e.debounce,d=e.preventDefault,p=e.onStop,u=e.onStopDelay,h=e.ignore,w=e.wheelSpeed,f=e.event,m=e.onDragStart,v=e.onDragEnd,b=e.onDrag,y=e.onPress,x=e.onRelease,C=e.onRight,O=e.onLeft,k=e.onUp,A=e.onDown,P=e.onChangeX,S=e.onChangeY,M=e.onChange,T=e.onToggleX,I=e.onToggleY,F=e.onHover,N=e.onHoverEnd,z=e.onMove,B=e.ignoreCheck,H=e.isNormalizer,E=e.onGestureStart,g=e.onGestureEnd,D=e.onWheel,X=e.onEnable,Mt=e.onDisable,st=e.onClick,lt=e.scrollSpeed,ft=e.capture,rt=e.allowClicks,xt=e.lockAxis,J=e.onLockAxis;this.target=o=_e(o)||Bn,this.vars=e,h&&(h=te.utils.toArray(h)),r=r||1e-9,i=i||0,w=w||1,lt=lt||1,s=s||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(Re.getComputedStyle(Br).lineHeight)||22);var ct,St,pt,W,tt,bt,Et,_=this,gt=0,de=0,me=e.passive||!d&&e.passive!==!1,wt=$n(o,we),qe=$n(o,Wt),Mn=wt(),Xn=qe(),$t=~s.indexOf("touch")&&!~s.indexOf("pointer")&&tn[0]==="pointerdown",Sn=fi(o),Dt=o.ownerDocument||zn,Ge=[0,0,0],je=[0,0,0],fn=0,Ur=function(){return fn=pi()},Lt=function(V,it){return(_.event=V)&&h&&Zd(V.target,h)||it&&$t&&V.pointerType!=="touch"||B&&B(V,it)},Ri=function(){_._vx.reset(),_._vy.reset(),St.pause(),p&&p(_)},gn=function(){var V=_.deltaX=ma(Ge),it=_.deltaY=ma(je),R=Math.abs(V)>=r,$=Math.abs(it)>=r;M&&(R||$)&&M(_,V,it,Ge,je),R&&(C&&_.deltaX>0&&C(_),O&&_.deltaX<0&&O(_),P&&P(_),T&&_.deltaX<0!=gt<0&&T(_),gt=_.deltaX,Ge[0]=Ge[1]=Ge[2]=0),$&&(A&&_.deltaY>0&&A(_),k&&_.deltaY<0&&k(_),S&&S(_),I&&_.deltaY<0!=de<0&&I(_),de=_.deltaY,je[0]=je[1]=je[2]=0),(W||pt)&&(z&&z(_),pt&&(m&&pt===1&&m(_),b&&b(_),pt=0),W=!1),bt&&!(bt=!1)&&J&&J(_),tt&&(D(_),tt=!1),ct=0},vr=function(V,it,R){Ge[R]+=V,je[R]+=it,_._vx.update(V),_._vy.update(it),c?ct||(ct=requestAnimationFrame(gn)):gn()},_r=function(V,it){xt&&!Et&&(_.axis=Et=Math.abs(V)>Math.abs(it)?"x":"y",bt=!0),Et!=="y"&&(Ge[2]+=V,_._vx.update(V,!0)),Et!=="x"&&(je[2]+=it,_._vy.update(it,!0)),c?ct||(ct=requestAnimationFrame(gn)):gn()},Pn=function(V){if(!Lt(V,1)){V=Qr(V,d);var it=V.clientX,R=V.clientY,$=it-_.x,j=R-_.y,Y=_.isDragging;_.x=it,_.y=R,(Y||($||j)&&(Math.abs(_.startX-it)>=i||Math.abs(_.startY-R)>=i))&&(pt||(pt=Y?2:1),Y||(_.isDragging=!0),_r($,j))}},Un=_.onPress=function(U){Lt(U,1)||U&&U.button||(_.axis=Et=null,St.pause(),_.isPressed=!0,U=Qr(U),gt=de=0,_.startX=_.x=U.clientX,_.startY=_.y=U.clientY,_._vx.reset(),_._vy.reset(),ue(H?o:Dt,tn[1],Pn,me,!0),_.deltaX=_.deltaY=0,y&&y(_))},Q=_.onRelease=function(U){if(!Lt(U,1)){he(H?o:Dt,tn[1],Pn,!0);var V=!isNaN(_.y-_.startY),it=_.isDragging,R=it&&(Math.abs(_.x-_.startX)>3||Math.abs(_.y-_.startY)>3),$=Qr(U);!R&&V&&(_._vx.reset(),_._vy.reset(),d&&rt&&te.delayedCall(.08,function(){if(pi()-fn>300&&!U.defaultPrevented){if(U.target.click)U.target.click();else if(Dt.createEvent){var j=Dt.createEvent("MouseEvents");j.initMouseEvent("click",!0,!0,Re,1,$.screenX,$.screenY,$.clientX,$.clientY,!1,!1,!1,!1,0,null),U.target.dispatchEvent(j)}}})),_.isDragging=_.isGesturing=_.isPressed=!1,p&&it&&!H&&St.restart(!0),pt&&gn(),v&&it&&v(_),x&&x(_,R)}},qn=function(V){return V.touches&&V.touches.length>1&&(_.isGesturing=!0)&&E(V,_.isDragging)},Ze=function(){return(_.isGesturing=!1)||g(_)},Ke=function(V){if(!Lt(V)){var it=wt(),R=qe();vr((it-Mn)*lt,(R-Xn)*lt,1),Mn=it,Xn=R,p&&St.restart(!0)}},Qe=function(V){if(!Lt(V)){V=Qr(V,d),D&&(tt=!0);var it=(V.deltaMode===1?l:V.deltaMode===2?Re.innerHeight:1)*w;vr(V.deltaX*it,V.deltaY*it,0),p&&!H&&St.restart(!0)}},Gn=function(V){if(!Lt(V)){var it=V.clientX,R=V.clientY,$=it-_.x,j=R-_.y;_.x=it,_.y=R,W=!0,p&&St.restart(!0),($||j)&&_r($,j)}},xr=function(V){_.event=V,F(_)},wn=function(V){_.event=V,N(_)},qr=function(V){return Lt(V)||Qr(V,d)&&st(_)};St=_._dc=te.delayedCall(u||.25,Ri).pause(),_.deltaX=_.deltaY=0,_._vx=lo(0,50,!0),_._vy=lo(0,50,!0),_.scrollX=wt,_.scrollY=qe,_.isDragging=_.isGesturing=_.isPressed=!1,Xl(this),_.enable=function(U){return _.isEnabled||(ue(Sn?Dt:o,"scroll",ao),s.indexOf("scroll")>=0&&ue(Sn?Dt:o,"scroll",Ke,me,ft),s.indexOf("wheel")>=0&&ue(o,"wheel",Qe,me,ft),(s.indexOf("touch")>=0&&$l||s.indexOf("pointer")>=0)&&(ue(o,tn[0],Un,me,ft),ue(Dt,tn[2],Q),ue(Dt,tn[3],Q),rt&&ue(o,"click",Ur,!0,!0),st&&ue(o,"click",qr),E&&ue(Dt,"gesturestart",qn),g&&ue(Dt,"gestureend",Ze),F&&ue(o,er+"enter",xr),N&&ue(o,er+"leave",wn),z&&ue(o,er+"move",Gn)),_.isEnabled=!0,_.isDragging=_.isGesturing=_.isPressed=W=pt=!1,_._vx.reset(),_._vy.reset(),Mn=wt(),Xn=qe(),U&&U.type&&Un(U),X&&X(_)),_},_.disable=function(){_.isEnabled&&(Er.filter(function(U){return U!==_&&fi(U.target)}).length||he(Sn?Dt:o,"scroll",ao),_.isPressed&&(_._vx.reset(),_._vy.reset(),he(H?o:Dt,tn[1],Pn,!0)),he(Sn?Dt:o,"scroll",Ke,ft),he(o,"wheel",Qe,ft),he(o,tn[0],Un,ft),he(Dt,tn[2],Q),he(Dt,tn[3],Q),he(o,"click",Ur,!0),he(o,"click",qr),he(Dt,"gesturestart",qn),he(Dt,"gestureend",Ze),he(o,er+"enter",xr),he(o,er+"leave",wn),he(o,er+"move",Gn),_.isEnabled=_.isPressed=_.isDragging=!1,Mt&&Mt(_))},_.kill=_.revert=function(){_.disable();var U=Er.indexOf(_);U>=0&&Er.splice(U,1),bn===_&&(bn=0)},Er.push(_),H&&fi(o)&&(bn=_),_.enable(f)},qd(a,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),a})();Bt.version="3.15.0";Bt.create=function(a){return new Bt(a)};Bt.register=Zl;Bt.getAll=function(){return Er.slice()};Bt.getById=function(a){return Er.filter(function(t){return t.vars.id===a})[0]};Ul()&&te.registerPlugin(Bt);/*!
 * ScrollTrigger 3.15.0
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var L,Sr,Z,at,De,ot,Wo,fs,Oi,gi,si,Ni,se,ys,co,fe,va,_a,Pr,Kl,Ds,Ql,pe,ho,Jl,tc,On,uo,$o,Ir,Yo,wi,po,Fs,ji=1,oe=Date.now,Rs=oe(),Ue=0,oi=0,xa=function(t,n,e){var r=Oe(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return e["_"+n+"Clamp"]=r,r?t.substr(6,t.length-7):t},ba=function(t,n){return n&&(!Oe(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},Kd=function a(){return oi&&requestAnimationFrame(a)},ya=function(){return ys=1},ka=function(){return ys=0},an=function(t){return t},ai=function(t){return Math.round(t*1e5)/1e5||0},ec=function(){return typeof window<"u"},nc=function(){return L||ec()&&(L=window.gsap)&&L.registerPlugin&&L},fr=function(t){return!!~Wo.indexOf(t)},rc=function(t){return(t==="Height"?Yo:Z["inner"+t])||De["client"+t]||ot["client"+t]},ic=function(t){return Hn(t,"getBoundingClientRect")||(fr(t)?function(){return ss.width=Z.innerWidth,ss.height=Yo,ss}:function(){return xn(t)})},Qd=function(t,n,e){var r=e.d,i=e.d2,s=e.a;return(s=Hn(t,"getBoundingClientRect"))?function(){return s()[r]}:function(){return(n?rc(i):t["client"+i])||0}},Jd=function(t,n){return!n||~un.indexOf(t)?ic(t):function(){return ss}},dn=function(t,n){var e=n.s,r=n.d2,i=n.d,s=n.a;return Math.max(0,(e="scroll"+r)&&(s=Hn(t,e))?s()-ic(t)()[i]:fr(t)?(De[e]||ot[e])-rc(r):t[e]-t["offset"+r])},Vi=function(t,n){for(var e=0;e<Pr.length;e+=3)(!n||~n.indexOf(Pr[e+1]))&&t(Pr[e],Pr[e+1],Pr[e+2])},Oe=function(t){return typeof t=="string"},le=function(t){return typeof t=="function"},li=function(t){return typeof t=="number"},nr=function(t){return typeof t=="object"},Jr=function(t,n,e){return t&&t.progress(n?0:1)&&e&&t.pause()},yr=function(t,n,e){if(t.enabled){var r=t._ctx?t._ctx.add(function(){return n(t,e)}):n(t,e);r&&r.totalTime&&(t.callbackAnimation=r)}},kr=Math.abs,sc="left",oc="top",Xo="right",Uo="bottom",cr="width",dr="height",mi="Right",vi="Left",_i="Top",xi="Bottom",It="padding",We="margin",Xr="Width",qo="Height",Vt="px",$e=function(t){return Z.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},t0=function(t){var n=$e(t).position;t.style.position=n==="absolute"||n==="fixed"?n:"relative"},Ca=function(t,n){for(var e in n)e in t||(t[e]=n[e]);return t},xn=function(t,n){var e=n&&$e(t)[co]!=="matrix(1, 0, 0, 1, 0, 0)"&&L.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),r=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return e&&e.progress(0).kill(),r},gs=function(t,n){var e=n.d2;return t["offset"+e]||t["client"+e]||0},ac=function(t){var n=[],e=t.labels,r=t.duration(),i;for(i in e)n.push(e[i]/r);return n},e0=function(t){return function(n){return L.utils.snap(ac(t),n)}},Go=function(t){var n=L.utils.snap(t),e=Array.isArray(t)&&t.slice(0).sort(function(r,i){return r-i});return e?function(r,i,s){s===void 0&&(s=.001);var o;if(!i)return n(r);if(i>0){for(r-=s,o=0;o<e.length;o++)if(e[o]>=r)return e[o];return e[o-1]}else for(o=e.length,r+=s;o--;)if(e[o]<=r)return e[o];return e[0]}:function(r,i,s){s===void 0&&(s=.001);var o=n(r);return!i||Math.abs(o-r)<s||o-r<0==i<0?o:n(i<0?r-t:r+t)}},n0=function(t){return function(n,e){return Go(ac(t))(n,e.direction)}},Wi=function(t,n,e,r){return e.split(",").forEach(function(i){return t(n,i,r)})},Ut=function(t,n,e,r,i){return t.addEventListener(n,e,{passive:!r,capture:!!i})},Xt=function(t,n,e,r){return t.removeEventListener(n,e,!!r)},$i=function(t,n,e){e=e&&e.wheelHandler,e&&(t(n,"wheel",e),t(n,"touchmove",e))},Ta={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Yi={toggleActions:"play",anticipatePin:0},ws={top:0,left:0,center:.5,bottom:1,right:1},es=function(t,n){if(Oe(t)){var e=t.indexOf("="),r=~e?+(t.charAt(e-1)+1)*parseFloat(t.substr(e+1)):0;~e&&(t.indexOf("%")>e&&(r*=n/100),t=t.substr(0,e-1)),t=r+(t in ws?ws[t]*n:~t.indexOf("%")?parseFloat(t)*n/100:parseFloat(t)||0)}return t},Xi=function(t,n,e,r,i,s,o,l){var c=i.startColor,d=i.endColor,p=i.fontSize,u=i.indent,h=i.fontWeight,w=at.createElement("div"),f=fr(e)||Hn(e,"pinType")==="fixed",m=t.indexOf("scroller")!==-1,v=f?ot:e.tagName==="IFRAME"?e.contentDocument.body:e,b=t.indexOf("start")!==-1,y=b?c:d,x="border-color:"+y+";font-size:"+p+";color:"+y+";font-weight:"+h+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return x+="position:"+((m||l)&&f?"fixed;":"absolute;"),(m||l||!f)&&(x+=(r===Wt?Xo:Uo)+":"+(s+parseFloat(u))+"px;"),o&&(x+="box-sizing:border-box;text-align:left;width:"+o.offsetWidth+"px;"),w._isStart=b,w.setAttribute("class","gsap-marker-"+t+(n?" marker-"+n:"")),w.style.cssText=x,w.innerText=n||n===0?t+"-"+n:t,v.children[0]?v.insertBefore(w,v.children[0]):v.appendChild(w),w._offset=w["offset"+r.op.d2],ns(w,0,r,b),w},ns=function(t,n,e,r){var i={display:"block"},s=e[r?"os2":"p2"],o=e[r?"p2":"os2"];t._isFlipped=r,i[e.a+"Percent"]=r?-100:0,i[e.a]=r?"1px":0,i["border"+s+Xr]=1,i["border"+o+Xr]=0,i[e.p]=n+"px",L.set(t,i)},G=[],fo={},Ei,Ma=function(){return oe()-Ue>34&&(Ei||(Ei=requestAnimationFrame(yn)))},Cr=function(){(!pe||!pe.isPressed||pe.startX>ot.clientWidth)&&(K.cache++,pe?Ei||(Ei=requestAnimationFrame(yn)):yn(),Ue||wr("scrollStart"),Ue=oe())},zs=function(){tc=Z.innerWidth,Jl=Z.innerHeight},ci=function(t){K.cache++,(t===!0||!se&&!Ql&&!at.fullscreenElement&&!at.webkitFullscreenElement&&(!ho||tc!==Z.innerWidth||Math.abs(Z.innerHeight-Jl)>Z.innerHeight*.25))&&fs.restart(!0)},gr={},r0=[],lc=function a(){return Xt(q,"scrollEnd",a)||ir(!0)},wr=function(t){return gr[t]&&gr[t].map(function(n){return n()})||r0},Pe=[],cc=function(t){for(var n=0;n<Pe.length;n+=5)(!t||Pe[n+4]&&Pe[n+4].query===t)&&(Pe[n].style.cssText=Pe[n+1],Pe[n].getBBox&&Pe[n].setAttribute("transform",Pe[n+2]||""),Pe[n+3].uncache=1)},dc=function(){return K.forEach(function(t){return le(t)&&++t.cacheID&&(t.rec=t())})},Zo=function(t,n){var e;for(fe=0;fe<G.length;fe++)e=G[fe],e&&(!n||e._ctx===n)&&(t?e.kill(1):e.revert(!0,!0));wi=!0,n&&cc(n),n||wr("revert")},hc=function(t,n){K.cache++,(n||!ge)&&K.forEach(function(e){return le(e)&&e.cacheID++&&(e.rec=0)}),Oe(t)&&(Z.history.scrollRestoration=$o=t)},ge,hr=0,Sa,i0=function(){if(Sa!==hr){var t=Sa=hr;requestAnimationFrame(function(){return t===hr&&ir(!0)})}},uc=function(){ot.appendChild(Ir),Yo=!pe&&Ir.offsetHeight||Z.innerHeight,ot.removeChild(Ir)},Pa=function(t){return Oi(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(n){return n.style.display=t?"none":"block"})},ir=function(t,n){if(De=at.documentElement,ot=at.body,Wo=[Z,at,De,ot],Ue&&!t&&!wi){Ut(q,"scrollEnd",lc);return}uc(),ge=q.isRefreshing=!0,wi||dc();var e=wr("refreshInit");Kl&&q.sort(),n||Zo(),K.forEach(function(r){le(r)&&(r.smooth&&(r.target.style.scrollBehavior="auto"),r(0))}),G.slice(0).forEach(function(r){return r.refresh()}),wi=!1,G.forEach(function(r){if(r._subPinOffset&&r.pin){var i=r.vars.horizontal?"offsetWidth":"offsetHeight",s=r.pin[i];r.revert(!0,1),r.adjustPinSpacing(r.pin[i]-s),r.refresh()}}),po=1,Pa(!0),G.forEach(function(r){var i=dn(r.scroller,r._dir),s=r.vars.end==="max"||r._endClamp&&r.end>i,o=r._startClamp&&r.start>=i;(s||o)&&r.setPositions(o?i-1:r.start,s?Math.max(o?i:r.start+1,i):r.end,!0)}),Pa(!1),po=0,e.forEach(function(r){return r&&r.render&&r.render(-1)}),K.forEach(function(r){le(r)&&(r.smooth&&requestAnimationFrame(function(){return r.target.style.scrollBehavior="smooth"}),r.rec&&r(r.rec))}),hc($o,1),fs.pause(),hr++,ge=2,yn(2),G.forEach(function(r){return le(r.vars.onRefresh)&&r.vars.onRefresh(r)}),ge=q.isRefreshing=!1,wr("refresh")},go=0,rs=1,bi,yn=function(t){if(t===2||!ge&&!wi){q.isUpdating=!0,bi&&bi.update(0);var n=G.length,e=oe(),r=e-Rs>=50,i=n&&G[0].scroll();if(rs=go>i?-1:1,ge||(go=i),r&&(Ue&&!ys&&e-Ue>200&&(Ue=0,wr("scrollEnd")),si=Rs,Rs=e),rs<0){for(fe=n;fe-- >0;)G[fe]&&G[fe].update(0,r);rs=1}else for(fe=0;fe<n;fe++)G[fe]&&G[fe].update(0,r);q.isUpdating=!1}Ei=0},wo=[sc,oc,Uo,Xo,We+xi,We+mi,We+_i,We+vi,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],is=wo.concat([cr,dr,"boxSizing","max"+Xr,"max"+qo,"position",We,It,It+_i,It+mi,It+xi,It+vi]),s0=function(t,n,e){Hr(e);var r=t._gsap;if(r.spacerIsNative)Hr(r.spacerState);else if(t._gsap.swappedIn){var i=n.parentNode;i&&(i.insertBefore(t,n),i.removeChild(n))}t._gsap.swappedIn=!1},Bs=function(t,n,e,r){if(!t._gsap.swappedIn){for(var i=wo.length,s=n.style,o=t.style,l;i--;)l=wo[i],s[l]=e[l];s.position=e.position==="absolute"?"absolute":"relative",e.display==="inline"&&(s.display="inline-block"),o[Uo]=o[Xo]="auto",s.flexBasis=e.flexBasis||"auto",s.overflow="visible",s.boxSizing="border-box",s[cr]=gs(t,we)+Vt,s[dr]=gs(t,Wt)+Vt,s[It]=o[We]=o[oc]=o[sc]="0",Hr(r),o[cr]=o["max"+Xr]=e[cr],o[dr]=o["max"+qo]=e[dr],o[It]=e[It],t.parentNode!==n&&(t.parentNode.insertBefore(n,t),n.appendChild(t)),t._gsap.swappedIn=!0}},o0=/([A-Z])/g,Hr=function(t){if(t){var n=t.t.style,e=t.length,r=0,i,s;for((t.t._gsap||L.core.getCache(t.t)).uncache=1;r<e;r+=2)s=t[r+1],i=t[r],s?n[i]=s:n[i]&&n.removeProperty(i.replace(o0,"-$1").toLowerCase())}},Ui=function(t){for(var n=is.length,e=t.style,r=[],i=0;i<n;i++)r.push(is[i],e[is[i]]);return r.t=t,r},a0=function(t,n,e){for(var r=[],i=t.length,s=e?8:0,o;s<i;s+=2)o=t[s],r.push(o,o in n?n[o]:t[s+1]);return r.t=t.t,r},ss={left:0,top:0},Aa=function(t,n,e,r,i,s,o,l,c,d,p,u,h,w){le(t)&&(t=t(l)),Oe(t)&&t.substr(0,3)==="max"&&(t=u+(t.charAt(4)==="="?es("0"+t.substr(3),e):0));var f=h?h.time():0,m,v,b;if(h&&h.seek(0),isNaN(t)||(t=+t),li(t))h&&(t=L.utils.mapRange(h.scrollTrigger.start,h.scrollTrigger.end,0,u,t)),o&&ns(o,e,r,!0);else{le(n)&&(n=n(l));var y=(t||"0").split(" "),x,C,O,k;b=_e(n,l)||ot,x=xn(b)||{},(!x||!x.left&&!x.top)&&$e(b).display==="none"&&(k=b.style.display,b.style.display="block",x=xn(b),k?b.style.display=k:b.style.removeProperty("display")),C=es(y[0],x[r.d]),O=es(y[1]||"0",e),t=x[r.p]-c[r.p]-d+C+i-O,o&&ns(o,O,r,e-O<20||o._isStart&&O>20),e-=e-O}if(w&&(l[w]=t||-.001,t<0&&(t=0)),s){var A=t+e,P=s._isStart;m="scroll"+r.d2,ns(s,A,r,P&&A>20||!P&&(p?Math.max(ot[m],De[m]):s.parentNode[m])<=A+1),p&&(c=xn(o),p&&(s.style[r.op.p]=c[r.op.p]-r.op.m-s._offset+Vt))}return h&&b&&(m=xn(b),h.seek(u),v=xn(b),h._caScrollDist=m[r.p]-v[r.p],t=t/h._caScrollDist*u),h&&h.seek(f),h?t:Math.round(t)},l0=/(webkit|moz|length|cssText|inset)/i,Oa=function(t,n,e,r){if(t.parentNode!==n){var i=t.style,s,o;if(n===ot){t._stOrig=i.cssText,o=$e(t);for(s in o)!+s&&!l0.test(s)&&o[s]&&typeof i[s]=="string"&&s!=="0"&&(i[s]=o[s]);i.top=e,i.left=r}else i.cssText=t._stOrig;L.core.getCache(t).uncache=1,n.appendChild(t)}},pc=function(t,n,e){var r=n,i=r;return function(s){var o=Math.round(t());return o!==r&&o!==i&&Math.abs(o-r)>3&&Math.abs(o-i)>3&&(s=o,e&&e()),i=r,r=Math.round(s),r}},qi=function(t,n,e){var r={};r[n.p]="+="+e,L.set(t,r)},Ea=function(t,n){var e=$n(t,n),r="_scroll"+n.p2,i=function s(o,l,c,d,p){var u=s.tween,h=l.onComplete,w={};c=c||e();var f=pc(e,c,function(){u.kill(),s.tween=0});return p=d&&p||0,d=d||o-c,u&&u.kill(),l[r]=o,l.inherit=!1,l.modifiers=w,w[r]=function(){return f(c+d*u.ratio+p*u.ratio*u.ratio)},l.onUpdate=function(){K.cache++,s.tween&&yn()},l.onComplete=function(){s.tween=0,h&&h.call(u)},u=s.tween=L.to(t,l),u};return t[r]=e,e.wheelHandler=function(){return i.tween&&i.tween.kill()&&(i.tween=0)},Ut(t,"wheel",e.wheelHandler),q.isTouch&&Ut(t,"touchmove",e.wheelHandler),i},q=(function(){function a(n,e){Sr||a.register(L)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),uo(this),this.init(n,e)}var t=a.prototype;return t.init=function(e,r){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!oi){this.update=this.refresh=this.kill=an;return}e=Ca(Oe(e)||li(e)||e.nodeType?{trigger:e}:e,Yi);var i=e,s=i.onUpdate,o=i.toggleClass,l=i.id,c=i.onToggle,d=i.onRefresh,p=i.scrub,u=i.trigger,h=i.pin,w=i.pinSpacing,f=i.invalidateOnRefresh,m=i.anticipatePin,v=i.onScrubComplete,b=i.onSnapComplete,y=i.once,x=i.snap,C=i.pinReparent,O=i.pinSpacer,k=i.containerAnimation,A=i.fastScrollEnd,P=i.preventOverlaps,S=e.horizontal||e.containerAnimation&&e.horizontal!==!1?we:Wt,M=!p&&p!==0,T=_e(e.scroller||Z),I=L.core.getCache(T),F=fr(T),N=("pinType"in e?e.pinType:Hn(T,"pinType")||F&&"fixed")==="fixed",z=[e.onEnter,e.onLeave,e.onEnterBack,e.onLeaveBack],B=M&&e.toggleActions.split(" "),H="markers"in e?e.markers:Yi.markers,E=F?0:parseFloat($e(T)["border"+S.p2+Xr])||0,g=this,D=e.onRefreshInit&&function(){return e.onRefreshInit(g)},X=Qd(T,F,S),Mt=Jd(T,F),st=0,lt=0,ft=0,rt=$n(T,S),xt,J,ct,St,pt,W,tt,bt,Et,_,gt,de,me,wt,qe,Mn,Xn,$t,Sn,Dt,Ge,je,fn,Ur,Lt,Ri,gn,vr,_r,Pn,Un,Q,qn,Ze,Ke,Qe,Gn,xr,wn;if(g._startClamp=g._endClamp=!1,g._dir=S,m*=45,g.scroller=T,g.scroll=k?k.time.bind(k):rt,St=rt(),g.vars=e,r=r||e.animation,"refreshPriority"in e&&(Kl=1,e.refreshPriority===-9999&&(bi=g)),I.tweenScroll=I.tweenScroll||{top:Ea(T,Wt),left:Ea(T,we)},g.tweenTo=xt=I.tweenScroll[S.p],g.scrubDuration=function(R){qn=li(R)&&R,qn?Q?Q.duration(R):Q=L.to(r,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:qn,paused:!0,onComplete:function(){return v&&v(g)}}):(Q&&Q.progress(1).kill(),Q=0)},r&&(r.vars.lazy=!1,r._initted&&!g.isReverted||r.vars.immediateRender!==!1&&e.immediateRender!==!1&&r.duration()&&r.render(0,!0,!0),g.animation=r.pause(),r.scrollTrigger=g,g.scrubDuration(p),Pn=0,l||(l=r.vars.id)),x&&((!nr(x)||x.push)&&(x={snapTo:x}),"scrollBehavior"in ot.style&&L.set(F?[ot,De]:T,{scrollBehavior:"auto"}),K.forEach(function(R){return le(R)&&R.target===(F?at.scrollingElement||De:T)&&(R.smooth=!1)}),ct=le(x.snapTo)?x.snapTo:x.snapTo==="labels"?e0(r):x.snapTo==="labelsDirectional"?n0(r):x.directional!==!1?function(R,$){return Go(x.snapTo)(R,oe()-lt<500?0:$.direction)}:L.utils.snap(x.snapTo),Ze=x.duration||{min:.1,max:2},Ze=nr(Ze)?gi(Ze.min,Ze.max):gi(Ze,Ze),Ke=L.delayedCall(x.delay||qn/2||.1,function(){var R=rt(),$=oe()-lt<500,j=xt.tween;if(($||Math.abs(g.getVelocity())<10)&&!j&&!ys&&st!==R){var Y=(R-W)/wt,Yt=r&&!M?r.totalProgress():Y,et=$?0:(Yt-Un)/(oe()-si)*1e3||0,Ft=L.utils.clamp(-Y,1-Y,kr(et/2)*et/.185),ne=Y+(x.inertia===!1?0:Ft),Pt,mt,dt=x,Je=dt.onStart,yt=dt.onInterrupt,Me=dt.onComplete;if(Pt=ct(ne,g),li(Pt)||(Pt=ne),mt=Math.max(0,Math.round(W+Pt*wt)),R<=tt&&R>=W&&mt!==R){if(j&&!j._initted&&j.data<=kr(mt-R))return;x.inertia===!1&&(Ft=Pt-Y),xt(mt,{duration:Ze(kr(Math.max(kr(ne-Yt),kr(Pt-Yt))*.185/et/.05||0)),ease:x.ease||"power3",data:kr(mt-R),onInterrupt:function(){return Ke.restart(!0)&&yt&&yr(g,yt)},onComplete:function(){g.update(),st=rt(),r&&!M&&(Q?Q.resetTo("totalProgress",Pt,r._tTime/r._tDur):r.progress(Pt)),Pn=Un=r&&!M?r.totalProgress():g.progress,b&&b(g),Me&&yr(g,Me)}},R,Ft*wt,mt-R-Ft*wt),Je&&yr(g,Je,xt.tween)}}else g.isActive&&st!==R&&Ke.restart(!0)}).pause()),l&&(fo[l]=g),u=g.trigger=_e(u||h!==!0&&h),wn=u&&u._gsap&&u._gsap.stRevert,wn&&(wn=wn(g)),h=h===!0?u:_e(h),Oe(o)&&(o={targets:u,className:o}),h&&(w===!1||w===We||(w=!w&&h.parentNode&&h.parentNode.style&&$e(h.parentNode).display==="flex"?!1:It),g.pin=h,J=L.core.getCache(h),J.spacer?qe=J.pinState:(O&&(O=_e(O),O&&!O.nodeType&&(O=O.current||O.nativeElement),J.spacerIsNative=!!O,O&&(J.spacerState=Ui(O))),J.spacer=$t=O||at.createElement("div"),$t.classList.add("pin-spacer"),l&&$t.classList.add("pin-spacer-"+l),J.pinState=qe=Ui(h)),e.force3D!==!1&&L.set(h,{force3D:!0}),g.spacer=$t=J.spacer,_r=$e(h),Ur=_r[w+S.os2],Dt=L.getProperty(h),Ge=L.quickSetter(h,S.a,Vt),Bs(h,$t,_r),Xn=Ui(h)),H){de=nr(H)?Ca(H,Ta):Ta,_=Xi("scroller-start",l,T,S,de,0),gt=Xi("scroller-end",l,T,S,de,0,_),Sn=_["offset"+S.op.d2];var qr=_e(Hn(T,"content")||T);bt=this.markerStart=Xi("start",l,qr,S,de,Sn,0,k),Et=this.markerEnd=Xi("end",l,qr,S,de,Sn,0,k),k&&(xr=L.quickSetter([bt,Et],S.a,Vt)),!N&&!(un.length&&Hn(T,"fixedMarkers")===!0)&&(t0(F?ot:T),L.set([_,gt],{force3D:!0}),Ri=L.quickSetter(_,S.a,Vt),vr=L.quickSetter(gt,S.a,Vt))}if(k){var U=k.vars.onUpdate,V=k.vars.onUpdateParams;k.eventCallback("onUpdate",function(){g.update(0,0,1),U&&U.apply(k,V||[])})}if(g.previous=function(){return G[G.indexOf(g)-1]},g.next=function(){return G[G.indexOf(g)+1]},g.revert=function(R,$){if(!$)return g.kill(!0);var j=R!==!1||!g.enabled,Y=se;j!==g.isReverted&&(j&&(Qe=Math.max(rt(),g.scroll.rec||0),ft=g.progress,Gn=r&&r.progress()),bt&&[bt,Et,_,gt].forEach(function(Yt){return Yt.style.display=j?"none":"block"}),j&&(se=g,g.update(j)),h&&(!C||!g.isActive)&&(j?s0(h,$t,qe):Bs(h,$t,$e(h),Lt)),j||g.update(j),se=Y,g.isReverted=j)},g.refresh=function(R,$,j,Y){if(!((se||!g.enabled)&&!$)){if(h&&R&&Ue){Ut(a,"scrollEnd",lc);return}!ge&&D&&D(g),se=g,xt.tween&&!j&&(xt.tween.kill(),xt.tween=0),Q&&Q.pause(),f&&r&&(r.revert({kill:!1}).invalidate(),r.getChildren?r.getChildren(!0,!0,!1).forEach(function(An){return An.vars.immediateRender&&An.render(0,!0,!0)}):r.vars.immediateRender&&r.render(0,!0,!0)),g.isReverted||g.revert(!0,!0),g._subPinOffset=!1;var Yt=X(),et=Mt(),Ft=k?k.duration():dn(T,S),ne=wt<=.01||!wt,Pt=0,mt=Y||0,dt=nr(j)?j.end:e.end,Je=e.endTrigger||u,yt=nr(j)?j.start:e.start||(e.start===0||!u?0:h?"0 0":"0 100%"),Me=g.pinnedContainer=e.pinnedContainer&&_e(e.pinnedContainer,g),en=u&&Math.max(0,G.indexOf(g))||0,Kt=en,Qt,re,Zn,zi,ie,jt,nn,ks,Qo,Gr,rn,Zr,Bi;for(H&&nr(j)&&(Zr=L.getProperty(_,S.p),Bi=L.getProperty(gt,S.p));Kt-- >0;)jt=G[Kt],jt.end||jt.refresh(0,1)||(se=g),nn=jt.pin,nn&&(nn===u||nn===h||nn===Me)&&!jt.isReverted&&(Gr||(Gr=[]),Gr.unshift(jt),jt.revert(!0,!0)),jt!==G[Kt]&&(en--,Kt--);for(le(yt)&&(yt=yt(g)),yt=xa(yt,"start",g),W=Aa(yt,u,Yt,S,rt(),bt,_,g,et,E,N,Ft,k,g._startClamp&&"_startClamp")||(h?-.001:0),le(dt)&&(dt=dt(g)),Oe(dt)&&!dt.indexOf("+=")&&(~dt.indexOf(" ")?dt=(Oe(yt)?yt.split(" ")[0]:"")+dt:(Pt=es(dt.substr(2),Yt),dt=Oe(yt)?yt:(k?L.utils.mapRange(0,k.duration(),k.scrollTrigger.start,k.scrollTrigger.end,W):W)+Pt,Je=u)),dt=xa(dt,"end",g),tt=Math.max(W,Aa(dt||(Je?"100% 0":Ft),Je,Yt,S,rt()+Pt,Et,gt,g,et,E,N,Ft,k,g._endClamp&&"_endClamp"))||-.001,Pt=0,Kt=en;Kt--;)jt=G[Kt]||{},nn=jt.pin,nn&&jt.start-jt._pinPush<=W&&!k&&jt.end>0&&(Qt=jt.end-(g._startClamp?Math.max(0,jt.start):jt.start),(nn===u&&jt.start-jt._pinPush<W||nn===Me)&&isNaN(yt)&&(Pt+=Qt*(1-jt.progress)),nn===h&&(mt+=Qt));if(W+=Pt,tt+=Pt,g._startClamp&&(g._startClamp+=Pt),g._endClamp&&!ge&&(g._endClamp=tt||-.001,tt=Math.min(tt,dn(T,S))),wt=tt-W||(W-=.01)&&.001,ne&&(ft=L.utils.clamp(0,1,L.utils.normalize(W,tt,Qe))),g._pinPush=mt,bt&&Pt&&(Qt={},Qt[S.a]="+="+Pt,Me&&(Qt[S.p]="-="+rt()),L.set([bt,Et],Qt)),h&&!(po&&g.end>=dn(T,S)))Qt=$e(h),zi=S===Wt,Zn=rt(),je=parseFloat(Dt(S.a))+mt,!Ft&&tt>1&&(rn=(F?at.scrollingElement||De:T).style,rn={style:rn,value:rn["overflow"+S.a.toUpperCase()]},F&&$e(ot)["overflow"+S.a.toUpperCase()]!=="scroll"&&(rn.style["overflow"+S.a.toUpperCase()]="scroll")),Bs(h,$t,Qt),Xn=Ui(h),re=xn(h,!0),ks=N&&$n(T,zi?we:Wt)(),w?(Lt=[w+S.os2,wt+mt+Vt],Lt.t=$t,Kt=w===It?gs(h,S)+wt+mt:0,Kt&&(Lt.push(S.d,Kt+Vt),$t.style.flexBasis!=="auto"&&($t.style.flexBasis=Kt+Vt)),Hr(Lt),Me&&G.forEach(function(An){An.pin===Me&&An.vars.pinSpacing!==!1&&(An._subPinOffset=!0)}),N&&rt(Qe)):(Kt=gs(h,S),Kt&&$t.style.flexBasis!=="auto"&&($t.style.flexBasis=Kt+Vt)),N&&(ie={top:re.top+(zi?Zn-W:ks)+Vt,left:re.left+(zi?ks:Zn-W)+Vt,boxSizing:"border-box",position:"fixed"},ie[cr]=ie["max"+Xr]=Math.ceil(re.width)+Vt,ie[dr]=ie["max"+qo]=Math.ceil(re.height)+Vt,ie[We]=ie[We+_i]=ie[We+mi]=ie[We+xi]=ie[We+vi]="0",ie[It]=Qt[It],ie[It+_i]=Qt[It+_i],ie[It+mi]=Qt[It+mi],ie[It+xi]=Qt[It+xi],ie[It+vi]=Qt[It+vi],Mn=a0(qe,ie,C),ge&&rt(0)),r?(Qo=r._initted,Ds(1),r.render(r.duration(),!0,!0),fn=Dt(S.a)-je+wt+mt,gn=Math.abs(wt-fn)>1,N&&gn&&Mn.splice(Mn.length-2,2),r.render(0,!0,!0),Qo||r.invalidate(!0),r.parent||r.totalTime(r.totalTime()),Ds(0)):fn=wt,rn&&(rn.value?rn.style["overflow"+S.a.toUpperCase()]=rn.value:rn.style.removeProperty("overflow-"+S.a));else if(u&&rt()&&!k)for(re=u.parentNode;re&&re!==ot;)re._pinOffset&&(W-=re._pinOffset,tt-=re._pinOffset),re=re.parentNode;Gr&&Gr.forEach(function(An){return An.revert(!1,!0)}),g.start=W,g.end=tt,St=pt=ge?Qe:rt(),!k&&!ge&&(St<Qe&&rt(Qe),g.scroll.rec=0),g.revert(!1,!0),lt=oe(),Ke&&(st=-1,Ke.restart(!0)),se=0,r&&M&&(r._initted||Gn)&&r.progress()!==Gn&&r.progress(Gn||0,!0).render(r.time(),!0,!0),(ne||ft!==g.progress||k||f||r&&!r._initted)&&(r&&!M&&(r._initted||ft||r.vars.immediateRender!==!1)&&r.totalProgress(k&&W<-.001&&!ft?L.utils.normalize(W,tt,0):ft,!0),g.progress=ne||(St-W)/wt===ft?0:ft),h&&w&&($t._pinOffset=Math.round(g.progress*fn)),Q&&Q.invalidate(),isNaN(Zr)||(Zr-=L.getProperty(_,S.p),Bi-=L.getProperty(gt,S.p),qi(_,S,Zr),qi(bt,S,Zr-(Y||0)),qi(gt,S,Bi),qi(Et,S,Bi-(Y||0))),ne&&!ge&&g.update(),d&&!ge&&!me&&(me=!0,d(g),me=!1)}},g.getVelocity=function(){return(rt()-pt)/(oe()-si)*1e3||0},g.endAnimation=function(){Jr(g.callbackAnimation),r&&(Q?Q.progress(1):r.paused()?M||Jr(r,g.direction<0,1):Jr(r,r.reversed()))},g.labelToScroll=function(R){return r&&r.labels&&(W||g.refresh()||W)+r.labels[R]/r.duration()*wt||0},g.getTrailing=function(R){var $=G.indexOf(g),j=g.direction>0?G.slice(0,$).reverse():G.slice($+1);return(Oe(R)?j.filter(function(Y){return Y.vars.preventOverlaps===R}):j).filter(function(Y){return g.direction>0?Y.end<=W:Y.start>=tt})},g.update=function(R,$,j){if(!(k&&!j&&!R)){var Y=ge===!0?Qe:g.scroll(),Yt=R?0:(Y-W)/wt,et=Yt<0?0:Yt>1?1:Yt||0,Ft=g.progress,ne,Pt,mt,dt,Je,yt,Me,en;if($&&(pt=St,St=k?rt():Y,x&&(Un=Pn,Pn=r&&!M?r.totalProgress():et)),m&&h&&!se&&!ji&&Ue&&(!et&&W<Y+(Y-pt)/(oe()-si)*m?et=1e-4:et===1&&tt>Y+(Y-pt)/(oe()-si)*m&&(et=.9999)),et!==Ft&&g.enabled){if(ne=g.isActive=!!et&&et<1,Pt=!!Ft&&Ft<1,yt=ne!==Pt,Je=yt||!!et!=!!Ft,g.direction=et>Ft?1:-1,g.progress=et,Je&&!se&&(mt=et&&!Ft?0:et===1?1:Ft===1?2:3,M&&(dt=!yt&&B[mt+1]!=="none"&&B[mt+1]||B[mt],en=r&&(dt==="complete"||dt==="reset"||dt in r))),P&&(yt||en)&&(en||p||!r)&&(le(P)?P(g):g.getTrailing(P).forEach(function(Zn){return Zn.endAnimation()})),M||(Q&&!se&&!ji?(Q._dp._time-Q._start!==Q._time&&Q.render(Q._dp._time-Q._start),Q.resetTo?Q.resetTo("totalProgress",et,r._tTime/r._tDur):(Q.vars.totalProgress=et,Q.invalidate().restart())):r&&r.totalProgress(et,!!(se&&(lt||R)))),h){if(R&&w&&($t.style[w+S.os2]=Ur),!N)Ge(ai(je+fn*et));else if(Je){if(Me=!R&&et>Ft&&tt+1>Y&&Y+1>=dn(T,S),C)if(!R&&(ne||Me)){var Kt=xn(h,!0),Qt=Y-W;Oa(h,ot,Kt.top+(S===Wt?Qt:0)+Vt,Kt.left+(S===Wt?0:Qt)+Vt)}else Oa(h,$t);Hr(ne||Me?Mn:Xn),gn&&et<1&&ne||Ge(je+(et===1&&!Me?fn:0))}}x&&!xt.tween&&!se&&!ji&&Ke.restart(!0),o&&(yt||y&&et&&(et<1||!Fs))&&Oi(o.targets).forEach(function(Zn){return Zn.classList[ne||y?"add":"remove"](o.className)}),s&&!M&&!R&&s(g),Je&&!se?(M&&(en&&(dt==="complete"?r.pause().totalProgress(1):dt==="reset"?r.restart(!0).pause():dt==="restart"?r.restart(!0):r[dt]()),s&&s(g)),(yt||!Fs)&&(c&&yt&&yr(g,c),z[mt]&&yr(g,z[mt]),y&&(et===1?g.kill(!1,1):z[mt]=0),yt||(mt=et===1?1:3,z[mt]&&yr(g,z[mt]))),A&&!ne&&Math.abs(g.getVelocity())>(li(A)?A:2500)&&(Jr(g.callbackAnimation),Q?Q.progress(1):Jr(r,dt==="reverse"?1:!et,1))):M&&s&&!se&&s(g)}if(vr){var re=k?Y/k.duration()*(k._caScrollDist||0):Y;Ri(re+(_._isFlipped?1:0)),vr(re)}xr&&xr(-Y/k.duration()*(k._caScrollDist||0))}},g.enable=function(R,$){g.enabled||(g.enabled=!0,Ut(T,"resize",ci),F||Ut(T,"scroll",Cr),D&&Ut(a,"refreshInit",D),R!==!1&&(g.progress=ft=0,St=pt=st=rt()),$!==!1&&g.refresh())},g.getTween=function(R){return R&&xt?xt.tween:Q},g.setPositions=function(R,$,j,Y){if(k){var Yt=k.scrollTrigger,et=k.duration(),Ft=Yt.end-Yt.start;R=Yt.start+Ft*R/et,$=Yt.start+Ft*$/et}g.refresh(!1,!1,{start:ba(R,j&&!!g._startClamp),end:ba($,j&&!!g._endClamp)},Y),g.update()},g.adjustPinSpacing=function(R){if(Lt&&R){var $=Lt.indexOf(S.d)+1;Lt[$]=parseFloat(Lt[$])+R+Vt,Lt[1]=parseFloat(Lt[1])+R+Vt,Hr(Lt)}},g.disable=function(R,$){if(R!==!1&&g.revert(!0,!0),g.enabled&&(g.enabled=g.isActive=!1,$||Q&&Q.pause(),Qe=0,J&&(J.uncache=1),D&&Xt(a,"refreshInit",D),Ke&&(Ke.pause(),xt.tween&&xt.tween.kill()&&(xt.tween=0)),!F)){for(var j=G.length;j--;)if(G[j].scroller===T&&G[j]!==g)return;Xt(T,"resize",ci),F||Xt(T,"scroll",Cr)}},g.kill=function(R,$){g.disable(R,$),Q&&!$&&Q.kill(),l&&delete fo[l];var j=G.indexOf(g);j>=0&&G.splice(j,1),j===fe&&rs>0&&fe--,j=0,G.forEach(function(Y){return Y.scroller===g.scroller&&(j=1)}),j||ge||(g.scroll.rec=0),r&&(r.scrollTrigger=null,R&&r.revert({kill:!1}),$||r.kill()),bt&&[bt,Et,_,gt].forEach(function(Y){return Y.parentNode&&Y.parentNode.removeChild(Y)}),bi===g&&(bi=0),h&&(J&&(J.uncache=1),j=0,G.forEach(function(Y){return Y.pin===h&&j++}),j||(J.spacer=0)),e.onKill&&e.onKill(g)},G.push(g),g.enable(!1,!1),wn&&wn(g),r&&r.add&&!wt){var it=g.update;g.update=function(){g.update=it,K.cache++,W||tt||g.refresh()},L.delayedCall(.01,g.update),wt=.01,W=tt=0}else g.refresh();h&&i0()},a.register=function(e){return Sr||(L=e||nc(),ec()&&window.document&&a.enable(),Sr=oi),Sr},a.defaults=function(e){if(e)for(var r in e)Yi[r]=e[r];return Yi},a.disable=function(e,r){oi=0,G.forEach(function(s){return s[r?"kill":"disable"](e)}),Xt(Z,"wheel",Cr),Xt(at,"scroll",Cr),clearInterval(Ni),Xt(at,"touchcancel",an),Xt(ot,"touchstart",an),Wi(Xt,at,"pointerdown,touchstart,mousedown",ya),Wi(Xt,at,"pointerup,touchend,mouseup",ka),fs.kill(),Vi(Xt);for(var i=0;i<K.length;i+=3)$i(Xt,K[i],K[i+1]),$i(Xt,K[i],K[i+2])},a.enable=function(){if(Z=window,at=document,De=at.documentElement,ot=at.body,L){if(Oi=L.utils.toArray,gi=L.utils.clamp,uo=L.core.context||an,Ds=L.core.suppressOverwrites||an,$o=Z.history.scrollRestoration||"auto",go=Z.pageYOffset||0,L.core.globals("ScrollTrigger",a),ot){oi=1,Ir=document.createElement("div"),Ir.style.height="100vh",Ir.style.position="absolute",uc(),Kd(),Bt.register(L),a.isTouch=Bt.isTouch,On=Bt.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),ho=Bt.isTouch===1,Ut(Z,"wheel",Cr),Wo=[Z,at,De,ot],L.matchMedia?(a.matchMedia=function(d){var p=L.matchMedia(),u;for(u in d)p.add(u,d[u]);return p},L.addEventListener("matchMediaInit",function(){dc(),Zo()}),L.addEventListener("matchMediaRevert",function(){return cc()}),L.addEventListener("matchMedia",function(){ir(0,1),wr("matchMedia")}),L.matchMedia().add("(orientation: portrait)",function(){return zs(),zs})):console.warn("Requires GSAP 3.11.0 or later"),zs(),Ut(at,"scroll",Cr);var e=ot.hasAttribute("style"),r=ot.style,i=r.borderTopStyle,s=L.core.Animation.prototype,o,l;for(s.revert||Object.defineProperty(s,"revert",{value:function(){return this.time(-.01,!0)}}),r.borderTopStyle="solid",o=xn(ot),Wt.m=Math.round(o.top+Wt.sc())||0,we.m=Math.round(o.left+we.sc())||0,i?r.borderTopStyle=i:r.removeProperty("border-top-style"),e||(ot.setAttribute("style",""),ot.removeAttribute("style")),Ni=setInterval(Ma,250),L.delayedCall(.5,function(){return ji=0}),Ut(at,"touchcancel",an),Ut(ot,"touchstart",an),Wi(Ut,at,"pointerdown,touchstart,mousedown",ya),Wi(Ut,at,"pointerup,touchend,mouseup",ka),co=L.utils.checkPrefix("transform"),is.push(co),Sr=oe(),fs=L.delayedCall(.2,ir).pause(),Pr=[at,"visibilitychange",function(){var d=Z.innerWidth,p=Z.innerHeight;at.hidden?(va=d,_a=p):(va!==d||_a!==p)&&ci()},at,"DOMContentLoaded",ir,Z,"load",ir,Z,"resize",ci],Vi(Ut),G.forEach(function(d){return d.enable(0,1)}),l=0;l<K.length;l+=3)$i(Xt,K[l],K[l+1]),$i(Xt,K[l],K[l+2])}else if(at){var c=function d(){a.enable(),at.removeEventListener("DOMContentLoaded",d)};at.addEventListener("DOMContentLoaded",c)}}},a.config=function(e){"limitCallbacks"in e&&(Fs=!!e.limitCallbacks);var r=e.syncInterval;r&&clearInterval(Ni)||(Ni=r)&&setInterval(Ma,r),"ignoreMobileResize"in e&&(ho=a.isTouch===1&&e.ignoreMobileResize),"autoRefreshEvents"in e&&(Vi(Xt)||Vi(Ut,e.autoRefreshEvents||"none"),Ql=(e.autoRefreshEvents+"").indexOf("resize")===-1)},a.scrollerProxy=function(e,r){var i=_e(e),s=K.indexOf(i),o=fr(i);~s&&K.splice(s,o?6:2),r&&(o?un.unshift(Z,r,ot,r,De,r):un.unshift(i,r))},a.clearMatchMedia=function(e){G.forEach(function(r){return r._ctx&&r._ctx.query===e&&r._ctx.kill(!0,!0)})},a.isInViewport=function(e,r,i){var s=(Oe(e)?_e(e):e).getBoundingClientRect(),o=s[i?cr:dr]*r||0;return i?s.right-o>0&&s.left+o<Z.innerWidth:s.bottom-o>0&&s.top+o<Z.innerHeight},a.positionInViewport=function(e,r,i){Oe(e)&&(e=_e(e));var s=e.getBoundingClientRect(),o=s[i?cr:dr],l=r==null?o/2:r in ws?ws[r]*o:~r.indexOf("%")?parseFloat(r)*o/100:parseFloat(r)||0;return i?(s.left+l)/Z.innerWidth:(s.top+l)/Z.innerHeight},a.killAll=function(e){if(G.slice(0).forEach(function(i){return i.vars.id!=="ScrollSmoother"&&i.kill()}),e!==!0){var r=gr.killAll||[];gr={},r.forEach(function(i){return i()})}},a})();q.version="3.15.0";q.saveStyles=function(a){return a?Oi(a).forEach(function(t){if(t&&t.style){var n=Pe.indexOf(t);n>=0&&Pe.splice(n,5),Pe.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),L.core.getCache(t),uo())}}):Pe};q.revert=function(a,t){return Zo(!a,t)};q.create=function(a,t){return new q(a,t)};q.refresh=function(a){return a?ci(!0):(Sr||q.register())&&ir(!0)};q.update=function(a){return++K.cache&&yn(a===!0?2:0)};q.clearScrollMemory=hc;q.maxScroll=function(a,t){return dn(a,t?we:Wt)};q.getScrollFunc=function(a,t){return $n(_e(a),t?we:Wt)};q.getById=function(a){return fo[a]};q.getAll=function(){return G.filter(function(a){return a.vars.id!=="ScrollSmoother"})};q.isScrolling=function(){return!!Ue};q.snapDirectional=Go;q.addEventListener=function(a,t){var n=gr[a]||(gr[a]=[]);~n.indexOf(t)||n.push(t)};q.removeEventListener=function(a,t){var n=gr[a],e=n&&n.indexOf(t);e>=0&&n.splice(e,1)};q.batch=function(a,t){var n=[],e={},r=t.interval||.016,i=t.batchMax||1e9,s=function(c,d){var p=[],u=[],h=L.delayedCall(r,function(){d(p,u),p=[],u=[]}).pause();return function(w){p.length||h.restart(!0),p.push(w.trigger),u.push(w),i<=p.length&&h.progress(1)}},o;for(o in t)e[o]=o.substr(0,2)==="on"&&le(t[o])&&o!=="onRefreshInit"?s(o,t[o]):t[o];return le(i)&&(i=i(),Ut(q,"refresh",function(){return i=t.batchMax()})),Oi(a).forEach(function(l){var c={};for(o in e)c[o]=e[o];c.trigger=l,n.push(q.create(c))}),n};var Da=function(t,n,e,r){return n>r?t(r):n<0&&t(0),e>r?(r-n)/(e-n):e<0?n/(n-e):1},Ls=function a(t,n){n===!0?t.style.removeProperty("touch-action"):t.style.touchAction=n===!0?"auto":n?"pan-"+n+(Bt.isTouch?" pinch-zoom":""):"none",t===De&&a(ot,n)},Gi={auto:1,scroll:1},c0=function(t){var n=t.event,e=t.target,r=t.axis,i=(n.changedTouches?n.changedTouches[0]:n).target,s=i._gsap||L.core.getCache(i),o=oe(),l;if(!s._isScrollT||o-s._isScrollT>2e3){for(;i&&i!==ot&&(i.scrollHeight<=i.clientHeight&&i.scrollWidth<=i.clientWidth||!(Gi[(l=$e(i)).overflowY]||Gi[l.overflowX]));)i=i.parentNode;s._isScroll=i&&i!==e&&!fr(i)&&(Gi[(l=$e(i)).overflowY]||Gi[l.overflowX]),s._isScrollT=o}(s._isScroll||r==="x")&&(n.stopPropagation(),n._gsapAllow=!0)},fc=function(t,n,e,r){return Bt.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:n,onWheel:r=r&&c0,onPress:r,onDrag:r,onScroll:r,onEnable:function(){return e&&Ut(at,Bt.eventTypes[0],Ra,!1,!0)},onDisable:function(){return Xt(at,Bt.eventTypes[0],Ra,!0)}})},d0=/(input|label|select|textarea)/i,Fa,Ra=function(t){var n=d0.test(t.target.tagName);(n||Fa)&&(t._gsapAllow=!0,Fa=n)},h0=function(t){nr(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var n=t,e=n.normalizeScrollX,r=n.momentum,i=n.allowNestedScroll,s=n.onRelease,o,l,c=_e(t.target)||De,d=L.core.globals().ScrollSmoother,p=d&&d.get(),u=On&&(t.content&&_e(t.content)||p&&t.content!==!1&&!p.smooth()&&p.content()),h=$n(c,Wt),w=$n(c,we),f=1,m=(Bt.isTouch&&Z.visualViewport?Z.visualViewport.scale*Z.visualViewport.width:Z.outerWidth)/Z.innerWidth,v=0,b=le(r)?function(){return r(o)}:function(){return r||2.8},y,x,C=fc(c,t.type,!0,i),O=function(){return x=!1},k=an,A=an,P=function(){l=dn(c,Wt),A=gi(On?1:0,l),e&&(k=gi(0,dn(c,we))),y=hr},S=function(){u._gsap.y=ai(parseFloat(u._gsap.y)+h.offset)+"px",u.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(u._gsap.y)+", 0, 1)",h.offset=h.cacheID=0},M=function(){if(x){requestAnimationFrame(O);var H=ai(o.deltaY/2),E=A(h.v-H);if(u&&E!==h.v+h.offset){h.offset=E-h.v;var g=ai((parseFloat(u&&u._gsap.y)||0)-h.offset);u.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+g+", 0, 1)",u._gsap.y=g+"px",h.cacheID=K.cache,yn()}return!0}h.offset&&S(),x=!0},T,I,F,N,z=function(){P(),T.isActive()&&T.vars.scrollY>l&&(h()>l?T.progress(1)&&h(l):T.resetTo("scrollY",l))};return u&&L.set(u,{y:"+=0"}),t.ignoreCheck=function(B){return On&&B.type==="touchmove"&&M()||f>1.05&&B.type!=="touchstart"||o.isGesturing||B.touches&&B.touches.length>1},t.onPress=function(){x=!1;var B=f;f=ai((Z.visualViewport&&Z.visualViewport.scale||1)/m),T.pause(),B!==f&&Ls(c,f>1.01?!0:e?!1:"x"),I=w(),F=h(),P(),y=hr},t.onRelease=t.onGestureStart=function(B,H){if(h.offset&&S(),!H)N.restart(!0);else{K.cache++;var E=b(),g,D;e&&(g=w(),D=g+E*.05*-B.velocityX/.227,E*=Da(w,g,D,dn(c,we)),T.vars.scrollX=k(D)),g=h(),D=g+E*.05*-B.velocityY/.227,E*=Da(h,g,D,dn(c,Wt)),T.vars.scrollY=A(D),T.invalidate().duration(E).play(.01),(On&&T.vars.scrollY>=l||g>=l-1)&&L.to({},{onUpdate:z,duration:E})}s&&s(B)},t.onWheel=function(){T._ts&&T.pause(),oe()-v>1e3&&(y=0,v=oe())},t.onChange=function(B,H,E,g,D){if(hr!==y&&P(),H&&e&&w(k(g[2]===H?I+(B.startX-B.x):w()+H-g[1])),E){h.offset&&S();var X=D[2]===E,Mt=X?F+B.startY-B.y:h()+E-D[1],st=A(Mt);X&&Mt!==st&&(F+=st-Mt),h(st)}(E||H)&&yn()},t.onEnable=function(){Ls(c,e?!1:"x"),q.addEventListener("refresh",z),Ut(Z,"resize",z),h.smooth&&(h.target.style.scrollBehavior="auto",h.smooth=w.smooth=!1),C.enable()},t.onDisable=function(){Ls(c,!0),Xt(Z,"resize",z),q.removeEventListener("refresh",z),C.kill()},t.lockAxis=t.lockAxis!==!1,o=new Bt(t),o.iOS=On,On&&!h()&&h(1),On&&L.ticker.add(an),N=o._dc,T=L.to(o,{ease:"power4",paused:!0,inherit:!1,scrollX:e?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:pc(h,h(),function(){return T.pause()})},onUpdate:yn,onComplete:N.vars.onComplete}),o};q.sort=function(a){if(le(a))return G.sort(a);var t=Z.pageYOffset||0;return q.getAll().forEach(function(n){return n._sortY=n.trigger?t+n.trigger.getBoundingClientRect().top:n.start+Z.innerHeight}),G.sort(a||function(n,e){return(n.vars.refreshPriority||0)*-1e6+(n.vars.containerAnimation?1e6:n._sortY)-((e.vars.containerAnimation?1e6:e._sortY)+(e.vars.refreshPriority||0)*-1e6)})};q.observe=function(a){return new Bt(a)};q.normalizeScroll=function(a){if(typeof a>"u")return pe;if(a===!0&&pe)return pe.enable();if(a===!1){pe&&pe.kill(),pe=a;return}var t=a instanceof Bt?a:h0(a);return pe&&pe.target===t.target&&pe.kill(),fr(t.target)&&(pe=t),t};q.core={_getVelocityProp:lo,_inputObserver:fc,_scrollers:K,_proxies:un,bridge:{ss:function(){Ue||wr("scrollStart"),Ue=oe()},ref:function(){return se}}};nc()&&L.registerPlugin(q);const u0='<svg fill="#FFFFFF" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Claude</title><path d="M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z"></path></svg>',za='<svg fill="#FFFFFF" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>GithubCopilot</title><path d="M19.245 5.364c1.322 1.36 1.877 3.216 2.11 5.817.622 0 1.2.135 1.592.654l.73.964c.21.278.323.61.323.955v2.62c0 .339-.173.669-.453.868C20.239 19.602 16.157 21.5 12 21.5c-4.6 0-9.205-2.583-11.547-4.258-.28-.2-.452-.53-.453-.868v-2.62c0-.345.113-.679.321-.956l.73-.963c.392-.517.974-.654 1.593-.654l.029-.297c.25-2.446.81-4.213 2.082-5.52 2.461-2.54 5.71-2.851 7.146-2.864h.198c1.436.013 4.685.323 7.146 2.864zm-7.244 4.328c-.284 0-.613.016-.962.05-.123.447-.305.85-.57 1.108-1.05 1.023-2.316 1.18-2.994 1.18-.638 0-1.306-.13-1.851-.464-.516.165-1.012.403-1.044.996a65.882 65.882 0 00-.063 2.884l-.002.48c-.002.563-.005 1.126-.013 1.69.002.326.204.63.51.765 2.482 1.102 4.83 1.657 6.99 1.657 2.156 0 4.504-.555 6.985-1.657a.854.854 0 00.51-.766c.03-1.682.006-3.372-.076-5.053-.031-.596-.528-.83-1.046-.996-.546.333-1.212.464-1.85.464-.677 0-1.942-.157-2.993-1.18-.266-.258-.447-.661-.57-1.108-.32-.032-.64-.049-.96-.05zm-2.525 4.013c.539 0 .976.426.976.95v1.753c0 .525-.437.95-.976.95a.964.964 0 01-.976-.95v-1.752c0-.525.437-.951.976-.951zm5 0c.539 0 .976.426.976.95v1.753c0 .525-.437.95-.976.95a.964.964 0 01-.976-.95v-1.752c0-.525.437-.951.976-.951zM7.635 5.087c-1.05.102-1.935.438-2.385.906-.975 1.037-.765 3.668-.21 4.224.405.394 1.17.657 1.995.657h.09c.649-.013 1.785-.176 2.73-1.11.435-.41.705-1.433.675-2.47-.03-.834-.27-1.52-.63-1.813-.39-.336-1.275-.482-2.265-.394zm6.465.394c-.36.292-.6.98-.63 1.813-.03 1.037.24 2.06.675 2.47.968.957 2.136 1.104 2.776 1.11h.044c.825 0 1.59-.263 1.995-.657.555-.556.765-3.187-.21-4.224-.45-.468-1.335-.804-2.385-.906-.99-.088-1.875.058-2.265.394zM12 7.615c-.24 0-.525.015-.84.044.03.16.045.336.06.526l-.001.159a2.94 2.94 0 01-.014.25c.225-.022.425-.027.612-.028h.366c.187 0 .387.006.612.028-.015-.146-.015-.277-.015-.409.015-.19.03-.365.06-.526a9.29 9.29 0 00-.84-.044z"></path></svg>',Ba='<svg fill="#FFFFFF" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Codex</title><path clip-rule="evenodd" d="M8.086.457a6.105 6.105 0 013.046-.415c1.333.153 2.521.72 3.564 1.7a.117.117 0 00.107.029c1.408-.346 2.762-.224 4.061.366l.063.03.154.076c1.357.703 2.33 1.77 2.918 3.198.278.679.418 1.388.421 2.126a5.655 5.655 0 01-.18 1.631.167.167 0 00.04.155 5.982 5.982 0 011.578 2.891c.385 1.901-.01 3.615-1.183 5.14l-.182.22a6.063 6.063 0 01-2.934 1.851.162.162 0 00-.108.102c-.255.736-.511 1.364-.987 1.992-1.199 1.582-2.962 2.462-4.948 2.451-1.583-.008-2.986-.587-4.21-1.736a.145.145 0 00-.14-.032c-.518.167-1.04.191-1.604.185a5.924 5.924 0 01-2.595-.622 6.058 6.058 0 01-2.146-1.781c-.203-.269-.404-.522-.551-.821a7.74 7.74 0 01-.495-1.283 6.11 6.11 0 01-.017-3.064.166.166 0 00.008-.074.115.115 0 00-.037-.064 5.958 5.958 0 01-1.38-2.202 5.196 5.196 0 01-.333-1.589 6.915 6.915 0 01.188-2.132c.45-1.484 1.309-2.648 2.577-3.493.282-.188.55-.334.802-.438.286-.12.573-.22.861-.304a.129.129 0 00.087-.087A6.016 6.016 0 015.635 2.31C6.315 1.464 7.132.846 8.086.457zm-.804 7.85a.848.848 0 00-1.473.842l1.694 2.965-1.688 2.848a.849.849 0 001.46.864l1.94-3.272a.849.849 0 00.007-.854l-1.94-3.393zm5.446 6.24a.849.849 0 000 1.695h4.848a.849.849 0 000-1.696h-4.848z"></path></svg>',La='<svg fill="#FFFFFF" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Antigravity</title><path d="M21.751 22.607c1.34 1.005 3.35.335 1.508-1.508C17.73 15.74 18.904 1 12.037 1 5.17 1 6.342 15.74.815 21.1c-2.01 2.009.167 2.511 1.507 1.506 5.192-3.517 4.857-9.714 9.715-9.714 4.857 0 4.522 6.197 9.714 9.715z"></path></svg>',p0='<svg fill="#FFFFFF" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>opencode</title><path d="M16 6H8v12h8V6zm4 16H4V2h16v20z"></path></svg>',f0=`<svg fill="#FFFFFF" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Grok</title><path d="M9.27 15.29l7.978-5.897c.391-.29.95-.177 1.137.272.98 2.369.542 5.215-1.41 7.169-1.951 1.954-4.667 2.382-7.149 1.406l-2.711 1.257c3.889 2.661 8.611 2.003 11.562-.953 2.341-2.344 3.066-5.539 2.388-8.42l.006.007c-.983-4.232.242-5.924 2.75-9.383.06-.082.12-.164.179-.248l-3.301 3.305v-.01L9.267 15.292M7.623 16.723c-2.792-2.67-2.31-6.801.071-9.184 1.761-1.763 4.647-2.483 7.166-1.425l2.705-1.25a7.808 7.808 0 00-1.829-1A8.975 8.975 0 005.984 5.83c-2.533 2.536-3.33 6.436-1.962 9.764 1.022 2.487-.653 4.246-2.34 6.022-.599.63-1.199 1.259-1.682 1.925l7.62-6.815"></path></svg>
`,g0='<svg fill="#FFFFFF" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Ollama</title><path d="M7.905 1.09c.216.085.411.225.588.41.295.306.544.744.734 1.263.191.522.315 1.1.362 1.68a5.054 5.054 0 012.049-.636l.051-.004c.87-.07 1.73.087 2.48.474.101.053.2.11.297.17.05-.569.172-1.134.36-1.644.19-.52.439-.957.733-1.264a1.67 1.67 0 01.589-.41c.257-.1.53-.118.796-.042.401.114.745.368 1.016.737.248.337.434.769.561 1.287.23.934.27 2.163.115 3.645l.053.04.026.019c.757.576 1.284 1.397 1.563 2.35.435 1.487.216 3.155-.534 4.088l-.018.021.002.003c.417.762.67 1.567.724 2.4l.002.03c.064 1.065-.2 2.137-.814 3.19l-.007.01.01.024c.472 1.157.62 2.322.438 3.486l-.006.039a.651.651 0 01-.747.536.648.648 0 01-.54-.742c.167-1.033.01-2.069-.48-3.123a.643.643 0 01.04-.617l.004-.006c.604-.924.854-1.83.8-2.72-.046-.779-.325-1.544-.8-2.273a.644.644 0 01.18-.886l.009-.006c.243-.159.467-.565.58-1.12a4.229 4.229 0 00-.095-1.974c-.205-.7-.58-1.284-1.105-1.683-.595-.454-1.383-.673-2.38-.61a.653.653 0 01-.632-.371c-.314-.665-.772-1.141-1.343-1.436a3.288 3.288 0 00-1.772-.332c-1.245.099-2.343.801-2.67 1.686a.652.652 0 01-.61.425c-1.067.002-1.893.252-2.497.703-.522.39-.878.935-1.066 1.588a4.07 4.07 0 00-.068 1.886c.112.558.331 1.02.582 1.269l.008.007c.212.207.257.53.109.785-.36.622-.629 1.549-.673 2.44-.05 1.018.186 1.902.719 2.536l.016.019a.643.643 0 01.095.69c-.576 1.236-.753 2.252-.562 3.052a.652.652 0 01-1.269.298c-.243-1.018-.078-2.184.473-3.498l.014-.035-.008-.012a4.339 4.339 0 01-.598-1.309l-.005-.019a5.764 5.764 0 01-.177-1.785c.044-.91.278-1.842.622-2.59l.012-.026-.002-.002c-.293-.418-.51-.953-.63-1.545l-.005-.024a5.352 5.352 0 01.093-2.49c.262-.915.777-1.701 1.536-2.269.06-.045.123-.09.186-.132-.159-1.493-.119-2.73.112-3.67.127-.518.314-.95.562-1.287.27-.368.614-.622 1.015-.737.266-.076.54-.059.797.042zm4.116 9.09c.936 0 1.8.313 2.446.855.63.527 1.005 1.235 1.005 1.94 0 .888-.406 1.58-1.133 2.022-.62.375-1.451.557-2.403.557-1.009 0-1.871-.259-2.493-.734-.617-.47-.963-1.13-.963-1.845 0-.707.398-1.417 1.056-1.946.668-.537 1.55-.849 2.485-.849zm0 .896a3.07 3.07 0 00-1.916.65c-.461.37-.722.835-.722 1.25 0 .428.21.829.61 1.134.455.347 1.124.548 1.943.548.799 0 1.473-.147 1.932-.426.463-.28.7-.686.7-1.257 0-.423-.246-.89-.683-1.256-.484-.405-1.14-.643-1.864-.643zm.662 1.21l.004.004c.12.151.095.37-.056.49l-.292.23v.446a.375.375 0 01-.376.373.375.375 0 01-.376-.373v-.46l-.271-.218a.347.347 0 01-.052-.49.353.353 0 01.494-.051l.215.172.22-.174a.353.353 0 01.49.051zm-5.04-1.919c.478 0 .867.39.867.871a.87.87 0 01-.868.871.87.87 0 01-.867-.87.87.87 0 01.867-.872zm8.706 0c.48 0 .868.39.868.871a.87.87 0 01-.868.871.87.87 0 01-.867-.87.87.87 0 01.867-.872zM7.44 2.3l-.003.002a.659.659 0 00-.285.238l-.005.006c-.138.189-.258.467-.348.832-.17.692-.216 1.631-.124 2.782.43-.128.899-.208 1.404-.237l.01-.001.019-.034c.046-.082.095-.161.148-.239.123-.771.022-1.692-.253-2.444-.134-.364-.297-.65-.453-.813a.628.628 0 00-.107-.09L7.44 2.3zm9.174.04l-.002.001a.628.628 0 00-.107.09c-.156.163-.32.45-.453.814-.29.794-.387 1.776-.23 2.572l.058.097.008.014h.03a5.184 5.184 0 011.466.212c.086-1.124.038-2.043-.128-2.722-.09-.365-.21-.643-.349-.832l-.004-.006a.659.659 0 00-.285-.239h-.004z"></path></svg>';function sn(a){return()=>{const t=new DOMParser().parseFromString(a,"image/svg+xml"),n=document.importNode(t.documentElement,!0);return n.querySelectorAll("title").forEach(e=>e.remove()),n.setAttribute("aria-hidden","true"),n.setAttribute("focusable","false"),n}}const w0={claude:{label:"Claude",color:"#141413",iconBg:"#d97757",icon:sn(u0)},codex:{label:"Codex",color:"#ffffff",iconBg:"#74AA9C",icon:sn(Ba)},openai:{label:"OpenAI",color:"#ffffff",iconBg:"#74AA9C",icon:sn(Ba)},copilot:{label:"Copilot",color:"#ffffff",iconBg:"#9177C7",icon:sn(za)},microsoft:{label:"Microsoft",color:"#ffffff",iconBg:"#9177C7",icon:sn(za)},google:{label:"Google",color:"#ffffff",iconBg:"#4796E3",icon:sn(La)},ollama:{label:"Ollama",color:"#ffffff",iconBg:"#AAAAAA",icon:sn(g0)},gemini:{label:"Gemini",color:null,iconBg:null,icon:null},antigravity:{label:"Antigravity",color:"#ffffff",iconBg:"#4796E3",icon:sn(La)},opencode:{label:"OpenCode",color:"#ffffff",iconBg:"#AAAAAA",icon:sn(p0)},grok:{label:"Grok",color:"#ffffff",iconBg:"#AAAAAA",icon:sn(f0)}};function gc(a){return w0[a]??{label:a,color:null,iconBg:null,icon:null}}const Gt=["claude","codex","copilot","antigravity","opencode","grok"],mo={claude:{ws:"landing-hero",token:"175.0k"},codex:{ws:"api-gateway",token:"75.9k"},copilot:{ws:"mobile-app",token:"21.8k"},antigravity:{ws:"data-pipeline",token:"34.3k"},opencode:{ws:"docs-site",token:"57.7k"},grok:{ws:"infra",token:"40.2k"}},Ia=["waitingDecision","waitingApproval","waitingInput","working","failed","completed","idle"],Is={waitingDecision:"等待決策",waitingApproval:"等待確認",waitingInput:"等待輸入",working:"工作中",failed:"失敗",completed:"完成",idle:"閒置"};function wc(a,t="#FFFFFF"){const n=gc(a).icon;if(!n)return null;const e=n();return e.setAttribute("fill",t),e.removeAttribute("style"),e}function vo(a,t){a.style.background=gc(t).iconBg??"#aaaaaa";const n=wc(t);return n&&a.replaceChildren(n),a}const m0=`/* ===========================================================================
   Ophanim — 設計 tokens（單一來源）
   膠囊主視窗（styles.css）與設定視窗（settings.css）共用，確保配色永遠同步。
   \`--app-*\` 為不透明底色（膠囊用半透明 --surface 浮在透明背景；設定視窗與啟動畫面
   需要實心底）。膠囊不使用 --app-*，故新增不影響它。
   =========================================================================== */

:host {
  /* 官網展示字體，app 內只用於啟動畫面的名稱；其餘介面仍使用 --font-sans。 */
  --font-landing-display: "Bahnschrift", "Barlow", "Microsoft JhengHei", "Noto Sans TC", sans-serif;
  --font-mono: "Cascadia Code", "Cascadia Mono", "Consolas", ui-monospace,
    SFMono-Regular, Menlo, monospace;
  --font-sans: "Segoe UI", system-ui, -apple-system, "Noto Sans TC", sans-serif;

  --r-panel: 18px;
  --gap-1: 4px;
  --gap-2: 6px;
  --gap-3: 8px;
  --gap-4: 12px;

  --dur-fast: 0.14s;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
}

/* ---- 深色（預設） ---- */
:host,
:host([data-theme="dark"]) {
  color-scheme: dark;
  --surface: rgba(43, 43, 46, 0.78);
  --surface-2: rgba(255, 255, 255, 0.045);
  --surface-hover: rgba(255, 255, 255, 0.09);
  /* skeleton shimmer：底色看得見、掃過的高光對比明顯 */
  --sk-base: rgba(255, 255, 255, 0.06);
  --sk-sweep: rgba(255, 255, 255, 0.17);
  --row-bg: #36363a;
  --row-hover: #424247;
  --border: rgba(255, 255, 255, 0.1);
  --border-strong: rgba(255, 255, 255, 0.16);
  --border-dashed: rgba(255, 255, 255, 0.14);
  --text: #e9e9ec;
  --text-dim: #a4a4ab;
  --text-faint: #6c6c74;
  --tip-bg: rgba(35, 35, 39, 0.92);

  /* 中性互動 token：UI chrome 的選取/填滿/focus，一律灰階（不借用狀態色 --c-*）。
     binary 以 --ink 為基色：toggle/slider thumb 會與 --app-elev 混色柔化。one-of-many（nav/segmented/active 鈕）用 --sel-bg 灰底 + 亮字。 */
  --sel-bg: rgba(255, 255, 255, 0.1); /* 選取/active 灰底 */
  --sel-bg-hover: rgba(255, 255, 255, 0.14);
  --ink: var(--text); /* binary 基色：toggle/slider thumb 與 --app-elev 混色柔化 */
  --ink-contrast: var(--app-elev); /* 墨色填滿上的撥片/前景：反差底色 */
  --focus: var(--text-faint); /* 中性 focus ring */

  /* 整窗底色（設定視窗）：背景 / 側欄 / 抬升面板，神經中性灰，呼應膠囊 rgb(43,43,46) */
  --app-bg: #1b1b1e;
  --app-sidebar: #161618;
  --app-elev: #242427;

  /* 深色模式：淺色陰影，羽化小、延伸小 */
  --shadow: 0 2px 6px rgba(255, 255, 255, 0.05), 0 0 3px rgba(255, 255, 255, 0.04);
  --shadow-hover: 0 2px 9px rgba(255, 255, 255, 0.08), 0 0 4px rgba(255, 255, 255, 0.06);
  --rim: inset 0 1px 0 rgba(255, 255, 255, 0.07);

  --c-working: #3fb950;
  --c-waiting-decision: #f778ba;
  --c-waiting-approval: #d9a527;
  --c-waiting-input: #a371f7;
  --c-waiting: var(--c-waiting-approval);
  --c-completed: #58a6ff;
  --c-idle: #8b949e;
  --c-failed: #ff7b72;
  --c-stopped: #6c6c74;

  /* 財務正負只用於成本價差，不借用 SessionState token。 */
  --c-financial-positive: #3fb950;
  --c-financial-negative: #ff7b72;

  /* 訂閱效期：只標示訂閱成本清單中生效中的「持續中」，不借用 SessionState 或財務 token。 */
  --c-subscription-active: #3fb950;

  /* 用量資料視覺化（使用習慣、專案用量頁）：活動熱度以「活動金」為主軸，幾何漸層由卡片底色向此色
     收斂（chart-kit.ts activityColors()）。只服務資料視覺化，不得挪作 UI chrome 強調色；
     裝置／專案序列色由 chart-kit.ts seriesPalette() 以黃金角步進生成（統一飽和度／明度，非黑白灰）。 */
  --viz-activity: #e0a83a;
}

/* ---- 淺色 ---- */
:host([data-theme="light"]) {
  color-scheme: light;
  --surface: rgba(250, 250, 251, 0.82);
  --surface-2: rgba(0, 0, 0, 0.028);
  --surface-hover: rgba(0, 0, 0, 0.06);
  /* skeleton shimmer：淺色下底色加深到看得見，掃過的高光較淡 → 對比明顯 */
  --sk-base: rgba(0, 0, 0, 0.11);
  --sk-sweep: rgba(0, 0, 0, 0.02);
  --row-bg: #ffffff;
  --row-hover: #ffffff;
  --border: rgba(0, 0, 0, 0.1);
  --border-strong: rgba(0, 0, 0, 0.16);
  --border-dashed: rgba(0, 0, 0, 0.14);
  --text: #1c1c1e;
  --text-dim: #5b5b62;
  --text-faint: #9a9aa1;
  --tip-bg: rgba(255, 255, 255, 0.94);

  /* 中性互動 token（淺色）：見深色區塊註解 */
  --sel-bg: rgba(0, 0, 0, 0.08);
  --sel-bg-hover: rgba(0, 0, 0, 0.12);
  --ink: var(--text); /* binary 基色：toggle/slider thumb 與 --app-elev 混色柔化 */
  --ink-contrast: var(--app-elev); /* 白底撥片 */
  --focus: var(--text-faint);

  /* 整窗底色（設定視窗） */
  --app-bg: #f4f4f5;
  --app-sidebar: #ebebec;
  --app-elev: #ffffff;

  /* 淺色模式：深色陰影，羽化小、延伸小 */
  --shadow: 0 2px 6px rgba(0, 0, 0, 0.12), 0 0 3px rgba(0, 0, 0, 0.05);
  --shadow-hover: 0 2px 9px rgba(0, 0, 0, 0.17), 0 0 4px rgba(0, 0, 0, 0.08);
  --rim: inset 0 1px 0 rgba(255, 255, 255, 0.85);

  --c-working: #2da44e;
  --c-waiting-decision: #cf2d7a;
  --c-waiting-approval: #bf8700;
  --c-waiting-input: #8250df;
  --c-waiting: var(--c-waiting-approval);
  --c-completed: #0969da;
  --c-idle: #6e7681;
  --c-failed: #cf222e;
  --c-stopped: #b0b0b6;

  --c-financial-positive: #2da44e;
  --c-financial-negative: #cf222e;

  /* 訂閱效期（淺色）：用於小字，比 working 深一階以維持對比。 */
  --c-subscription-active: #1a7f37;

  /* 用量資料視覺化（淺色）：見深色區塊註解 */
  --viz-activity: #b07c10;
}

/* ===========================================================================
   Ophanim — 設計系統
   一個 shell 元件：mini 為膠囊（pill），點擊向下展延morph成 list 面板。
   只用 GSAP 做動效 + 少量 CSS keyframes（呼吸點、shimmer），避免整面重繪閃爍。
   設計 tokens（顏色 / 字體 / 間距 / 過場）已抽到 tokens.css，與設定視窗共用單一來源。
   =========================================================================== */



* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html,
body {
  background: transparent;
  overflow: hidden;
  user-select: none;
  -webkit-user-select: none;
  font-family: var(--font-mono);
  color: var(--text);
  -webkit-font-smoothing: antialiased;
}

#app {
  position: relative;
  width: 100vw;
  height: 100vh;
  pointer-events: none;
}
#app > * {
  pointer-events: auto;
}

/* 圓形圖示按鈕：平常只有圖示，hover 顯示圓形背景 */
.icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  flex: none;
  border: none;
  border-radius: 50%;
  background: transparent;
  color: var(--text-dim);
  cursor: pointer;
  transition:
    background var(--dur-fast) var(--ease),
    color var(--dur-fast) var(--ease),
    transform var(--dur-fast) var(--ease);
}
.icon-btn:hover {
  background: var(--surface-hover);
  color: var(--text);
}
.icon-btn[data-active="true"] {
  background: var(--sel-bg);
  color: var(--text);
}
.icon-btn[data-active="true"]:hover {
  background: var(--sel-bg-hover);
  color: var(--text);
}
.icon-btn:active {
  transform: scale(0.9);
}
.icon-btn svg {
  width: 15px;
  height: 15px;
}

/* ===================== Stage + Shell（morph 容器） ===================== */
.stage {
  position: absolute;
  top: 8px;
  left: 0;
  right: 0;
  margin-inline: auto;
  width: fit-content;
}

.shell {
  display: flex;
  flex-direction: column;
  /* 實底：移除 backdrop-filter blur（即時背景模糊是最大宗 DWM 成本，list 面板放大後尤甚）。
     mini/hover 膠囊改不透明 --app-elev。 */
  background: var(--app-elev);
  border: 1px solid var(--border);
  box-shadow: var(--shadow), var(--rim);
  overflow: hidden;
  /* width / border-radius 由 JS（GSAP）控制：pill 999 ↔ panel 18 */
}
/* list 模式：shell 底改透明由子層各司其職——header/footer 為 --app-elev 抬升實底、中央 item 區為 --app-bg 沉降啞光托盤。 */
.shell.is-list {
  background: transparent;
}
.shell.is-list .shell-head,
.shell.is-list .search-panel,
.shell.is-list .panel-foot {
  background: var(--app-elev);
}
.shell:hover {
  border-color: var(--border-strong);
  box-shadow: var(--shadow-hover), var(--rim);
}
.shell.is-hover:not(.is-list) {
  border-color: var(--border-strong);
  box-shadow:
    0 2px 8px rgba(255, 255, 255, 0.11),
    0 0 5px rgba(255, 255, 255, 0.1),
    var(--rim);
}
:host([data-theme="light"]) .shell.is-hover:not(.is-list) {
  box-shadow:
    0 2px 9px rgba(0, 0, 0, 0.22),
    0 0 5px rgba(0, 0, 0, 0.13),
    var(--rim);
}

/* 頂部列（= 膠囊內容；list 時為面板 header） */
.shell-head {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 30px;
  padding: 0 6px;
  cursor: pointer;
  flex: none;
}
.shell.is-list .shell-head {
  border-bottom: 1px solid var(--border);
}

/* 中央內容 —— mini ↔ hover 的水平位置必須「完全不動」，只看到兩側延展。
   成立條件（改動任一項就會破壞，改前先確認）：
   1. \`.shell-head\` 是 justify-content:center，且 flow 中只有 \`.cap-center\` 一個子元素
      （左右按鈕群 \`.cap-group\` 全是 position:absolute，不參與排版）；
   2. \`.cap-center\` 固定 196px、左右 padding 對稱；
   3. hover 時 \`.cap-thumb\` / \`.cap-status\` 只用 visibility:hidden（保留 grid 軌道），
      故 \`.cap-rotate\` 的 28|1fr|28 三欄在兩個模式下寬度一致。
   結論：文字欄中心 = shell 中心（mini 105、hover 190），**不得**再加任何 translateX 微調。 */
.cap-center {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 196px;
  max-width: 196px;
  flex: 0 0 196px;
  padding: 0 8px;
  min-width: 0;
}
.app-identity {
  display: none;
  align-items: center;
  justify-content: center;
  gap: var(--gap-2);
  min-width: 0;
  color: var(--text);
  pointer-events: none;
}
.app-icon {
  display: block;
  width: 18px;
  height: 18px;
  flex: none;
  border-radius: 5px;
  object-fit: contain;
}
.app-title {
  font-family: var(--font-sans);
  font-size: 12px;
  font-weight: 650;
  line-height: 1;
  letter-spacing: 0;
  white-space: nowrap;
}
.cap-name {
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  width: 100%;
  min-width: 0;
  text-align: center;
  letter-spacing: 0;
}
.cap-rotate {
  display: grid;
  grid-template-columns: 28px minmax(0, 1fr) 28px;
  align-items: center;
  width: 100%;
  min-width: 0;
}
.cap-thumb {
  width: 22px;
  height: 22px;
  justify-self: start;
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--text-dim);
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  transition: color var(--dur-fast) var(--ease);
}
.cap-thumb svg {
  width: 16px;
  height: 16px;
  display: block;
}
.cap-status {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  justify-self: end;
  width: 28px;
  gap: 5px;
  min-width: 0;
  overflow: hidden;
}
.cap-hover-info,
.cap-hover-status {
  display: none;
  align-items: center;
  color: var(--text-dim);
}
.shell.is-hover .cap-hover-info,
.shell.is-hover .cap-hover-status {
  display: inline-flex;
}
.shell.is-hover .cap-rotate > .cap-thumb,
.shell.is-hover .cap-status {
  visibility: hidden;
}
.cap-hover-info {
  gap: 5px;
  margin-left: 1px;
}
.cap-hover-status {
  gap: 5px;
}
.cap-hover-thumb {
  width: 20px;
  height: 20px;
  justify-self: auto;
}
.cap-hover-thumb svg {
  width: 15px;
  height: 15px;
}
.cap-token {
  display: inline-flex;
  align-items: baseline;
  min-width: 36px;
  max-width: 42px;
  overflow: hidden;
  white-space: nowrap;
  color: var(--text-dim);
  font-size: 9.5px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
.cap-token[data-empty="true"] {
  visibility: hidden;
}
.cap-token-value {
  overflow: hidden;
  text-overflow: ellipsis;
}
:host([data-theme="light"]) .cap-thumb,
:host([data-theme="light"]) .cap-token {
  color: var(--text-faint);
}
.cap-hover-state {
  max-width: 42px;
  overflow: hidden;
  color: var(--text-dim);
  font-size: 9.5px;
  white-space: nowrap;
  text-overflow: ellipsis;
}

/* 左右按鈕群：在膠囊內，寬度由 GSAP 控制（0 ↔ 自然寬）做延展 */
.cap-group {
  position: absolute;
  top: 1px;
  display: flex;
  align-items: center;
  gap: var(--gap-1);
  overflow: hidden;
}
.cap-left {
  left: 6px;
}
.cap-right {
  right: 6px;
}
.list-actions {
  display: none;
}
.shell.is-hover .cap-left {
  left: 0;
}
.shell.is-hover .cap-right {
  right: 0;
}

/* ===================== list 模式專屬覆寫 ===================== */
/* 僅 list 顯示的工具列按鈕；不參與 mini hover 動畫 */
.list-only {
  display: none;
}
.shell.is-list .list-only {
  display: inline-flex;
}
.shell.is-list .cap-group {
  top: 1px;
}
.shell.is-list .list-actions {
  position: absolute;
  left: 6px;
  display: inline-flex;
}
.shell.is-list .cap-mini-left {
  display: none;
}
.shell.is-list .cap-right {
  position: absolute;
  right: 6px;
  margin-left: 0;
}
.shell.is-list .dot {
  display: none;
}
.shell.is-list .cap-center {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  width: auto;
  max-width: none;
  flex: none;
  padding: 0;
  justify-content: center;
  pointer-events: none;
}
.shell.is-list .cap-rotate {
  display: none;
  width: auto;
}
.shell.is-list .app-identity {
  display: inline-flex;
}
.shell.is-list .cap-thumb,
.shell.is-list .cap-status,
.shell.is-list .cap-hover-info,
.shell.is-list .cap-hover-status {
  display: none;
}
.shell.is-list .cap-name {
  width: auto;
  max-width: 150px;
  text-align: center;
}

/* ===================== 狀態圓點 ===================== */
.dot {
  position: relative;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex: none;
  background: var(--c-idle);
  transition: background var(--dur-fast) var(--ease);
}
/* 狀態點動態：點本身「離散閃爍」（step-end），取代舊的呼吸光暈（::after 連續 transform/opacity
   內插）。連續內插每個 vsync 都產生新幀 → 透明置頂視窗持續逼 DWM 合成；step-end 每循環只在
   值跳變時出 2 個影格，near-zero 合成成本。僅 working / waiting 狀態閃爍，其餘維持純色。 */
.dot[data-state="working"] {
  background: var(--c-working);
}
/* list 列與目前可見的 mini/hover 狀態點都只用 opacity + step-end；不使用 glow、scale 或 rAF。
   mini/hover 各自只啟用實際可見的那顆點，避免 visibility:hidden 的另一顆也維持動畫。 */
.shell.is-list .panel-body .dot[data-state="working"] {
  animation: dot-blink 1.7s step-end infinite;
}
.shell:not(.is-list):not(.is-hover) .cap-status .dot[data-state="working"],
.shell.is-hover:not(.is-list) .cap-hover-status .dot[data-state="working"] {
  animation: dot-blink 1.7s step-end infinite;
}
.dot[data-state="waitingDecision"] {
  background: var(--c-waiting-decision);
}
.shell.is-list .panel-body .dot[data-state="waitingDecision"] {
  animation: dot-blink 1.65s step-end infinite;
}
.dot[data-state="waitingApproval"] {
  background: var(--c-waiting-approval);
}
.shell.is-list .panel-body .dot[data-state="waitingApproval"] {
  animation: dot-blink 2.05s step-end infinite;
}
.dot[data-state="waitingInput"] {
  background: var(--c-waiting-input);
}
.shell.is-list .panel-body .dot[data-state="waitingInput"] {
  animation: dot-blink 2.2s step-end infinite;
}
.dot[data-state="completed"] {
  background: var(--c-completed);
}
.dot[data-state="idle"] {
  background: var(--c-idle);
}
.dot[data-state="failed"] {
  background: var(--c-failed);
}
.dot[data-state="stopped"] {
  background: var(--c-stopped);
}
/* 視窗被遮蔽 / 隱藏到 tray 時暫停所有持續性裝飾動畫，避免無謂的 present → DWM 合成。 */
:host(.anim-paused) .dot,
:host(.anim-paused) .foot-activity-dot::before,
:host(.anim-paused) .foot-activity-dot[data-working="1"] .foot-dot-core,
:host(.anim-paused) .sk {
  animation-play-state: paused;
}
/* 離散閃爍：step-end 讓值只在關鍵影格跳變（每循環 2 幀），不做連續內插。 */
@keyframes dot-blink {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.35;
  }
}

/* ===================== List body（在 shell-rest 內，由 JS 控制高度揭露） ===================== */
.shell-rest {
  overflow: hidden;
  position: relative;
}

.panel-body {
  max-height: 340px;
  overflow-y: auto;
  min-height: 0;
  padding: var(--gap-3);
  /* 緊密微點陣托盤：100% 阻絕背後視窗雜訊，6px 緊密排列針尖微點陣營造細緻科技工藝感（零圖片依賴、零 GPU blur 損耗） */
  background-image:
    radial-gradient(circle, rgba(255, 255, 255, 0.09) 0.65px, transparent 0.65px),
    linear-gradient(180deg, rgba(255, 255, 255, 0.035) 0%, transparent 40px);
  background-color: var(--app-bg);
  background-repeat: repeat, no-repeat;
  background-size: 6px 6px, 100% 100%;
  box-shadow:
    inset 0 2px 5px -1px rgba(0, 0, 0, 0.24),
    inset 0 -1px 3px -1px rgba(0, 0, 0, 0.16);
  display: flex;
  flex-direction: column;
  gap: var(--gap-2);
}
:host([data-theme="light"]) .panel-body {
  background-image:
    radial-gradient(circle, rgba(0, 0, 0, 0.07) 0.65px, transparent 0.65px),
    linear-gradient(180deg, rgba(0, 0, 0, 0.015) 0%, transparent 40px);
  background-color: var(--app-bg);
  background-repeat: repeat, no-repeat;
  background-size: 6px 6px, 100% 100%;
  box-shadow:
    inset 0 2px 4px rgba(0, 0, 0, 0.05),
    inset 0 -1px 2px rgba(0, 0, 0, 0.03);
}
.search-panel {
  height: 0;
  flex: none;
  overflow: hidden;
  padding: 0 12px;
  opacity: 0;
  display: flex;
  align-items: center;
  transition:
    height 0.24s var(--ease),
    opacity var(--dur-fast) var(--ease);
}
.shell.search-open .search-panel {
  height: 38px;
  opacity: 1;
}
.search-box {
  min-width: 0;
  flex: 1;
  height: 28px;
  margin-top: 4px;
  border-bottom: 1px solid var(--border-strong);
  border-radius: 0;
  display: flex;
  align-items: center;
  color: var(--text);
  transition:
    border-color var(--dur-fast) var(--ease),
    color var(--dur-fast) var(--ease);
}
.search-box:focus-within {
  border-bottom-color: var(--focus);
}
.search-input {
  min-width: 0;
  flex: 1;
  height: 100%;
  border: none;
  border-radius: 0;
  outline: none;
  background: transparent;
  color: inherit;
  font-family: var(--font-sans);
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0;
  user-select: text;
  -webkit-user-select: text;
}
.search-input::placeholder {
  color: var(--text-faint);
}
.search-input::-webkit-search-cancel-button {
  -webkit-appearance: none;
}
.search-close {
  appearance: none;
  width: 24px;
  height: 24px;
  flex: none;
  display: grid;
  place-items: center;
  border: 1px solid transparent;
  border-radius: 999px;
  background: transparent;
  color: var(--text-faint);
  padding: 0;
  cursor: pointer;
  transition:
    background var(--dur-fast) var(--ease),
    color var(--dur-fast) var(--ease),
    border-color var(--dur-fast) var(--ease);
}
.search-close:hover {
  color: var(--text);
  background: var(--surface-hover);
  border-color: var(--border);
}
.search-close:focus-visible {
  outline: 2px solid var(--focus);
  outline-offset: 2px;
}
.search-close svg {
  display: block;
}
.panel-body::-webkit-scrollbar {
  width: 6px;
}
.panel-body::-webkit-scrollbar-thumb {
  background: var(--border-strong);
  border-radius: 3px;
}

.resize-grip {
  display: none;
  position: absolute;
  left: 14px;
  right: 14px;
  bottom: 1px;
  height: 10px;
  cursor: ns-resize;
  touch-action: none;
}
.resize-grip::before {
  content: "";
  position: absolute;
  left: 50%;
  bottom: 3px;
  width: 42px;
  height: 2px;
  border-radius: 999px;
  background: var(--border-strong);
  opacity: 0.42;
  transform: translateX(-50%);
  transition: opacity var(--dur-fast) var(--ease);
}
.resize-grip:hover::before {
  opacity: 0.85;
}
.shell.is-list .resize-grip {
  display: block;
}

/* session 列：不透明、接近方形圓角、內側銳角 */
.row {
  position: relative; /* 給 working 螞蟻線 canvas 絕對定位用 */
  display: flex;
  align-items: center;
  gap: var(--gap-3);
  padding: 5px 7px;
  background: var(--row-bg);
  border: 1px solid var(--border);
  border-radius: 7px;
  cursor: pointer;
  transition:
    background var(--dur-fast) var(--ease),
    border-color var(--dur-fast) var(--ease);
}
/* 背景 session 沒有可跳轉的視窗，點列不會有任何動作。焦點狀態訊息是 sr-only，
   游標是唯一看得見的線索——不改成 default 的話這一列看起來仍像可點，使用者會反覆嘗試。 */
.row[data-runtime="background"] {
  cursor: default;
}
.row:hover {
  background: color-mix(in srgb, var(--brand-color, var(--text)) 8%, var(--row-bg));
  /* border-style: dashed; */
  border-color: var(--brand-color, var(--border-strong));
}

/* 工作中的列：靜態邊框讓位給 canvas 螞蟻線（保留 1px 佔位避免尺寸跳動）。 */
.row[data-state="working"] {
  border-color: transparent;
}
/* hover 時背景照常染色（沿用 .row:hover），但不要靜態 dashed 蓋在會動的 canvas 上。 */
.row[data-state="working"]:hover {
  border-style: solid;
  border-color: transparent;
}

/* working 螞蟻線 canvas：覆於列上、只描邊（內部透明）、不擋點擊。 */
.row-march {
  --row-march-outset: 1px;
  position: absolute;
  display: block;
  top: calc(0px - var(--row-march-outset));
  left: calc(0px - var(--row-march-outset));
  width: calc(100% + var(--row-march-outset) + var(--row-march-outset));
  height: calc(100% + var(--row-march-outset) + var(--row-march-outset));
  pointer-events: none;
  border-radius: inherit;
}

/* brand slot：圓形內凹，置中品牌圖示 */
.row-brand {
  width: 32px;
  height: 32px;
  flex: none;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--surface-2);
  border: 1px solid var(--border);
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.25);
  color: var(--text-dim);
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
}
.row-brand svg {
  width: 16px;
  height: 16px;
}

.row-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 0px;
}
.row-top {
  display: flex;
  align-items: center;
  gap: var(--gap-2);
  min-height: 20px;
}
.row-name {
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  flex: 0 1 auto;
  min-width: 0;
  letter-spacing: 0;
}
.badge {
  flex: none;
  margin-left: auto;
  font-size: 9.5px;
  font-weight: 500;
  padding: 1px 4px;
  border-radius: 99px;
  letter-spacing: 0em;
  color: var(--c-idle);
  background: color-mix(in srgb, var(--c-idle) 16%, transparent);
}
.badge[data-state="working"] {
  color: var(--c-working);
  background: color-mix(in srgb, var(--c-working) 16%, transparent);
}
.badge[data-state="waitingDecision"] {
  color: var(--c-waiting-decision);
  background: color-mix(in srgb, var(--c-waiting-decision) 18%, transparent);
}
.badge[data-state="waitingApproval"] {
  color: var(--c-waiting-approval);
  background: color-mix(in srgb, var(--c-waiting-approval) 18%, transparent);
}
.badge[data-state="waitingInput"] {
  color: var(--c-waiting-input);
  background: color-mix(in srgb, var(--c-waiting-input) 18%, transparent);
}
.badge[data-state="completed"] {
  color: var(--c-completed);
  background: color-mix(in srgb, var(--c-completed) 16%, transparent);
}
.badge[data-state="failed"] {
  color: var(--c-failed);
  background: color-mix(in srgb, var(--c-failed) 18%, transparent);
}
.badge[data-state="stopped"] {
  color: var(--c-stopped);
  background: color-mix(in srgb, var(--c-stopped) 18%, transparent);
}
.row-runtime {
  flex: none;
  display: inline-flex;
  align-items: center;
  color: var(--brand-color, var(--text-faint));
}
.row-runtime svg {
  display: block;
}

/* workspace 後方動作按鈕群：固定佔位，hover 只切換透明度，避免列高/排版跳動。 */
.row-actions {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 2px;
  margin-left: 2px;
  width: 64px;
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transition:
    opacity var(--dur-fast) var(--ease),
    visibility var(--dur-fast) var(--ease);
}
.row:hover .row-actions,
.row:focus-within .row-actions {
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
}
.row-act {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  padding: 0;
  border: none;
  border-radius: 5px;
  background: transparent;
  color: var(--text-dim);
  cursor: pointer;
  transition:
    background var(--dur-fast) var(--ease),
    color var(--dur-fast) var(--ease);
}
.row-act:hover:not(:disabled) {
  background: var(--surface-2);
  color: var(--text);
}
.row-act:focus-visible {
  outline: 2px solid var(--focus);
  outline-offset: 2px;
}
.row-act:disabled {
  opacity: 0.45;
  cursor: default;
}
.row-act svg {
  display: block;
}
.row-subagents {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 3px;
}
/* Workflow / subagent / 背景 task 共用中性 pill（非狀態色／品牌色，遵 design.md）。 */
.row-sub-item {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  font-size: 9.5px;
  font-weight: 600;
  padding: 1px 5px;
  border-radius: 99px;
  color: var(--text-dim);
  background: color-mix(in srgb, var(--text-dim) 14%, transparent);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.row-sub-item svg {
  display: block;
  width: 10px;
  height: 10px;
}
/* 兩徽章皆有時的分隔線：中性細直線。 */
.row-sub-divider {
  width: 1px;
  align-self: stretch;
  min-height: 11px;
  background: var(--border-strong);
}
/* 無 Workflow / subagent / 背景 task 時整個容器收起。 */
.row:not([data-subagents="1"]) .row-subagents {
  display: none;
}
.row[data-subagents="1"] .row-subagents {
  margin-left: auto;
}
.row[data-subagents="1"] .badge {
  margin-left: 0;
}
.row-msg {
  font-size: 11px;
  color: var(--text-dim);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.row-meta {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto auto max-content;
  column-gap: 4px;
  align-items: center;
  font-size: 9.5px;
  line-height: 1.2;
  color: var(--text-faint);
  font-variant-numeric: tabular-nums;
}
.row-meta[data-show-age="false"] {
  grid-template-columns: minmax(0, 1fr) auto;
}
.row-meta > span {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.row-model {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
}
.row-model-name {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.row-context {
  flex: none;
  padding-left: 4px;
  border-left: 1px solid var(--border-strong);
  color: var(--text-faint);
  font-weight: 600;
}
.row-model-source {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 12px;
  height: 12px;
  color: var(--text-faint);
}
.row-model-source svg {
  display: block;
  width: 11px;
  height: 11px;
}
.row-effort {
  flex: none;
  display: inline-flex;
  align-items: center;
  color: var(--text-faint);
}
.row-effort svg {
  display: block;
}
.row-tokens {
  color: var(--text-faint);
}
.row-token-value {
  color: var(--text-faint);
  font-weight: 600;
}
.row-tokens[data-has-tokens="1"] .row-token-value {
  color: var(--brand-color, var(--text-faint));
}
.row-token-unit {
  color: var(--text-faint);
  font-weight: 400;
}
.row-meta-dot {
  color: var(--text-faint);
  overflow: visible;
  text-overflow: clip;
}
.row-age {
  /* 保留「剛剛」或 3 個等寬字元的位置，避免時間跳字或截斷。 */
  min-width: max(2.4em, 3ch);
  font-family: var(--font-mono);
  text-align: right;
}

/* 游標旁完整路徑 tooltip（hover list 列；fixed 跟隨游標，不擋點擊）。 */
.path-tip {
  position: fixed;
  z-index: 9999;
  pointer-events: none;
  max-width: 380px;
  padding: 3px 8px;
  font-size: 10.5px;
  font-family: var(--font-mono);
  line-height: 1.4;
  color: var(--text);
  background: var(--tip-bg);
  border: 1px solid var(--border-strong);
  border-radius: 6px;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.08),
    0 6px 18px rgba(0, 0, 0, 0.38);
  /* 不用 backdrop-filter：即時背景模糊是透明視窗上最貴的效果之一，而 --tip-bg 已 92%+
     不透明，模糊底下內容幾乎不可見，純付成本沒收益。 */
  /* 換行而非截斷，確保完整路徑可見（視窗寬度有限，長路徑折行顯示）。 */
  white-space: normal;
  word-break: break-all;
}

.empty {
  padding: 24px 16px;
  text-align: center;
  font-size: 11px;
  color: var(--text-faint);
  border: 1px dashed var(--border-dashed);
  border-radius: 8px;
}

/* skeleton（shimmer） */
.row.skeleton {
  cursor: default;
  border-style: dashed;
  border-color: var(--border-dashed);
  background: transparent;
}
.row.skeleton .row-brand {
  box-shadow: none;
  border-style: dashed;
}
.sk {
  border-radius: 4px;
  background: linear-gradient(
    90deg,
    var(--sk-base) 0%,
    var(--sk-sweep) 50%,
    var(--sk-base) 100%
  );
  background-size: 200% 100%;
  animation: shimmer 1.3s linear infinite;
}
.sk-line {
  height: 9px;
}
.sk-line.w-60 {
  width: 60%;
}
.sk-line.w-40 {
  width: 40%;
}
@keyframes shimmer {
  from {
    background-position: 200% 0;
  }
  to {
    background-position: -200% 0;
  }
}

/* ===================== 頁尾：對話點 + 累計 token（數字累加動畫） ===================== */
.panel-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--gap-3);
  padding: 0 6px;
  height: 30px;
  /* box-shadow 取代 border-top：border 會吃掉 1px 高度，讓子元素 height:100% 拿到奇數（29px），置中時產生 .5px 次像素捨入誤差。 */
  box-shadow: inset 0 1px 0 0 var(--border);
  background: var(--surface-2);
}
.focus-status {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
.focus-status[data-visible="1"] {
  left: 12px;
  right: 12px;
  bottom: 38px;
  z-index: 12;
  width: auto;
  height: auto;
  margin: 0;
  padding: 8px 10px;
  overflow: visible;
  clip: auto;
  white-space: normal;
  border: 1px solid var(--border-strong);
  border-radius: 10px;
  /* 浮層（蓋在 list 列之上），底色必須夠實才讀得到字：--surface-2 是「不透明面板上再疊微亮調」用的
     4.5% 白，當獨立卡片時會被底下的 --row-bg 穿透。與 .path-tip 同款用 --tip-bg（92%/94% 不透明），
     同理不加 backdrop-filter（透明視窗上即時模糊最貴，而底下幾乎已被遮住）。 */
  background: var(--tip-bg);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.08),
    0 6px 18px rgba(0, 0, 0, 0.38);
  color: var(--text);
  font-size: 12px;
  line-height: 1.45;
  pointer-events: none;
}
.foot-sessions {
  --foot-dot-size: 8px; /* 偶數：避免奇數尺寸在置中公式中產生 .5px 捨入誤差 */
  --foot-dot-hit: 10px;
  --foot-dot-gap: 2px;
  --foot-dot-pitch: calc(var(--foot-dot-hit) + var(--foot-dot-gap));
  flex: 1 1 auto;
  min-width: 0;
  height: 100%;
  display: inline-flex;
  align-items: center;
  overflow: hidden;
}
.foot-grip {
  flex: none;
  width: 24px;
  height: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  line-height: 0;
  color: var(--text-faint);
  cursor: default;
  opacity: 0.78;
  transition:
    color var(--dur-fast) var(--ease),
    opacity var(--dur-fast) var(--ease),
    transform var(--dur-fast) var(--ease);
}
.foot-grip:hover {
  color: var(--text-dim);
  opacity: 0.94;
}
.foot-grip svg {
  display: block;
}
/* 收合時最多 5 顆、游標進小點區（main.ts 設 data-expanded）展開到 10 顆；寬度停在第 N+1 顆的正中，
   該顆被切半並落在漸層裡，剛好 N 顆時不溢出、不漸層。再多就以滾輪左右捲動（main.ts 直接寫 scrollLeft，
   故 overflow: hidden 即可，也不會冒出捲軸）。position: relative：讓點的 offsetLeft 以此為基準，供計算可捲動範圍。
   展開／收合的過場由 main.ts 補間實際寬度（setFooterExpanded），這裡只定義兩個停留狀態。寬度是 layout 屬性，
   但只有約 60→120px × 30px，與 mini↔hover 寬度延展同理可接受。
   --fade-start / --fade-end：兩側漸層的強度 0~1，由 main.ts 依該側被藏住的距離寫入。 */
.foot-activity {
  --foot-fade: var(--foot-dot-pitch);
  --fade-start: 0;
  --fade-end: 0;
  --foot-slots: 5;
  position: relative;
  min-width: 0;
  max-width: calc(var(--foot-slots) * var(--foot-dot-pitch) + var(--foot-dot-hit) / 2 + 2px);
  height: 100%;
  display: inline-flex;
  align-items: center;
  gap: var(--foot-dot-gap);
  overflow: hidden;
  padding: 0 1px;
}
.foot-activity[data-expanded="1"] {
  --foot-slots: 10;
}
/* 只有那一側還有內容才漸層（強度 0 的那側長度為 0，等於沒有）。mask 只取 alpha，black 在此不是顏色。 */
.foot-activity[data-fade-start="1"],
.foot-activity[data-fade-end="1"] {
  mask-image: linear-gradient(
    to right,
    transparent,
    black calc(var(--fade-start) * var(--foot-fade)),
    black calc(100% - var(--fade-end) * var(--foot-fade)),
    transparent
  );
}
.foot-activity-dot {
  --dot-color: var(--text-faint);
  position: relative;
  flex: none;
  width: var(--foot-dot-hit);
  height: 20px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  line-height: 0;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: inherit;
  cursor: pointer;
  outline: none;
  transform-origin: 50% 50%;
  align-self: center;
}
.foot-activity-dot:focus-visible {
  box-shadow: 0 0 0 2px var(--focus);
}
.foot-activity-dot::before {
  content: "";
  position: absolute;
  left: 50%;
  top: 50%;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    color-mix(in srgb, var(--dot-color) 98%, var(--text)) 0 38%,
    color-mix(in srgb, var(--dot-color) 76%, transparent) 58%,
    transparent 76%
  );
  opacity: 0;
  filter: blur(0.6px);
  transform: translate(-50%, -50%) scale(0.96);
  pointer-events: none;
}
/* footer 作用中燈：只讓 working 的實心點離散閃爍；不啟用 ::before glow。 */
.foot-activity-dot[data-working="1"]::before {
  opacity: 0;
}
.foot-activity-dot[data-working="1"] .foot-dot-core {
  animation: dot-blink 1.7s step-end infinite;
}
.foot-dot-core {
  position: relative;
  z-index: 1;
  width: var(--foot-dot-size);
  height: var(--foot-dot-size);
  border-radius: 50%;
  background: var(--dot-color);
  border: 1px solid color-mix(in srgb, var(--dot-color) 64%, var(--border));
  box-shadow:
    inset 0 1px 0 color-mix(in srgb, var(--text) 12%, transparent),
    0 0 0 1px color-mix(in srgb, var(--surface) 42%, transparent);
  transition:
    transform var(--dur-fast) var(--ease),
    opacity var(--dur-fast) var(--ease),
    filter var(--dur-fast) var(--ease),
    border-color var(--dur-fast) var(--ease);
}
/* 閒置的點常駐不消失，只調暗：一眼看得出總共幾個 session、哪些還在動。 */
.foot-activity-dot[data-idle="1"] .foot-dot-core {
  opacity: 0.45;
}
.foot-activity-dot:hover .foot-dot-core,
.foot-activity-dot:focus-visible .foot-dot-core {
  opacity: 1;
  transform: scale(1.14);
  filter: saturate(1.08);
}
.foot-usage {
  flex: none;
  height: 100%;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.foot-usage .icon-btn {
  width: 24px;
  height: 24px;
}
.foot-usage .icon-btn svg {
  width: 14px;
  height: 14px;
}
.foot-tok {
  font-size: 11px;
  font-weight: 600;
  line-height: 1;
  color: var(--foot-token-color, var(--text));
  font-variant-numeric: tabular-nums;
  transition: color var(--dur-fast) var(--ease);
}
.foot-tok::after {
  content: " tok";
  font-weight: 400;
  color: var(--text-faint);
}
.row.row-flash {
  animation: row-flash 0.78s var(--ease);
}
@keyframes row-flash {
  0%,
  100% {
    box-shadow: none;
  }
  35% {
    background: color-mix(in srgb, var(--row-flash-color, var(--text-faint)) 13%, var(--row-bg));
    box-shadow:
      0 0 0 1px color-mix(in srgb, var(--row-flash-color, var(--text-faint)) 52%, transparent),
      0 0 18px color-mix(in srgb, var(--row-flash-color, var(--text-faint)) 34%, transparent);
  }
}

@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
  }
}
`,v0='<div class="stage"><div class="shell is-list" style="border-radius: 18px; width: 380px;"><div class="shell-head"><div class="cap-group cap-left list-actions"><button class="icon-btn list-only" type="button" title="重新整理"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"></path><path d="M21 3v5h-5"></path><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"></path><path d="M8 16H3v5"></path></svg></button><button class="icon-btn list-only" type="button" title="回到預設位置"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3h14"></path><path d="m18 13-6-6-6 6"></path><path d="M12 7v14"></path></svg></button><button class="icon-btn list-only" type="button" title="搜尋" aria-expanded="false" data-active="false"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m21 21-4.34-4.34"></path><circle cx="11" cy="11" r="8"></circle></svg></button></div><div class="cap-group cap-left cap-mini-left" style="width: auto;"><button class="icon-btn" type="button" title="上一個 session" style="opacity: 1; pointer-events: auto;"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m18 15-6-6-6 6"></path></svg></button><button class="icon-btn" type="button" title="下一個 session" style="opacity: 1; pointer-events: auto;"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"></path></svg></button><span class="cap-hover-info"><span class="cap-thumb cap-hover-thumb" data-empty="false" data-thumb="empty" aria-label="無活動 session"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8V4H8"></path><rect width="16" height="12" x="4" y="8" rx="2"></rect><path d="M2 14h2"></path><path d="M20 14h2"></path><path d="M15 13v2"></path><path d="M9 13v2"></path></svg></span><span class="cap-token" data-empty="true"><span class="cap-token-value"></span></span></span></div><div class="cap-center" style="opacity: 1;"><span class="cap-rotate" style="translate: none; rotate: none; scale: none; transform: translate(0px, 0px); opacity: 1;"><span class="cap-thumb" data-empty="false" data-thumb="empty" aria-label="無活動 session"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8V4H8"></path><rect width="16" height="12" x="4" y="8" rx="2"></rect><path d="M2 14h2"></path><path d="M20 14h2"></path><path d="M15 13v2"></path><path d="M9 13v2"></path></svg></span><span class="cap-name">Ophanim</span><span class="cap-status"><span class="dot" data-state="working"></span></span></span><div class="app-identity"><img class="app-icon" data-app-icon="" alt="" decoding="async"><span class="app-title">Ophanim</span></div></div><div class="cap-group cap-right" style="width: auto;"><span class="cap-hover-status"><span class="cap-hover-state"></span><span class="dot" data-state="working"></span></span><button class="icon-btn" type="button" title="設定" style="opacity: 1; pointer-events: auto;"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"></path><circle cx="12" cy="12" r="3"></circle></svg></button><button class="icon-btn" type="button" title="主題" style="opacity: 1; pointer-events: auto;"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"></path></svg></button><button class="icon-btn list-only" type="button" title="最小化到系統匣"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button></div></div><div class="shell-rest" style="height: auto;"><div class="search-panel"><div class="search-box"><input class="search-input" type="search" placeholder="搜尋..." autocomplete="off" spellcheck="false" aria-label="搜尋 session" style=""><button class="search-close" type="button" title="關閉搜尋" aria-label="關閉搜尋"><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button></div></div><div class="panel-body"><div class="row" data-key="hero-claude" data-state="working" data-session-id="hero-claude" data-path="C:\\dev\\landing-hero" data-pid="4006" data-process-created-at="1" data-focus-unavailable-reason="" data-alive="1" data-subagents="1" data-title-hints="[]" data-runtime="terminal" style="--brand-color: #d97757; translate: none; rotate: none; scale: none; transform: translate(0px, 0px); opacity: 1;"><div class="row-brand" data-tip="Claude" aria-label="Claude" data-brand="claude" style="color: rgb(20, 20, 19); background: rgb(217, 119, 87); border-width: medium; border-style: none; border-color: currentcolor; border-image: none;"><svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" aria-hidden="true" focusable="false"><path d="M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z"></path></svg></div><div class="row-main"><div class="row-top"><i class="row-runtime" data-tip="終端機" aria-label="執行環境：終端機" data-rt="terminal"><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19h8"></path><path d="m4 17 6-6-6-6"></path></svg></i><span class="row-name">landing-hero</span><div class="row-actions"><button class="row-act" type="button" aria-label="使用檔案總管開啟"><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"></path></svg></button><button class="row-act" type="button" aria-label="使用 VS Code 開啟"><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m16 18 6-6-6-6"></path><path d="m8 6-6 6 6 6"></path></svg></button><button class="row-act" type="button" aria-label="複製 session ID" data-action="copy-session-id"><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="9" y2="9"></line><line x1="4" x2="20" y1="15" y2="15"></line><line x1="10" x2="8" y1="3" y2="21"></line><line x1="16" x2="14" y1="3" y2="21"></line></svg></button></div><span class="row-subagents"><span class="row-sub-item" data-kind="workflow" style="display: none;"><svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect width="8" height="8" x="3" y="3" rx="2"></rect><path d="M7 11v4a2 2 0 0 0 2 2h4"></path><rect width="8" height="8" x="13" y="13" rx="2"></rect></svg><span class="row-sub-label">Workflow</span><span class="row-sub-num"></span></span><span class="row-sub-item" data-kind="subagent" data-tip="subagent：2"><svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8V4H8"></path><rect width="16" height="12" x="4" y="8" rx="2"></rect><path d="M2 14h2"></path><path d="M20 14h2"></path><path d="M15 13v2"></path><path d="M9 13v2"></path></svg><span class="row-sub-num">2</span></span><span class="row-sub-divider" style="display: none;"></span><span class="row-sub-item" data-kind="task" style="display: none;"><svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M13 5h8"></path><path d="M13 12h8"></path><path d="M13 19h8"></path><path d="m3 17 2 2 4-4"></path><rect x="3" y="4" width="6" height="6" rx="1"></rect></svg><span class="row-sub-num"></span></span></span><span class="badge" data-state="working">工作中</span></div><div class="row-msg">調整場景節拍與打字速度</div><div class="row-meta" data-show-age="true"><span class="row-model" data-tip="opus 4.6 (high) · claude · cloud · 上次輸入：42.3k token · 觀測：2026/12/18 下午02:32:00" aria-label="opus 4.6 (high) · claude · cloud · 上次輸入：42.3k token · 觀測：2026/12/18 下午02:32:00"><span class="row-model-source" data-provider="claude" data-source="cloud" aria-label="claude cloud"><svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"></path></svg></span><i class="row-effort" data-effort="high" data-icon="batteryMedium"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14v-4"></path><path d="M22 14v-4"></path><path d="M6 14v-4"></path><rect x="2" y="6" width="16" height="12" rx="2"></rect></svg></i><span class="row-model-name">opus 4.6</span><span class="row-context">上次輸入 42.3k</span></span><span class="row-tokens" data-has-tokens="1" data-token-total="175000" data-tip=""><span class="row-token-value">175.0k</span> <span class="row-token-unit">tok</span></span><span class="row-meta-dot" data-role="age">·</span><span class="row-age" data-tip="最後活動：2026/12/18 下午02:31:30">34s</span></div></div></div><div class="row" data-key="hero-codex" data-state="working" data-session-id="hero-codex" data-path="C:\\dev\\api-gateway" data-pid="4005" data-process-created-at="1" data-focus-unavailable-reason="" data-alive="1" data-subagents="0" data-title-hints="[]" data-runtime="terminal" style="--brand-color: #74AA9C; translate: none; rotate: none; scale: none; transform: translate(0px, 0px); opacity: 1;"><div class="row-brand" data-tip="Codex" aria-label="Codex" data-brand="codex" style="color: rgb(255, 255, 255); background: rgb(116, 170, 156); border-width: medium; border-style: none; border-color: currentcolor; border-image: none;"><svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" aria-hidden="true" focusable="false"><path clip-rule="evenodd" d="M8.086.457a6.105 6.105 0 013.046-.415c1.333.153 2.521.72 3.564 1.7a.117.117 0 00.107.029c1.408-.346 2.762-.224 4.061.366l.063.03.154.076c1.357.703 2.33 1.77 2.918 3.198.278.679.418 1.388.421 2.126a5.655 5.655 0 01-.18 1.631.167.167 0 00.04.155 5.982 5.982 0 011.578 2.891c.385 1.901-.01 3.615-1.183 5.14l-.182.22a6.063 6.063 0 01-2.934 1.851.162.162 0 00-.108.102c-.255.736-.511 1.364-.987 1.992-1.199 1.582-2.962 2.462-4.948 2.451-1.583-.008-2.986-.587-4.21-1.736a.145.145 0 00-.14-.032c-.518.167-1.04.191-1.604.185a5.924 5.924 0 01-2.595-.622 6.058 6.058 0 01-2.146-1.781c-.203-.269-.404-.522-.551-.821a7.74 7.74 0 01-.495-1.283 6.11 6.11 0 01-.017-3.064.166.166 0 00.008-.074.115.115 0 00-.037-.064 5.958 5.958 0 01-1.38-2.202 5.196 5.196 0 01-.333-1.589 6.915 6.915 0 01.188-2.132c.45-1.484 1.309-2.648 2.577-3.493.282-.188.55-.334.802-.438.286-.12.573-.22.861-.304a.129.129 0 00.087-.087A6.016 6.016 0 015.635 2.31C6.315 1.464 7.132.846 8.086.457zm-.804 7.85a.848.848 0 00-1.473.842l1.694 2.965-1.688 2.848a.849.849 0 001.46.864l1.94-3.272a.849.849 0 00.007-.854l-1.94-3.393zm5.446 6.24a.849.849 0 000 1.695h4.848a.849.849 0 000-1.696h-4.848z"></path></svg></div><div class="row-main"><div class="row-top"><i class="row-runtime" data-tip="終端機" aria-label="執行環境：終端機" data-rt="terminal"><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19h8"></path><path d="m4 17 6-6-6-6"></path></svg></i><span class="row-name">api-gateway</span><div class="row-actions"><button class="row-act" type="button" aria-label="使用檔案總管開啟"><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"></path></svg></button><button class="row-act" type="button" aria-label="使用 VS Code 開啟"><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m16 18 6-6-6-6"></path><path d="m8 6-6 6 6 6"></path></svg></button><button class="row-act" type="button" aria-label="複製 session ID" data-action="copy-session-id"><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="9" y2="9"></line><line x1="4" x2="20" y1="15" y2="15"></line><line x1="10" x2="8" y1="3" y2="21"></line><line x1="16" x2="14" y1="3" y2="21"></line></svg></button></div><span class="row-subagents"><span class="row-sub-item" data-kind="workflow" style="display: none;"><svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect width="8" height="8" x="3" y="3" rx="2"></rect><path d="M7 11v4a2 2 0 0 0 2 2h4"></path><rect width="8" height="8" x="13" y="13" rx="2"></rect></svg><span class="row-sub-label">Workflow</span><span class="row-sub-num"></span></span><span class="row-sub-item" data-kind="subagent" style="display: none;"><svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8V4H8"></path><rect width="16" height="12" x="4" y="8" rx="2"></rect><path d="M2 14h2"></path><path d="M20 14h2"></path><path d="M15 13v2"></path><path d="M9 13v2"></path></svg><span class="row-sub-num"></span></span><span class="row-sub-divider" style="display: none;"></span><span class="row-sub-item" data-kind="task" style="display: none;"><svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M13 5h8"></path><path d="M13 12h8"></path><path d="M13 19h8"></path><path d="m3 17 2 2 4-4"></path><rect x="3" y="4" width="6" height="6" rx="1"></rect></svg><span class="row-sub-num"></span></span></span><span class="badge" data-state="working">工作中</span></div><div class="row-msg">套用 migration 前需要你確認計畫</div><div class="row-meta" data-show-age="true"><span class="row-model" data-tip="gpt 5.5 (xhigh) · openai · cloud · Context：64.6k / 258.4k token（25%）· 觀測：2026/12/18 下午02:32:00" aria-label="gpt 5.5 (xhigh) · openai · cloud · Context：64.6k / 258.4k token（25%）· 觀測：2026/12/18 下午02:32:00"><span class="row-model-source" data-provider="openai" data-source="cloud" aria-label="openai cloud"><svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"></path></svg></span><i class="row-effort" data-effort="xhigh" data-icon="batteryFull"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M10 10v4"></path><path d="M14 10v4"></path><path d="M22 14v-4"></path><path d="M6 10v4"></path><rect x="2" y="6" width="16" height="12" rx="2"></rect></svg></i><span class="row-model-name">gpt 5.5</span><span class="row-context">Context 25%</span></span><span class="row-tokens" data-has-tokens="1" data-token-total="75900" data-tip=""><span class="row-token-value">75.9k</span> <span class="row-token-unit">tok</span></span><span class="row-meta-dot" data-role="age">·</span><span class="row-age" data-tip="最後活動：2026/12/18 下午02:30:45">01m</span></div></div></div><div class="row" data-key="hero-copilot" data-state="working" data-session-id="hero-copilot" data-path="C:\\dev\\mobile-app" data-pid="4007" data-process-created-at="1" data-focus-unavailable-reason="" data-alive="1" data-subagents="0" data-title-hints="[]" data-runtime="terminal" style="--brand-color: #9177C7; translate: none; rotate: none; scale: none; transform: translate(0px, 0px); opacity: 1;"><div class="row-brand" data-tip="Copilot" aria-label="Copilot" data-brand="copilot" style="color: rgb(255, 255, 255); background: rgb(145, 119, 199); border-width: medium; border-style: none; border-color: currentcolor; border-image: none;"><svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" aria-hidden="true" focusable="false"><path d="M19.245 5.364c1.322 1.36 1.877 3.216 2.11 5.817.622 0 1.2.135 1.592.654l.73.964c.21.278.323.61.323.955v2.62c0 .339-.173.669-.453.868C20.239 19.602 16.157 21.5 12 21.5c-4.6 0-9.205-2.583-11.547-4.258-.28-.2-.452-.53-.453-.868v-2.62c0-.345.113-.679.321-.956l.73-.963c.392-.517.974-.654 1.593-.654l.029-.297c.25-2.446.81-4.213 2.082-5.52 2.461-2.54 5.71-2.851 7.146-2.864h.198c1.436.013 4.685.323 7.146 2.864zm-7.244 4.328c-.284 0-.613.016-.962.05-.123.447-.305.85-.57 1.108-1.05 1.023-2.316 1.18-2.994 1.18-.638 0-1.306-.13-1.851-.464-.516.165-1.012.403-1.044.996a65.882 65.882 0 00-.063 2.884l-.002.48c-.002.563-.005 1.126-.013 1.69.002.326.204.63.51.765 2.482 1.102 4.83 1.657 6.99 1.657 2.156 0 4.504-.555 6.985-1.657a.854.854 0 00.51-.766c.03-1.682.006-3.372-.076-5.053-.031-.596-.528-.83-1.046-.996-.546.333-1.212.464-1.85.464-.677 0-1.942-.157-2.993-1.18-.266-.258-.447-.661-.57-1.108-.32-.032-.64-.049-.96-.05zm-2.525 4.013c.539 0 .976.426.976.95v1.753c0 .525-.437.95-.976.95a.964.964 0 01-.976-.95v-1.752c0-.525.437-.951.976-.951zm5 0c.539 0 .976.426.976.95v1.753c0 .525-.437.95-.976.95a.964.964 0 01-.976-.95v-1.752c0-.525.437-.951.976-.951zM7.635 5.087c-1.05.102-1.935.438-2.385.906-.975 1.037-.765 3.668-.21 4.224.405.394 1.17.657 1.995.657h.09c.649-.013 1.785-.176 2.73-1.11.435-.41.705-1.433.675-2.47-.03-.834-.27-1.52-.63-1.813-.39-.336-1.275-.482-2.265-.394zm6.465.394c-.36.292-.6.98-.63 1.813-.03 1.037.24 2.06.675 2.47.968.957 2.136 1.104 2.776 1.11h.044c.825 0 1.59-.263 1.995-.657.555-.556.765-3.187-.21-4.224-.45-.468-1.335-.804-2.385-.906-.99-.088-1.875.058-2.265.394zM12 7.615c-.24 0-.525.015-.84.044.03.16.045.336.06.526l-.001.159a2.94 2.94 0 01-.014.25c.225-.022.425-.027.612-.028h.366c.187 0 .387.006.612.028-.015-.146-.015-.277-.015-.409.015-.19.03-.365.06-.526a9.29 9.29 0 00-.84-.044z"></path></svg></div><div class="row-main"><div class="row-top"><i class="row-runtime" data-tip="終端機" aria-label="執行環境：終端機" data-rt="terminal"><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19h8"></path><path d="m4 17 6-6-6-6"></path></svg></i><span class="row-name">mobile-app</span><div class="row-actions"><button class="row-act" type="button" aria-label="使用檔案總管開啟"><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"></path></svg></button><button class="row-act" type="button" aria-label="使用 VS Code 開啟"><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m16 18 6-6-6-6"></path><path d="m8 6-6 6 6 6"></path></svg></button><button class="row-act" type="button" aria-label="複製 session ID" data-action="copy-session-id"><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="9" y2="9"></line><line x1="4" x2="20" y1="15" y2="15"></line><line x1="10" x2="8" y1="3" y2="21"></line><line x1="16" x2="14" y1="3" y2="21"></line></svg></button></div><span class="row-subagents"><span class="row-sub-item" data-kind="workflow" style="display: none;"><svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect width="8" height="8" x="3" y="3" rx="2"></rect><path d="M7 11v4a2 2 0 0 0 2 2h4"></path><rect width="8" height="8" x="13" y="13" rx="2"></rect></svg><span class="row-sub-label">Workflow</span><span class="row-sub-num"></span></span><span class="row-sub-item" data-kind="subagent" style="display: none;"><svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8V4H8"></path><rect width="16" height="12" x="4" y="8" rx="2"></rect><path d="M2 14h2"></path><path d="M20 14h2"></path><path d="M15 13v2"></path><path d="M9 13v2"></path></svg><span class="row-sub-num"></span></span><span class="row-sub-divider" style="display: none;"></span><span class="row-sub-item" data-kind="task" style="display: none;"><svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M13 5h8"></path><path d="M13 12h8"></path><path d="M13 19h8"></path><path d="m3 17 2 2 4-4"></path><rect x="3" y="4" width="6" height="6" rx="1"></rect></svg><span class="row-sub-num"></span></span></span><span class="badge" data-state="working">工作中</span></div><div class="row-msg">快取要用 LRU 還是 TTL？</div><div class="row-meta" data-show-age="true"><span class="row-model" data-tip="sonnet 4.6 (medium) · microsoft · cloud" aria-label="sonnet 4.6 (medium) · microsoft · cloud"><span class="row-model-source" data-provider="microsoft" data-source="cloud" aria-label="microsoft cloud"><svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"></path></svg></span><i class="row-effort" data-effort="medium" data-icon="batteryLow"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M22 14v-4"></path><path d="M6 14v-4"></path><rect x="2" y="6" width="16" height="12" rx="2"></rect></svg></i><span class="row-model-name">sonnet 4.6</span><span class="row-context" hidden=""></span></span><span class="row-tokens" data-has-tokens="1" data-token-total="21800" data-tip=""><span class="row-token-value">21.8k</span> <span class="row-token-unit">tok</span></span><span class="row-meta-dot" data-role="age">·</span><span class="row-age" data-tip="最後活動：2026/12/18 下午02:30:00">02m</span></div></div></div><div class="row" data-key="hero-antigravity" data-state="working" data-session-id="hero-antigravity" data-path="C:\\dev\\data-pipeline" data-pid="4011" data-process-created-at="1" data-focus-unavailable-reason="" data-alive="1" data-subagents="0" data-title-hints="[]" data-runtime="terminal" style="--brand-color: #4796E3; translate: none; rotate: none; scale: none; transform: translate(0px, 0px); opacity: 1;"><div class="row-brand" data-tip="Antigravity" aria-label="Antigravity" data-brand="antigravity" style="color: rgb(255, 255, 255); background: rgb(71, 150, 227); border-width: medium; border-style: none; border-color: currentcolor; border-image: none;"><svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" aria-hidden="true" focusable="false"><path d="M21.751 22.607c1.34 1.005 3.35.335 1.508-1.508C17.73 15.74 18.904 1 12.037 1 5.17 1 6.342 15.74.815 21.1c-2.01 2.009.167 2.511 1.507 1.506 5.192-3.517 4.857-9.714 9.715-9.714 4.857 0 4.522 6.197 9.714 9.715z"></path></svg></div><div class="row-main"><div class="row-top"><i class="row-runtime" data-tip="終端機" aria-label="執行環境：終端機" data-rt="terminal"><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19h8"></path><path d="m4 17 6-6-6-6"></path></svg></i><span class="row-name">data-pipeline</span><div class="row-actions"><button class="row-act" type="button" aria-label="使用檔案總管開啟"><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"></path></svg></button><button class="row-act" type="button" aria-label="使用 VS Code 開啟"><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m16 18 6-6-6-6"></path><path d="m8 6-6 6 6 6"></path></svg></button><button class="row-act" type="button" aria-label="複製 session ID" data-action="copy-session-id"><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="9" y2="9"></line><line x1="4" x2="20" y1="15" y2="15"></line><line x1="10" x2="8" y1="3" y2="21"></line><line x1="16" x2="14" y1="3" y2="21"></line></svg></button></div><span class="row-subagents"><span class="row-sub-item" data-kind="workflow" style="display: none;"><svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect width="8" height="8" x="3" y="3" rx="2"></rect><path d="M7 11v4a2 2 0 0 0 2 2h4"></path><rect width="8" height="8" x="13" y="13" rx="2"></rect></svg><span class="row-sub-label">Workflow</span><span class="row-sub-num"></span></span><span class="row-sub-item" data-kind="subagent" style="display: none;"><svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8V4H8"></path><rect width="16" height="12" x="4" y="8" rx="2"></rect><path d="M2 14h2"></path><path d="M20 14h2"></path><path d="M15 13v2"></path><path d="M9 13v2"></path></svg><span class="row-sub-num"></span></span><span class="row-sub-divider" style="display: none;"></span><span class="row-sub-item" data-kind="task" style="display: none;"><svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M13 5h8"></path><path d="M13 12h8"></path><path d="M13 19h8"></path><path d="m3 17 2 2 4-4"></path><rect x="3" y="4" width="6" height="6" rx="1"></rect></svg><span class="row-sub-num"></span></span></span><span class="badge" data-state="working">工作中</span></div><div class="row-msg">測試全數通過，已整理報告</div><div class="row-meta" data-show-age="true"><span class="row-model" data-tip="gemini 3 pro (unknown) · google · cloud" aria-label="gemini 3 pro (unknown) · google · cloud"><span class="row-model-source" data-provider="google" data-source="cloud" aria-label="google cloud"><svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"></path></svg></span><i class="row-effort" data-effort="unknown" data-icon="battery"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M 22 14 L 22 10"></path><rect x="2" y="6" width="16" height="12" rx="2"></rect></svg></i><span class="row-model-name">gemini 3 pro</span><span class="row-context" hidden=""></span></span><span class="row-tokens" data-has-tokens="1" data-token-total="34300" data-tip="Antigravity 真實 token 鎖在加密格式無法取得，此為依對話文字長度的估算值"><span class="row-token-value">34.3k</span> <span class="row-token-unit">tok</span></span><span class="row-meta-dot" data-role="age">·</span><span class="row-age" data-tip="最後活動：2026/12/18 下午02:29:15">02m</span></div></div></div><div class="row" data-key="hero-opencode" data-state="working" data-session-id="hero-opencode" data-path="C:\\dev\\docs-site" data-pid="4008" data-process-created-at="1" data-focus-unavailable-reason="" data-alive="1" data-subagents="0" data-title-hints="[]" data-runtime="terminal" style="--brand-color: #AAAAAA; translate: none; rotate: none; scale: none; transform: translate(0px, 0px); opacity: 1;"><div class="row-brand" data-tip="OpenCode" aria-label="OpenCode" data-brand="opencode" style="color: rgb(255, 255, 255); background: rgb(170, 170, 170); border-width: medium; border-style: none; border-color: currentcolor; border-image: none;"><svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" aria-hidden="true" focusable="false"><path d="M16 6H8v12h8V6zm4 16H4V2h16v20z"></path></svg></div><div class="row-main"><div class="row-top"><i class="row-runtime" data-tip="終端機" aria-label="執行環境：終端機" data-rt="terminal"><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19h8"></path><path d="m4 17 6-6-6-6"></path></svg></i><span class="row-name">docs-site</span><div class="row-actions"><button class="row-act" type="button" aria-label="使用檔案總管開啟"><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"></path></svg></button><button class="row-act" type="button" aria-label="使用 VS Code 開啟"><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m16 18 6-6-6-6"></path><path d="m8 6-6 6 6 6"></path></svg></button><button class="row-act" type="button" aria-label="複製 session ID" data-action="copy-session-id"><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="9" y2="9"></line><line x1="4" x2="20" y1="15" y2="15"></line><line x1="10" x2="8" y1="3" y2="21"></line><line x1="16" x2="14" y1="3" y2="21"></line></svg></button></div><span class="row-subagents"><span class="row-sub-item" data-kind="workflow" style="display: none;"><svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect width="8" height="8" x="3" y="3" rx="2"></rect><path d="M7 11v4a2 2 0 0 0 2 2h4"></path><rect width="8" height="8" x="13" y="13" rx="2"></rect></svg><span class="row-sub-label">Workflow</span><span class="row-sub-num"></span></span><span class="row-sub-item" data-kind="subagent" style="display: none;"><svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8V4H8"></path><rect width="16" height="12" x="4" y="8" rx="2"></rect><path d="M2 14h2"></path><path d="M20 14h2"></path><path d="M15 13v2"></path><path d="M9 13v2"></path></svg><span class="row-sub-num"></span></span><span class="row-sub-divider" style="display: none;"></span><span class="row-sub-item" data-kind="task" style="display: none;"><svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M13 5h8"></path><path d="M13 12h8"></path><path d="M13 19h8"></path><path d="m3 17 2 2 4-4"></path><rect x="3" y="4" width="6" height="6" rx="1"></rect></svg><span class="row-sub-num"></span></span></span><span class="badge" data-state="working">工作中</span></div><div class="row-msg">整理 API 文件的章節順序</div><div class="row-meta" data-show-age="true"><span class="row-model" data-tip="glm 5 (unknown) · opencode · cloud" aria-label="glm 5 (unknown) · opencode · cloud"><span class="row-model-source" data-provider="opencode" data-source="cloud" aria-label="opencode cloud"><svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"></path></svg></span><i class="row-effort" data-effort="unknown" data-icon="battery"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M 22 14 L 22 10"></path><rect x="2" y="6" width="16" height="12" rx="2"></rect></svg></i><span class="row-model-name">glm 5</span><span class="row-context" hidden=""></span></span><span class="row-tokens" data-has-tokens="1" data-token-total="57700" data-tip=""><span class="row-token-value">57.7k</span> <span class="row-token-unit">tok</span></span><span class="row-meta-dot" data-role="age">·</span><span class="row-age" data-tip="最後活動：2026/12/18 下午02:28:30">03m</span></div></div></div><div class="row" data-key="hero-grok" data-state="working" data-session-id="hero-grok" data-path="C:\\dev\\infra" data-pid="4004" data-process-created-at="1" data-focus-unavailable-reason="" data-alive="1" data-subagents="0" data-title-hints="[]" data-runtime="terminal" style="--brand-color: #AAAAAA; translate: none; rotate: none; scale: none; transform: translate(0px, 0px); opacity: 1;"><div class="row-brand" data-tip="Grok" aria-label="Grok" data-brand="grok" style="color: rgb(255, 255, 255); background: rgb(170, 170, 170); border-width: medium; border-style: none; border-color: currentcolor; border-image: none;"><svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" aria-hidden="true" focusable="false"><path d="M9.27 15.29l7.978-5.897c.391-.29.95-.177 1.137.272.98 2.369.542 5.215-1.41 7.169-1.951 1.954-4.667 2.382-7.149 1.406l-2.711 1.257c3.889 2.661 8.611 2.003 11.562-.953 2.341-2.344 3.066-5.539 2.388-8.42l.006.007c-.983-4.232.242-5.924 2.75-9.383.06-.082.12-.164.179-.248l-3.301 3.305v-.01L9.267 15.292M7.623 16.723c-2.792-2.67-2.31-6.801.071-9.184 1.761-1.763 4.647-2.483 7.166-1.425l2.705-1.25a7.808 7.808 0 00-1.829-1A8.975 8.975 0 005.984 5.83c-2.533 2.536-3.33 6.436-1.962 9.764 1.022 2.487-.653 4.246-2.34 6.022-.599.63-1.199 1.259-1.682 1.925l7.62-6.815"></path></svg></div><div class="row-main"><div class="row-top"><i class="row-runtime" data-tip="終端機" aria-label="執行環境：終端機" data-rt="terminal"><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19h8"></path><path d="m4 17 6-6-6-6"></path></svg></i><span class="row-name">infra</span><div class="row-actions"><button class="row-act" type="button" aria-label="使用檔案總管開啟"><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"></path></svg></button><button class="row-act" type="button" aria-label="使用 VS Code 開啟"><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m16 18 6-6-6-6"></path><path d="m8 6-6 6 6 6"></path></svg></button><button class="row-act" type="button" aria-label="複製 session ID" data-action="copy-session-id"><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="9" y2="9"></line><line x1="4" x2="20" y1="15" y2="15"></line><line x1="10" x2="8" y1="3" y2="21"></line><line x1="16" x2="14" y1="3" y2="21"></line></svg></button></div><span class="row-subagents"><span class="row-sub-item" data-kind="workflow" style="display: none;"><svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect width="8" height="8" x="3" y="3" rx="2"></rect><path d="M7 11v4a2 2 0 0 0 2 2h4"></path><rect width="8" height="8" x="13" y="13" rx="2"></rect></svg><span class="row-sub-label">Workflow</span><span class="row-sub-num"></span></span><span class="row-sub-item" data-kind="subagent" style="display: none;"><svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8V4H8"></path><rect width="16" height="12" x="4" y="8" rx="2"></rect><path d="M2 14h2"></path><path d="M20 14h2"></path><path d="M15 13v2"></path><path d="M9 13v2"></path></svg><span class="row-sub-num"></span></span><span class="row-sub-divider" style="display: none;"></span><span class="row-sub-item" data-kind="task" style="display: none;"><svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M13 5h8"></path><path d="M13 12h8"></path><path d="M13 19h8"></path><path d="m3 17 2 2 4-4"></path><rect x="3" y="4" width="6" height="6" rx="1"></rect></svg><span class="row-sub-num"></span></span></span><span class="badge" data-state="working">工作中</span></div><div class="row-msg">檢查部署腳本的錯誤處理</div><div class="row-meta" data-show-age="true"><span class="row-model" data-tip="grok 4 (unknown) · grok · cloud" aria-label="grok 4 (unknown) · grok · cloud"><span class="row-model-source" data-provider="grok" data-source="cloud" aria-label="grok cloud"><svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"></path></svg></span><i class="row-effort" data-effort="unknown" data-icon="battery"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M 22 14 L 22 10"></path><rect x="2" y="6" width="16" height="12" rx="2"></rect></svg></i><span class="row-model-name">grok 4</span><span class="row-context" hidden=""></span></span><span class="row-tokens" data-has-tokens="1" data-token-total="40200" data-tip=""><span class="row-token-value">40.2k</span> <span class="row-token-unit">tok</span></span><span class="row-meta-dot" data-role="age">·</span><span class="row-age" data-tip="最後活動：2026/12/18 下午02:27:45">04m</span></div></div></div></div><div class="panel-foot"><div class="foot-sessions"><div class="foot-grip" role="img" data-tip="6 對話" aria-label="6 對話"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6V2H8"></path><path d="M15 11v2"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="M20 16a2 2 0 0 1-2 2H8.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 4 20.286V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z"></path><path d="M9 11v2"></path></svg></div><div class="foot-activity" data-expanded="0" data-fade-start="0" data-fade-end="1"><button type="button" class="foot-activity-dot" data-key="hero-claude" data-state="working" data-working="1" data-idle="0" data-tip="landing-hero" aria-label="標示 landing-hero" style="--dot-color: #d97757; translate: none; rotate: none; scale: none; transform-origin: 50% 50%; transform: translate(0px, 0px); opacity: 1;"><span class="foot-dot-core"></span></button><button type="button" class="foot-activity-dot" data-key="hero-codex" data-state="working" data-working="1" data-idle="0" data-tip="api-gateway · Context 25%" aria-label="標示 api-gateway · Context 25%" style="--dot-color: #74AA9C; translate: none; rotate: none; scale: none; transform-origin: 50% 50%; transform: translate(0px, 0px); opacity: 1;"><span class="foot-dot-core"></span></button><button type="button" class="foot-activity-dot" data-key="hero-copilot" data-state="working" data-working="1" data-idle="0" data-tip="mobile-app" aria-label="標示 mobile-app" style="--dot-color: #9177C7; translate: none; rotate: none; scale: none; transform-origin: 50% 50%; transform: translate(0px, 0px); opacity: 1;"><span class="foot-dot-core"></span></button><button type="button" class="foot-activity-dot" data-key="hero-antigravity" data-state="working" data-working="1" data-idle="0" data-tip="data-pipeline" aria-label="標示 data-pipeline" style="--dot-color: #4796E3; translate: none; rotate: none; scale: none; transform-origin: 50% 50%; transform: translate(0px, 0px); opacity: 1;"><span class="foot-dot-core"></span></button><button type="button" class="foot-activity-dot" data-key="hero-opencode" data-state="working" data-working="1" data-idle="0" data-tip="docs-site" aria-label="標示 docs-site" style="--dot-color: #AAAAAA; translate: none; rotate: none; scale: none; transform-origin: 50% 50%; transform: translate(0px, 0px); opacity: 1;"><span class="foot-dot-core"></span></button><button type="button" class="foot-activity-dot" data-key="hero-grok" data-state="working" data-working="1" data-idle="0" data-tip="infra" aria-label="標示 infra" style="--dot-color: #AAAAAA; translate: none; rotate: none; scale: none; transform-origin: 50% 50%; transform: translate(0px, 0px); opacity: 1;"><span class="foot-dot-core"></span></button></div></div><div class="foot-usage"><span class="foot-tok">404.9k</span><button class="icon-btn list-only" type="button" title="統計資料"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v16a2 2 0 0 0 2 2h16"></path><path d="M18 17V9"></path><path d="M13 17V5"></path><path d="M8 17v-3"></path></svg></button></div></div><div class="focus-status" role="status" aria-live="polite"></div><div class="resize-grip"></div></div></div></div>',_0=""+new URL("128x128-BxQJZVpv.png",import.meta.url).href,x0=`
:host {
  display: block;
  --font-mono: "Cascadia Code", "Cascadia Mono", "Consolas", "JetBrains Mono", ui-monospace, monospace;
  font-family: var(--font-mono);
  /* 繼承屬性會穿過 shadow 邊界：釘住字級與行高，頁面 body 的排版才不會改變列高 */
  font-size: 14px;
  line-height: 1.6;
  color: var(--text);
  -webkit-font-smoothing: antialiased;
  user-select: none;
  pointer-events: none;
}
.stage { position: relative; top: 0; margin: 0; width: fit-content; }
.panel-body { position: relative; display: block; overflow: hidden; max-height: none; }
.panel-body > .row { position: absolute; left: 8px; right: 8px; top: 8px; }
.cap-thumb { position: relative; }
.ants { position: absolute; left: -1px; top: -1px; width: calc(100% + 2px); height: calc(100% + 2px); pointer-events: none; overflow: visible; display: none; }
.row[data-state="working"] .ants { display: block; }
.ants rect { x: 0.5px; y: 0.5px; width: calc(100% - 1px); height: calc(100% - 1px); rx: 7px; fill: none; stroke: var(--brand-color); stroke-width: 1; stroke-dasharray: 4 4; animation: ants-march 0.6s steps(4) infinite; }
@keyframes ants-march { to { stroke-dashoffset: -8; } }
.shell:not(.is-list) .ants rect { animation: none; }
@media (prefers-reduced-motion: reduce) { * { animation: none !important; } }
`,Ha=210,Na=380,ja=32,Va=8,Hs=6;class b0{constructor(t){vt(this,"host",document.createElement("div"));vt(this,"mode","mini");vt(this,"current",null);vt(this,"states",Object.fromEntries(Gt.map(t=>[t,"working"])));vt(this,"instant",!1);vt(this,"rows",{});vt(this,"dots",{});vt(this,"el");vt(this,"buttons");vt(this,"emptyThumb");vt(this,"rowH",57);vt(this,"leftW",0);vt(this,"rightW",0);vt(this,"rowCount",3);vt(this,"modeTl");vt(this,"nameTl");t.append(this.host),this.host.inert=!0;const n=this.host.attachShadow({mode:"open"}),e=document.createElement("style");e.textContent=m0+x0,n.append(e,document.createRange().createContextualFragment(v0)),n.querySelectorAll("img[data-app-icon]").forEach(c=>{c.src=_0});const r=(c,d=n)=>{const p=d.querySelector(c);if(!p)throw new Error(`膠囊 DOM 缺少 ${c}：UI 改版後請重拍素材（doc/landing/design-brief.md）`);return p};this.el={shell:r(".shell"),rest:r(".shell-rest"),body:r(".panel-body"),foot:r(".panel-foot"),left:r(".cap-mini-left"),right:r(".cap-right"),rotate:r(".cap-rotate"),name:r(".cap-name"),dot:r(".cap-status .dot"),hoverDot:r(".cap-hover-status .dot"),hoverState:r(".cap-hover-state"),token:r(".cap-token-value"),tokenBox:r(".cap-token"),thumb:r(".cap-center .cap-thumb"),hoverThumb:r(".cap-hover-thumb")};const[i,s]=this.el.left.querySelectorAll(":scope > .icon-btn"),[o,l]=this.el.right.querySelectorAll(":scope > .icon-btn:not(.list-only)");this.buttons={prev:i,next:s,settings:o,theme:l},this.emptyThumb=this.el.thumb.querySelector("svg");for(const c of Gt)this.rows[c]=r(`.row[data-key="hero-${c}"]`),this.dots[c]=r(`.foot-activity-dot[data-key="hero-${c}"]`),this.rows[c].insertAdjacentHTML("beforeend",'<svg class="ants" aria-hidden="true"><rect></rect></svg>');this.measure(),this.paintStates(!1),this.paintCurrent()}measure(){const{shell:t,rest:n,left:e,right:r}=this.el;this.rowH=this.rows.claude.offsetHeight||this.rowH,t.className="shell is-hover",this.el.hoverState.textContent=Is.waitingDecision,e.style.width=r.style.width="auto",this.leftW=e.offsetWidth||122,this.rightW=r.offsetWidth||128,t.className="shell",At.set(t,{width:Ha,borderRadius:999}),At.set(n,{height:0}),At.set([e,r],{width:0}),At.set(Object.values(this.buttons),{opacity:0})}listHeight(t){return ja+this.bodyHeight(t)+this.el.foot.offsetHeight}bodyHeight(t){return Va*2+t*this.rowH+(t-1)*Hs}rowCenter(t){return ja+Va+t*(this.rowH+Hs)+this.rowH/2}setMode(t,n=this.rowCount){var p;if(t===this.mode&&n===this.rowCount)return;const e=this.mode;this.mode=t,this.rowCount=n;const{shell:r,rest:i,body:s,left:o,right:l}=this.el,c=Object.values(this.buttons);(p=this.modeTl)==null||p.kill();const d=this.modeTl=At.timeline();if(t==="list")r.className="shell is-list",At.set(r,{borderRadius:18}),At.set(l,{width:"auto"}),At.set(c,{opacity:1}),At.set(s,{height:Math.max(this.bodyHeight(n),s.offsetHeight)}),d.to(r,{width:Na,duration:.3,ease:"power3.out"},0).to(i,{height:this.bodyHeight(n)+this.el.foot.offsetHeight,duration:.42,ease:"power3.out"},0).set(s,{height:this.bodyHeight(n)});else{let u=0;e==="list"&&(d.to(i,{height:0,duration:.24,ease:"power3.in"},0),u=.24);const h=t==="hover",w=()=>{r.className=h?"shell is-hover":"shell",At.set(r,{borderRadius:999}),e==="list"&&At.set([o,l],{width:0})};(h||e==="list")&&d.add(w,u);const f=h?"power3.out":"power3.in",m=h?.3:.24;d.to(r,{width:h?Na:Ha,duration:m,ease:f},u).to(o,{width:h?this.leftW:0,duration:m,ease:f},u).to(l,{width:h?this.rightW:0,duration:m,ease:f},u).to(c,{opacity:h?1:0,duration:m,ease:f},u),!h&&e!=="list"&&d.add(w)}this.instant&&d.progress(1)}setStates(t){Gt.every(n=>t[n]===this.states[n])||(this.states={...t},this.paintStates(!this.instant),this.paintCurrent())}sorted(){return[...Gt].sort((t,n)=>Ia.indexOf(this.states[t])-Ia.indexOf(this.states[n])||Gt.indexOf(t)-Gt.indexOf(n))}paintStates(t){const n=this.sorted();for(const e of Gt){const r=this.states[e],i=this.rows[e];i.dataset.state=r;const s=i.querySelector(".badge");s.dataset.state=r,s.textContent=Is[r];const o=this.dots[e];o.dataset.state=r,o.dataset.working=r==="working"?"1":"0",o.dataset.idle=r==="idle"?"1":"0"}this.dots.claude.parentElement.append(...n.map(e=>this.dots[e])),n.forEach((e,r)=>{At.to(this.rows[e],{y:r*(this.rowH+Hs),duration:t?.42:0,ease:"power3.inOut",overwrite:!0})})}setCurrent(t){var e;if(t===this.current)return;this.current=t,(e=this.nameTl)==null||e.kill();const n=this.nameTl=At.timeline();n.to(this.el.rotate,{y:-7,opacity:0,duration:.12,ease:"power2.in"}).add(()=>this.paintCurrent()).fromTo(this.el.rotate,{y:7,opacity:0},{y:0,opacity:1,duration:.22,ease:"power3.out",immediateRender:!1}),this.instant&&n.progress(1)}paintCurrent(){var p;const t=this.current,{name:n,dot:e,hoverDot:r,hoverState:i,token:s,tokenBox:o,thumb:l,hoverThumb:c}=this.el;n.textContent=t?mo[t].ws:"Ophanim",s.textContent=t?mo[t].token:"",o.dataset.empty=String(!t);const d=t?this.states[t]:"idle";e.dataset.state=r.dataset.state=d,i.textContent=Is[d];for(const u of[l,c]){const h=t?wc(t,"currentColor"):(p=this.emptyThumb)==null?void 0:p.cloneNode(!0);u.replaceChildren(...h?[h]:[])}}zoneAt(t){if(this.mode==="mini")return"body";for(const[n,e]of Object.entries(this.buttons)){const r=e.getBoundingClientRect();if(r.width&&t>=r.left&&t<=r.right)return n}return"body"}}class y0{constructor(t,n){vt(this,"capsule");vt(this,"scaler",document.createElement("div"));vt(this,"hit",document.createElement("button"));vt(this,"driven",!1);vt(this,"scale",0);vt(this,"onTheme",()=>{});vt(this,"onSettings",()=>{});this.root=t,this.scaler.className="island-scale",t.append(this.scaler),this.capsule=new b0(this.scaler),this.capsule.instant=n,At.set(this.scaler,{xPercent:-50}),this.hit.type="button",this.hit.className="island-hit",this.scaler.append(this.hit),this.hit.addEventListener("pointerenter",e=>{e.pointerType==="mouse"&&this.capsule.mode==="mini"&&this.set("hover")}),this.scaler.addEventListener("pointerleave",()=>{!this.driven&&this.capsule.mode==="hover"&&this.set("mini")}),this.hit.addEventListener("click",e=>this.click(e)),document.addEventListener("pointerdown",e=>{!this.driven&&this.capsule.mode==="list"&&!t.contains(e.target)&&this.set("mini")}),document.addEventListener("keydown",e=>{e.key==="Escape"&&!this.driven&&this.capsule.mode!=="mini"&&this.set("mini")}),this.sync()}click(t){const n=t.detail===0?"body":this.capsule.zoneAt(t.clientX);n==="theme"?this.onTheme():n==="settings"?(this.set("mini"),this.onSettings()):n==="prev"||n==="next"?this.step(n==="next"?1:-1):this.set(this.capsule.mode==="list"?"mini":"list")}step(t){const n=this.capsule.sorted(),e=n.indexOf(this.capsule.current??n[0]);this.capsule.setCurrent(n[(e+t+n.length)%n.length])}set(t){this.capsule.setMode(t),this.sync()}sync(){const t=this.capsule.mode==="list";this.hit.disabled=this.driven,this.hit.setAttribute("aria-expanded",String(t)),this.hit.setAttribute("aria-label",t?"收合膠囊的 session 清單":"展開膠囊的 session 清單"),this.root.dataset.mode=this.capsule.mode}setScale(t){if(Math.abs(t-this.scale)<.001)return;const n=!this.scale;this.scale=t,At.to(this.scaler,{scale:t,duration:n||this.capsule.instant?0:.42,ease:"power3.inOut",overwrite:"auto"})}drive(t){this.driven=!0,this.apply(t)}release(t){!this.driven&&this.scale||(this.driven=!1,this.apply(t))}apply(t){this.capsule.setStates(t.states),this.capsule.setCurrent(t.current),this.capsule.setMode(t.mode,t.rows),this.setScale(t.scale),this.sync()}show(t){this.capsule.setStates(t),this.set("list")}set theme(t){this.capsule.host.dataset.theme=t}}const mc=()=>Object.fromEntries(Gt.map(a=>[a,"working"])),_o={...mc(),copilot:"waitingDecision",codex:"waitingApproval",antigravity:"completed",opencode:"idle"},xo=""+new URL("64x64-1EqcHt7Z.png",import.meta.url).href,k0={claude:[38,72,64,80,46,58,70,33],codex:[44,56,30,34,28,66,61,24],copilot:[],antigravity:[32,84,84,84,84,84,40],opencode:[50,42,68,76,62,36,55,71],grok:[36,62,48,74,54,66,29]};function ve(a,t="",n="div"){const e=document.createElement(n);return e.className=a,e.innerHTML=t,e}const Ns=a=>a.map((t,n)=>`<b${n?"":' class="head"'} style="width:${t}%"></b>`).join("");function C0(a,t){const n=ve("hub");n.innerHTML='<svg class="orbits" width="1" height="1"></svg>';const e=n.querySelector("svg"),r=ve("wheel");n.append(r);const i={},s={},o=ve("flies");o.setAttribute("aria-hidden","true");for(const u of Gt){const h=ve("term"),w=ve("term-bar"),f=vo(ve("bi","","span"),u),m=ve("tab on",`<span>${mo[u].ws}</span>`);m.prepend(f);const v=ve("pane",Ns(k0[u])),b=[m],y=[v];if(u==="copilot"){v.innerHTML=`${Ns([42,66])}<span>快取要用 LRU 還是 TTL？</span><span class="pick">LRU（最近最少使用）</span><span class="opt">TTL（固定存活時間）</span>`;const x=ve("tab",'<span class="bi"></span><span>docs</span>'),C=ve("pane",Ns([34,58,70,26]));C.style.opacity="0",b.push(x),y.push(C),w.append(x)}w.append(m),h.append(w,...y),r.append(h),i[u]={el:h,icon:f,bars:[...v.querySelectorAll("b")],tabs:b,panes:y},s[u]=vo(ve("fly bi","","span"),u),o.append(s[u])}const l=ve("taskbar","<i></i>".repeat(6)),c=document.createElement("img");c.src=xo,c.alt="",l.append(c);const d=ve("toast",`<div><img src="${xo}" alt="" />Ophanim</div>GitHub Copilot · 等待決策`);a.append(n,l,d),t.append(o);const p=ve("cursor",'<svg viewBox="0 0 24 24"><path d="M3 2.5v17.2l4.6-4.3 3.1 6.9 3-1.3-3-6.8h6.3z" fill="#f4f4f5" stroke="#1c1c1e" stroke-width="1.3" stroke-linejoin="round"/></svg>');return p.setAttribute("aria-hidden","true"),document.body.append(p),{hub:n,wheel:r,orbits:e,terms:i,flies:s,toast:d,cursor:p}}const Rt={enter:1.2,island:2.1,states:2.2,focus:1.5,usageView:1.35},T0=.72;At.registerPlugin(q);q.config({ignoreMobileResize:!0});const Ae=(a,t=0,n=1)=>Math.min(n,Math.max(t,a)),qt=(a,t,n)=>a+(t-a)*n,Ht=(a,t,n)=>Ae((a-t)/(n-t)),En=At.parseEase("power2.inOut"),ti=At.parseEase("power3.out"),Jn=(a,t,n,e)=>Math.min(Ht(a,t,t+e),1-Ht(a,n-e,n)),ms=()=>innerWidth<900;function vc(a,t,n,e){const r=a.querySelector(".stage"),i=()=>a.style.setProperty("--screens",String(t*(ms()?T0:1)));i();const s={t:0},l=At.to(s,{t,ease:"none",onUpdate:()=>n(s.t),scrollTrigger:{trigger:a,start:"top top",end:()=>"+="+(a.offsetHeight-r.offsetHeight),scrub:.4,onUpdate:c=>e==null?void 0:e(c.progress),onRefreshInit:i,onRefresh:c=>{n(s.t),e==null||e(c.progress)}}}).scrollTrigger;return{get t(){return s.t},go(c,d=!0){scrollTo({top:l.start+Ae(c/t)*(l.end-l.start),behavior:d?"smooth":"instant"})}}}const Wa=.4642,Tr=14,Ko=Rt.enter,Jt=Ko+Rt.island,Se=Jt+Rt.states,$a=Se+Rt.focus,Mr=Ko+.06,ei=(Rt.island-.3)/Gt.length,js=3,Vs=[[.2,"copilot","waitingDecision"],[.4,"codex","waitingApproval"],[.58,"antigravity","completed"],[.75,"opencode","idle"]],Zi=Se+Rt.focus*.36,Ws=Se+Rt.focus*.62;function M0(a){const t=M=>document.querySelector(M),n=t("#stage"),e=t("#desk"),r=t("#hero"),i=r.querySelector(".ring"),s=r.querySelector(".hole"),o=t("#bar"),l={island:t("#island"),states:t("#states"),focus:t("#focus")},c=Object.fromEntries(Object.entries(l).map(([M,T])=>[M,T.querySelector(".copy")])),d=[...l.states.querySelectorAll("[data-legend] button")],p=C0(e,n);let u=null,h=w();function w(){const M=n.clientWidth,T=n.clientHeight,I=ms(),F=(M-20)/382,N=!I&&T>=820?4:3,z=a.capsule,B=Math.min(1.5,F),H=Math.min(1.4+Ae((M-1440)/480)*.25,F,T*.5/z.listHeight(N)),E=Math.min(1.12,F,T*.36/z.listHeight(3)),g={island:I?84:Ae(T*.145,96,150),states:Tr+z.listHeight(N)*H+(I?18:28),focus:Tr+z.listHeight(3)*E+(I?18:26)};for(const ct of["island","states","focus"])l[ct].style.setProperty("--copy-top",`${g[ct]}px`);const D=Math.min(I?Math.max(320,M*.6):Ae(M*.375,400,680),M*.8,T*.72),X=D*(I?.62:.56),Mt=Ae(M*.95,900,1700),st=I?1.06:T<760?1:1.22,lt=T-(I?34:46),ft=(ct,St)=>Math.max(ct+St/2+28,(ct+lt)/2+8),rt=ct=>g[ct]+c[ct].offsetHeight;e.style.setProperty("--tw",`${D}px`),e.style.setProperty("--th",`${X}px`),e.style.setProperty("--r",`${Mt}px`);const xt=i.offsetWidth,J=T/2+16;return{vw:M,vh:T,phone:I,rows:N,hover:B,list:H,small:E,tw:D,th:X,radius:Mt,mini:I?1:1.25,step:Math.asin(D*1.13/Mt)*180/Math.PI,islandY:ft(rt("island"),X),focusScale:st,focusY:ft(rt("focus"),X*st),cy:J,holeR:xt*Wa/2,zoom:Math.hypot(M/2,J)/(xt*Wa/2)/.94,rowY:Tr+z.rowCenter(0)*E,toast:M-p.toast.offsetWidth-20>M/2+c.states.offsetWidth/2||rt("states")+12<lt-16-p.toast.offsetHeight}}function f(){h=w(),Gt.forEach((M,T)=>p.terms[M].el.style.setProperty("--a",`${T*h.step}deg`)),p.orbits.innerHTML=[.62,.8,1,1.18,1.36].map(M=>`<circle r="${(h.radius*M).toFixed(1)}"/>`).join("")}function m(M){const{icon:T}=p.terms[M],I=T.offsetParent;let F=T.offsetLeft+T.offsetWidth/2,N=T.offsetTop+T.offsetHeight/2;for(let z=I;z&&!z.classList.contains("term");z=z.offsetParent)F+=z.offsetLeft,N+=z.offsetTop;return{x:h.vw/2-h.tw/2+F,y:h.islandY-h.th/2+N}}function v(M){const T=mc(),I=(M-Jt)/Rt.states;let F=-1;Vs.forEach(([H,E,g],D)=>{I>=H&&(T[E]=g,F=D)}),u&&(u.step!==F||M<Jt||M>=Se-.06)&&(u=null),u&&(T.copilot=u.state);const N=Math.floor((M-Mr)/ei+.12);let z=N>0?Gt[Math.min(N,Gt.length)-1]:null;if(F>=0&&(z="copilot"),M>=Jt){const H=M>=Se-.06;return{mode:"list",rows:H?3:h.rows,scale:H?h.small:h.list,current:z,states:T}}const B=M>=Mr+ei*(js+.6);return{mode:B?"hover":"mini",rows:h.rows,scale:B?h.hover:h.mini,current:z,states:T}}const b=()=>({mode:"mini",rows:3,scale:h.phone?1:1.12,current:"copilot",states:_o}),y=(M,T,I,F)=>{M.style.opacity=I.toFixed(3),M.classList.toggle("is-on",I>.5),T.style.transform=`translateY(${((1-I)*F).toFixed(1)}px)`};let x="",C=!1;function O(M){var xt;const{vw:T,vh:I}=h,F=Ht(M,0,Rt.enter),N=Math.pow(h.zoom,En(F));s.style.opacity=(1-Ht(F,.04,.3)).toFixed(3),r.classList.toggle("is-on",F<.3),i.style.transform=`scale(${N.toFixed(4)}) rotate(${(F*80).toFixed(2)}deg)`,i.style.visibility=F<1?"visible":"hidden",o.classList.toggle("is-hushed",F>.04&&F<.92),p.orbits.style.opacity=Ht(F,.1,.5).toFixed(3),e.style.clipPath=F<1?`circle(${(h.holeR*N*1.02).toFixed(1)}px at 50% ${h.cy}px)`:"none",y(l.island,c.island,Jn(M,Ko-.34,Jt-.02,.18),14),y(l.states,c.states,Jn(M,Jt+.06,Se-.02,.16),14),y(l.focus,c.focus,Ht(M,Se+.02,Se+.18),14);const z=Ae((M-Mr)/ei,0,Gt.length),B=Math.min(Math.floor(z),Gt.length-1);let H=Math.max(0,B-1+En(Ae((z-B)/.5)));M<Mr&&(H=qt(-2.4,0,En(F)));const E=En(Ht(M,Jt-.1,Jt+.3)),g=ti(Ht(M,Se+.04,Se+Rt.focus*.32)),D=En(Ht(M,Zi,Ws));E>0&&(H=qt(H,H+.8,E)),g>0&&(H=qt(Gt.indexOf("codex"),Gt.indexOf("copilot"),D));const X=g>0?qt(I*1.5,h.focusY,g):qt(h.islandY,I*1.5,E);p.hub.style.transform=`translateY(${(X+h.radius).toFixed(1)}px)`,p.wheel.style.transform=`rotate(${(-H*h.step).toFixed(3)}deg)`,p.terms.copilot.el.style.setProperty("--s",qt(1,h.focusScale,D).toFixed(3)),Gt.forEach((J,ct)=>{const St=g>0?1:Ae(1.35-Math.abs(H-ct)*1.1+(H>ct?1:0));p.terms[J].bars.forEach((bt,Et)=>{bt.style.transform=`scaleX(${ti(Ae(St*1.8-Et*.14)).toFixed(3)})`});const pt=Ae((z-ct-.42)/.46),W=p.flies[J],tt=pt>0&&pt<1&&E<1;if(W.style.opacity=tt?String(Math.min(1,(1-pt)*6)):"0",tt){const bt=m(J),Et=qt(.6,1.5,Math.sin(pt*Math.PI))*qt(1,.8,pt),_=En(pt),gt=1-_,de=gt*gt*bt.x+2*gt*_*(bt.x-(h.phone?90:190))+_*_*(T/2-86*h.mini),me=gt*gt*bt.y+2*gt*_*(Tr+40)+_*_*(Tr+16*h.mini);W.style.transform=`translate(${de.toFixed(1)}px, ${me.toFixed(1)}px) scale(${Et.toFixed(3)})`}});const Mt=M>Jt+.4&&M<Ws,{tabs:st,panes:lt}=p.terms.copilot;st.forEach((J,ct)=>J.classList.toggle("on",ct===1===Mt)),lt.forEach((J,ct)=>{J.style.opacity=ct===1===Mt?"1":"0"});const ft=h.toast?Jn(M,Jt+Rt.states*.22,Jt+Rt.states*.56,.12):0;p.toast.style.transform=`translateX(${((1-ti(ft))*120).toFixed(1)}%)`,p.toast.style.opacity=ft>0?"1":"0",k(M),C||a.drive(v(M));const rt=(u==null?void 0:u.state)??((xt=[...Vs].reverse().find(([J])=>M>=Jt+Rt.states*J))==null?void 0:xt[2])??"working";rt!==x&&(x=rt,d.forEach(J=>J.setAttribute("aria-pressed",String(J.dataset.state===rt))))}function k(M){const T=Mr+ei*(js-.4),I=Mr+ei*(js+.5);let F=0,N=0,z=0,B=0;if(M<Se){const H=ti(Ht(M,T,I));F=qt(h.vw*.66,h.vw/2+44*h.hover,H),N=qt(h.vh*.62,Tr+16*h.hover,H),z=Jn(M,T,Jt+.16,.08),B=Jn(M,Jt-.06,Jt+.06,.05)}else{const H=ti(Ht(M,Se+Rt.focus*.12,Zi-.08));F=qt(h.vw*.7,h.vw/2+40*h.small,H),N=qt(h.vh*.6,h.rowY,H),z=Jn(M,Se+Rt.focus*.1,Ws,.08),B=Jn(M,Zi-.06,Zi+.06,.05)}p.cursor.style.opacity=z.toFixed(3),p.cursor.style.transform=`translate(${F.toFixed(1)}px, ${N.toFixed(1)}px) scale(${(1-B*.2).toFixed(3)})`}f();const A=vc(t("#story"),$a,O,M=>{M>=1?a.release(b()):C&&a.drive(v($a)),C=M>=1});let P=innerWidth;addEventListener("resize",()=>{innerWidth===P&&ms()||(P=innerWidth,f(),O(A.t))}),document.fonts.ready.then(()=>{f(),O(A.t)}),d.forEach(M=>M.addEventListener("click",()=>{const T=(A.t-Jt)/Rt.states;u={state:M.dataset.state,step:Vs.filter(([I])=>T>=I).length-1},O(A.t)}));const S=[[r,0],[l.states,Jt+Rt.states*.3]];for(const[M,T]of S)M.addEventListener("focusin",()=>{M.classList.contains("is-on")||A.go(T,!1)});return O(0),A}const S0=""+new URL("ring-B1CCipSz.webp",import.meta.url).href,P0={width:1280,height:1628,rings:[{cx:1004,cy:1370,r0:27.2,r:54.4},{cx:1004,cy:1370,r0:64.6,r:90.10000000000001}]},A0={width:1280,height:2197,grid:{x:277,y:763,w:950,h:224}},O0={width:1280,height:2412,flow:{x:241,y:666,w:998,h:262,nodes:[[0,0,10,69],[0,81,10,45.3],[0,138.2,10,24.8],[0,175,10,27],[494,0,10,40],[494,52,10,23.4],[494,87.4,10,5.5],[494,105,10,32.1],[494,149.1,10,13.1],[494,174.2,10,15.4],[494,201.6,10,9.4],[494,223,10,18.1],[494,253.1,10,8.9],[988,0,10,32.5],[988,44.5,10,27.2],[988,83.7,10,22.7],[988,118.4,10,22.2],[988,152.5,10,21.3],[988,185.8,10,13.7],[988,211.5,10,10.8],[988,234.4,10,8.2],[988,254.6,10,7.4]],links:[[10,81,494,105,32.1],[504,105,988,11.7,14.8],[10,113.1,494,149.1,13.1],[504,149.1,988,26.5,6],[10,0,494,0,40],[504,0,988,0,6.8],[10,40,494,52,23.4],[504,52,988,6.8,4],[10,63.4,494,87.4,5.5],[504,87.4,988,10.8,.9],[504,6.8,988,44.5,8],[504,56,988,52.5,4.7],[504,88.4,988,57.2,1.1],[504,119.7,988,58.3,6.4],[504,155.1,988,64.8,2.6],[10,175,494,223,18.1],[504,223,988,67.4,2.9],[10,193.1,494,253.1,8.9],[504,253.1,988,70.3,1.4],[504,14.8,988,83.7,12],[504,60.7,988,95.7,7],[504,89.5,988,102.7,1.7],[10,138.2,494,174.2,15.4],[504,174.2,988,104.4,1.2],[10,153.6,494,201.6,9.4],[504,201.6,988,105.6,.8],[504,175.4,988,126.6,8.6],[504,202.3,988,135.2,5.3],[504,26.8,988,118.4,4.8],[504,67.7,988,123.2,2.8],[504,91.1,988,126,.7],[504,225.9,988,159.8,9.4],[504,254.5,988,169.2,4.6],[504,126.2,988,152.5,5.1],[504,157.7,988,157.7,2.1],[504,31.6,988,185.8,3.2],[504,70.5,988,189,1.9],[504,91.8,988,190.9,.4],[504,184,988,191.3,3.1],[504,207.6,988,194.4,1.9],[504,235.3,988,196.3,2.2],[504,259.1,988,198.5,1.1],[504,131.3,988,211.5,3.9],[504,159.8,988,215.4,1.6],[504,237.5,988,217,3.6],[504,260.2,988,220.6,1.8],[504,34.8,988,234.4,3.2],[504,72.4,988,237.6,1.9],[504,92.2,988,239.4,.4],[504,135.2,988,239.9,1.9],[504,161.4,988,241.8,.8],[504,38,988,254.6,2],[504,74.3,988,256.6,1.2],[504,92.7,988,257.8,.3],[504,187.1,988,258,2.5],[504,209.5,988,260.5,1.5]]}},E0={width:1280,height:1885,clock:{cx:388,cy:1177.1875,r0:36.24,r:120.80000000000001,tops:[36.2,36.2,36.2,36.2,36.2,36.2,36.2,44.9,45.9,86.8,90.5,91.3,60.9,99.2,107.7,101.8,105.1,94.9,64.5,61.7,57.5,55.7,58.6,59.9]}},Dr={dashboard:P0,patterns:A0,projects:O0,review:E0},kn=24,ze=7,ur=kn*ze,hn=5,pr=hn*4;function bo(a,t,n,e,r,i){const s=[],o=(l,c)=>{const d=(r+(i-r)*c)*Math.PI*2-Math.PI/2;s.push(a+l*Math.cos(d),t+l*Math.sin(d))};for(let l=0;l<hn;l++)o(e,l/(hn-1));for(let l=hn-1;l>=0;l--)o(n,l/(hn-1));return s}function $s(a,t){const n=Array.from({length:hn},(e,r)=>a(r/(hn-1)));return[...n.flat(),...n.reverse().flatMap(([e,r])=>[e,r+t])]}function yo(a){if(a.length!==ur)throw new Error(`形狀需要 ${ur} 個方塊，得到 ${a.length}`);const t=[...a].sort((e,r)=>e.order-r.order),n=new Float32Array(ur*pr);for(let e=0;e<kn;e++)t.slice(e*ze,(e+1)*ze).sort((r,i)=>r.layer-i.layer).forEach((r,i)=>n.set(r.pts,(e*ze+i)*pr));return n}function Ya(a,t){const n=a.reduce((r,i)=>r+i,0),e=a.map(r=>Math.max(1,Math.floor(r/n*t)));for(let r=t-e.reduce((i,s)=>i+s,0);r!==0;r-=Math.sign(r)){const i=a.map((o,l)=>o/n*t-e[l]),s=r>0?i.indexOf(Math.max(...i)):i.indexOf(Math.min(...i));e[s]+=Math.sign(r)}return e}function ko(a){const t=[];for(let n=0;n<kn;n++)for(let e=0;e<ze;e++)t.push({order:n,layer:e,pts:a(n,e)});return yo(t)}const _c={dashboard(){const[a,t]=Dr.dashboard.rings,n=[[28.7,16.8,4],[23,9.4],[11,6.8],[13,6.4]],e=[],r=(i,s,o,l)=>{const c=s.reduce((u,h)=>u+h,0),d=Ya(s,o);let p=0;s.forEach((u,h)=>{for(let w=0;w<d[h];w++){const f=(p+u*w/d[h])/c,m=(p+u*(w+1)/d[h])/c;e.push({order:(f+m)/2,layer:l,pts:bo(i.cx,i.cy,i.r0,i.r,f,m)})}p+=u})};return r(a,n.map(i=>i.reduce((s,o)=>s+o,0)),56,1),r(t,n.flat(),112,0),{pts:yo(e),box:{x:t.cx-t.r,y:t.cy-t.r,w:t.r*2,h:t.r*2}}},patterns(){const{x:a,y:t,w:n,h:e}=Dr.patterns.grid,r=n/kn,i=e/ze;return{pts:ko((s,o)=>$s(l=>[a+(s+l)*r,t+o*i],i)),box:{x:a,y:t,w:n,h:e}}},projects(){const{x:a,y:t,w:n,h:e,nodes:r,links:i}=Dr.projects.flow,s=r.map(([l,c,d,p])=>({order:l/n,layer:c,pts:$s(u=>[a+l+d*u,t+c],p)})),o=Ya(i.map(l=>l[0]<n*.3?5:2),ur-r.length);return i.forEach(([l,c,d,p,u],h)=>{const w=(l+d)/2,f=m=>{const v=1-m;return[a+v*v*v*l+3*v*v*m*w+3*v*m*m*w+m*m*m*d,t+v*v*(v+3*m)*c+m*m*(m+3*v)*p]};for(let m=0;m<o[h];m++){const v=m/o[h],b=(m+1)/o[h],y=$s(x=>f(v+(b-v)*x),Math.max(u,.6));s.push({order:(y[hn-1]-a)/n,layer:y[hn],pts:y})}}),{pts:yo(s),box:{x:a,y:t,w:n,h:e}}},review(){const{cx:a,cy:t,r0:n,r:e,tops:r}=Dr.review.clock,i=.1;return{pts:ko((o,l)=>{const c=r[o]-n;return bo(a,t,n+c*(ze-1-l)/ze,n+c*(ze-l)/ze,(o-.5+i)/kn,(o+.5-i)/kn)}),box:{x:a-e,y:t-e,w:e*2,h:e*2}}}};function xc(a,t,n){const r=a.naturalWidth/n,i=Math.ceil(t.w+8),s=Math.ceil(t.h+8),o=document.createElement("canvas");o.width=i,o.height=s;const l=o.getContext("2d",{willReadFrequently:!0});l.drawImage(a,(t.x-4)*r,(t.y-4)*r,i*r,s*r,0,0,i,s);const c=l.getImageData(0,0,i,s).data;return(d,p)=>{const u=(Math.min(s-1,Math.max(0,Math.round(p-t.y+4)))*i+Math.min(i-1,Math.max(0,Math.round(d-t.x+4))))*4;return[c[u],c[u+1],c[u+2]]}}function bc(a,t){const n=new Uint8ClampedArray(ur*3);for(let e=0;e<ur;e++){const r=e*pr,i=(o,l)=>{const c=r+(l?pr-2-o*2:o*2);return[a[c],a[c+1]]},s=[[1,.5],[2,.5],[3,.5],[2,.3],[2,.7]].map(([o,l])=>{const[c,d]=i(o,!1),[p,u]=i(o,!0);return t(c+(p-c)*l,d+(u-d)*l)});s.sort((o,l)=>o[0]+o[1]+o[2]-(l[0]+l[1]+l[2])),n.set(s[2],e*3)}return n}function D0(a,t){const{pts:n,box:e}=_c[a]();return{pts:n,box:e,rgb:bc(n,xc(t,e,Dr[a].width))}}const F0=a=>_c[a]().box,R0=a=>Dr[a].height;function z0(a){const e=ko((i,s)=>{const o=492.5-257.5*(s/ze),l=500*.985-(500*.985-500*.47)*((s+1)/ze);return bo(500,500,l,o,i/kn,(i+1)/kn)}),r={x:0,y:0,w:1e3,h:1e3};return{pts:e,box:r,rgb:bc(e,xc(a,r,1e3))}}const B0=a=>a<.5?4*a*a*a:1-Math.pow(-2*a+2,3)/2;function L0(a,t,n,e,r,i,s,o){a.strokeStyle=o,a.lineJoin="round";for(let c=0;c<ur;c++){const d=Math.floor(c/ze)/(kn-1),p=B0(Math.min(1,Math.max(0,i*(1+.35)-d*.35))),u=1-p,h=c*pr;a.beginPath();for(let y=0;y<pr;y+=2){const x=(t.pts[h+y]*n.s+n.x)*u+(e.pts[h+y]*r.s+r.x)*p,C=(t.pts[h+y+1]*n.s+n.y)*u+(e.pts[h+y+1]*r.s+r.y)*p;y?a.lineTo(x,C):a.moveTo(x,C)}a.closePath();const w=c*3;a.fillStyle=`rgb(${t.rgb[w]*u+e.rgb[w]*p} ${t.rgb[w+1]*u+e.rgb[w+1]*p} ${t.rgb[w+2]*u+e.rgb[w+2]*p})`,a.fill();const f=hn-1,m=pr-f-2,v=(y,x)=>Math.hypot(y[h+f]-y[h+m],y[h+f+1]-y[h+m+1])*x,b=Math.min(s,(v(t.pts,n.s)*u+v(e.pts,r.s)*p)/3);b<.05||(a.lineWidth=b,a.stroke())}}const mn=["dashboard","patterns","projects","review"],ni=1280,Ys=200,Xa={dashboard:0,patterns:1080,projects:0,review:0},I0={dashboard:640,patterns:1030,projects:1060,review:420},H0=640,N0=.66;function j0(){const a=document.getElementById("usage"),t=document.getElementById("usage-stage"),n=mn.map(E=>t.querySelector(`.view[data-view="${E}"]`)),e=document.createElement("div");e.className="win",e.innerHTML=`<div class="win-bar" aria-hidden="true"><img src="${xo}" alt="" /><span>Ophanim</span><svg viewBox="0 0 90 10"><path d="M0 5h10M40.5.5h9v9h-9zM80 0l10 10M90 0 80 10"/></svg></div><div class="win-body"><div class="win-side" aria-hidden="true"></div><canvas aria-hidden="true"></canvas></div>`;const r=e.querySelector(".win-body"),i=e.querySelector(".win-side"),s=e.querySelector("canvas"),o=s.getContext("2d"),l=new Image;l.src=S0,l.alt="",l.className="seed";const c=n.map(E=>E.querySelector(".shot")),d=c.map(E=>[...E.querySelectorAll("img")]);r.prepend(...c),r.append(l);const p=d.map(E=>{const g=document.createElement("div");return g.append(...E.map(D=>{const X=D.cloneNode();return X.alt="",X})),i.append(g),g});t.append(e);let u=mn.map(()=>null),h=null;const w=()=>document.documentElement.dataset.theme==="light"?1:0;async function f(){const E=w(),g=async D=>(D.loading="eager",await D.decode(),D);h||(h=await g(l).then(z0)),await Promise.all(mn.map(async(D,X)=>{const Mt=D0(D,await g(d[X][E]));E===w()&&(u[X]=Mt)})),F(z.t)}let m=0,v=0,b=!1,y=1;function x(){b=ms(),m=r.clientWidth,v=r.clientHeight,y=Math.min(2,devicePixelRatio||1),s.width=Math.round(m*y),s.height=Math.round(v*y)}const C=()=>b?0:Ys/ni*m;function O(E){const g=F0(E),D=b?I0[E]:ni,X=D/m*v;return{x:b?Ae(g.x+g.w/2-D/2,Ys,ni-D):0,y:Ae(g.y+g.h/2-X/2,0,R0(E)-X),w:D}}const k=E=>b?{x:Ys+8,y:Xa[E],w:H0}:{x:0,y:Xa[E],w:ni},A=E=>({s:m/E.w,x:-E.x*m/E.w,y:-E.y*m/E.w});function P(E){const g=C(),D=Math.min((m-g)*.86/E.w,v*.8/E.h);return{s:D,x:g+(m-g)/2-(E.x+E.w/2)*D,y:v/2-(E.y+E.h/2)*D}}const S=(E,g,D)=>({s:qt(E.s,g.s,D),x:qt(E.x,g.x,D),y:qt(E.y,g.y,D)});let M="",T=-1,I=0;function F(E){const g=Math.min(E/Rt.usageView,mn.length-1e-4),D=Math.floor(g),X=g-D,Mt=mn[D],st=!!(h&&u[D]&&(D===0||u[D-1])),lt=D===0||X>.06?D:D-1;lt!==T&&(T=lt,n.forEach((W,tt)=>{W.classList.toggle("is-on",tt===lt),W.querySelector("button").setAttribute("aria-expanded",String(tt===lt))}),p.forEach((W,tt)=>{W.style.opacity=tt===lt?"1":"0"}));const ft=En(Ht(X,.7,.94));c.forEach((W,tt)=>{const bt=tt===D,Et=bt?Ht(X,.5,.6):tt===D-1?1-Ht(X,0,.07):0;if(W.style.opacity=Et.toFixed(3),W.style.visibility=Et>0?"visible":"hidden",!Et)return;const _=O(mn[tt]),gt=k(mn[tt]),de=bt?ft:1,me=A({x:qt(_.x,gt.x,de),y:qt(_.y,gt.y,de),w:qt(_.w,gt.w,de)}),wt=`translate(${me.x.toFixed(2)}px, ${me.y.toFixed(2)}px) scale(${(me.s*ni/m).toFixed(4)})`;d[tt].forEach(qe=>{qe.style.transform=wt})});const rt=P({x:0,y:0,w:1e3,h:1e3}),xt=D===0?1-Ht(X,.05,.1):0;l.style.opacity=xt.toFixed(3),l.style.transform=`translate(${rt.x.toFixed(1)}px, ${rt.y.toFixed(1)}px) scale(${rt.s.toFixed(4)}) rotate(${((I-1)*120).toFixed(2)}deg)`;const J=Math.min(D===0?Ht(X,.02,.06):Ht(X,0,.07),1-Ht(X,.6,.68));if(s.style.opacity=st?J.toFixed(3):"0",!st||J<=0)return;const ct=u[D],St=D===0?h:u[D-1],pt=En(Ht(X,.4,.56));o.setTransform(y,0,0,y,0,0),o.clearRect(0,0,m,v),L0(o,St,P(St.box),ct,S(P(ct.box),A(O(Mt)),pt),Ht(X,.08,.38),(1-pt)*Math.max(1,m/520),M)}const N=()=>{M=getComputedStyle(document.documentElement).getPropertyValue("--app-bg").trim(),x(),F(z.t)};x();const z=vc(a,Rt.usageView*mn.length,F),B=(E,g=!0)=>z.go((E+N0)*Rt.usageView,g);N(),addEventListener("resize",N),n.forEach((E,g)=>{const D=E.querySelector("button");D.addEventListener("click",()=>B(g)),D.addEventListener("focus",()=>{D.matches(":focus-visible")&&Math.abs(a.getBoundingClientRect().top)>innerHeight&&T!==g&&B(g,!1)})});const H=new IntersectionObserver(E=>{E.some(g=>g.isIntersecting)&&(H.disconnect(),f().catch(g=>console.error("統計頁截圖載入失敗，略過幾何動畫",g)))},{rootMargin:"150% 0px"});return H.observe(a),{goTo:B,onTheme(){u=mn.map(()=>null),N(),h&&f().catch(()=>{})},enter(E){I=E,(E<1||z.t<Rt.usageView*.12)&&F(z.t)}}}At.registerPlugin(q);const Di=document.documentElement,vs=Di.classList.contains("story"),yc=matchMedia("(prefers-reduced-motion: reduce)").matches;document.querySelectorAll(".bi[data-brand]").forEach(a=>vo(a,a.dataset.brand));const Nr=new y0(document.getElementById("capsule"),yc);let Nn=null;const kc=document.querySelectorAll("[data-theme-toggle]");function Cc(a){Di.dataset.theme=a,Nr.theme=a;const t=a==="light"?"切換成深色主題":"切換成淺色主題";kc.forEach(n=>{n.setAttribute("aria-label",t),"themeLabel"in n.dataset&&(n.textContent=t)}),document.querySelector('meta[name="theme-color"]').content=getComputedStyle(Di).getPropertyValue("--app-bg").trim(),Nn==null||Nn.onTheme()}function Tc(){const a=Di.dataset.theme==="light"?"dark":"light";try{localStorage.setItem("ophanim.landing.theme",a)}catch{}Cc(a)}kc.forEach(a=>a.addEventListener("click",Tc));Nr.onTheme=Tc;const Co=a=>{Nn?Nn.goTo(0,a):document.getElementById("usage").scrollIntoView({behavior:a&&!yc?"smooth":"instant"})};Nr.onSettings=()=>Co(!0);vs?(M0(Nr),Nn=j0(),q.create({trigger:"#usage",start:"top bottom",end:"top top",onUpdate:a=>Nn.enter(a.progress),onRefresh:a=>Nn.enter(a.progress)}),At.fromTo(".finale .ring img",{rotation:-110,scale:.8},{rotation:0,scale:1,ease:"none",scrollTrigger:{trigger:".finale",start:"top bottom",end:"bottom bottom",scrub:.4}}),document.querySelectorAll('a[href="#usage"]').forEach(a=>a.addEventListener("click",t=>{t.preventDefault(),Co(!1),a.classList.contains("skip")&&document.querySelector("#views button").focus({preventScroll:!0})})),location.hash==="#usage"&&Co(!1)):(Nr.release({mode:"mini",rows:3,scale:1,current:"copilot",states:_o}),document.querySelectorAll("[data-legend] button").forEach((a,t,n)=>{a.addEventListener("click",()=>{Nr.show({..._o,copilot:a.dataset.state}),n.forEach(e=>e.setAttribute("aria-pressed",String(e===a)))})}));Cc(Di.dataset.theme??"dark");const V0=document.getElementById("bar");q.create({trigger:vs?"#usage":"#island",start:vs?"bottom 60%":"top 80",end:"max",onToggle:a=>V0.classList.toggle("is-solid",a.isActive)});const Ua=matchMedia("(min-height: 600px) and (prefers-reduced-motion: no-preference)"),W0=innerWidth;Ua.addEventListener("change",()=>{Ua.matches!==vs&&(innerWidth!==W0||matchMedia("(pointer: fine)").matches)&&location.reload()});
