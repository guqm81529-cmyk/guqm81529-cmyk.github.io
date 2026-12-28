(()=>{const S=`#version 300 es
 layout(location=0) in vec3 P;
 layout(location=1) in vec3 N;
 layout(location=2) in float K;
 uniform vec3 angles;
 uniform vec3 centre;
 uniform float body,ear;
 out vec3 normal;
 out vec3 local;
 out float kind;
 vec3 turn(vec3 v){

   float a=angles.x,b=angles.y,c=angles.z;
   vec3 t=vec3(v.x,v.y*cos(b)-v.z*sin(b),v.z*cos(b)+v.y*sin(b));
   vec3 r=vec3(t.x*cos(a)+t.z*sin(a),t.y,-t.x*sin(a)+t.z*cos(a));
   return vec3(r.x*cos(c)-r.y*sin(c),r.y*cos(c)+r.x*sin(c),r.z);
 }
 void main(){
   kind=K;local=P;normal=body>.5?N:turn(N);
   vec3 p=P;
   // Pivot each ear at the pinna base, independently of the turn.
   float tip=smoothstep(.55,.95,p.y)*smoothstep(.46,.82,abs(p.x));
   float flick=tip*(p.x>0.?ear:-.038);
   p.xy+=vec2(flick,-flick*.68);

   // Shorten the projection of the muzzle without flattening the nose.
   p.z-=.175*smoothstep(.73,1.48,p.z);
   vec3 v=turn(p);
   vec2 xy=centre.xy+v.xy*vec2(1,-1)*centre.z*(1.+.018*v.z);
   if(body>.5){xy=vec2(1284.-113.*smoothstep(-2.39,-.08,p.y)-31.*smoothstep(-.7,0.,angles.x),298.)+vec2(p.x*281.,-p.y*243.);v.z=p.z-1.55;}
   gl_Position=vec4(xy.x/680.-1.,1.-xy.y/411.,-v.z*.25,1.);
 }`,U=`#version 300 es
 precision highp float;
 uniform vec3 angles;
 uniform float blink,body;
 uniform vec2 gaze;
 uniform sampler2D pelt;
 in vec3 normal;
 in vec3 local;
 in float kind;
 out vec4 color;
 float hash(vec2 p){
   vec3 p3=fract(p.xyx*.1031);
   p3+=dot(p3,p3.yzx+33.33);
   return fract((p3.x+p3.y)*p3.z);
 }
 float value(vec2 p){
   vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
   return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
 }
 void main(){
   float grain=hash(gl_FragCoord.xy);
   if(kind>=5.){
     color=vec4(.981,.936,.845,(kind-5.)*.79);return;
   }

   vec3 n=normalize(normal);
   vec3 light=normalize(vec3(-.61,.86,.43));
   float key=max(0.,dot(n,light));
   float rim=pow(1.-abs(n.z),3.);
   float bounce=max(0.,dot(n,normalize(vec3(.91,.32,-.57))));
   float spec=pow(max(0.,dot(n,normalize(light+vec3(0,0,1)))),9.);
   vec3 fur=vec3(.014,.014,.018)+vec3(.089,.081,.077)*key+vec3(.063,.058,.05)*spec;
   fur+=vec3(.154,.13,.115)*bounce+vec3(.085,.073,.064)*rim*key;
   vec2 uv=local.xy+.34*local.z;
   float fleck=value(uv*vec2(88.,84.));
   fur*=.87+.16*fleck+.09*value(uv*9.)+.14*(grain-.5);
   vec2 u=vec2(abs(local.x),local.y);
   // UV seams lie behind the cheeks. The eyes and the lips sit at the
   // corresponding changes of curvature in the actual surface.
   if(body>.5){
     vec3 neck=texture(pelt,vec2(.476+sin(local.x*1.94+local.y*.34)*.19,.164+sin(local.y*2.2+local.x*.27)*.101)).rgb;
     fur=(fur*.66+neck*.53)*(.35+.46*smoothstep(.52,1.37,length(local.xy-vec2(-.45,-.28))));
   }else{
     float y=local.y;
     // Project the original frontal study onto brow, nose and jowls.
     float fx=.448+.026*smoothstep(.03,.56,-y);
     float fy=.386-(y-.05)*.414;
     fy+=.066*smoothstep(-.09,.39,-y)+.064*smoothstep(.62,.95,-y);
     vec2 uvFront=vec2(.5+local.x*fx,fy);
     vec2 socket=vec2(local.x<0.?.338:.663,.386);
     vec2 brow=(uvFront-socket)/vec2(.065,.058);
     float arch=brow.y+.19*sign(local.x)*brow.x;
     // Lift just the upper lid, preserving the shape of the lower rim.
     uvFront.y+=.003*(1.-smoothstep(-.47,.24,arch))*(1.-smoothstep(.65,1.25,length(brow)));
     vec3 front=texture(pelt,uvFront).rgb;
     vec2 eye=(uvFront-socket)/vec2(.062,.045);
     float iris=1.-smoothstep(.72,1.05,length(eye));
     float zone=smoothstep(-.22,.42,local.z);
     float side=smoothstep(.73,.99,abs(local.x));
     vec2 uvSide=vec2(.829+.074*sin((local.z-.187)*4.+local.y*.54),.428-.297*local.y);
     vec3 sideCoat=texture(pelt,uvSide).rgb;
     float wrap=max(1.-zone,side)*(1.-smoothstep(.48,.72,local.y));
     wrap=max(wrap,.83*(1.-smoothstep(.44,.7,abs(local.x)))*(1.-smoothstep(.24,.45,local.z)));
     vec3 coat=mix(front,sideCoat,wrap);
     // Keep the printed ear rim off the sculpted edge of the pinna.
     float pinna=smoothstep(.51,.80,local.y)*smoothstep(.43,.64,u.x);
     vec3 earTuft=texture(pelt,vec2(.356+.15*local.z,.405+.10*abs(local.x)-.25*local.y)).rgb;
     coat=mix(coat,earTuft,.44*pinna);
     float flank=smoothstep(.49,.91,u.x)*(1.-smoothstep(.36,.69,u.y));
     vec3 tuft=texture(pelt,vec2(.515+.146*sin(local.z*3.3+.58*local.y),.181-.128*sin(local.y*3.9+.48*local.z))).rgb;
     coat=mix(coat,tuft,.23*flank);
     float center=smoothstep(-.56,.66,local.z);
     float face=mix(.6,1.,center);
     float emphasis=iris*zone;
     vec3 leather=coat*(.78+.26*key)+fur*.24;
     // The original print is almost black. Suppress large rosettes but
     // preserve the fine hair and contour light at the same exposure.
     vec3 undercoat=textureLod(pelt,uvFront,4.3).rgb;
     float velvet=.35*zone*(1.-iris)*(1.-smoothstep(.52,.86,u.x));
     coat-=velvet*(undercoat-vec3(.072,.066,.063));
     fur=fur*(.39-.28*face)+coat*(.58+.39*face)*(.96+.14*key);
     if(kind==2.)fur=leather;
     // The iris rolls inside a fixed, sloping socket. The upper lid
     // travels farther than the lower lid and meets it below centre.
     if(emphasis>.0) {
       float side=sign(local.x);
       float arc=eye.y+.24*side*eye.x;
       float upper=-.55+.39*eye.x*eye.x;
       float lower=.59-.59*eye.x*eye.x;
       float seam=mix(upper,lower,.74);
       float gap=min(arc-mix(upper,seam,blink),mix(lower,seam,blink)-arc);
       float opening=smoothstep(-.08,.05,gap)*(1.-smoothstep(.93,1.,blink));
       vec2 offset=gaze*(1.-smoothstep(.31,.88,length(eye)));
       vec3 gold=texture(pelt,uvFront-offset).rgb*vec3(1.4,1.24,1.02);
       vec2 glint=uvFront-offset-vec2(side<0.?.339:.662,.371);
       gold+=vec3(.72,.69,.61)*exp(-dot(glint,glint)*128000.);
       vec3 eyelid=texture(pelt,uvFront-vec2(0,.069)).rgb*.69;
       float crease=1.-smoothstep(0.,.068,abs(arc-seam));
       eyelid*=1.-crease*.85;
       fur=mix(fur,mix(mix(front,eyelid,smoothstep(0.,.42,blink)),gold,opening),emphasis);
     }
   }
   if(kind>=4.){
     float t=kind-4.;
     fur+=vec3(.126,.107,.09)*t*(key+.21);
     color=vec4(fur,.046+.37*t);
   }else color=vec4(fur,1.);
 }`;function N(o){const e=o.getContext("webgl2",{alpha:!0,antialias:!0,premultipliedAlpha:!1,preserveDrawingBuffer:!0});if(!e)return;const n=e.createProgram();for(const[t,c]of[[e.VERTEX_SHADER,S],[e.FRAGMENT_SHADER,U]]){const f=e.createShader(t);if(e.shaderSource(f,c),e.compileShader(f),!e.getShaderParameter(f,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(f));e.attachShader(n,f)}if(e.linkProgram(n),e.useProgram(n),!e.getProgramParameter(n,e.LINK_STATUS))throw Error(e.getProgramInfoLog(n));e.enable(e.DEPTH_TEST),e.enable(e.BLEND),e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);function u(t,c){const f=e.createVertexArray();e.bindVertexArray(f),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,t,e.STATIC_DRAW),[3,3,1].forEach((s,x)=>{e.vertexAttribPointer(x,s,e.FLOAT,!1,28,x*12),e.enableVertexAttribArray(x)});const i=c?c.length:t.length/7;return c&&(e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ELEMENT_ARRAY_BUFFER,c,e.STATIC_DRAW)),()=>{e.bindVertexArray(f),c?e.drawElements(e.TRIANGLES,i,e.UNSIGNED_INT,0):e.drawArrays(e.LINES,0,i)}}const a={};for(const t of["body","angles","centre","blink","gaze","ear"])a[t]=e.getUniformLocation(n,t);const r=(t,c)=>e.uniform1f(a[t],c),{skull:d,breast:l,nose:h,whiskers:m}=sculptCat(),p=e.createTexture();e.bindTexture(e.TEXTURE_2D,p),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,window.pelt),e.generateMipmap(e.TEXTURE_2D),e.uniform1i(e.getUniformLocation(n,"pelt"),0);const v=t=>u(t.verts,t.idx),g=v(d),y=u(d.hair),E=v(l),w=u(l.hair),T=v(h),_=u(m);return(t,c,f,i,s,x)=>{e.viewport(0,0,o.width,o.height),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT);const z=i?0:Math.sin(c*1.66),L=i?0:Math.exp(-(((c+3.1)%9.7-5.5)**2)*25),R=Math.sin(Math.PI*t),M=1-(1-t)**2,B=-.815+.766*t+.026*t*f;e.uniform3f(a.angles,B,.229-.217*M-.045*R+.022*t*x,.155-.13*M-.018*R+z*.004),e.uniform3f(a.centre,1042-53*t,296-20*M+z*1.75,238+8*t),e.uniform2f(a.gaze,.002+.013*R+.006*t*s,.006*(1-M)+.004*t*x),r("ear",L*.066+.047*(1-t));const F=(c+1.15)%6.87-5.89;r("blink",i?0:Math.exp(-F*F*(F<0?175:76))),r("body",1),E(),e.depthMask(!1),w(),e.depthMask(!0),r("body",0),g(),T(),e.depthMask(!1),y(),_(),e.depthMask(!0)}}let A;function D(){const o=document.createElement("div");o.id="inBloom",o.setAttribute("aria-hidden","true"),o.innerHTML='<div class="painting"><canvas></canvas><canvas class="front-orchid"></canvas></div>';const[e,n]=o.querySelectorAll("canvas"),u=o.firstChild;function a(){const l=innerWidth,h=innerHeight,m=l/h<1.3,p=m?Math.max(l*1.19,h*.996):Math.max(l,h*1360/822),v=p*822/1360;Object.assign(u.style,{width:p+"px",height:v+"px",left:(l-p)*(m?.879:.67)+"px",top:(h-v)*(m?1:.41)+"px"});const g=Math.min(1.8,Math.max(1.25,devicePixelRatio),2310/p);for(const y of[e,n])y.width!==Math.round(p*g)&&(y.width=Math.round(p*g),y.height=Math.round(v*g))}a();const r=makeOrchids(n),d=N(e);return d?(document.body.insertBefore(o,document.querySelector("#inside")),{layer:o,flower:r,animal:d,fit:a}):null}const b=o=>(o=Math.min(1,Math.max(0,o)),o*o*(3-2*o));function I(o){if(A||(A=D()),!A)return;A.layer.style.opacity=0;const{layer:e,flower:n,animal:u,fit:a}=A;a();const r=matchMedia("(prefers-reduced-motion:reduce)").matches;u(0,0,0,!0,0,0),n(0,0,0);const d=Math.max(o+3e3,performance.now());let l,h=-1,m=0,p=0,v=0,g=0,y=0,E=-1;function w(i){if(i<d){l=requestAnimationFrame(w);return}const s=(i-d)*.001,x=s-h;if(r||x>=.032){h=s,y+=(m-y)*(1-Math.exp(-x*4.3));const z=r?1:E<0?b((s-.48)/1.92):1-b((s-E)/1.26)+b((s-E-1.89)/1.85),L=1-Math.exp(-x*13);v+=(m-v)*L,g+=(p-g)*L,u(z,s,y,r,v,g),n(r?1:b(s/1.68),r?0:s,y);const R=r?1:b(s/.42);e.style.opacity=R,e.firstChild.style.opacity=b((s-.11)/.31)}r||(l=requestAnimationFrame(w))}function T(i){m=i.clientX*2/innerWidth-1,p=i.clientY*2/innerHeight-1}function _(){m=p=0}function t(i){i.pointerType==="touch"&&_()}function c(i){h<2.55||i.target.closest("a,button,header")||h-E<3.8||(E=h)}function f(){a(),r&&w(performance.now())}return addEventListener("resize",f),addEventListener("pointermove",T),addEventListener("pointerdown",T),addEventListener("pointerup",t),document.addEventListener("pointerleave",_),addEventListener("click",c),l=requestAnimationFrame(w),()=>{cancelAnimationFrame(l),removeEventListener("resize",f),removeEventListener("pointermove",T),removeEventListener("pointerdown",T),removeEventListener("pointerup",t),document.removeEventListener("pointerleave",_),removeEventListener("click",c),e.style.opacity=0}}let k;function P(){if(k&&(k(),k=null),location.hash==="#contact"&&!matchMedia("(prefers-reduced-motion:reduce)").matches){const o=performance.now(),e=()=>{try{k=I(o)}catch(a){console.warn("展画模式",a)}};let n=0,u=!0;if(!window.loadCoat){const a=document.createElement("script");a.src="./coat.js";const r=new Promise((d,l)=>{a.onload=d,a.onerror=l});document.head.append(a),window.loadCoat=r.then(()=>window.pelt.decode())}window.loadCoat.then(()=>{u&&(n=requestAnimationFrame(e))}).catch(()=>{}),k=()=>{u=!1,cancelAnimationFrame(n)}}}window.addEventListener("hashchange",P),P()})();
