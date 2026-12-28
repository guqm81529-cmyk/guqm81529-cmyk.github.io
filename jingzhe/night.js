(()=>{const F=`#version 300 es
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

   vec3 v=turn(p);
   vec2 xy=centre.xy+v.xy*vec2(1,-1)*centre.z*(1.+.043*v.z);
   if(body>.5){xy=vec2(1303.-69.*smoothstep(-1.22,0.,angles.x)*smoothstep(-2.8,-.25,p.y),293.)+vec2(p.x*298.,-p.y*278.);v.z=p.z-1.55;}
   gl_Position=vec4(xy.x/680.-1.,1.-xy.y/411.,-v.z*.25,1.);
 }`,S=`#version 300 es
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
     fur=(fur*.66+neck*.53)*(.34+.59*smoothstep(.54,1.42,length(local.xy-vec2(-.69,-.14))));
   }else{
     float y=local.y;
     float a=clamp(.07-y,0.,.63);
     float fx=.444+min(.024,.065*a);
     float fy=.386-(y-.05)*.391;
     if(y<.05)fy=.386+min(a-.02,.401)*.61+.379*max(0.,a-.421)+max(-y-.56,0.)*.485;
     vec2 uvFront=vec2(.5+local.x*fx,fy);
     vec2 socket=vec2(local.x<0.?.338:.663,.386);
     vec2 brow=(uvFront-socket)/vec2(.065,.058);
     float arch=brow.y+.19*sign(local.x)*brow.x;
     // Lift just the upper lid, preserving the shape of the lower rim.
     uvFront.y+=.009*(1.-smoothstep(-.47,.24,arch))*(1.-smoothstep(.65,1.25,length(brow)));
     vec3 front=texture(pelt,uvFront).rgb;
     vec2 eye=(uvFront-socket)/vec2(.062,.045);
     float iris=1.-smoothstep(.72,1.05,length(eye));
     float zone=smoothstep(-.22,.42,local.z);
     float side=smoothstep(.54,.96,abs(local.x));
     vec2 uvSide=vec2(.829+.074*sin((local.z-.187)*4.+local.y*.54),.428-.297*local.y);
     vec3 sideCoat=texture(pelt,uvSide).rgb;
     float wrap=max(1.-zone,side)*(1.-smoothstep(.48,.72,local.y));
     wrap=max(wrap,.83*(1.-smoothstep(.44,.7,abs(local.x)))*(1.-smoothstep(.24,.45,local.z)));
     vec3 coat=mix(front,sideCoat,wrap);
     // Keep the printed ear rim off the sculpted edge of the pinna.
     float pinna=smoothstep(.51,.80,local.y)*smoothstep(.43,.64,u.x);
     vec3 earTuft=texture(pelt,vec2(.356+.15*local.z,.405+.10*abs(local.x)-.25*local.y)).rgb;
     coat=mix(coat,earTuft,pinna);
     float flank=smoothstep(.49,.91,u.x)*(1.-smoothstep(.36,.69,u.y));
     vec3 tuft=texture(pelt,vec2(.515+.146*sin(local.z*3.3+.58*local.y),.181-.128*sin(local.y*3.9+.48*local.z))).rgb;
     coat=mix(coat,tuft,.39*flank);
     float center=smoothstep(-.56,.66,local.z);
     float face=mix(.6,1.,center);
     float emphasis=iris*zone;
     vec3 leather=coat*(.78+.26*key)+fur*.24;
     fur=fur*(.46-.23*face)+coat*(.48+.43*face)*(.88+.23*key);
     if(kind==2.)fur=leather;
     // The iris rolls inside a fixed, sloping socket. The upper lid
     // travels farther than the lower lid and meets it below centre.
     if(emphasis>.0) {
       float side=sign(local.x);
       float arc=eye.y+.24*side*eye.x;
       float upper=-.49+.39*eye.x*eye.x;
       float lower=.50-.53*eye.x*eye.x;
       float seam=mix(upper,lower,.74);
       float gap=min(arc-mix(upper,seam,blink),mix(lower,seam,blink)-arc);
       float opening=smoothstep(-.08,.05,gap)*(1.-smoothstep(.93,1.,blink));
       vec2 offset=gaze*(1.-smoothstep(.31,.88,length(eye)));
       vec3 gold=texture(pelt,uvFront-offset).rgb*vec3(1.54,1.37,1.11);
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
 }`;function I(o){const e=o.getContext("webgl2",{alpha:!0,antialias:!0,premultipliedAlpha:!1,preserveDrawingBuffer:!0});if(!e)return;const f=e.createProgram();for(const[t,l]of[[e.VERTEX_SHADER,F],[e.FRAGMENT_SHADER,S]]){const a=e.createShader(t);if(e.shaderSource(a,l),e.compileShader(a),!e.getShaderParameter(a,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(a));e.attachShader(f,a)}if(e.linkProgram(f),e.useProgram(f),!e.getProgramParameter(f,e.LINK_STATUS))throw Error(e.getProgramInfoLog(f));e.enable(e.DEPTH_TEST),e.enable(e.BLEND),e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);function c(t,l){const a=e.createVertexArray();e.bindVertexArray(a),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,t,e.STATIC_DRAW),[3,3,1].forEach((w,E)=>{e.vertexAttribPointer(E,w,e.FLOAT,!1,28,E*12),e.enableVertexAttribArray(E)});const s=l?l.length:t.length/7;return l&&(e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ELEMENT_ARRAY_BUFFER,l,e.STATIC_DRAW)),()=>{e.bindVertexArray(a),l?e.drawElements(e.TRIANGLES,s,e.UNSIGNED_INT,0):e.drawArrays(e.LINES,0,s)}}const n={};for(const t of["body","angles","centre","blink","gaze","ear"])n[t]=e.getUniformLocation(f,t);const u=(t,l)=>e.uniform1f(n[t],l),{skull:m,breast:p,nose:x,whiskers:b}=sculptCat(),d=e.createTexture();e.bindTexture(e.TEXTURE_2D,d),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,window.pelt),e.generateMipmap(e.TEXTURE_2D),e.uniform1i(e.getUniformLocation(f,"pelt"),0);const i=t=>c(t.verts,t.idx),h=i(m),r=c(m.hair),v=i(p),y=c(p.hair),g=i(x),M=c(b);return(t,l,a,s,w,E)=>{e.viewport(0,0,o.width,o.height),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT);const k=s?0:Math.sin(l*1.66),_=s?0:Math.exp(-(((l+3.1)%9.7-5.5)**2)*25),P=Math.sin(Math.PI*t);e.uniform3f(n.angles,-1.219+.69*t+t*a*.075,.302-.251*t-.075*P+t*E*.037,.174-.085*t+.023*P+k*.006),e.uniform3f(n.centre,1054-t*24,291-6*t+k*2.3,246+8*t),e.uniform2f(n.gaze,.009*Math.min(1,t*1.9)+w*.008,.004+E*.005),u("ear",_*.102+.043*(1-t));const z=(l+1.15)%6.87-5.89;u("blink",s?0:Math.exp(-z*z*(z<0?175:76))),u("body",1),v(),e.depthMask(!1),y(),e.depthMask(!0),u("body",0),h(),g(),e.depthMask(!1),r(),M(),e.depthMask(!0)}}let R;function U(){const o=document.createElement("div");o.id="inBloom",o.setAttribute("aria-hidden","true"),o.innerHTML='<div class="painting"><canvas></canvas><canvas></canvas><canvas class="front-orchid"></canvas></div>';const[e,f,c]=o.querySelectorAll("canvas"),n=o.firstChild;function u(){const d=innerWidth,i=innerHeight,h=d/i<1.3,r=h?Math.max(d*1.19,i*.996):Math.max(d,i*1360/822),v=r*822/1360;Object.assign(n.style,{width:r+"px",height:v+"px",left:(d-r)*(h?.879:.67)+"px",top:(i-v)*(h?1:.41)+"px"});const y=Math.min(1.68,Math.max(1.34,devicePixelRatio),2410/r);for(const g of[f,e,c])g.width!==Math.round(r*y)&&(g.width=Math.round(r*y),g.height=Math.round(v*y))}u();const m=makeOrchids(e),p=I(f),x=c.getContext("2d"),b=(...d)=>{if(m(...d),!x)return;const i=Math.floor(e.width*.68),h=Math.floor(e.height*.66),r=e.width-i,v=e.height-h;x.clearRect(i,h,r,v),x.drawImage(e,i,h,r,v,i,h,r,v)};return p?(document.body.insertBefore(o,document.querySelector("#inside")),{layer:o,flower:b,animal:p,fit:u}):null}const T=o=>(o=Math.min(1,Math.max(0,o)),o*o*(3-2*o));function N(){if(R||(R=U()),!R)return;const{layer:o,flower:e,animal:f,fit:c}=R;c();const n=matchMedia("(prefers-reduced-motion:reduce)").matches;let u,m,p=-1,x=0,b=0,d=0,i=0,h=0,r=-1;function v(a){u||(u=a);const s=(a-u)*.001,w=s-p;if(n||w>=.032){p=s,h+=(x-h)*(1-Math.exp(-w*4.3));const E=n?1:r<0?T((s-1.32)/2.28):1-T((s-r)/1.26)+T((s-r-1.89)/1.85),k=1-Math.exp(-w*13);d+=(x-d)*k,i+=(b-i)*k,f(E,s,h,n,d,i),e(n?1:T((s-.54)/1.59),n?0:s,h);const _=n?1:T((s-.64)/.65);o.style.opacity=_,o.style.filter=_===1?"none":"brightness("+(1-.42*Math.sin(_*Math.PI))+")"}n||(m=requestAnimationFrame(v))}function y(a){x=a.clientX*2/innerWidth-1,b=a.clientY*2/innerHeight-1}function g(){x=b=0}function M(a){a.pointerType==="touch"&&g()}function t(a){p<3.6||a.target.closest("a,button,header")||p-r<3.8||(r=p)}function l(){c(),n&&v(performance.now())}return addEventListener("resize",l),addEventListener("pointermove",y),addEventListener("pointerdown",y),addEventListener("pointerup",M),document.addEventListener("pointerleave",g),addEventListener("click",t),m=requestAnimationFrame(v),()=>{cancelAnimationFrame(m),removeEventListener("resize",l),removeEventListener("pointermove",y),removeEventListener("pointerdown",y),removeEventListener("pointerup",M),document.removeEventListener("pointerleave",g),removeEventListener("click",t),o.style.opacity=0}}let A;function L(){if(A&&(A(),A=null),location.hash==="#contact"){const o=()=>{try{A=N()}catch(c){console.warn("展画模式",c)}};let e=0,f=!0;if(!window.loadCoat){const c=document.createElement("script");c.src="./coat.js";const n=new Promise((u,m)=>{c.onload=u,c.onerror=m});document.head.append(c),window.loadCoat=n.then(()=>window.pelt.decode())}window.loadCoat.then(()=>{f&&(e=requestAnimationFrame(o))}).catch(()=>{}),A=()=>{f=!1,cancelAnimationFrame(e)}}}window.addEventListener("hashchange",L),L()})();
