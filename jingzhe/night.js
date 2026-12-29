(()=>{const U=`#version 300 es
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
   if(body<.5){
     // Keep the muzzle, leather and whisker roots in a common skull space.
     // The orbital ridge stays fixed while the nasal bridge drops forward.
     float bridge=smoothstep(.0,.39,-p.y);
     float jaw=smoothstep(.36,.93,-p.y);
     p.y-=.092*bridge+.076*jaw;
     p.x*=1.+.084*bridge*(1.-smoothstep(.35,.72,abs(p.x)));
     p.z-=.069*smoothstep(.76,1.46,p.z);
     float tip=smoothstep(.43,.83,p.y)*smoothstep(.46,.82,abs(p.x));
     float flick=tip*(p.x>0.?ear:-.022);
     p.xy+=vec2(flick,-flick*.68);
   }
   vec3 v=turn(p);
   vec2 xy=centre.xy+v.xy*vec2(1,-1)*centre.z*(1.+.018*v.z);
   if(body>.5){
     // The nape follows the base of the skull, the chest stays planted.
     float reach=smoothstep(-1.9,.76,p.y);
     float roll=smoothstep(-1.12,-.19,angles.x);
     vec2 spine=vec2(1342.-(72.+67.*roll)*reach-44.*roll,280.+80.*roll);
     xy=spine+vec2(p.x*308.,-p.y*266.);
     v.z=p.z-1.55;
   }
   gl_Position=vec4(xy.x/680.-1.,1.-xy.y/411.,-v.z*.25,1.);
 }`,D=`#version 300 es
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
     fur=(fur*.66+neck*.53)*(.32+.5*smoothstep(.51,1.46,length(local.xy-vec2(-.45,-.28))));
   }else{
     float y=local.y;
     // Project the original frontal study onto brow, nose and jowls.
     float fx=.464+.004*smoothstep(.03,.56,-y);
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
     coat=mix(coat,tuft,.31*flank);
     float center=smoothstep(-.56,.66,local.z);
     float face=mix(.6,1.,center);
     float emphasis=iris*zone;
     vec2 nostril=vec2(u.x-.133,y+.343-.35*(u.x-.133))/vec2(.076,.044);
     float alar=smoothstep(1.29,1.36,local.z)*(1.-smoothstep(.48,1.2,length(nostril)));
     vec3 leather=coat*(.78+.26*key)+fur*.24;
     // The original print is almost black. Suppress large rosettes but
     // preserve the fine hair and contour light at the same exposure.
     vec3 undercoat=textureLod(pelt,uvFront,4.3).rgb;
     float velvet=.42*zone*(1.-iris)*(1.-smoothstep(.5,.84,u.x));
     vec3 diffuse=textureLod(pelt,uvFront,6.25).rgb;
     float crown=smoothstep(.09,.34,y)*(1.-smoothstep(.44,.78,y)*smoothstep(.38,.8,u.x));
     float browbone=exp(-27.*pow(abs(y-.194-.18*(u.x-.36)),2.))*(1.-smoothstep(.27,.74,u.x));
     coat=mix(coat,coat-undercoat*.74+diffuse*.62,crown*.9);
     velvet*=1.-.55*crown;
     coat-=velvet*(undercoat-vec3(.072,.066,.063));
     float edge=rim*key;
     float contour=(.09+.28*spec+.48*edge+.13*browbone)*(.56+.44*zone);
     fur=fur*contour+coat*(.54+.33*face)*(.83+.24*key);
     fur+=vec3(.057,.051,.042)*spec*(.31+.56*crown+.32*browbone);
     // Darken the lower plane of the nose and catch a fine line on the upper edge.
     if(kind==2.)fur=leather*(.56+.38*key)+vec3(.05,.043,.037)*spec;
     fur*=1.-.88*alar;
     float mane=smoothstep(.27,.72,u.x)*(1.-smoothstep(-.34,.29,y));
     fur+=vec3(.03,.026,.021)*(rim+.43*bounce)*mane;
     // The iris rolls inside a fixed, sloping socket. The upper lid
     // travels farther than the lower lid and meets it below centre.
     if(emphasis>.0) {
       float side=sign(local.x);
       float arc=eye.y+.24*side*eye.x;
       float upper=-.56+.39*eye.x*eye.x;
       float lower=.59-.59*eye.x*eye.x;
       float seam=mix(upper,lower,.74);
       float gap=min(arc-mix(upper,seam,blink),mix(lower,seam,blink)-arc);
       float opening=smoothstep(-.08,.05,gap)*(1.-smoothstep(.93,1.,blink));
       vec2 offset=gaze*(1.-smoothstep(.31,.88,length(eye)));
       vec3 gold=texture(pelt,uvFront-offset).rgb*vec3(1.34,1.21,1.03);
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
 }`;function N(o){const e=o.getContext("webgl2",{alpha:!0,antialias:!0,premultipliedAlpha:!1,preserveDrawingBuffer:!0});if(!e)return;const n=e.createProgram();for(const[t,c]of[[e.VERTEX_SHADER,U],[e.FRAGMENT_SHADER,D]]){const h=e.createShader(t);if(e.shaderSource(h,c),e.compileShader(h),!e.getShaderParameter(h,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(h));e.attachShader(n,h)}if(e.linkProgram(n),e.useProgram(n),!e.getProgramParameter(n,e.LINK_STATUS))throw Error(e.getProgramInfoLog(n));e.enable(e.DEPTH_TEST),e.enable(e.BLEND),e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);function u(t,c){const h=e.createVertexArray();e.bindVertexArray(h),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,t,e.STATIC_DRAW),[3,3,1].forEach((p,r)=>{e.vertexAttribPointer(r,p,e.FLOAT,!1,28,r*12),e.enableVertexAttribArray(r)});const w=c?c.length:t.length/7;return c&&(e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ELEMENT_ARRAY_BUFFER,c,e.STATIC_DRAW)),()=>{e.bindVertexArray(h),c?e.drawElements(e.TRIANGLES,w,e.UNSIGNED_INT,0):e.drawArrays(e.LINES,0,w)}}const a={};for(const t of["body","angles","centre","blink","gaze","ear"])a[t]=e.getUniformLocation(n,t);const m=(t,c)=>e.uniform1f(a[t],c),{skull:i,breast:v,nose:f,whiskers:s}=sculptCat(),d=e.createTexture();e.bindTexture(e.TEXTURE_2D,d),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,window.pelt),e.generateMipmap(e.TEXTURE_2D),e.uniform1i(e.getUniformLocation(n,"pelt"),0);const x=t=>u(t.verts,t.idx),T=x(i),l=u(i.hair),y=x(v),g=u(v.hair),E=x(f),b=u(s);return(t,c,h,w,p,r,k)=>{e.viewport(0,0,o.width,o.height),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT);const R=w?0:Math.sin(c*1.66),L=w?0:Math.exp(-(((c+3.1)%9.7-5.5)**2)*25),A=Math.sin(Math.PI*t),F=1-(1-t)**2,C=-1.095+.794*t+.022*t*h;e.uniform3f(a.angles,C,.284-.218*F-.075*A+.018*t*r,.24-.189*F-.024*A+R*.004);const X=21+k.inset;e.uniform3f(a.centre,1036-X*t-7*A,251+7*t-7*A+R*1.6+k.drop*t,249-(8+k.drop*.19)*t),e.uniform2f(a.gaze,.004+.011*A+.005*t*p,.003+.005*(1-F)+.004*t*r),m("ear",L*.046+.035*(1-t));const S=(c+1.15)%6.87-5.89;m("blink",w?0:Math.exp(-S*S*(S<0?175:76))),m("body",1),y(),e.depthMask(!1),g(),e.depthMask(!0),m("body",0),T(),E(),e.depthMask(!1),l(),b(),e.depthMask(!0)}}let z;function I(){const o=document.createElement("div");o.id="inBloom",o.setAttribute("aria-hidden","true"),o.innerHTML='<div class="painting"><canvas></canvas><canvas class="front-orchid"></canvas></div>';const[e,n]=o.querySelectorAll("canvas"),u=o.firstChild,a={};function m(){const f=innerWidth,s=innerHeight,d=f/s<1.3,x=f/s<=.75,T=x?Math.min(1.105,Math.max(1.015,.98+(s-620)*72e-5)):1.28,l=d?Math.max(f*1.19,s*T):Math.max(f,s*1360/822),y=l*822/1360,g=(f-l)*(d?x?.819:.838:.67),E=(s-y)*(d?1:.41);a.inset=Math.min(66,Math.max(0,1265-(f-g)*1360/l)),a.drop=d?0:Math.min(48,19+Math.max(0,-E*1360/l)*.72),Object.assign(u.style,{width:l+"px",height:y+"px",left:g+"px",top:E+"px"});const b=Math.min(1.8,Math.max(1.25,devicePixelRatio),2310/l);for(const t of[e,n])t.width!==Math.round(l*b)&&(t.width=Math.round(l*b),t.height=Math.round(y*b))}m();const i=makeOrchids(n),v=N(e);return v?(document.body.insertBefore(o,document.querySelector("#inside")),{layer:o,flower:i,animal:v,frame:a,fit:m}):null}const _=o=>(o=Math.min(1,Math.max(0,o)),o*o*(3-2*o));function B(o){if(z||(z=I()),!z)return;z.layer.style.opacity=0;const{layer:e,flower:n,animal:u,frame:a,fit:m}=z;m();const i=matchMedia("(prefers-reduced-motion:reduce)").matches;u(0,0,0,!0,0,0,a),n(0,0,0);const v=Math.max(o+3e3,performance.now());let f,s=-1,d=0,x=0,T=0,l=0,y=0,g=-1;function E(p){if(p<v){f=requestAnimationFrame(E);return}const r=(p-v)*.001,k=r-s;if(i||k>=.032){s=r,y+=(d-y)*(1-Math.exp(-k*4.3));const R=i?1:g<0?_((r-.48)/1.92):1-_((r-g)/1.26)+_((r-g-1.89)/1.85),L=1-Math.exp(-k*13);T+=(d-T)*L,l+=(x-l)*L,u(R,r,y,i,T,l,a),n(i?1:_(r/1.68),i?0:r,y);const A=i?1:_(r/.42);e.style.opacity=A,e.firstChild.style.opacity=_(r/.22)}i||(f=requestAnimationFrame(E))}function b(p){d=p.clientX*2/innerWidth-1,x=p.clientY*2/innerHeight-1}function t(){d=x=0}function c(p){p.pointerType==="touch"&&t()}function h(p){s<2.55||p.target.closest("a,button,header")||s-g<3.8||(g=s)}function w(){m(),i&&E(performance.now())}return addEventListener("resize",w),addEventListener("pointermove",b),addEventListener("pointerdown",b),addEventListener("pointerup",c),document.addEventListener("pointerleave",t),addEventListener("click",h),f=requestAnimationFrame(E),()=>{cancelAnimationFrame(f),removeEventListener("resize",w),removeEventListener("pointermove",b),removeEventListener("pointerdown",b),removeEventListener("pointerup",c),document.removeEventListener("pointerleave",t),removeEventListener("click",h),e.style.opacity=0}}let M;function P(){if(M&&(M(),M=null),location.hash==="#contact"&&!matchMedia("(prefers-reduced-motion:reduce)").matches){const o=performance.now(),e=()=>{try{M=B(o)}catch(a){console.warn("展画模式",a)}};let n=0,u=!0;if(!window.loadCoat){const a=document.createElement("script");a.src="./coat.js";const m=new Promise((i,v)=>{a.onload=i,a.onerror=v});document.head.append(a),window.loadCoat=m.then(()=>window.pelt.decode())}window.loadCoat.then(()=>{u&&(n=requestAnimationFrame(e))}).catch(()=>{}),M=()=>{u=!1,cancelAnimationFrame(n)}}}window.addEventListener("hashchange",P),P()})();
