/*! Liquid glass for nickrodriguez3d.github.io: Liquid Glass UI (engine.ts, dom-snapshot.ts and GlassLayer), bundled without React.
 * MIT License
 * 
 * Copyright (c) 2026 Bilal Abdullah Gürşen
 * 
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 * 
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 * 
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */(()=>{var $r=["TopLeft","TopRight","BottomRight","BottomLeft"];function dr(a,e,s){let c=a.borderRadius;if(c&&!c.includes("%")&&!c.includes(" ")&&!c.includes("/"))return Math.min(parseFloat(c)||0,e/2,s/2);let d=a.borderTopLeftRadius;return!d.includes("%")&&!d.includes(" ")&&d===a.borderTopRightRadius&&d===a.borderBottomRightRadius&&d===a.borderBottomLeftRadius?Math.min(parseFloat(d)||0,e/2,s/2):$r.map(g=>{let[k="0",x=k]=a[`border${g}Radius`].split(" ");return{x:Math.max(0,Kt(k,e)),y:Math.max(0,Kt(x,s))}})}var ur=a=>typeof a=="number"?a>0:a.some(e=>e.x>0&&e.y>0),Wr=(a,e)=>typeof a=="number"?Math.max(0,a-e):a.map(s=>({x:Math.max(0,s.x-e),y:Math.max(0,s.y-e)})),Ta=a=>!!a&&a!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(a)&&!/\/\s*0\)$/.test(a);function Ct(a,e){let s=[],c=0,d=0;for(let g=0;g<a.length;g++){let k=a[g];k==="("?c++:k===")"?c--:k===e&&c===0&&(s.push(a.slice(d,g)),d=g+1)}return s.push(a.slice(d)),s.map(g=>g.trim()).filter(Boolean)}var Kt=(a,e)=>a.endsWith("%")?e*parseFloat(a)/100:parseFloat(a)||0;function ha(a,e){if(!a)return e/2;let s=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(a);return s?e*Number(s[1])/100+(s[2]==="-"?-1:1)*Number(s[3]):/^-?[\d.]/.test(a)?Kt(a,e):a==="left"||a==="top"?0:a==="right"||a==="bottom"?e:e/2}function er(a,e,s){let[c,d,g,k]=Ct(a," ");return k?[c==="right"?e-ha(d,e):ha(d,e),g==="bottom"?s-ha(k,s):ha(k,s)]:((c==="top"||c==="bottom"||d==="left"||d==="right")&&([c,d]=[d,c]),[ha(c,e),ha(d,s)])}var cr=new WeakMap;function da(a,e=""){let s=cr.get(a);if(s&&s.key===e)return s.ok;let c=!1;try{let d=document.createElement("canvas");d.width=d.height=1;let g=d.getContext("2d",{willReadFrequently:!0});g&&(g.drawImage(a,0,0,1,1),g.getImageData(0,0,1,1),c=!0)}catch{}return cr.set(a,{key:e,ok:c}),c}var tr=new WeakMap;function ar(a,e){if(a.complete)return a.naturalWidth>0;if(!e)return!1;let s=tr.get(a);if(!s){let c=s=new Set;tr.set(a,c),a.addEventListener("load",()=>{tr.delete(a),c.forEach(d=>d())},{once:!0})}return s.add(e),!1}var _r=a=>{try{let e=new URL(a,location.href);return e.protocol==="data:"||e.protocol==="blob:"||e.origin===location.origin}catch{return!1}},Ua=new Map;function fr(a){let e=Ua.get(a);return e||(Ua.size>200&&Ua.clear(),e=new Image,_r(a)||(e.crossOrigin="anonymous"),e.decoding="async",e.src=a,Ua.set(a,e)),e}function mr(a,e,s,c,d,g,k){let x=k.objectFit,L=d.w,T=d.h;if(x!=="fill"){let A=Math.min(d.w/s,d.h/c),W=x==="cover"?Math.max(d.w/s,d.h/c):x==="none"?1:x==="scale-down"?Math.min(1,A):A;L=s*W,T=c*W}let[p,b]=er(k.objectPosition,d.w-L,d.h-T),B=ur(g)||L>d.w+.5||T>d.h+.5;B&&(a.save(),a.beginPath(),a.roundRect(d.x,d.y,d.w,d.h,g),a.clip()),a.drawImage(e,d.x+p,d.y+b,L,T),B&&a.restore()}var gr=new WeakMap,pr=!1;function Hr(a,e,s,c,d,g){if(pr)return;let k=`${s}|${g}|${Math.round(c.w)}x${Math.round(c.h)}`,x=gr.get(e);if(!x||x.key!==k){let L=e.cloneNode(!0),T=[e,...e.querySelectorAll("*")],p=[L,...L.querySelectorAll("*")];T.forEach((B,A)=>{let W=getComputedStyle(B),te=p[A];te.removeAttribute("class"),te.style.fill=W.fill,te.style.stroke=W.stroke,te.style.animation="none"}),L.setAttribute("xmlns","http://www.w3.org/2000/svg"),L.setAttribute("width",String(c.w)),L.setAttribute("height",String(c.h)),L.style.color=s;let b=new Image;b.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(L))}`,x={key:k,image:b},gr.set(e,x)}ar(x.image,d)&&(da(x.image)?a.drawImage(x.image,c.x,c.y,c.w,c.h):pr=!0)}function xr(a,e){let s=[];for(let c of a){let d=Ct(c," "),g=[];for(;d.length&&/^-?[\d.]+(%|px)$/.test(d[d.length-1]);)g.unshift(d.pop());if(!d.length)continue;let k=d.join(" ").replace(/currentcolor/gi,e);g.length||s.push({color:k,at:null,px:!1});for(let x of g)s.push({color:k,at:parseFloat(x),px:x.endsWith("px")})}return s.length>1?s:null}function br(a,e){let s=/^url\((['"]?)(.*)\1\)$/.exec(a);if(s)return{kind:"url",src:s[2]};let c=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(a);if(!c)return null;let d=!!c[1],g=Ct(c[3],","),k=g[0]??"",x=k.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),L=x===""&&k!=="";if(c[2]==="linear"){let W=Math.PI,te="",ce=L;if(/^to\s/.test(x)){let Z=/top/.test(x)?"t":/bottom/.test(x)?"b":"",y=/left/.test(x)?"l":/right/.test(x)?"r":"";Z&&y?te=Z+y:W={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[Z||y]??Math.PI,ce=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(x)){let Z=parseFloat(x);W=x.endsWith("turn")?Z*Math.PI*2:x.endsWith("grad")?Z*Math.PI/200:x.endsWith("rad")?Z:Z*Math.PI/180,ce=!0}let pe=xr(ce?g.slice(1):g,e);return pe&&{kind:"linear",repeating:d,stops:pe,angle:W,corner:te}}let T=L||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(x),[p="",b="center"]=T?x.split(/\s*\bat\s+/):[],B=p.match(/-?[\d.]+(px|%)/g)??[],A=xr(T?g.slice(1):g,e);return A&&{kind:"radial",repeating:d,stops:A,circle:/circle/.test(p)||B.length===1,extent:/(closest|farthest)-(side|corner)/.exec(p)?.[0]??"farthest-corner",size:B,at:b}}var Oa=new Map;function Gr(a){let e=a.backgroundImage,s=/currentcolor/i.test(e)?`${e}|${a.color}`:e,c=Oa.get(s);return c||(Oa.size>300&&Oa.clear(),c=Ct(e,",").map(d=>br(d,a.color)),Oa.set(s,c)),c}function wr(a){let e=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(a);if(e)return`rgba(${e[1]}, ${e[2]}, ${e[3]}, 0)`;let s=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(a);return s?`${s[1]} / 0)`:a}function vr(a,e,s,c=1){let d=a.map(p=>p.at===null?null:p.px?p.at/Math.max(e,1e-6):p.at/100);d[0]===null&&(d[0]=0),d[d.length-1]===null&&(d[d.length-1]=1);for(let p=1;p<d.length;p++){if(d[p]===null){let b=p;for(;d[b]===null;)b++;let B=d[p-1],A=Math.max(d[b],B);for(let W=p;W<b;W++)d[W]=B+(A-B)*(W-p+1)/(b-p+1)}d[p]=Math.max(d[p],d[p-1])}let g=[];a.forEach((p,b)=>{let B=d[b],A=a[b-1],W=a[b+1],te=!Ta(p.color),ce=te&&!!A&&Ta(A.color),pe=te&&!!W&&Ta(W.color);ce&&g.push([B,wr(A.color)]),pe&&g.push([B,wr(W.color)]),!ce&&!pe&&g.push([B,p.color])});let k=g[0][0],x=g[g.length-1][0],L=x-k;if(s&&L>1e-4){let p=Math.floor(-k/L),b=Math.ceil((c-k)/L)-p;if(b>200)return null;let B=g;g=[];for(let A=p;A<p+b;A++)for(let[W,te]of B)g.push([W+A*L,te]);k+=p*L,x=k+b*L}let T=Math.max(x-k,.02/Math.max(e,1e-6));return{from:k,to:k+T,stops:g.map(([p,b])=>[Math.min(1,Math.max(0,(p-k)/T)),b])}}function yr(a,e,s,c){if(e.kind==="linear"){let W=e.angle;if(e.corner){let I=Math.atan2(c,s);W={tr:I,br:Math.PI-I,bl:Math.PI+I,tl:-I}[e.corner]??I}let te=Math.sin(W),ce=Math.cos(W),pe=Math.abs(s*te)+Math.abs(c*ce),Z=vr(e.stops,pe,e.repeating);if(!Z)return;let y=I=>s/2+te*pe*(I-.5),M=I=>c/2-ce*pe*(I-.5),ie=a.createLinearGradient(y(Z.from),M(Z.from),y(Z.to),M(Z.to));for(let[I,we]of Z.stops)ie.addColorStop(I,we);a.fillStyle=ie,a.fillRect(0,0,s,c);return}let[d,g]=er(e.at,s,c),k=[Math.abs(d),Math.abs(s-d)],x=[Math.abs(g),Math.abs(c-g)],L=e.extent.startsWith("closest")?Math.min:Math.max,T=L(...k),p=L(...x);if(e.size.length?(T=Kt(e.size[0],s),p=e.size[1]?Kt(e.size[1],c):T):e.circle?T=p=e.extent.endsWith("corner")?Math.hypot(T,p):L(T,p):e.extent.endsWith("corner")&&(T*=Math.SQRT2,p*=Math.SQRT2),T<.01||p<.01)return;let b=vr(e.stops,T,e.repeating,Math.hypot(Math.max(...k)/T,Math.max(...x)/p));if(!b)return;let B=Math.max(0,T*b.from),A=a.createRadialGradient(0,0,B,0,0,Math.max(T*b.to,B+.001));for(let[W,te]of b.stops)A.addColorStop(W,te);a.save(),a.translate(d,g),a.scale(1,p/T),a.fillStyle=A,a.fillRect(-d,-g*T/p,s,c*T/p),a.restore()}function Yr(a,e,s,c,d){let g=Gr(e),k=Ct(e.backgroundSize,","),x=Ct(e.backgroundPosition,","),L=Ct(e.backgroundRepeat,",");for(let T=g.length-1;T>=0;T--){let p=g[T];if(!p)continue;let b=null,B=s.w,A=s.h;if(p.kind==="url"){if(b=fr(p.src),!ar(b,d)||!da(b))continue;B=b.naturalWidth,A=b.naturalHeight}let W=k[T%k.length]??"auto";if(W==="cover"||W==="contain"){let le=(W==="cover"?Math.max:Math.min)(s.w/B,s.h/A);B*=le,A*=le}else{let[le="auto",_="auto"]=Ct(W," "),me=B/A;le!=="auto"&&(B=Kt(le,s.w)),_!=="auto"&&(A=Kt(_,s.h)),b&&le!=="auto"&&_==="auto"&&(A=B/me),b&&le==="auto"&&_!=="auto"&&(B=A*me)}if(!(B>=.5&&A>=.5))continue;let[te,ce]=er(x[T%x.length]??"0% 0%",s.w-B,s.h-A),pe=L[T%L.length]??"repeat",[Z,y=Z]=pe.split(" "),M=pe!=="repeat-y"&&Z!=="no-repeat",ie=pe!=="repeat-x"&&y!=="no-repeat",I=s.x+te,we=s.y+ce,ae=M?Math.floor((c.x-I)/B):0,fe=M?Math.floor((c.x+c.w-I-.01)/B):0,K=ie?Math.floor((c.y-we)/A):0,C=ie?Math.floor((c.y+c.h-we-.01)/A):0;if(!((fe-ae+1)*(C-K+1)>400))try{for(let le=K;le<=C;le++)for(let _=ae;_<=fe;_++)a.save(),a.translate(I+_*B,we+le*A),b?a.drawImage(b,0,0,B,A):yr(a,p,B,A),a.restore()}catch{a.restore()}}}function qr(a,e,s,c,d,g,k,x){let L=e.textContent??"",T=L.replace(/\s+/g," ").trim();if(!T)return;x.selectNodeContents(e);let p=[...x.getClientRects()].filter(y=>y.width>.5);if(!p.some(k))return;let b=s.textTransform;b==="uppercase"?T=T.toLocaleUpperCase(g):b==="lowercase"?T=T.toLocaleLowerCase(g):b==="capitalize"&&(T=T.replace(/(^|\s)(\S)/g,(y,M,ie)=>M+ie.toUpperCase()));let B=s.direction==="rtl";a.font=`${s.fontStyle} ${s.fontWeight} ${s.fontSize} ${s.fontFamily}`,"letterSpacing"in a&&(a.letterSpacing=s.letterSpacing==="normal"?"0px":s.letterSpacing),a.direction=B?"rtl":"ltr",a.textAlign="left",a.fillStyle=s.color,a.textBaseline="alphabetic";let A=a.measureText("Hgİş"),W=A.fontBoundingBoxAscent,te=A.fontBoundingBoxDescent,ce=a.measureText(" ").width,pe=T.split(" "),Z=0;p.forEach((y,M)=>{let ie="";if(M===p.length-1)ie=pe.slice(Z).join(" ");else for(;Z<pe.length;){let ae=ie?`${ie} ${pe[Z]}`:pe[Z];if(ie&&a.measureText(ae).width>y.width+1)break;ie=ae,Z++}if(!ie||!k(y))return;let I=M===0&&!B&&/^\s/.test(L)&&y.width-a.measureText(ie).width>ce*.5?ce:0,we=y.top-d+(y.height-(W+te))/2+W;a.fillText(ie,y.left-c+I,we)})}var Ft;function jr(a,e,s,c){let d=a.getTransform(),g=d.a,k=d.d,x=Math.max(0,Math.floor(e.x*g+d.e)),L=Math.max(0,Math.floor(e.y*k+d.f)),T=Math.min(a.canvas.width,Math.ceil((e.x+e.w)*g+d.e))-x,p=Math.min(a.canvas.height,Math.ceil((e.y+e.h)*k+d.f))-L;if(T<1||p<1)return;let b=Math.ceil(c*g*3);Ft??=document.createElement("canvas"),Ft.width=T+2*b,Ft.height=p+2*b;let B=Ft.getContext("2d");B&&(B.imageSmoothingEnabled=!1,B.drawImage(a.canvas,x,L,T,p,b,b,T,p),B.drawImage(Ft,b,b,1,p,0,b,b,p),B.drawImage(Ft,b+T-1,b,1,p,b+T,b,b,p),B.drawImage(Ft,0,b,T+2*b,1,0,0,T+2*b,b),B.drawImage(Ft,0,b+p-1,T+2*b,1,0,b+p,T+2*b,b),a.save(),a.beginPath(),a.roundRect(e.x,e.y,e.w,e.h,s),a.clip(),a.setTransform(1,0,0,1,0,0),a.globalAlpha=1,a.clearRect(x,L,T,p),a.filter=`blur(${c*g}px)`,a.drawImage(Ft,x-b,L-b),a.restore())}function Jr(a,e){let s=a.maskImage||a.webkitMaskImage;if(!s||s==="none"||!s.includes("gradient(")||Ct(s,",").length!==1)return null;let c=a.maskSize||"auto",d=a.maskPosition||"0% 0%";if(c!=="auto"&&c!=="auto auto"||!/^(0%|0px) (0%|0px)$/.test(d))return null;let g=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(s)?e.w:e.h,k=s.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(L,T,p,b)=>`${g*Number(T)/100+(p==="-"?-1:1)*Number(b)}px`);if(k.includes("calc("))return null;let x=br(k,a.color);return x&&x.kind!=="url"?x:null}var Vr=[],rr=0;function Qr(a,e,s,c){let d=a.getTransform(),g=Math.max(0,Math.floor(e.x*d.a+d.e)),k=Math.max(0,Math.floor(e.y*d.d+d.f)),x=Math.min(a.canvas.width,Math.ceil((e.x+e.w)*d.a+d.e))-g,L=Math.min(a.canvas.height,Math.ceil((e.y+e.h)*d.d+d.f))-k;if(x<1||L<1)return;let T=Vr[rr]??=[document.createElement("canvas"),document.createElement("canvas")],p=T.map(A=>(A.width=x,A.height=L,A.getContext("2d"))),[b,B]=p;if(!b||!B)return void c();b.drawImage(a.canvas,g,k,x,L,0,0,x,L),a.save(),a.beginPath(),a.rect(e.x,e.y,e.w,e.h),a.clip(),rr++;try{c()}finally{rr--,a.restore()}B.drawImage(a.canvas,g,k,x,L,0,0,x,L);try{for(let[A,W]of[[b,"destination-out"],[B,"destination-in"]])A.globalCompositeOperation=W,A.setTransform(d.a,0,0,d.d,d.e-g+e.x*d.a,d.f-k+e.y*d.d),yr(A,s,e.w,e.h),A.setTransform(1,0,0,1,0,0),A.globalCompositeOperation="source-over"}catch{return}a.save(),a.setTransform(1,0,0,1,0,0),a.globalAlpha=1,a.filter="none",a.clearRect(g,k,x,L),a.drawImage(T[0],g,k),a.globalCompositeOperation="lighter",a.drawImage(T[1],g,k),a.restore()}function Zr(a,e){let s=a.position!=="static",c=(s||e)&&a.zIndex!=="auto"&&parseInt(a.zIndex,10)||0;return c?[c<0?0:3,c]:[s||a.opacity!=="1"||a.transform!=="none"||a.filter!=="none"||a.isolation==="isolate"||(a.backdropFilter||"none")!=="none"?2:1,0]}function Kr(a,e){if(!a||a==="none")return null;let s=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(a);if(s){let te=new Path2D;return te.addPath(new Path2D(s[1]),new DOMMatrix().translate(e.x,e.y)),te}let c=/^inset\((.*)\)$/s.exec(a);if(!c)return null;let[d,g=""]=c[1].split(/\s+round\s+/),k=(te,ce)=>te.endsWith("%")?parseFloat(te)/100*ce:parseFloat(te)||0,x=d.trim().split(/\s+/),L=k(x[0],e.h),T=k(x[1]??x[0],e.w),p=k(x[2]??x[0],e.h),b=k(x[3]??x[1]??x[0],e.w),B=Math.max(0,e.w-b-T),A=Math.max(0,e.h-L-p),W=new Path2D;return W.roundRect(e.x+b,e.y+L,B,A,Math.min(g?k(g.trim().split(/\s+/)[0],Math.min(B,A)):0,B/2,A/2)),W}var eo=["Top","Right","Bottom","Left"],ua=(a,e)=>[2*a[0]-e[0],2*a[1]-e[1]],Mr=a=>a.width<=0||a.height<=0||a.width<=1&&a.height<=1,or;function to(a){if(or?.of===a)return or.is;let e;try{e=Intl.getCanonicalLocales(a)[0]}catch{}return or={of:a,is:e},e}function Sr(a,e,s){let{origin:c,region:d,pinnedIn:g,skip:k,onStale:x,cacheKey:L=document.documentElement.className,found:T}=s,p=c.left,b=c.top,B=[],A=y=>!d||y.right>d.left&&y.left<d.right&&y.bottom>d.top&&y.top<d.bottom,W=to(document.documentElement.lang),te=document.createRange(),ce=(y,M,ie=!1,I=getComputedStyle(y),we)=>{if(k?.(y))return;let ae=I.display;if(ae==="none"||I.visibility==="hidden")return;let fe=M*Number(I.opacity);if(fe<.01)return;let K=ie||y===e?"":I.position;if(K==="fixed"||K==="sticky"){B.push({element:y,opacity:M}),T?.pinned.push(y);return}let C=()=>{let D=/flex|grid/.test(ae),P=[];if(I.contentVisibility==="hidden")return;let Fe=y instanceof HTMLDetailsElement&&!y.open?y.querySelector(":scope > summary"):void 0;for(let ne of y.childNodes){if(Fe!==void 0&&ne!==Fe)continue;if(!(ne instanceof Element)){P.push({node:ne,childStyle:null,layer:1,z:0});continue}let se=getComputedStyle(ne),re,ze=se.position;if(ze!=="fixed"&&ze!=="sticky"&&se.display!=="contents"&&(re=ne.getBoundingClientRect(),Mr(re)||!A(re)))continue;let[Le,dt]=Zr(se,D);P.push({node:ne,childStyle:se,layer:Le,z:dt,rect:re})}P.sort((ne,se)=>ne.layer-se.layer||ne.z-se.z);for(let{node:ne,childStyle:se,rect:re}of P)se?ce(ne,fe,!1,se,re):ne.nodeType===Node.TEXT_NODE&&(a.globalAlpha=fe,qr(a,ne,I,p,b,W,A,te))};if(ae==="contents"){C();return}let le=we??y.getBoundingClientRect();if(Mr(le)||!A(le))return;if(T){if(ie)T.touched=!0;else if(!T.loose){let D=y.style;T.loose=I.animationName!=="none"||I.backgroundImage!=="none"&&I.backgroundAttachment.includes("fixed")||!!D&&!!(D.transform||D.translate||D.rotate||D.scale)}}let _={x:le.left-p,y:le.top-b,w:le.width,h:le.height},me=Kr(I.clipPath,_);me&&(a.save(),a.clip(me));try{let D=Jr(I,_);D?Qr(a,_,D,()=>Z(y,I,le,_,fe,C,ae==="inline")):Z(y,I,le,_,fe,C,ae==="inline")}finally{me&&a.restore()}},pe=(y,M,ie)=>{let I=y.backgroundClip!=="text",we=I?y.backgroundColor:"";if(I&&Ta(we)&&(a.beginPath(),a.roundRect(M.x,M.y,M.w,M.h,ie()),a.fillStyle=we,a.fill()),I&&y.backgroundImage!=="none"){let ae={...M};d&&(ae.x=Math.max(M.x,d.left-p),ae.y=Math.max(M.y,d.top-b),ae.w=Math.min(M.x+M.w,d.right-p)-ae.x,ae.h=Math.min(M.y+M.h,d.bottom-b)-ae.y);let fe=y.backgroundAttachment.includes("fixed")?{x:-p,y:-b,w:innerWidth,h:innerHeight}:M;a.save(),a.beginPath(),a.roundRect(M.x,M.y,M.w,M.h,ie()),a.clip(),Yr(a,y,fe,ae,x),a.restore()}if(y.borderWidth!=="0px"){let ae=eo.map(P=>({width:parseFloat(y[`border${P}Width`])||0,line:y[`border${P}Style`],color:y[`border${P}Color`]})),[fe,K,C,le]=ae.map(P=>P.width),_=ae.every(P=>P.width===fe&&P.line===ae[0].line&&P.color===ae[0].color),me=[[M.x,M.y],[M.x+M.w,M.y],[M.x+M.w,M.y+M.h],[M.x,M.y+M.h]],D=[[M.x+le,M.y+fe],[M.x+M.w-K,M.y+fe],[M.x+M.w-K,M.y+M.h-C],[M.x+le,M.y+M.h-C]];ae.forEach(({width:P,line:Fe,color:ne},se)=>{if(!(!(P>0)||Fe==="none"||!Ta(ne)||_&&se>0)){if(a.save(),a.beginPath(),_)a.roundRect(M.x+P/2,M.y+P/2,M.w-P,M.h-P,Wr(ie(),P/2));else{let[re,ze,Le,dt]=[me[se],me[(se+1)%4],D[(se+1)%4],D[se]];ur(ie())&&(a.roundRect(M.x,M.y,M.w,M.h,ie()),a.clip(),a.beginPath());for(let[Ae,fa]of[ua(re,dt),ua(ze,Le),ua(Le,ze),ua(dt,re)])a.lineTo(Ae,fa);a.clip(),a.beginPath();let ut=[(re[0]+dt[0])/2,(re[1]+dt[1])/2],Lt=[(ze[0]+Le[0])/2,(ze[1]+Le[1])/2];a.moveTo(...ua(ut,Lt)),a.lineTo(...ua(Lt,ut))}a.lineWidth=P,a.strokeStyle=ne,a.setLineDash(Fe==="dashed"?[4,3]:[]),a.stroke(),a.restore()}})}},Z=(y,M,ie,I,we,ae,fe)=>{let K,C=()=>K??=dr(M,ie.width,ie.height),le=/blur\(([\d.]+)px\)/.exec(M.backdropFilter);le&&jr(a,I,C(),Number(le[1])),a.globalAlpha=we;let _=fe?y.getClientRects():void 0;if(_&&_.length>1){let D=(M.boxDecorationBreak||M.getPropertyValue("-webkit-box-decoration-break"))==="clone",P=M.direction==="rtl",Fe=0;for(let se of _)Fe+=se.width;let ne=0;for(let se of _){let re={x:se.left-p,y:se.top-b,w:se.width,h:se.height};a.save(),a.beginPath(),a.rect(re.x,re.y,re.w,re.h),a.clip(),D||(re.x-=P?Fe-ne-se.width:ne,re.w=Fe),ne+=se.width;let ze;pe(M,re,()=>ze??=dr(M,re.w,re.h)),a.restore()}}else pe(M,I,C);if(y instanceof SVGSVGElement){Hr(a,y,M.color,I,x,L);return}if(y instanceof HTMLCanvasElement){y.width&&y.height&&da(y)&&a.drawImage(y,I.x,I.y,I.w,I.h);return}if(y instanceof HTMLImageElement){let D=y.currentSrc||y.src;if(!D)return;let P=y.complete&&y.naturalWidth&&da(y,D)?y:fr(D);ar(P,x)&&da(P,D)&&mr(a,P,P.naturalWidth,P.naturalHeight,I,C(),M);return}if(y instanceof HTMLVideoElement){y.readyState>=2&&y.videoWidth&&da(y,y.currentSrc)&&mr(a,y,y.videoWidth,y.videoHeight,I,C(),M);return}let me=y!==e&&M.overflow!=="visible"&&y!==document.body&&y!==document.documentElement;me&&(a.save(),a.beginPath(),a.roundRect(I.x,I.y,I.w,I.h,C()),a.clip()),ae(),me&&a.restore()};ce(e,1);for(let y=0;y<B.length;y++){if(g){let M=B[y].element.getBoundingClientRect();if(!(M.right>g.left&&M.left<g.right&&M.bottom>g.top&&M.top<g.bottom))continue}ce(B[y].element,B[y].opacity,!0)}a.globalAlpha=1}function ao(a,e,s,c,d){Sr(a,e,{...d,origin:s,region:{left:s.left-c,top:s.top-c,right:s.left+s.width+c,bottom:s.top+s.height+c}})}function ht(a,e,{omega:s,zeta:c},d){let g=a.x-e;if(c>.9995){let L=a.v+s*g,T=Math.exp(-s*d);a.x=e+(g+L*d)*T,a.v=(a.v-s*L*d)*T}else{let L=s*Math.sqrt(1-c*c),T=(a.v+c*s*g)/L,p=Math.exp(-c*s*d),b=Math.cos(L*d),B=Math.sin(L*d),A=(g*b+T*B)*p;a.x=e+A,a.v=p*L*(T*b-g*B)-c*s*A}let k=Math.max(1,Math.abs(e)),x=Math.abs(a.x-e)<5e-4*k&&Math.abs(a.v)<.005*k;return x&&(a.x=e,a.v=0),!x}var ka={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},Q={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},ir={...ka,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},ro={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},Tr={...ka,stack:3.5,hold:.5},bo={...ir,stack:Tr.stack,hold:Tr.hold},$e={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},vt={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},be={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},yt={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function kr(a){return yt.on?Math.min(Math.max(yt.reach*a,yt.reachMin),Math.max(yt.reachMin,yt.reachMax)):0}var Mt={wait:.117,lead:.05,stagger:.02,from:.5,seed:.35,grown:.55,grownStep:.05,overshoot:.06,softness:.26},lr=new WeakSet;function Er(a,e,s=.55){return e>0?Math.sign(a)*e*(1-1/(Math.abs(a)*s/e+1)):0}var We=(a,e,s)=>a+(e-a)*s,$=(a,e=0,s=1)=>Math.max(e,Math.min(s,a)),St=(a,e,s)=>{let c=$((s-a)/(e-a));return c*c*(3-2*c)},ca=(a,e,s)=>[We(a[0],e[0],s),We(a[1],e[1],s),We(a[2],e[2],s)],oo=a=>`rgb(${Math.round(a[0]*255)} ${Math.round(a[1]*255)} ${Math.round(a[2]*255)})`,io=a=>!!a&&a!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(a)&&!/\/\s*0\)$/.test(a);function lo(a){for(let e=a;e;e=e.parentElement){let s=getComputedStyle(e).backgroundColor;if(io(s))return s}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var Ea=120,Rr=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],no=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,so=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,ho=`#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir, uRoom;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
// The body's four corners, where they differ (GlassLens.corners): top left, top right, bottom
// right, bottom left. uCorners is their radius, uFieldCorners the radius the bend follows at each
// (as uRadius and uFieldRadius, which all four equal on every other glass).
uniform vec4 uCorners, uFieldCorners;
uniform vec3 uDrop;
// More droplets (GlassLens.droplets), four at most: centre, radius, bridge softness.
uniform vec4 uDrops[4];
uniform float uDropCount;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uBorderWidth, uBorderAlpha;
// An outline (GlassLens.outline): its colour and opacity, and its width.
uniform vec4 uOutline;
uniform float uOutlineWidth;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
uniform vec2 uRadial;
uniform vec4 uBezel;
uniform float uBezelShine;
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec4 uBlobLine;
uniform vec4 uBlobLook;
// The frost of large glass, worked out beforehand at a fraction of the size (FROST_PASS in the
// engine). uFrostPass.x: 0 = no such picture, the frost is worked out here as ever; 1 = this draw
// is that picture; 2 = this draw reads it. Then how many pixels one of its texels covers each
// way, and 1 / (that x the picture's size), to find a pixel in it.
uniform sampler2D uFrostPic;
uniform vec4 uFrostPass;
// How many halvings smaller the picture of the page was painted (BACK_SKIP in the engine): its
// mip levels are read that many lower.
uniform float uBackSkip;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
uniform vec2 uUnder;
// The glass this one melts into (COHESION), up to four, in this glass's design units. uNear: centre
// (from the lens centre) and half size. uNearShape: corner radius, the radius its bend follows (as
// uFieldRadius), the bridge's softness, bevel. What the two share across the bridge: uNearTint
// (tint colour and how much of it covers clear glass, or the colour of tinted glass), uNearLine
// (rim line colour and opacity), uNearLook (bend, 1 = clear, rim line width, cursor light angle),
// uNearShade (shadow, its softness and offset, its design unit in this glass's), uNearMirror (as
// uMirror.z, uReach and uSoft, and how much it mirrors, × this glass's) and the light of a press,
// uNearGlow and uNearLight (as uGlow and uLight).
// uNearPair: 1 = that glass's canvas lies over this one's; how joined the two are (0 = apart, 1 =
// the bridge between them has some body: the light of a press on either fills both).
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
// How far the light of a press runs into the glass it reaches before it has faded (× its half height).
uniform float uNearFade;
out vec4 outColor;

// design units -> texture uv (textures are uploaded flipped: top row at v = 1)
vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// What surrounds the glass (GlassLens.reflection), at a point of the canvas in design units and
// blurred over spread. Where the picture is empty, or there is none, it is the surface colour.
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// Frosted glass: the backdrop under a gaussian blur of deviation sigma (design units),
// gathered from 32 taps on a golden-angle spiral out to 2.5 deviations. Each tap reads a
// mip about as wide as the gap between taps, so the frost stays smooth while the backdrop moves.
vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}
// The sharp bend: the backdrop at p pushed by bend, its colours split slightly.
vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b);
}
float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
// The body: a rounded box with a radius of its own in each corner. (The four distances agree
// where the quadrants meet: away from a corner, a rounded box does not depend on its radius.)
float bodyRect(vec2 p, vec4 r) {
  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
// The glass shape: a pill body, smoothly unioned with a separating droplet.
float bodyShape(vec2 p) {
  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);
  if (uDrop.y > 0.0) {
    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
    float k = max(uDrop.z, 1e-3);
    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
    body = mix(d, body, h) - k * h * (1.0 - h);
  }
  // A row of droplets: each melts into the body and the droplets before it, so they leave as a chain.
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uDropCount) break;
    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));
  }
  return body;
}
// ...and with the optional second box (uBlobShape.y = its bridge softness, 0 = none).
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    // A peaked falloff: as the softness drops, the bridge thins into a thread before it breaks.
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  // On a small body the bridge belongs to the side that faces the second box: towards the far
  // edge the softness fades out (uBlobFade: how much, and how far in), or it raises a ridge there.
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
// The glass's own shape: the body, its droplet and its blob.
float selfShape(vec2 p) {
  float s = bodyShape(p);
  if (uBlobShape.y <= 0.0) return s;
  return melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), s, blobSoft(p));
}
// A glass this one melts into (COHESION): a rounded box.
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
// The shape: its own, melted into every glass within reach.
float shape(vec2 p) {
  float s = selfShape(p);
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
  return s;
}
// What casts the drop shadow: the body alone once a blob has a glass of its own.
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
// The body with corners at least as round as the bend is deep (see uBand in main).
float field(vec2 p) {
  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);
  if (uBlobShape.y > 0.0) f = melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), f, blobSoft(p));
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
  return f;
}
// The reference darkens linear colour; on sRGB values the same factor is k^(1/2.2).
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
// Radial bend (the SVG card's): towards the centre, strongest at the rim, fading over the
// half size. uRadial is the full bend per axis (design units); uEdgeBand / 0.35 = bendDepth.
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
// d = shape(q): the caller has it already.
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
// Frost after the bend: every tap is bent on its own, and taps outside the glass are left
// out (the SVG filter saw nothing beyond the card), so the rim keeps its colour.
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    // One shape per tap: it masks the tap and bends it.
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}
// How much of the frost this deep in the glass is read from the picture (0 = worked out here).
// Within four of the picture's texels of the rim it is worked out in full: it changes too fast
// there for a smaller picture. The picture fades in over the inner half of that band.
float frostDeep(float d) {
  if (uFrostPass.x < 1.5) return 0.0;
  float band = 4.0 * uFrostPass.y * uDevicePx;
  return 1.0 - smoothstep(-band, -0.5 * band, d);
}
vec3 frostPicture() {
  return texture(uFrostPic, gl_FragCoord.xy * uFrostPass.zw).rgb;
}

void main() {
  // The frost's own pass draws one texel for every uFrostPass.y pixels each way, and a little
  // past the rim, so that a pixel on the rim finds its neighbours in the picture.
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = pre ? gl_FragCoord.xy * uFrostPass.y : gl_FragCoord.xy;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);

  // Melted into other glass (COHESION), both canvases draw one body: each its own side of the line
  // where the two glasses are as near (side: how much nearer the nearest neighbour is here). What
  // the look depends on is shared across the bridge: a neighbour takes r / (1 + Σ r) of it, none
  // deep in this glass, half on that line, all of it deep in its own glass. Both canvases work out
  // the same values on the line, so it does not show. Without neighbours, each is this glass's own.
  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec2 lightDir = uLightDir;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;
  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec2 sumDir = uLightDir;
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      // How far this point has gone over to the neighbour: 0 to 1 across the bridge's softness.
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      // The light of a press on either glass: shared like the rest while they are apart, and all of
      // it everywhere once they are joined, so it runs on through the whole body.
      // ...fading as it goes deeper into this glass from the line between them, as a reflection would.
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    // Lengths built into the look (in design units) follow the shared design unit.
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  // Drop shadow: tight + ambient, kept near the glass, faded before the canvas edge.
  float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
  // (uShadowFlush: the shadow is whole from the edge on, with no lighter band between it and the glass.)
  float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);
  float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
  float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
  // (uRoom: what the canvas keeps at its sides and top for the glass alone. The shadow ends before it.)
  float border = min(min(px.x - uRoom.x, px.y - uRoom.y), min(uSize.x - px.x - uRoom.x, uSize.y - px.y));
  float sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
  // One glass over the other, the upper one's shadow falls across the line between the two, onto
  // the lower one's side, and the shared place (ny) there says "above my middle: no shadow": the
  // shadow would stop at the line. So stacked glasses each cast their own shadow whole, on both
  // sides of the line, as two that have not melted do (see share below). stacked: 0 for glasses
  // side by side, where nothing of this is done, to 1 for one right over the other.
  float stacked = 0.0;
  if (uNearCount > 0.0) {
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      vec4 n = uNear[i];
      float gapX = abs(n.x - uBodyX) - uHalf.x - n.z;
      float gapY = abs(n.y) - uHalf.y - n.w;
      stacked = max(stacked, smoothstep(0.0, 1.0, (gapY - gapX) / max(min(uHalf.y, n.w), 1e-3)));
    }
    if (stacked > 0.0) {
      bool alone = uBlobShape.y > 0.0 && uBlobLine.z > 0.5;
      vec2 nearAt = local - vec2(0.0, uShadowOffset);
      vec2 farAt = local - vec2(0.0, uShadowOffset * 1.6);
      float ownNear = 1.0 - smoothstep(-6.0, uShadowSoft, alone ? bodyShape(nearAt) : selfShape(nearAt));
      float ownFar = 1.0 - smoothstep(-10.0, uShadowSoft * 1.5, alone ? bodyShape(farAt) : selfShape(farAt));
      float ownFade = smoothstep(-0.1, 0.9, local.y / uHalf.y) * 0.92 + 0.08;
      float ownOutside = mix(smoothstep(-4.0, 14.0, mine), 1.0, uShadowFlush);
      float own = clamp((ownNear + ownFar) * uShadow * ownFade * ownOutside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
      sh = mix(sh, own, stacked);
    }
  }
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));

  // Glow (see below): its strength here. It stays inside the glass unless a halo is asked for
  // (uGlowHalo: 1 = around the body, 2 = around the blob; and how much).
  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      // Past that edge it brightens the page the same way: the page's own colour at its
      // brightest, laid over just thick enough to lift the surface colour to L^(1 / (1 + halo)).
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  // Outside the glass the shadow (and the halo) is the whole pixel: about half of every canvas
  // stops here, before the bevel, the bend and the light are worked out.
  float aa = max(fwidth(dist), 1e-4);
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  // Past the line, the neighbour's own canvas draws the body: here only this glass's share of the
  // shadow the two cast together. Along the line the two canvases cross-fade over a few px: the
  // one beneath draws its glass a little past the line, and the one above fades in over it, so
  // what little the two pictures differ by (each blurs its own picture of the page) does not show
  // as a line. cover: how much of the glass this canvas draws here.
  float cover = 1.0;
  if (uNearCount > 0.0) {
    // (Stacked, each casts its own shadow on both sides: see stacked above.)
    outsideCol *= stacked > 0.0 ? mix(share, 1.0, stacked) : share;
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
    if (cover <= 0.0 && !pre) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0 && !pre) {
    outColor = outsideCol;
    return;
  }

  // The lighting belongs to the body. A melted blob takes none of it (no reflection, inner
  // shading, rim light or caustic): its face stays flat, and the light fades out where it begins.
  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));
  // A blob with a glass of its own: its tint, frost and bend take over where the light leaves.
  float own = (1.0 - lit) * uBlobLine.z;
  float frostCover = mix(uFrost, uBlobMat.x, own);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  // Surface normal from the bevel height field.
  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  vec3 glass;
  if (uTextured > 0.5 && uBezel.x > 0.0) {
    // Bezel bend (Glisse's optics, MIT). uBezel: the bevel's width, the pull at the very edge
    // (design units), the zoom, and how far apart the colours are read along the pull.
    // The way in from the rim turns smoothly round each corner: that of a shape whose corners
    // are at least as round as the bevel is wide (the field; see uFieldRadius).
    float fd = field(local);
    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
    float x = clamp(-dist / uBezel.x, 0.0, 1.0);
    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));
    vec2 middle = uCenter + vec2(uBodyX, 0.0);
    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;
    vec2 spread = way * pull * uBezel.w;
    // (Read apart by under a fifth of a device px, the colours are one reading.)
    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted: each colour gathers its own patch, where the weight of its readings lies.
      // (Deep in large glass it is read from the frost's own picture, as on every other bend.)
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) {
        vec3 here = split
          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)
          : frosted(base, frostBlur);
        frost = mix(here, frost, deep);
      }
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = frost;
    } else if (split) {
      // Seven readings along the bend: red weighted to the far end, blue to the near, green
      // between, each as soft as the readings are apart, so the colours run into each other.
      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);
      vec3 a = backdrop(toUv(base + spread), wide);
      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);
      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);
      vec3 d = backdrop(toUv(base), wide);
      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);
      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);
      vec3 k = backdrop(toUv(base - spread), wide);
      glass = vec3(
        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,
        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);
    } else {
      glass = backdrop(toUv(base), 0.0);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    // Radial bend, then frost: the old SVG card's rim.
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    // Refraction: magnify the middle, bend inwards at the rim, split colours slightly.
    // A lens with square corners (uBand > 0) bends deeper than its corner radius. The
    // bend then follows a shape whose corners are at least that round: on the real
    // shape its direction would break along the diagonals. Mask and light keep the real shape.
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);
    float split = uDisp * 0.35 * (1.0 - own);
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted (inside the glass only: outside, nothing of it shows). The frost hides the
      // colour split, so one bent point is enough; uFrostMix lets the sharp bend show through.
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    // Vibrancy: what shows through, more (or less) saturated; a blob's own glass has its own.
    float vivid = mix(uSaturation, uBlobLook.w, own);
    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);
  } else {
    // Tinted glass: its own colour in the middle, thinning towards the rim.
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  // (The frost's own pass ends here: where there is no frost, its picture is empty.)
  if (pre) {
    outColor = vec4(0.0);
    return;
  }

  // Top reflection.
  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  // Frosted resting state: a still lens is the flat highlight colour.
  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));
  // Melted into a neighbour (COHESION), the glass turns into that one's tint or colour across the
  // bridge. Clear glass beside tinted turns all the way by the line, for the tinted side cannot
  // draw what lies behind: that one keeps its own look, and the clear side meets it there.
  float mirrorShare = 1.0;
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    // What it mirrors is shared the same way: towards tinted glass, which mirrors nothing, it fades
    // out. Each canvas mirrors its own picture of the surroundings, so the mirror fades out across
    // the bridge too, to nothing on the line: the middle of one body mirrors nothing anyway.
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }

  // Inner shading: just inside the rim, a wide band on the left, a deep ring.
  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float inner = uInner * lit;
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * inner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);

  // Rim light + fresnel; leans a little towards the cursor when there is one.
  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.4;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);
  // What this point of the glass mirrors. The bevel is a curved mirror: its very edge looks far
  // out, the way the rim faces there, and the look shortens with depth, down to nothing at the
  // band's inner end (uMirror.z). So a neighbour's picture is squeezed into the rim, deepest
  // where it is nearest and thinner as the rim turns away from it: a crescent on a round glass,
  // on a pill a band that tapers round the ends. Each point gathers a soft patch of the
  // surroundings (uSoft wide) at three places along its look, so the picture has no hard edge.
  // What the glass lies on is gathered the same way on the rim's inner side, as far in as the
  // look goes out (no further than the glass's shorter half): the mirror shows what differs from
  // that, so a picture the glass lies on is not taken for a neighbour. It counts once it differs
  // from the page's surface by more than a neighbour's colour can reach in through those soft
  // patches (uUnder: from where, and where in full): on a plain page it is the surface itself.
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;
  float inside = min(uHalf.x, uHalf.y);
  vec3 seen = vec3(0.0);
  vec3 under = mirrors ? vec3(0.0) : uSurface;
  for (int i = 0; i < 3; i++) {
    float ahead = look * (0.4 + 0.3 * float(i));
    vec2 at = rimAt + dir * ahead;
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
    if (mirrors) {
      vec2 below = rimAt - dir * min(ahead, inside);
      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];
    }
  }
  vec3 lies = abs(under - uSurface);
  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));
  // The light is white where it lands; the far side and the bottom are lit by what bounces back
  // from the surroundings, and take their colour (white from anything dark or grey).
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  // Reflection: the rim mirrors what differs from what the glass lies on (the page's surface, or
  // the picture under it). A neighbour of another colour shows on the rim that faces it; a darker
  // one dims it a little. What lies under the glass itself shows through it and is mirrored
  // nowhere: the tint covers the glass to its edge.
  // (uMirror: on the line, in the band inside it, that band's depth, the dimming. uSeen.w: the gain.)
  // much: how far what is seen differs from what is under; hue: that difference at full strength.
  vec3 differs = (seen - under) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  // On the rim it is the rim light's own line, no thicker; the band begins inside that line.
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  // What it lacks of the colour under the glass is taken out of the glass; then the glass is
  // lifted towards the neighbour's colour: dark glass mirrors it on any page.
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  // Glow: light let in at one point, fading smoothly with distance. It brightens whatever glass
  // is near, evenly from the middle to the rim, a melted blob included (the halo is above),
  // unless the light is kept to the body (uGlowBlob: how much of it the blob takes).
  // Melted, the light of a press on a neighbour runs on into this side of the bridge.
  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  // Pointer light (LIGHT): white laid over the glass, strongest where the press landed and falling
  // off evenly to nothing at its radius. (uLight: its centre, its radius, how white.)
  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  // Caustic: warm light gathering inside the bottom edge.
  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  // Bordered body (outline buttons): a flat line just inside the edge.
  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  // An outline on the very edge, over that line: what is left of the line shows just inside it.
  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);
  // The light on a bezel's rim (Glisse's, as iOS draws it): a line brightest at the very edge
  // and gone 1.22px in, slightly bowed. A light from the upper left lights the left side and the
  // top, its echo the right side and the bottom; it fades out over the corners between and is a
  // little wider on the two it faces.
  if (uBezelShine > 0.0) {
    float toLight = abs(dir.x + dir.y);
    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));
    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));
  }
  // ...and the line of a blob with its own glass, in its own shade.
  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
  // Front layer (selected labels) sits on the frosted pill and fades as the lens clears.
  vec4 fg = texture(uFront, gl_FragCoord.xy / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
}
`;function uo(){let a=document.createElement("canvas"),e=a.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!e)return null;let s=(t,r)=>{let l=e.createShader(t);return l?(e.shaderSource(l,r),e.compileShader(l),l):null},c=s(e.VERTEX_SHADER,no),d=s(e.FRAGMENT_SHADER,ho),g=e.createProgram();if(!c||!d||!g)return null;if(e.attachShader(g,c),e.attachShader(g,d),e.linkProgram(g),!e.getProgramParameter(g,e.LINK_STATUS)){for(let t of[c,d])e.getShaderParameter(t,e.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",e.getShaderInfoLog(t));return null}e.useProgram(g),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let k=e.getAttribLocation(g,"a");e.enableVertexAttribArray(k),e.vertexAttribPointer(k,2,e.FLOAT,!1,0,0);let x=()=>{let t=document.createElement("canvas");return{canvas:t,ctx:t.getContext("2d")}},L=t=>{e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,t?e.LINEAR_MIPMAP_LINEAR:e.LINEAR)},T=t=>{let r=e.createTexture();return e.bindTexture(e.TEXTURE_2D,r),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),L(t),t&&e.generateMipmap(e.TEXTURE_2D),r},p=x(),b=(t,r,l,n)=>t.tex&&t.w===r&&t.h===l?(e.bindTexture(e.TEXTURE_2D,t.tex),!1):(t.tex&&e.deleteTexture(t.tex),t.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,t.tex),L(n),e.texStorage2D(e.TEXTURE_2D,n?Math.floor(Math.log2(Math.max(r,l)))+1:1,e.RGBA8,r,l),t.w=r,t.h=l,!0),B=(t,r,l,n)=>{let u=r.width,i=r.height;if(b(t,u,i,l)&&(n=null),n&&p.ctx){let o=Math.min(u,Math.max(p.canvas.width,n.w)),v=Math.min(i,Math.max(p.canvas.height,n.h));(p.canvas.width!==o||p.canvas.height!==v)&&(p.canvas.width=o,p.canvas.height=v),n={x:Math.min(n.x,u-o),y:Math.min(n.y,i-v),w:o,h:v};let E=p.ctx;E.globalCompositeOperation="copy",E.imageSmoothingEnabled=!1,E.drawImage(r,n.x,n.y,n.w,n.h,0,0,n.w,n.h),e.texSubImage2D(e.TEXTURE_2D,0,n.x,i-n.y-n.h,e.RGBA,e.UNSIGNED_BYTE,p.canvas)}else n=null,e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,r);return l&&e.generateMipmap(e.TEXTURE_2D),n??null},A=x(),W=x();if(!A.ctx||!W.ctx)return null;let te=12,ce=new Map,pe=0,Z=(t,r)=>{let l=x();return l.canvas.width=t,l.canvas.height=r,l},y=(t,r,l,n)=>{let u=`${t}x${r}|${l}x${n}`,i=ce.get(u);if(!i){if(ce.size>=te){let o="",v=1/0;for(let[N,R]of ce)R.used<v&&([o,v]=[N,R.used]);let E=ce.get(o);for(let N of E?[E.back,E.front]:[])N&&(N.canvas.width=N.canvas.height=0);ce.delete(o)}ce.set(u,i={back:Z(t,r),front:null,used:0})}return l&&!i.front&&(i.front=Z(l,n)),i.used=++pe,i},M={most:2},ie=(t,r)=>{let l=t.refraction;if(!l||t.blob?.material||$(l.blurMix??1)<1)return 0;let n=Math.max(0,l.blur??0)*Math.min(1,Math.max(.05,t.tune?.frostEdge??1))*r;return n>0?$(Math.floor(Math.log2(n*.8)-.5),0,M.most):0},I=new Map,we=x();if(!we.ctx)return null;let ae=[],fe=new Map,K=.5,C=new Set,le=.25,_=2,me=document.createElement("canvas"),D=me.getContext("2d",{willReadFrequently:!0}),P=t=>{if(!D)return null;let r=Math.max(1,Math.round(t.width*le)),l=Math.max(1,Math.round(t.height*le));return(me.width<r||me.height<l)&&(me.width=Math.max(me.width,r),me.height=Math.max(me.height,l)),D.globalCompositeOperation="copy",D.imageSmoothingQuality="high",D.drawImage(t,0,0,t.width,t.height,0,0,r,l),D.getImageData(0,0,r,l).data},Fe=(t,r)=>{if(t.length!==r.length)return!0;for(let l=0;l<t.length;l++)if(Math.abs(t[l]-r[l])>_)return!0;return!1},ne,se=()=>{if(ne!==void 0)return ne;ne=null;let t=s(e.FRAGMENT_SHADER,so),r=e.createProgram(),l=e.createFramebuffer();return!t||!r||!l||(e.attachShader(r,c),e.attachShader(r,t),e.bindAttribLocation(r,k,"a"),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))?null:(e.useProgram(r),e.uniform1i(e.getUniformLocation(r,"uWas"),4),e.uniform1i(e.getUniformLocation(r,"uNext"),5),e.useProgram(g),ne={program:r,at:e.getUniformLocation(r,"uMix"),fbo:l,sure:!1})},re=t=>{[t.pic,t.next]=[t.next,t.pic],t.since=0},ze=(t,r,l,n)=>{let u=se();if(!u)return re(t);if(e.activeTexture(e.TEXTURE4),e.bindTexture(e.TEXTURE_2D,t.was.tex),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_2D,t.next.tex),e.activeTexture(e.TEXTURE2),b(t.pic,t.w,t.h,!0),e.bindFramebuffer(e.FRAMEBUFFER,u.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t.pic.tex,0),!u.sure&&(u.sure=!0,e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE))return e.bindFramebuffer(e.FRAMEBUFFER,null),ne=null,re(t);e.viewport(0,0,t.w,t.h),e.useProgram(u.program),e.uniform4f(u.at,t.dx,t.dy,r,0),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.useProgram(g),e.viewport(0,0,l,n),e.generateMipmap(e.TEXTURE_2D)},Le=400,dt=2e3,ut=!1,Lt=!1,Ae={back:T(!0),front:T(!1)};e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,Ae.front),e.activeTexture(e.TEXTURE0);let fa=120,At={reach:48,after:600};e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.uniform1i(e.getUniformLocation(g,"uBack"),0),e.uniform1i(e.getUniformLocation(g,"uFront"),1),e.uniform1i(e.getUniformLocation(g,"uAround"),2);let Tt={area:15e4,sigma:5,texel:2.5,most:3};e.uniform1i(e.getUniformLocation(g,"uFrostPic"),3);let kt=e.getUniformLocation(g,"uFrostPass"),Ot=0,f={tex:null,fbo:null,w:0,h:0,broken:!1},ea=(t,r)=>{if(f.broken)return!1;if(f.tex&&f.w>=t&&f.h>=r)return!0;let l=Math.max(f.w,t),n=Math.max(f.h,r);return f.tex&&e.deleteTexture(f.tex),f.tex=e.createTexture(),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,f.tex),L(!1),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,l,n),f.fbo??=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,f.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,f.tex,0),f.broken=e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE,e.bindFramebuffer(e.FRAMEBUFFER,null),f.w=l,f.h=n,!f.broken},et=new Map,Et=t=>(et.has(t)||et.set(t,e.getUniformLocation(g,t)),et.get(t)??null),tt=[],qe=[],ue=[],w=(t,r,l,n,u)=>{qe.push(t),ue.push(l===void 0?1:n===void 0?2:u===void 0?3:4),tt.push(r,l??0,n??0,u??0)},Ha=new Map,Ba=()=>{for(let t=0;t<qe.length;t++){let r=t*4,l=tt[r],n=tt[r+1],u=tt[r+2],i=tt[r+3],o=Ha.get(qe[t]);if(o&&o[0]===l&&o[1]===n&&o[2]===u&&o[3]===i)continue;o?[o[0],o[1],o[2],o[3]]=[l,n,u,i]:Ha.set(qe[t],o=[l,n,u,i]);let v=Et(qe[t]);ue[t]===1?e.uniform1f(v,l):ue[t]===2?e.uniform2f(v,l,n):ue[t]===3?e.uniform3f(v,l,n,u):e.uniform4f(v,l,n,u,i)}},ta=new WeakMap,_e=new Set,ma=window.matchMedia("(prefers-reduced-motion: reduce)"),$t=!1,Pt=document.createElement("canvas");Pt.width=Pt.height=1;let ct=Pt.getContext("2d",{willReadFrequently:!0}),aa=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,Rt=new Map,Ga=t=>{if(!ct)return[1,1,1,1];let r=aa.test(t)&&!/currentcolor/i.test(t),l=r?Rt.get(t):void 0;if(l)return[l[0],l[1],l[2],l[3]];let n=document.createElement("span");n.style.color=t,document.body.appendChild(n);let u=getComputedStyle(n).color;n.remove(),ct.clearRect(0,0,1,1),ct.fillStyle=u,ct.fillRect(0,0,1,1);let[i,o,v,E]=ct.getImageData(0,0,1,1).data;return r&&(Rt.size>400&&Rt.clear(),Rt.set(t,[i/255,o/255,v/255,E/255])),[i/255,o/255,v/255,E/255]},he={x:0,y:0,active:!1,moved:!1,mix:0},ge={x:0,y:0,over:null,id:-1},at=new Map,ga=!1,He=t=>t.canvas.parentElement,Ca=t=>!!t.blob&&Math.abs(ge.x-(t.sx-t.bodyX+t.blob.x))<=t.blob.hx&&Math.abs(ge.y-(t.sy+t.blob.y))<=t.blob.hy,pa=(t,r)=>{if((Math.abs(ge.x-r.sx)>r.hx||Math.abs(ge.y-r.sy)>r.hy)&&!Ca(r))return!1;if(r.free)return!0;let l=He(t);return!!l&&ge.over instanceof Node&&l.contains(ge.over)&&!l.matches(':disabled, [data-disabled], [aria-disabled="true"]')},ve=t=>{let r=He(t);for(let[l,n]of at){let u=He(l);if(l!==t&&!n.free&&l.visible&&r&&u&&u!==r&&r.contains(u)&&pa(l,n))return!1}return!0},Ya=(t,r,l)=>{let n=at.get(t);if(!n)return!1;let u=n.press||n.key,i=$e.on&&u?$e.press:0;if(l){let o=n.glow.x!==i;return n.glow.x=i,n.glow.v=0,o}return ht(n.glow,i,u?{omega:2*Math.PI/Math.max($e.rise,.01),zeta:$(1-$e.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max($e.fade,.01),zeta:1},r)},je=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",ft=new Map,ra=(t,r=!1)=>{if(r)return{...ra(t),...ro};if(t<=0)return ka;if(t>=1)return ir;let l={...ka};for(let n of Object.keys(l))l[n]=We(ka[n],ir[n],t);return l},Bt=(t,r,l,n,u,i=!1,o=!1)=>{let v=He(t);if(!v)return null;let E=ft.get(t);E||ft.set(t,E={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let N=v.getBoundingClientRect();E.glow.x<.08&&(E.spread.x=E.spread.v=0),E.x=r===void 0?0:$(r-(N.left+N.width/2),-N.width/2,N.width/2),E.y=l===void 0?0:$(l-(N.top+N.height/2),-N.height/2,N.height/2),E.choice=!!n,E.halo=i,E.brief=o,E.height=(n??u??v).offsetHeight,E.small=n?0:1-St(2,2.4,(u??v).offsetWidth/Math.max(E.height,1));let R=ra(E.small,E.brief);return E.level=Math.min(Math.max(E.glow.x,0)+(n?R.select:1),R.stack),E.hold=R.hold,H(),E},qa=(t,r,l)=>{let n=ft.get(t);if(!n)return!1;if(l){let N=n.glow.x!==0;return n.glow.x=n.glow.v=n.spread.x=n.spread.v=n.hold=0,N}let u=n.by!==-1||n.key||n.hold>0,i=n.hold>0;n.hold=Math.max(0,n.hold-r);let o=ra(n.small,n.brief),v=ht(n.glow,u?n.level:0,{omega:u?o.riseSpeed:o.fadeSpeed,zeta:1},r),E=ht(n.spread,u||n.glow.x>.004?1:0,{omega:o.spreadSpeed,zeta:1},r);return i||v||E&&n.glow.x>.004},Fa=t=>{let r=ft.get(t);if(!r||r.glow.x<=.004)return;let l=ra(r.small,r.brief),n=Math.max(.5,t.grow??1),u=$(r.spread.x),i=r.choice?l.selectReach+l.selectSpread*u:l.reach+l.spread*u;return{x:r.x/n,y:r.y/n,r:r.height*i,amount:Math.max(0,r.glow.x)*l.amount,blob:1,halo:r.halo?{around:"body",amount:l.halo}:void 0}},Te=new Map,La=t=>{let r=Te.get(t);return r||Te.set(t,r={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),r},Aa=(t,r)=>{let l=t.getBoundingClientRect();return{x:l.left+l.width/2-r.x.x,y:l.top+l.height/2-r.y.x}},Pa=(t,r)=>{r.by=null,t.held=!1},ja=(t,r,l)=>{let n=Te.get(t);if(!n&&t.grow===void 0)return!1;let u=He(t);if(!u)return!1;let i=n??La(t);i.by&&(t.pull!==!0||!be.on)&&Pa(t,i);let o=1,v=1,E=!1;if(l)i.x.x=i.x.v=i.y.x=i.y.v=i.driftX=i.driftY=0;else if(i.by||i.x.x!==0||i.y.x!==0||i.x.v!==0||i.y.v!==0||i.driftX!==0||i.driftY!==0){let oe=Math.max(u.offsetWidth,1),de=Math.max(u.offsetHeight,1),O=Math.max(oe,de),Y=O<=be.smallUntil,V=0,G=0,U=i.by;if(U){let Me=Aa(u,i),nt=Y?U.nowX-U.x-(Me.x-U.cx):U.nowX-$(U.nowX,Me.x-oe/2,Me.x+oe/2),pt=Y?U.nowY-U.y-(Me.y-U.cy):U.nowY-$(U.nowY,Me.y-de/2,Me.y+de/2),Vt=Y?be.smallReach+be.smallReachPerPx*O:Math.min(be.reachMax,be.reach+be.reachPerPx*O);V=Er(nt,Vt,be.resistance),G=Er(pt,Vt,be.resistance),r>0&&(i.driftX+=((Me.x-U.lastX)/r-i.driftX)*Math.min(1,r*be.driftIn),i.driftY+=((Me.y-U.lastY)/r-i.driftY)*Math.min(1,r*be.driftIn)),U.lastX=Me.x,U.lastY=Me.y}else i.driftX=Math.abs(i.driftX)<1?0:i.driftX*Math.exp(-r*be.driftOut),i.driftY=Math.abs(i.driftY)<1?0:i.driftY*Math.exp(-r*be.driftOut);let ye=U?{omega:2*Math.PI/(be.follow+be.followPerPx*U.size),zeta:1}:{omega:2*Math.PI/be.release,zeta:1-be.releaseBounce},Re=ht(i.x,V,ye,r),j=ht(i.y,G,ye,r),Ie=Y?be.smallStretchMax:be.stretchMax,Be=(Me,nt,pt)=>Math.min(Ie,be.stretch*Math.abs(Me.x)/nt+be.stretchPerSpeed*Math.abs(Me.v)+be.stretchPerDrift*Math.abs(pt)),it=Be(i.x,oe,i.driftX),gt=Be(i.y,de,i.driftY);o=(1+it)/Math.sqrt(1+gt),v=(1+gt)/Math.sqrt(1+it),E=!!U||Re||j||i.driftX!==0||i.driftY!==0}let N=Math.abs(i.x.x)>.01||Math.abs(i.y.x)>.01,R=`${i.x.x.toFixed(3)}px`,z=`${i.y.x.toFixed(3)}px`,h=N?i.own?`calc(${i.own[0]} + ${R}) calc(${i.own[1]??"0px"} + ${z})`:`${R} ${z}`:"",F=t.grow??1,X=Math.abs(o-1)<1e-4&&Math.abs(v-1)<1e-4,S=X?F===1?"":F.toFixed(4):`${(F*o).toFixed(5)} ${(F*v).toFixed(5)}`;(h!==i.moved||S!==i.scaled)&&(E=!0),h!==i.moved&&(u.style.translate=i.moved=h),S!==i.scaled&&(u.style.scale=i.scaled=S);let q=t.pulled??(t.pulled={x:0,y:0,sx:1,sy:1});return q.x=N?i.x.x:0,q.y=N?i.y.x:0,q.sx=X?1:o,q.sy=X?1:v,E},J=t=>{let r=he.x-t.screenX,l=he.y-t.screenY,n=Math.hypot(r,l),u=t.cursorLight?he.mix:0;return{aim:u>0&&n>.5?Math.round(Math.atan2(l,r)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:u}},Je=(t,r)=>{let l=$e.on&&r.pointerLight!==!1?$(t.glow.x):0;if(l<=0)return null;let n=.2126*r.surface[0]+.7152*r.surface[1]+.0722*r.surface[2],u=t.onBlob&&t.blob?Math.max(t.blob.hx,t.blob.hy):Math.max(r.hx,r.hy),i=$($e.size*2*u,$e.sizeMin,Math.max($e.sizeMin,$e.sizeMax));return[t.x,t.y,i,l*$(We($e.strengthDark,$e.strength,St(.25,.6,n)))]},Ee=4,Pe=Array.from({length:Ee},(t,r)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(l=>`${l}[${r}]`)),Ve=Array.from({length:Ee},(t,r)=>`uNearPair[${r}]`),Ne=Pe[0].length*4+2,Qe=t=>t.refraction?t.strength*Math.max(0,t.tune?.mirror??1)*$((1-t.refraction.frost)/.4):0,oa=t=>{let r=t.reflection?$(t.reflection.height*Q.reach,Q.reachMin,Math.max(Q.reachMin,Q.reachMax)):0;return{deep:Math.max(.01,Q.depth)*Math.max(1,Math.min(t.hx,t.hy,r||1/0)),reach:Qe(t)>0&&t.reflection?r:0,soft:Math.max(0,Q.soft)*r}},Xe=new Map,Wt=new Set,_t=!1,Ge=(t,r)=>{let l=He(t);if(!l||!r||r.width<2||r.height<2)return null;let n=r.scale&&r.scale>0?r.scale:1,u=Math.max(0,Math.min(r.radius,r.hx-.5,r.hy-.5)),i=r.refraction?(r.band??0)*r.unit:0;return{v:t,m:r,host:l,g:n,sx:r.screenX,sy:r.screenY,x:r.screenX+r.bodyX*n,y:r.screenY,hx:Math.max(r.hx,.5*r.unit)*n,hy:Math.max(r.hy,.5*r.unit)*n,r:u*n,fr:Math.min(Math.max(u,i),Math.max(0,Math.min(r.hx,r.hy)-.5))*n,rest:Ea*r.unit*n,du:r.unit*n}},rt=t=>Number.parseInt(getComputedStyle(t).zIndex)||0,ia=(t,r,l,n,u)=>{let i=1/t.du,o=r.m,v=o.refraction,E=o.border?Math.max(0,o.borderWidth??1):0,N=o.border??o.color;u.push((r.x-t.sx)*i,(r.y-t.sy)*i,r.hx*i,r.hy*i),u.push(r.r*i,r.fr*i,Math.max(l*i,.001),Math.max(o.bevel,2)*r.du*i),u.push(o.color[0],o.color[1],o.color[2],v?$(v.frost):0),u.push(N[0],N[1],N[2],E>0?$(o.borderAlpha??1):0),u.push((v?.refract??0)*r.du*i,v?1:0,E*r.g*i,J(o).aim),u.push(o.shadow*o.strength,o.shadowSoftness*r.du*i,o.shadowOffset*r.du*i,r.du*i);let R=oa(o),z=Qe(t.m);u.push(R.deep*r.g*i,R.reach*r.g*i,R.soft*r.g*i,z>0?Qe(o)/z:0);let h=o.glow??Fa(r.v);h?u.push((r.sx+h.x*r.g-t.sx)*i,(r.sy+h.y*r.g-t.sy)*i,h.r*r.g*i,Math.max(0,h.amount)):u.push(0,0,1,0);let F=at.get(r.v),X=F?Je(F,o):null;X?u.push((r.sx+X[0]*r.g-t.sx)*i,(r.sy+X[1]*r.g-t.sy)*i,X[2]*r.g*i,X[3]):u.push(0,0,1,0);let[S,q]=[rt(t.host),rt(r.host)];u.push((S!==q?q>S:t.host.compareDocumentPosition(r.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,n)},xa=t=>{let r=[],l=new Set;for(let o of _e){if(o.button!==!0||!o.visible)continue;l.add(o);let v=t.get(o);v===void 0&&t.set(o,v=o.lens(!1));let E=Ge(o,v);E&&r.push(E)}Wt=l;let n=new Set,u=new Set,i=new Set;for(let o of r){let v=[];for(let h of r){if(h===o||o.host.contains(h.host)||h.host.contains(o.host))continue;let F=kr(Math.min(o.rest,h.rest));if(F<=0)continue;let X=Math.max(Math.abs(h.x-o.x)-o.hx-h.hx,Math.abs(h.y-o.y)-o.hy-h.hy),S=F*(1-St(.5,1,X/F));S>.05&&v.push({b:h,gap:X,k:S,join:(1-St(F/4,F/2,X))*$(yt.light)})}v.sort((h,F)=>h.gap-F.gap);let E=[],N=[];for(let{b:h,k:F,join:X}of v.slice(0,Ee))ia(o,h,F,X,E),N.push(h.host);let R=Xe.get(o.v);((R?.length??0)!==E.length||E.some((h,F)=>h!==R[F]))&&n.add(o.v),E.length?(Xe.set(o.v,E),i.add(o.v)):Xe.delete(o.v);let z=o.v.near??[];(z.length!==N.length||N.some(h=>!z.includes(h)))&&(o.v.near=N.length?N:void 0,u.add(o.v))}for(let o of[...Xe.keys()])i.has(o)||(Xe.delete(o),n.add(o));return{changed:n,regrouped:u}},Ht={grain:32,most:.85},De=(t,r,l,n,u,i)=>{let o=r.refraction;if(!o?.part||i||(o.blur??0)>0||(o.radial??0)>0||o.bezel&&o.bezel.depth>0||o.magnify<=-1||r.blob||r.droplet&&r.droplet.r>0||r.droplets?.length||t.button===!0&&yt.on&&Xe.get(t)?.length)return null;let v=r.unit,E=o.magnify>=0?1:1/(1+o.magnify),N=Math.max(r.hx,v/2)+2,R=Math.max(r.hy,v/2)+2,z=Math.abs(o.refract)*(1+.35*Math.abs(o.dispersion))*v,h=Math.max(o.blurCenter,o.blurEdge)+Math.log2(Math.max(v*l/2.27,.001)),F=2**(Math.ceil(Math.max(h,0))+2)+4,X=(O,Y,V)=>{let G=Math.max(0,Math.floor($(O*l,0,V)-F)),U=Math.min(V,Math.ceil($(Y*l,0,V)+F)),ye=Math.min(V,Math.ceil((U-G)/Ht.grain)*Ht.grain);return[Math.max(0,Math.min(G,V-ye)),ye]},[S,q]=X(r.cx+Math.min(0,E*(r.bodyX-N))-z,r.cx+Math.max(0,E*(r.bodyX+N))+z,n),[oe,de]=X(r.cy-E*R-z,r.cy+E*R+z,u);return q*de<Ht.most*n*u?{x:S,y:oe,w:q,h:de}:null},ot=(t,r)=>!t||!!r&&t.x<=r.x&&t.y<=r.y&&t.x+t.w>=r.x+r.w&&t.y+t.h>=r.y+r.h,Nt={pad:3,most:.85},Ja=(t,r,l,n,u,i)=>{if(u||i||t.blob||t.droplet&&t.droplet.r>0||t.droplets?.length)return null;let o=t.unit,v=Math.max(t.hx/o,.5),E=Math.max(t.hy/o,.5),N=v,R=E,z=E;if(t.shadow*t.strength>0){let O=t.shadowSoftness,Y=t.shadowOffset;if(!(O>0)||!Number.isFinite(Y))return null;N=v+1.5*O,R=E+Math.max(0,O-Y,1.5*O-1.6*Y),z=E+Math.max(0,O+Y,1.5*O+1.6*Y)}let h=o*r,F=(t.cx+t.bodyX)/o,X=t.cy/o,S=Math.max(0,Math.floor((F-N)*h)-Nt.pad),q=Math.min(l,Math.ceil((F+N)*h)+Nt.pad),oe=Math.max(0,Math.floor((X-R)*h)-Nt.pad),de=Math.min(n,Math.ceil((X+z)*h)+Nt.pad);return q>S&&de>oe&&(q-S)*(de-oe)<Nt.most*l*n?{x:S,y:oe,w:q-S,h:de-oe}:null},Ze=(t,r,l,n,u=!1,i=!1)=>{let o=n!==void 0?n:t.lens(r),v=ta.get(t);if(v||ta.set(t,v={sent:[],box:""}),!o||o.width<2||o.height<2){t.ctx.clearRect(0,0,t.canvas.width,t.canvas.height),v.sent.length=0;return}let E=`${o.left}|${o.top}|${o.width}|${o.height}`;if(E!==v.box){v.box=E;let m=t.canvas.style;m.left=`${o.left}px`,m.top=`${o.top}px`,m.width=`${o.width}px`,m.height=`${o.height}px`}let N=Math.min(window.devicePixelRatio||1,2),R=Math.max(2,Math.round(o.width*N)),z=Math.max(2,Math.round(o.height*N));(t.canvas.width!==R||t.canvas.height!==z)&&(t.canvas.width=R,t.canvas.height=z,v.sent.length=0);let h=o.unit,F=o.refraction,X=!0,S,q,oe=!!F&&F.paint.length>1,de=ie(o,N),O=F?.part?De(t,o,N,R,z,de):null;if(F){S=I.get(t),S||I.set(t,S={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,near:-1/0});let m=performance.now(),Ye=S.w===R&&S.h===z&&S.skip===de,Oe=ot(S.held,O);he.active&&Math.abs(he.x-o.screenX)<=o.width/2+At.reach&&Math.abs(he.y-o.screenY)<=o.height/2+At.reach&&(S.near=m);let lt=i&&m-S.near>At.after;if(X=!l&&Ye&&Oe&&(u||lt||m-S.at<fa),!X){let bt=de?Math.max(2,Math.ceil(R/2**de)):R,wt=de?Math.max(2,Math.ceil(z/2**de)):z,Ce=y(bt,wt,oe?R:0,oe?z:0);Ce.back.ctx.setTransform(1,0,0,1,0,0),Ce.back.ctx.clearRect(0,0,bt,wt),de?Ce.back.ctx.setTransform(bt/o.width,0,0,wt/o.height,0,0):Ce.back.ctx.setTransform(N,0,0,N,0,0),oe&&Ce.front&&(Ce.front.ctx.setTransform(1,0,0,1,0,0),Ce.front.ctx.clearRect(0,0,R,z),Ce.front.ctx.setTransform(N,0,0,N,0,0)),X=F.paint(Ce.back.ctx,(Ce.front??W).ctx)===!1&&Ye&&Oe,X||(q=Ce,S.w=R,S.h=z,S.skip=de,S.at=m)}}tt.length=qe.length=ue.length=0;let Y=F?$((1-F.frost)/.4):0,V=o.strength*Math.max(0,o.tune?.mirror??1)*Y,G=V>.001?o.reflection:void 0;if(r&&o.reflection&&!G){let m=fe.get(t);m&&(m.due=!0)}let U,ye=!1,Re,j=-1;if(G){let m=fe.get(t);m||(Q.fade>0&&se(),fe.set(t,m={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),Re=m;let Ye=m,Oe=$(G.height*Q.reach,Q.reachMin,Math.max(Q.reachMin,Q.reachMax)),lt=Math.max(2,Math.ceil((o.width+2*Oe)*K)),bt=Math.max(2,Math.ceil((o.height+2*Oe)*K)),wt=performance.now();if((r||G.live&&l||m.w!==lt||m.h!==bt||m.reach!==Oe)&&(m.due=!0),!(m.due&&m.w&&t.around==="moving"&&!G.live)){if(m.due&&m.w&&ut&&!G.live&&wt-m.at<dt)m.busy=!0;else if(m.due&&m.w&&wt-m.at<Le)m.timer||(m.timer=window.setTimeout(()=>{Ye.timer=0,fe.get(t)===Ye&&(t.repaint=!0,H())},Le-(wt-m.at)));else if(m.due){m.due=!1,(we.canvas.width!==lt||we.canvas.height!==bt)&&(we.canvas.width=lt,we.canvas.height=bt);let Ce=we.ctx;Ce.setTransform(1,0,0,1,0,0),Ce.clearRect(0,0,lt,bt),Ce.setTransform(K,0,0,K,Oe*K,Oe*K),G.paint(Ce,Oe),U=m,m.since&&wt-m.since>=m.over&&re(m);let Ur=Math.max(0,G.live?Math.min(Q.fade,Le):Q.fade),Or=m.pic.tex!==null&&m.w===lt&&m.h===bt&&m.reach===Oe,hr=Ur>0?P(we.canvas):null;Or&&hr&&m.glance&&Fe(hr,m.glance)&&se()?(ye=!0,m.since=wt,m.over=Ur,m.even=!!G.live,m.dx=(o.left-m.left)*K/lt,m.dy=-(o.top-m.top)*K/bt):Or||(m.since=0),m.glance=hr,m.w=lt,m.h=bt,m.at=wt,m.left=o.left,m.top=o.top,m.reach=Oe,ae.push(m),X=!1}}if(m.since){X=!1;let Ce=(wt-m.since)/m.over;j=Ce>=1?1:m.even?Ce:.5-.5*Math.cos(Math.PI*Ce),Ce<1&&C.add(t)}w("uAroundBox",(m.left-o.left-m.reach)/h,(m.top-o.top-m.reach)/h,m.w/K/h,m.h/K/h),w("uAroundScale",K*h),w("uReach",Oe/h)}else w("uAroundBox",0,0,1,1),w("uAroundScale",1),w("uReach",0);w("uTextured",F?1:0),w("uRefract",F?.refract??0),w("uMag",F?.magnify??0),w("uDisp",F?.dispersion??0),w("uBlurCenter",F?.blurCenter??0),w("uBlurEdge",F?.blurEdge??0),w("uBlurShift",Math.log2(Math.max(h*N/2.27,.001))),w("uFrost",F?.frost??0),w("uBackSkip",de),w("uFrostBlur",Math.max(0,F?.blur??0)/h),w("uFrostMix",$(F?.blurMix??1));let Ie=Math.max(0,F?.radial??0);w("uRadial",Ie*window.innerWidth/h,Ie*window.innerHeight/h);let Be=F?.bezel&&F.bezel.depth>0?F.bezel:void 0;w("uBezel",Be?Be.depth/h:0,Be?Be.bend/h:0,Be?$(Be.zoom??1,.25,8):1,Be?Math.max(0,Be.split??0):0),w("uBezelShine",Be?$(Be.shine??0):0),w("uCssPx",1/h),w("uSize",R,z),w("uRoom",Math.max(0,o.room?.x??0)*N,Math.max(0,o.room?.top??0)*N),w("uUnit",h*N),w("uDevicePx",1/(h*N)),w("uCenter",o.cx/h,o.cy/h),w("uHalf",Math.max(o.hx/h,.5),Math.max(o.hy/h,.5));let it=Math.max(0,Math.min(o.radius,o.hx-.5,o.hy-.5)/h);w("uRadius",it);let gt=F?Be?Be.depth/h:o.band??0:0;w("uBand",gt);let Me=m=>Math.min(Math.max(m,gt),Math.max(0,(Math.min(o.hx,o.hy)-.5)/h));w("uFieldRadius",Me(it));let[nt,pt,Vt,za]=o.corners?o.corners.map(m=>Math.max(0,Math.min(m,o.hx-.5,o.hy-.5)/h)):[it,it,it,it];w("uCorners",nt,pt,Vt,za),w("uFieldCorners",Me(nt),Me(pt),Me(Vt),Me(za)),w("uBodyX",o.bodyX/h),w("uDrop",(o.droplet?.x??0)/h,(o.droplet?.r??0)/h,(o.droplet?.k??0)/h);let zt=o.droplets,Ia=zt?Math.min(Rr.length,zt.length):0;w("uDropCount",Ia);for(let m=0;m<Ia;m++)w(Rr[m],zt[m].x/h,zt[m].y/h,zt[m].r/h,zt[m].k/h);let ee=o.blob;w("uBlob",(ee?.x??0)/h,(ee?.y??0)/h,(ee?.hx??0)/h,(ee?.hy??0)/h),w("uBlobShape",(ee?.r??0)/h,(ee?.k??0)/h),w("uBlobNeck",(ee?.neck?.x??0)/h,(ee?.neck?.w??0)/h),w("uBlobFade",ee?.fade?.amount??0,ee?.fade?.reach??.5);let ke=ee?.material;w("uBlobMat",$(ke?.frost??0),Math.max(0,ke?.blur??0)/h,Math.max(.05,ke?.bendCurve??1.6),.35*Math.max(.05,ke?.bendDepth??1)),w("uBlobLine",Math.max(0,ke?.borderWidth??0)/h,$(ke?.borderAlpha??0),ke?1:0,$(ke?.borderShade??1));let Qt=ke?.color??o.color;w("uBlobLook",Qt[0],Qt[1],Qt[2],Math.max(0,ke?.saturation??o.tune?.saturation??1)),w("uBevel",Math.max(o.bevel,2));let Ue=o.tune??{};w("uRim",.55*o.strength*(Ue.rim??1)),w("uCaustic",.08*o.strength*(Ue.caustic??1)),w("uInner",.1*o.strength*(Ue.inner??1)),w("uTopRefl",.3*o.strength*(Ue.reflection??1)),w("uTopBase",.02*o.strength*(Ue.reflection??1)),w("uRimWidth",Math.max(.05,Ue.rimWidth??1)),w("uFresnel",.02*(Ue.fresnel??1));let Za=o.reflection?$(o.reflection.height*Q.reach,Q.reachMin,Math.max(Q.reachMin,Q.reachMax)):0,Sa=Math.max(.01,Q.depth)*Math.max(1,Math.min(o.hx,o.hy,Za||1/0))/h;w("uMirror",$(Q.line)*V,Q.band*V,Sa,$(Q.dim)),w("uSoft",Math.max(0,Q.soft)*Za/h);let It=Math.max(Q.near+Q.mid+Q.far,.001);w("uSeen",Q.near/It,Q.mid/It,Q.far/It,Math.max(0,Q.gain)),w("uBounce",Math.max(0,Q.bounce),$(Q.tint)*Y),w("uFall",Math.max(.05,Q.fall)),w("uUnder",Math.max(0,Q.under),Math.max(Q.under+.001,Q.underFull)),w("uBendCurve",Math.max(.05,Ue.bendCurve??1.6)),w("uEdgeBand",.35*Math.max(.05,Ue.bendDepth??1)),w("uSaturation",Math.max(0,Ue.saturation??1)),w("uFrostEdge",Math.max(.05,Ue.frostEdge??1)),w("uShadow",o.shadow*o.strength),w("uShadowSoft",o.shadowSoftness),w("uShadowOffset",o.shadowOffset),w("uShadowFlush",o.shadowFlush?1:0),w("uSurface",...o.surface),w("uColor",...o.color),w("uEdgeClear",o.edgeClear),w("uBorder",...o.border??o.color);let xt=o.outline&&o.outline.alpha>0?Math.max(0,o.outline.width):0;w("uBorderWidth",o.border?(Math.max(0,o.borderWidth??1)+xt)/h:0),w("uOutline",...o.outline?.color??o.color,xt?$(o.outline.alpha):0),w("uOutlineWidth",xt/h),w("uBorderAlpha",$(o.borderAlpha??1));let{aim:st,mix:xo}=J(o);w("uLightDir",Math.cos(st),Math.sin(st)),w("uLightMix",xo);let Xt=o.glow??Fa(t);w("uGlow",(Xt?.x??0)/h,(Xt?.y??0)/h,(Xt?.r??0)/h,Math.max(0,Xt?.amount??0)),w("uGlowHalo",Xt?.halo?Xt.halo.around==="blob"&&ee?2:1:0,$(Xt?.halo?.amount??0)),w("uGlowBlob",$(Xt?.blob??1));let Se=at.get(t),sa=o.lightOf&&o.lightOf!==t?at.get(o.lightOf):void 0;if(sa)Se={...sa,x:sa.x+sa.sx-sa.bodyX-o.screenX,y:sa.y+sa.sy-o.screenY};else if($e.on&&o.pointerLight!==!1){if(!Se){let Ye=He(t);Se={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!Ye&&getComputedStyle(Ye).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},at.set(t,Se)}Se.sx=o.screenX+o.bodyX,Se.sy=o.screenY,Se.hx=o.hx,Se.hy=o.hy,Se.bodyX=o.bodyX,Se.blob=ee?{x:ee.x,y:ee.y,hx:ee.hx,hy:ee.hy}:null;let m=Se.press||ge.id!==-1&&pa(t,Se)&&ve(t);m!==Se.press&&(ga=!0,m&&(Se.x=ge.x-o.screenX,Se.y=ge.y-o.screenY,Se.onBlob=Ca(Se)&&(Math.abs(ge.x-Se.sx)>Se.hx||Math.abs(ge.y-Se.sy)>Se.hy))),Se.press=m}let Xa=Se?Je(Se,o):null;Xa?w("uLight",Xa[0]/h,Xa[1]/h,Xa[2]/h,Xa[3]):w("uLight",0,0,1,0);let Zt=t.button===!0&&yt.on?Xe.get(t):void 0,Ka=Zt?Math.min(Ee,Zt.length/Ne):0;w("uNearCount",Ka),Ka&&w("uNearFade",Math.max(.01,yt.lightFade));for(let m=0;m<Ka;m++){let Ye=Pe[m];for(let Oe=0;Oe<Ye.length;Oe++){let lt=m*Ne+Oe*4;w(Ye[Oe],Zt[lt],Zt[lt+1],Zt[lt+2],Zt[lt+3])}w(Ve[m],Zt[m*Ne+Ne-2],Zt[m*Ne+Ne-1])}if(X&&v.sent.length===tt.length&&tt.every((m,Ye)=>m===v.sent[Ye]))return;v.sent=tt.slice(),(a.width<R||a.height<z)&&(a.width=Math.max(a.width,R),a.height=Math.max(a.height,z)),e.viewport(0,0,R,z),e.activeTexture(e.TEXTURE0),S&&q?S.held=B(S.back,q.back.canvas,!0,O):e.bindTexture(e.TEXTURE_2D,S?.back.tex??Ae.back),e.activeTexture(e.TEXTURE1),S&&q?.front&&oe?B(S.front,q.front.canvas,!1):e.bindTexture(e.TEXTURE_2D,oe&&S?.front.tex||Ae.front),U&&ye?([U.pic,U.was]=[U.was,U.pic],e.activeTexture(e.TEXTURE5),B(U.next,we.canvas,!0)):U&&(e.activeTexture(U.since?e.TEXTURE5:e.TEXTURE2),B(U.since?U.next:U.pic,we.canvas,!0)),Re?.since&&(j>=1?re(Re):ze(Re,j,R,z)),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,Re?.pic.tex||Ae.back),Ba();let zr=F&&!ee?.material?Math.max(0,F.blur??0)*Math.min(1,Math.max(.05,Ue.frostEdge??1))*N:0,Ut=zr>=Tt.sigma&&4*o.hx*o.hy*N*N>=Tt.area?Math.min(Tt.most,Math.floor(zr/Tt.texel)):0,Ir=Ut>=2?Math.ceil(R/Ut)+1:0,Xr=Ut>=2?Math.ceil(z/Ut)+1:0;if(Ut>=2&&ea(Ir,Xr)){let m=1/(Ut*f.w),Ye=1/(Ut*f.h);e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,Ae.front),e.bindFramebuffer(e.FRAMEBUFFER,f.fbo),e.invalidateFramebuffer(e.FRAMEBUFFER,[e.COLOR_ATTACHMENT0]),e.viewport(0,0,Ir,Xr),e.uniform4f(kt,1,Ut,m,Ye),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,R,z),e.bindTexture(e.TEXTURE_2D,f.tex),e.uniform4f(kt,2,Ut,m,Ye),Ot=2}else Ot&&(e.uniform4f(kt,0,1,0,0),Ot=0);let Ke=Ja(o,N,R,z,Ka,!!Xt?.halo);Ke&&(e.enable(e.SCISSOR_TEST),e.scissor(Ke.x,z-Ke.y-Ke.h,Ke.w,Ke.h)),e.drawArrays(e.TRIANGLES,0,3),t.ctx.clearRect(0,0,R,z),Ke?(e.disable(e.SCISSOR_TEST),t.ctx.drawImage(a,Ke.x,a.height-z+Ke.y,Ke.w,Ke.h,Ke.x,Ke.y,Ke.w,Ke.h)):t.ctx.drawImage(a,0,a.height-z,R,z,0,0,R,z),t.drawn?.()},Gt=new Set,Na=t=>{let r=!1;for(let l of[...Gt])l(t)?r=!0:Gt.delete(l);return r},ba=!1,Yt=0,wa=t=>{let r=Yt?Math.min((t-Yt)/1e3,.03333333333333333):.016666666666666666;Yt=t,ba=Na(r),ba?requestAnimationFrame(wa):Yt=0},la=()=>{ba||!Gt.size||(ba=!0,requestAnimationFrame(wa))},qt=0,na=0,Va=t=>{if(qt=0,$t)return;let r=na?Math.min((t-na)/1e3,1/30):1/60;na=t;let l=ma.matches,n=he.active&&!l?1:0,u=he.mix;he.mix+=(n-he.mix)*Math.min(1,r*6),Math.abs(he.mix-n)<.002&&(he.mix=n);let i=he.moved||he.mix!==u;he.moved=!1;let o=he.mix!==n;ut=Lt||o,Na(r)&&(o=ut=!0);let v=yt.on;if(!v&&Xe.size){for(let h of Xe.keys())h.near=void 0,h.dirty=!0;Xe.clear()}let E=[],N=!1,R=!1,z=_t;_t=!1;for(let h of _e){let F=h.step(r,l),X=ja(h,r,l),S=F||X,q=Ya(h,r,l),oe=qa(h,r,l),de=q||oe;(S||de)&&(o=ut=!0);let O=v&&h.button===!0;O&&h.visible!==Wt.has(h)&&(z=!0);let Y=C.delete(h);if(!h.visible)continue;let V=h.repaint===!0;if(h.around==="changed"){let G=fe.get(h);G&&N?R=!0:(h.around=void 0,G&&(N=Y=G.due=!0))}if(S||de||h.dirty||V||i||Y){let G=!(S||de||h.dirty||V||i),U=h.dirty;h.dirty=!1,h.repaint=!1;let ye=!(S||de||U||V);O?E.push({v:h,refresh:U,repaint:S||U||V,kept:G,lightOnly:ye}):Ze(h,U,S||U||V,void 0,G,ye)}}if(v&&(E.length||z)){let h=new Map;for(let S of E)h.set(S.v,S.v.lens(S.refresh));let{changed:F,regrouped:X}=xa(h);for(let S of E)Ze(S.v,S.refresh,S.repaint||X.has(S.v),h.get(S.v),S.kept,S.lightOnly&&!F.has(S.v)&&!X.has(S.v));for(let S of F)S.visible&&!E.some(q=>q.v===S)&&Ze(S,!1,X.has(S),h.get(S))}if(ga&&(o=!0),ga=!1,o)for(let h of ae)h.busy=!0;if(ae.length=0,Lt=o,o)H();else{qt||(na=0);let h=!1;for(let[F,X]of fe)X.busy&&(X.busy=!1,X.due=!0,X.at=0,F.repaint=!0,h=!0);h&&H()}(C.size||R)&&H()},H=()=>{!qt&&!$t&&(qt=requestAnimationFrame(Va))},Dt=()=>{for(let t of _e)t.dirty=!0;H()},mt=120,xe={at:0,timer:0,boxes:new Set,beside:new Set},Qa=()=>{let t=mt-(performance.now()-xe.at);if(t>1){xe.timer=window.setTimeout(Qa,t);return}xe.timer=0,xe.boxes.clear();let r=!1;for(let l of xe.beside)_e.has(l)&&(l.around="changed",r=!0);xe.beside.clear(),r&&H()};window.addEventListener("scroll",t=>{let r=t.target instanceof Element?t.target:null;if(!(!r||!fe.size)){if(!xe.boxes.has(r)){xe.boxes.add(r);let l;for(let[n,u]of fe){if(!n.visible||!u.w||xe.beside.has(n)||r.contains(n.canvas))continue;l??=r.getBoundingClientRect();let i=n.canvas.getBoundingClientRect();l.right>i.left-u.reach&&l.left<i.right+u.reach&&l.bottom>i.top-u.reach&&l.top<i.bottom+u.reach&&(xe.beside.add(n),n.around="moving")}}xe.at=t.timeStamp,xe.timer||(xe.timer=window.setTimeout(Qa,mt))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",t=>{t.pointerType==="mouse"&&(he.x=t.clientX,he.y=t.clientY,he.active=!0,he.moved=!0,H())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{he.active=!1,he.moved=!0,H()}),window.addEventListener("pointerdown",t=>{if(!be.on||t.button!==0||ma.matches||!(t.target instanceof Node)||lr.has(t))return;let r=null,l=null;for(let i of _e){let o=He(i);if(!(i.pull!==!0||!o||!o.contains(t.target)||o.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(Te.get(i)?.by)return;(!l||l.contains(o))&&(r=i,l=o)}}if(!r||!l)return;let n=La(r);if(!n.moved){let i=getComputedStyle(l).translate;n.own=!i||i==="none"?null:i.split(" ")}let u=Aa(l,n);n.by={id:t.pointerId,x:t.clientX,y:t.clientY,nowX:t.clientX,nowY:t.clientY,cx:u.x,cy:u.y,lastX:u.x,lastY:u.y,size:Math.max(l.offsetWidth,l.offsetHeight)},n.driftX=n.driftY=0,r.held=!0,H()},{passive:!0,capture:!0}),window.addEventListener("pointermove",t=>{for(let r of Te.values())r.by?.id===t.pointerId&&(r.by.nowX=t.clientX,r.by.nowY=t.clientY,H())},{passive:!0,capture:!0});let va=t=>{for(let[r,l]of Te)l.by?.id===t.pointerId&&(Pa(r,l),H())};window.addEventListener("pointerup",va,{passive:!0,capture:!0}),window.addEventListener("pointercancel",va,{passive:!0,capture:!0});let ya=()=>{he.moved=!0,H()};window.addEventListener("pointermove",t=>{!$e.on||t.pointerId!==ge.id||(ge.x=t.clientX,ge.y=t.clientY,ge.over=t.target,ya())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",t=>{!$e.on||t.button!==0||lr.has(t)||(ge.x=t.clientX,ge.y=t.clientY,ge.over=t.target,ge.id=t.pointerId,ya())},{passive:!0,capture:!0});let Ma=t=>{if(t.pointerId===ge.id){ge.id=-1;for(let r of at.values())r.press=!1;ya()}};window.addEventListener("pointerup",Ma,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Ma,{passive:!0,capture:!0}),window.addEventListener("pointerdown",t=>{if(t.button!==0||lr.has(t)||!(t.target instanceof Node))return;let r=t.target instanceof Element?t.target.closest(je):null,l=r&&!r.matches('[data-disabled], [aria-disabled="true"]')?r:null,n=null,u=null;for(let o of _e){let v=He(o);!v||v.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(o.button===!0?!(o.pressArea??v).contains(t.target):!l||o.choices===!1||!o.visible||!v.contains(l))||(!u||u.contains(v))&&(n=o,u=v)}let i=n&&Bt(n,t.clientX,t.clientY,n.button===!0?void 0:l??void 0);i&&(i.by=t.pointerId)},{passive:!0,capture:!0});let jt=t=>{for(let r of ft.values())r.by===t.pointerId&&(r.by=-1,H())};window.addEventListener("pointerup",jt,{passive:!0,capture:!0}),window.addEventListener("pointercancel",jt,{passive:!0,capture:!0});let Jt=t=>{if(t.key!==" "&&t.key!=="Enter")return;let r=t.type==="keydown";if(r&&t.repeat)return;if(!r){for(let v of ft.values())v.key=!1;return H()}let l=document.activeElement;if(!l)return;let n=l.closest(je),u=n&&!n.matches('[data-disabled], [aria-disabled="true"]')?n:null,i=null,o=null;for(let v of _e){let E=He(v);if(!(!E||E.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(v.button===!0){if(!l.contains(v.canvas))continue;let N=Bt(v);N&&(N.key=!0)}else u&&v.choices!==!1&&v.visible&&E.contains(u)&&(!o||o.contains(E))&&(i=v,o=E)}if(i&&u){let v=u.getBoundingClientRect(),E=Bt(i,v.left+v.width/2,v.top+v.height/2,u);E&&(E.key=!0)}H()};window.addEventListener("keydown",Jt,!0),window.addEventListener("keyup",Jt,!0),window.addEventListener("focusout",()=>{for(let t of ft.values())t.key=!1;H()},!0);let Da=t=>{if(t.key!==" "&&t.key!=="Enter")return;let r=t.type==="keydown";if(r&&(!$e.on||t.repeat))return;let l=document.activeElement;for(let[n,u]of at){let i=r&&!u.free&&!!l&&l.contains(n.canvas);i&&!u.key&&!u.press&&(u.x=u.bodyX,u.y=0),u.key=i}H()};return window.addEventListener("keydown",Da,!0),window.addEventListener("keyup",Da,!0),window.addEventListener("focusout",()=>{for(let t of at.values())t.key=!1;H()},!0),new MutationObserver(Dt).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(Dt).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",Dt),window.addEventListener("resize",Dt,{passive:!0}),a.addEventListener("webglcontextlost",()=>{$t=!0;for(let t of _e)t.lost(),t.ctx.clearRect(0,0,t.canvas.width,t.canvas.height);for(let[t,r]of Te){let l=He(t);t.held=!1,l&&r.moved&&(l.style.translate=""),l&&r.scaled&&(l.style.scale="")}Te.clear(),la(),$a=void 0}),{add:t=>{_e.add(t),_t=!0,H()},remove:t=>{_e.delete(t),at.delete(t),ft.delete(t),t.button===!0&&(_t=!0,H()),Xe.delete(t),Wt.delete(t),t.near=void 0;let r=Te.get(t);if(r){Te.delete(t),t.held=!1;let u=He(t);u&&r.moved&&(u.style.translate=""),u&&r.scaled&&(u.style.scale="")}let l=fe.get(t);l&&(fe.delete(t),C.delete(t),clearTimeout(l.timer),e.deleteTexture(l.pic.tex),e.deleteTexture(l.was.tex),e.deleteTexture(l.next.tex));let n=I.get(t);n&&(I.delete(t),e.deleteTexture(n.back.tex),e.deleteTexture(n.front.tex))},wake:H,light:(t,r)=>{t.button===!0||r?.press?Bt(t,void 0,void 0,void 0,r?.on,r?.press===!0&&t.button!==!0,r?.brief):Bt(t,void 0,void 0,r?.on??He(t)??void 0,void 0,!1,r?.brief)},lit:t=>(ft.get(t)?.glow.x??0)>.004||(at.get(t)?.glow.x??0)>.004,drive:t=>(Gt.add(t),$t?la():H(),()=>{Gt.delete(t)}),resolveColor:Ga}}var $a;function Br(){return typeof window>"u"?null:($a===void 0&&($a=uo()),$a)}var Cr=1.08,co=1.04,Fr=.08,fo=6,mo=.25,Lr=new WeakMap,Ar=.16,Pr=.15,Wa={x:24,y:20},Ra={amount:.5,in:30,out:5,even:4,back:12},_a={after:120,apart:50},Nr=0,Dr=0;function go(a,e){let s=()=>{let c=Math.max(Nr,Dr+_a.after)-performance.now();if(c>0)return a(window.setTimeout(s,c));Nr=performance.now()+_a.apart,a(0),e()};a(window.setTimeout(s,_a.after))}var nr=24,sr=128;function po(a,e,s){let c=s.material??"clear",d=s.tint??.6,g=s.blur??0,k=!!s.live,x=s.swell??!0,L=s.pull??!0,T=!1,p,b,B,A=0,W=0,te=!1,ce={current:e},pe={current:"none"},Z={current:{tint:d,blur:g,optics:s.optics,restHeight:s.restHeight}},y={current:null},M={current:null},ie={current:null},I={current:void 0},we=K=>{k=K,y.current?.()},ae={current:null},fe=()=>ae.current?.();return{off:(()=>{let K=ce.current,C=K?.parentElement,le=K?.getContext("2d"),_=T?null:Br();if(!K||!C||!le||!_)return;let me=c==="clear",D=0,P=0,Fe=!1,ne=null,se=null,re=[1,1,1],ze=[[1,1,1],[1,1,1]],Le=null,dt=1,ut=null,Lt=!1,Ae=1,fa=!1,At=!1,Tt=!1,kt=!1,Ot=!1,f={canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",size:"",lx:0,ly:0,sx:0,sy:0,pinned:[],painted:[],pins:[],rigid:!1,ex:0,ey:0,a:1,d:1,e:0,f:0,box:{left:0,top:0,right:0,bottom:0},read:"",scrolled:!1,timer:0,near:void 0},ea={x:0,v:0},et={x:0,v:0},Et={x:0,v:0},tt={x:1,v:0},qe={x:0,v:0},ue=[],w=[],Ha=(J,Je,Ee,Pe)=>{let Ve=`${Je.toFixed(1)}|${Ee.toFixed(3)}|${Pe.toFixed(3)}`;if(w[J]===Ve)return;w[J]=Ve;let Ne=ue[J].el.style;Ne.setProperty("--glass-drop-x",`${Je.toFixed(1)}px`),Ne.setProperty("--glass-drop-size",Ee.toFixed(3)),Ne.setProperty("--glass-drop-out",Pe.toFixed(3))},Ba=0,ta=0,_e=0,ma=0,$t=[],Pt=0,ct=0,aa=0,Rt=!1,Ga=()=>{Rt=!1,kt?(et.v+=Wa.x,Et.v+=Wa.y):aa=Ar},he=0,ge=0,at="",ga="",He="",Ca=J=>{at!==J&&(at=J,J?C.style.setProperty("--glass-bend",J):C.style.removeProperty("--glass-bend"))},pa=()=>1+2*fo/Math.max(D,1),ve={canvas:K,ctx:le,dirty:!0,visible:!1,button:x,pull:L&&x,grow:1,step:(J,Je)=>{if(Je){ea.x=et.x=Et.x=ea.v=et.v=Et.v=0,qe.x=Fe&&pe.current==="apart"?1:0,qe.v=0;for(let De of $t)De.x=qe.x,De.v=0;return Pt=qe.x?0:1,ge=kt?1:0,ct=aa=he=0,Rt=!1,Ca(""),tt.x=1,ve.grow=1,Ae!==1&&(ve.dirty=!0),Ae=1,!1}let Ee=ct>0;ct=Math.max(0,ct-J);let Pe=aa>0;aa=Math.max(0,aa-J);let Ve=kt||Ee||Pe?1:0,Ne=Tt||x&&ve.held===!0||Ee,Qe=Ne?Math.min(Cr,pa()):Ve?Math.min(co,pa()):1,oa=ht(ea,Ne?1:0,vt.press,J),Xe=ht(et,Ve,vt.hoverX,J),Wt=ht(Et,Ve,vt.hoverY,J),_t=ht(tt,Qe,vt.press,J),Ge=pe.current==="apart"&&ve.visible&&!Tt,rt=ue.length>0,ia=Fe?ht(qe,Ge?1:0,rt?Ge?vt.budBody:vt.budIn:Ge?vt.dropletOut:vt.dropletIn,J):!1;ma=rt&&Ge?ma+J:0;for(let De=0;De<ue.length;De++){let ot=Ge&&ma>=Mt.wait+(De?Mt.lead+(De-1)*Mt.stagger:0);(ht($t[De]??={x:0,v:0},ot?1:0,ot?vt.budOut:vt.budIn,J)||Ge&&!ot)&&(ia=!0)}Pt=$(Pt+(Ge?-1:1)*J*12),Rt&&(Ge||qe.x<Pr)&&Ga(),he=$(he+((Ee?1:0)-he)*Math.min(1,J*(Ee?Ra.in:Ra.out))),!Ee&&he<.004&&(he=0),ge=$(ge+(Ve-ge)*Math.min(1,J*(Ve>ge?Ra.even:Ra.back)));let xa=he*Ra.amount*2*Fr;Ca(he?`${(1+xa*(et.x-ge)*P/Math.max(D,1)).toFixed(4)} ${(1+xa*(Et.x-ge)).toFixed(4)}`:""),ve.grow=tt.x;let Ht=1-Ae>.004;return Ae=Ht?Ae+(1-Ae)*Math.min(1,J*14):1,oa||Xe||Wt||_t||ia||Ee||Pe||Rt||he>0||Ht||me&&k&&ve.visible},lens:J=>{if(J){D=C.offsetWidth,P=C.offsetHeight;let R=getComputedStyle(C),z=O=>O.endsWith("%")?Math.min(D,P)*parseFloat(O)/100:parseFloat(O)||0,h=z(R.borderTopLeftRadius);ne=h>=Math.min(D,P)/2-.5?null:h;let F=[h,z(R.borderTopRightRadius),z(R.borderBottomRightRadius),z(R.borderBottomLeftRadius)];se=ne!==null&&F.some(O=>Math.abs(O-h)>.01)?F:null;let X=Fe,S=pe.current==="none"?[]:[...C.children].filter(O=>O.hasAttribute("data-glass-drop"));Fe=S.length>0;let q=S.length===1?S[0].dataset.glassDrop:"",oe=q==="above"||q==="beside";ue=S.length>1||oe?S.map(O=>({x:O.offsetLeft+C.clientLeft+O.offsetWidth/2-D/2,y:O.offsetTop+C.clientTop+O.offsetHeight/2-P/2,r:O.offsetWidth/2,el:O})).sort((O,Y)=>O.x-Y.x).slice(0,4):[],w.length=0,Ba=ue.length>1?Math.max(0,D/2-(ue[0].x-ue[0].r-Math.max(0,ue[1].x-ue[1].r-ue[0].x-ue[0].r))):0,ta=q==="above"?Math.max(0,-P/2-(ue[0].y-ue[0].r)):0,_e=q!=="beside"?0:ue[0].x<0?-Math.max(0,-D/2-(ue[0].x-ue[0].r)):Math.max(0,ue[0].x+ue[0].r-D/2),Fe!==X&&_.wake();let de=_.resolveColor(lo(C.parentElement));if(re=[de[0],de[1],de[2]],me){let O=Z.current.optics,Y=.2126*re[0]+.7152*re[1]+.0722*re[2],V=O?.tintColor||getComputedStyle(C).getPropertyValue("--glass-tint").trim()||(Y>.5?"":O?.dark?.tintColor??""),G=V?_.resolveColor(V):null,U=G?[G[0],G[1],G[2]]:Y>.5?[1,1,1]:[0,0,0],ye=.2126*U[0]+.7152*U[1]+.0722*U[2]>.5?"light":"dark";C.dataset.glassTone!==ye&&(C.dataset.glassTone=ye),Lt=ye==="dark",ze=[U,U];let Re=Lt?{...O,...O?.dark}:O,j=Re?.borderColor&&(Re.borderAlpha??0)>0?_.resolveColor(Re.borderColor):null;Le=j?[[j[0],j[1],j[2]],[j[0],j[1],j[2]]]:null,dt=j?$((Re?.borderAlpha??0)*j[3]):1;let Ie=(Re?.outlineAlpha??0)>0?_.resolveColor(Re?.outlineColor||"#000000"):null;ut=Ie?{color:[Ie[0],Ie[1],Ie[2]],alpha:$((Re?.outlineAlpha??0)*Ie[3])}:null,Ae=1,At=!0}else{let O="glassReady"in C.dataset,Y=C.style.transition;C.style.transition="none",O&&delete C.dataset.glassReady;let V=getComputedStyle(C),G=_.resolveColor(V.backgroundColor),U=V.borderTopStyle==="solid"&&parseFloat(V.borderTopWidth)||0,ye=_.resolveColor(V.borderTopColor),Re=V.backgroundImage!=="none"||V.borderTopStyle!=="solid"&&V.borderTopStyle!=="none";O&&(C.dataset.glassReady="",getComputedStyle(C).backgroundColor),C.style.transition=Y;let j=ca(re,[G[0],G[1],G[2]],G[3]),Ie=U>0&&ye[3]>.02?ca(j,[ye[0],ye[1],ye[2]],ye[3]):null;fa=Re||G[3]<.02&&!Ie;let Be=At?ca(ze[0],ze[1],Ae):j,it=At&&Le?ca(Le[0],Le[1],Ae):Ie??j,gt=At&&(Be.some((Me,nt)=>Math.abs(Me-j[nt])>.004)||!!Le!=!!Ie);ze=[Be,j],Le=Ie?[it,Ie]:null,Ae=gt?0:1,At=!0,gt&&_.wake()}}if(D<2||P<2)return null;if(fa)return Ot&&(Ot=!1,delete C.dataset.glassReady),null;let Je=$(ea.x,-.12,1.15),Ee=Math.max(.5,tt.x),Pe=We(1,Math.min(Cr,pa()),Je)/Ee,Ve=P*Fr/Ee,Ne=ue.length>0,Qe=Fe?$(qe.x,0,Ne?1.2:1.06):0,oa=Ne?Ba*Qe:P*(1+mo)*Qe,Xe=ta*(1-Qe),Wt=Math.abs(_e)*(1-Qe),_t=Math.sign(_e),Ge=Math.max(1,Z.current.restHeight??P),rt=P/2*Pe+Ve*Et.x,ia=(D/2-P/2)*Pe+Ve*We(et.x-Et.x,et.x*.5,St(0,.15,Qe)),xa=Ne?Math.ceil((ue[ue.length-1].x-(D/2-Ba))*Mt.overshoot)+2:0,Ht=Math.max(D/2*Pe+Ve*et.x,!Ne&&Qe>.001?ia+rt:0),De=ve.pulled?.sx??1,ot=ve.pulled?.sy??1,Nt=De===1&&ot===1?0:Math.max(D,P)<=be.smallUntil?be.smallStretchMax:be.stretchMax,Ja=x?Math.ceil(kr(P)/4)+3:0,Ze=Z.current.optics,Gt=(Ze?.shadow??1)>0,Na=(x?34:34*.6)*Math.max(.05,Ze?.shadowSoftness??1)*1.5,ba=((x?22:22*.5)*Math.max(0,Ze?.shadowOffset??1)*1.6+Na)/Ea,Yt=Gt&&(Ze?.shadowSoftness??1)>1?Math.ceil(Ge*Na/Ea)+8:0,wa=Ze?.bendMode!=="bezel"?0:Ze.bendDepth===void 0?Math.min(.3*Math.min(D,P),36):$(Ze.bendDepth)*Math.min(D,P)/2,la=wa>0?{depth:wa,bend:(Ze?.refraction??2)*.5*wa,zoom:Ze?.zoom,split:.2*Math.max(0,Ze?.dispersion??.6),shine:Ze?.rimShine}:void 0,qt=la&&la.bend<0?Math.ceil(-la.bend)+2:0,na=R=>Math.max(8,Math.ceil(Ht*(1+R)-D/2+2),Ja,xa,Yt,qt,_e?Math.ceil(Math.abs(_e))+10:0),Va=R=>Math.max(10,Math.ceil(rt*(1+R)-P/2+2),Ja,Math.ceil(Yt/3),qt,ta?Math.ceil(ta)+10:0),H=na(Nt),Dt=Va(Nt),mt=Math.max(Gt?Math.round(Ge*Math.max(.8,ba+.08)+4)+(Yt?8:0):Dt,qt),xe=Dt+(A>0||W>0?(nr-(Math.ceil(P)+Dt+mt)%nr)%nr:0),Qa=Nt?{x:H-na(0),top:Dt-Va(0)}:void 0,va=A>0&&!te?(sr-(Math.ceil(D)+2*H)%sr)%sr:0,ya=`${H+D/2}px ${xe+P/2}px`,Ma=De===1&&ot===1?"":`${(1/De).toFixed(6)} ${(1/ot).toFixed(6)}`;(Ma!==ga||Ma&&ya!==He)&&(K.style.transformOrigin=He=ya,K.style.scale=ga=Ma);let jt=C.getBoundingClientRect(),Jt=$(ea.x),Da=Ge/Ea,t=We(Ea*.42,62,Jt),r=ne===null?999:ne*(rt/(P/2)),l=se?se.map(R=>R*(rt/(P/2))):void 0,{tint:n,blur:u,optics:i}=Z.current,o=Math.max($(i?.light??1,0,3),1e-4),v=P*.34*ot*St(0,.15,Qe)*(1-St(.8,1,Qe)),E=Math.hypot(rt*ot,oa*Pe*De/2)-rt*ot,N=Ne?ue.flatMap((R,z)=>{let h=Math.min($t[z]?.x??0,1+Mt.overshoot),F=We(Mt.seed,1,St(0,Math.min(1,Mt.grown+z*Mt.grownStep),h)),X=We(We(ue[0].x,R.x,$(Mt.from)),R.x,h);if(Ha(z,X-R.x,F,$(h)),h<=.001)return[];let S=Ge*Mt.softness*St(0,.15,h)*(1-St(.8,1,h));return[{x:X,y:R.y+Xe/2,r:R.r*F,k:S*(1-.6*Pt)}]}):void 0;return{left:-H-C.clientLeft,top:-xe-C.clientTop,width:D+2*H+va,height:P+xe+mt,room:Qa,unit:Da,cx:H+D/2,cy:xe+P/2-Xe/2,hx:((D/2-oa/2)*Pe+Ve*et.x)*De+Wt/2,hy:rt*ot+Xe/2,radius:r,corners:l,bodyX:-oa/2*Pe*De+_t*Wt/2,droplets:N,droplet:!Ne&&Qe>.001?{x:ia*De,r:rt*ot,k:We(v,Math.min(v,4*E),Pt)}:void 0,bevel:(ne===null?t:Math.min(t,r/Da*1.2))*Math.max(.05,i?.bevel??1),band:ne===null||Fe?void 0:t*.35*Math.max(.05,i?.bendDepth??1),shadow:.12*We(.55,1,Jt)*Math.max(0,i?.shadow??1)/o,shadowSoftness:34*We(.6,1,Jt)*Math.max(.05,i?.shadowSoftness??1),shadowOffset:22*We(.5,1,Jt)*Math.max(0,i?.shadowOffset??1),shadowFlush:i?.shadowFlush,strength:o,tune:i&&{rim:i.rim,rimWidth:i.rimWidth,fresnel:i.fresnel,inner:i.inner,reflection:i.reflection,caustic:i.caustic,mirror:i.mirror,bendCurve:i.bendCurve,bendDepth:i.bendDepth,saturation:i.saturation,frostEdge:i.frostEdge},color:ca(ze[0],ze[1],Ae),border:Le?ca(Le[0],Le[1],Ae):void 0,borderAlpha:me?dt:void 0,borderWidth:me?i?.borderWidth:void 0,outline:me&&ut?{...ut,width:Math.max(0,i?.outlineWidth??1)}:void 0,surface:re,edgeClear:.2,cursorLight:i?.cursorLight??!0,pointerLight:!0,reflection:me?{height:Ge,live:k,paint:(R,z)=>{let h=C.getBoundingClientRect(),F={left:h.left+(h.width-D)/2-H,top:h.top+(h.height-P)/2-xe,width:D+2*H+va,height:P+xe+mt};ao(R,(p?C.closest(p):null)??document.body,F,z,{skip:X=>X===C||X.hasAttribute("data-glass-skip")||!!b&&X.matches(b),onStale:je})}}:void 0,refraction:me?{paint:R=>{R.translate(H,xe);let z=oo(re),h=z!==f.fill;f.fill=z,R.fillStyle=z,R.fillRect(-H,-xe,D+2*H+va,P+xe+mt);let F=(p?C.closest(p):null)??document.body,X=C.getBoundingClientRect(),S=X.left+(X.width-D)/2,q=X.top+(X.height-P)/2,oe=R.canvas,de=`${oe.width}:${oe.height}:${Math.round(S*2)}:${Math.round(q*2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`,O=performance.now();f.ctx||(f.ctx=f.canvas.getContext("2d"));let Y={left:S-H,top:q-xe,right:S+D+H,bottom:q+P+mt},V=S-f.lx+scrollX-f.sx,G=q-f.ly+scrollY-f.sy,U=f.pinned.filter(ee=>{let ke=ee.getBoundingClientRect();return ke.width>0&&ke.height>0&&ke.right>Y.left&&ke.left<Y.right&&ke.bottom>Y.top&&ke.top<Y.bottom}),ye=scrollX===f.sx&&scrollY===f.sy?U.every(ee=>f.painted.includes(ee)):f.rigid&&!U.length&&!f.pins.some(ee=>ee.right>V-H&&ee.left<V+D+H&&ee.bottom>G-xe&&ee.top<G+P+mt),Re=!k&&ye&&f.size===`${oe.width}:${oe.height}`&&Math.abs(V)<.05&&Math.abs(G)<.05,j=R.getTransform(),Ie=de!==f.key,Be=!k&&f.ex+f.ey>0&&ye&&j.a===f.a&&j.d===f.d&&V-H>f.box.left-.05&&G-xe>f.box.top-.05&&V+D+H<f.box.right+.05&&G+P+mt<f.box.bottom+.05,it=f.scrolled;f.scrolled=!1,f.near!==ve.near&&(f.near=ve.near,f.stale=!0);let gt=O-f.at>(k?12:120),Me=Re&&it,nt=!!f.ctx&&(f.stale||(Be?h:Ie&&!Re||gt&&!Me));if(clearTimeout(f.timer),f.timer=0,f.ctx&&nt){f.stale=!1,f.key=de,f.at=O,f.size=`${oe.width}:${oe.height}`,f.lx=S,f.ly=q,f.sx=scrollX,f.sy=scrollY;let ee=k?0:A,ke=k?0:W,Qt=Math.round(ee*j.a),Ue=Math.round(ke*j.d);f.ex=Qt,f.ey=Ue,f.a=j.a,f.d=j.d,f.e=j.e,f.f=j.f,f.box={left:-H-ee,top:-xe-ke,right:D+H+ee,bottom:P+mt+ke};let Za={left:Y.left-ee,top:Y.top-ke,right:Y.right+ee,bottom:Y.bottom+ke};(f.canvas.width!==oe.width+2*Qt||f.canvas.height!==oe.height+2*Ue)&&(f.canvas.width=oe.width+2*Qt,f.canvas.height=oe.height+2*Ue);let Sa=f.ctx;Sa.setTransform(1,0,0,1,0,0),Sa.clearRect(0,0,f.canvas.width,f.canvas.height),Sa.setTransform(j.a,j.b,j.c,j.d,j.e+Qt,j.f+Ue);let It={pinned:[],touched:!1,loose:!1};Sr(Sa,F,{origin:{left:S,top:q},region:Za,pinnedIn:Y,skip:xt=>xt===C||xt.hasAttribute("data-glass-skip")||!!ve.near?.includes(xt)||!!b&&xt.matches(b),onStale:()=>{f.stale=!0,ve.dirty=!0,_.wake()},found:It}),f.pinned=It.pinned,f.rigid=!It.loose,f.painted=[],f.pins=[];for(let xt of It.touched?It.pinned:[]){let st=xt.getBoundingClientRect();st.width>0&&st.height>0&&st.right>Y.left&&st.left<Y.right&&st.bottom>Y.top&&st.top<Y.bottom&&(f.painted.push(xt),f.pins.push({left:st.left-S,top:st.top-q,right:st.right-S,bottom:st.bottom-q}))}}R.save(),R.setTransform(1,0,0,1,0,0);let pt=Be&&!nt,Vt=pt?-Math.round(f.ex+f.a*V+f.e-j.e):-f.ex,za=pt?-Math.round(f.ey+f.d*G+f.f-j.f):-f.ey;R.drawImage(f.canvas,Vt,za),R.restore(),(pt?!Re||!it&&O-f.at>_a.after:Me&&gt&&!nt)&&go(ee=>f.timer=ee,()=>{f.stale=!0,ve.repaint=!0,_.wake()});let zt=`${oe.width}:${oe.height}:${Vt}:${za}`,Ia=zt!==f.read;return f.read=zt,pt&&Ia&&(Dr=O),nt||h||Ia},refract:We(44,37,Jt)*Math.max(0,i?.refraction??1),magnify:Math.max(0,i?.magnify??0),dispersion:Math.max(0,i?.dispersion??.12),blurCenter:Math.max(0,i?.clearBlur??.35),blurEdge:Math.max(0,i?.clearBlurEdge??2.2),frost:$(Lt?i?.dark?.tint??n:n),blur:u,blurMix:i?.frostMix,radial:i?.bendMode==="radial"?.065*Math.max(0,i?.refraction??1):void 0,bezel:la}:void 0,screenX:jt.left+jt.width/2,screenY:jt.top+jt.height/2,scale:jt.width/Math.max(D*De,.001)}},drawn:()=>{Ot||(Ot=!0,C.dataset.glassReady="")},lost:()=>{delete C.dataset.glassReady,ve.grow=1}},Ya=()=>C.matches(":disabled, [aria-disabled='true']"),je=()=>{ve.dirty=!0,_.wake()};y.current=je,ie.current=()=>{!x||C.matches(":disabled")||(Fe&&pe.current==="merged"&&qe.x>=Pr?Rt=!0:Ga(),je())},M.current=()=>{!x||C.matches(":disabled")||(kt&&(et.v+=Wa.x,Et.v+=Wa.y),ct=Math.max(0,I.current??Ar),_.light(ve),je())},Lr.set(C,()=>{_.light(ve),je()});let ft=()=>Lr.delete(C),ra=()=>{!x||Ya()||(Tt=!0,_.wake())},Bt=()=>{Tt=!1,_.wake()},qa=J=>{!x||J.pointerType!=="mouse"||Ya()||(kt=!0,je())},Fa=()=>{Tt=!1,kt=!1,je()},Te=(B?C.closest(B):null)??C;Te!==C&&(ve.pressArea=Te),Te.addEventListener("pointerdown",ra),Te.addEventListener("pointerup",Bt),Te.addEventListener("pointercancel",Bt),Te.addEventListener("pointerenter",qa),Te.addEventListener("pointerleave",Fa);let La=new IntersectionObserver(([J])=>{ve.visible=J.isIntersecting,je()});La.observe(C);let Aa=new ResizeObserver(je);Aa.observe(C),C.addEventListener("glass-measure",je);let Pa=new MutationObserver(je);Pa.observe(C,{childList:!0,attributes:!0,attributeFilter:["class","disabled","aria-pressed","aria-checked","aria-selected","aria-expanded","data-state"]});let ja=J=>{let Je=J.target instanceof Element?J.target:null;if(!Je)f.scrolled=!0;else if(Je.contains(C))f.stale=!0;else{let Ee=Je.getBoundingClientRect(),Pe=K.getBoundingClientRect();if(!(Ee.right>Pe.left&&Ee.left<Pe.right&&Ee.bottom>Pe.top&&Ee.top<Pe.bottom))return;f.stale=!0}ve.repaint=!0,_.wake()};return me&&addEventListener("scroll",ja,{passive:!0,capture:!0}),_.add(ve),ae.current=()=>{f.stale=!0,ve.repaint=!0,_.wake()},()=>{_.remove(ve),clearTimeout(f.timer),le.clearRect(0,0,K.width,K.height),La.disconnect(),Aa.disconnect(),C.removeEventListener("glass-measure",je),Pa.disconnect(),removeEventListener("scroll",ja,{capture:!0}),Te.removeEventListener("pointerdown",ra),Te.removeEventListener("pointerup",Bt),Te.removeEventListener("pointercancel",Bt),Te.removeEventListener("pointerenter",qa),Te.removeEventListener("pointerleave",Fa),delete C.dataset.glassReady,delete C.dataset.glassTone,C.style.removeProperty("--glass-bend");for(let J of ue)for(let Je of["--glass-drop-x","--glass-drop-size","--glass-drop-out"])J.el.style.removeProperty(Je);K.style.scale="",y.current=null,M.current=null,ie.current=null,ft()}})()??(()=>{}),setLive:we,repaint:fe}}window.NRLiquid={attach:po,engine:Br}})();
