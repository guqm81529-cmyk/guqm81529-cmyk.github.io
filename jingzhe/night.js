(()=>{const M=`#version 300 es
 layout(location=0) in vec3 P;
 layout(location=1) in vec3 N;
 layout(location=2) in float K;
 uniform vec3 angles;
 uniform vec3 centre;
 uniform float body;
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

   vec3 v=turn(p);
   vec2 xy=centre.xy+v.xy*vec2(1,-1)*centre.z*(1.+.043*v.z);
   if(body>.5){xy=vec2(1316.-87.*smoothstep(-1.22,0.,angles.x)*smoothstep(-2.8,-.25,p.y),279.)+vec2(p.x,-p.y)*261.;v.z=p.z-1.55;}
   gl_Position=vec4(xy.x/680.-1.,1.-xy.y/411.,-v.z*.25,1.);
 }`,z=`#version 300 es
 precision highp float;
 uniform vec3 angles;
 uniform float blink,body;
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
     color=vec4(.981,.936,.845,(kind-5.)*.58);return;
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
     fur=(fur*.62+neck*.36)*(.34+.59*smoothstep(.54,1.42,length(local.xy-vec2(-.69,-.14))));
   }else{
     float y=local.y;
     float a=clamp(.07-y,0.,.63);
     float fx=.444+min(.024,.065*a);
     float fy=.386-(y-.05)*.391;
     if(y<.05)fy=.386+min(a-.02,.401)*.61+.379*max(0.,a-.421)+max(-y-.56,0.)*.485;
     vec2 uvFront=vec2(.5+local.x*fx,fy);
     vec3 front=texture(pelt,uvFront).rgb;
     vec2 eye=(uvFront-vec2(local.x<0.?.338:.663,.386))/vec2(.062,.045);
     float iris=1.-smoothstep(.73,1.07,length(eye));
     float zone=smoothstep(-.22,.42,local.z);
     float side=smoothstep(.54,.96,abs(local.x));
     vec2 uvSide=vec2(.829+.074*sin((local.z-.187)*4.+local.y*.54),.428-.297*local.y);
     vec3 sideCoat=texture(pelt,uvSide).rgb;
     float wrap=max(1.-zone,side)*(1.-smoothstep(.48,.72,local.y));
     wrap=max(wrap,.83*(1.-smoothstep(.44,.7,abs(local.x)))*(1.-smoothstep(.24,.45,local.z)));
     vec3 coat=mix(front,sideCoat,wrap);
     float flank=smoothstep(.49,.91,u.x)*(1.-smoothstep(.36,.69,u.y));
     vec3 tuft=texture(pelt,vec2(.515+.146*sin(local.z*3.3+.58*local.y),.181-.128*sin(local.y*3.9+.48*local.z))).rgb;
     coat=mix(coat,tuft,.39*flank);
     float center=smoothstep(-.56,.66,local.z);
     float face=mix(.6,1.,center);
     float emphasis=iris*zone;
     vec3 leather=coat*(.78+.26*key)+fur*.24;
     fur=fur*(.46-.23*face)+coat*(.48+.43*face)*(.88+.23*key);
     if(kind==2.)fur=leather;
     if(emphasis>.0) {
       vec3 gold=front*vec3(1.20,1.15,1.06);
       float blinkMask=1.-smoothstep(.04,.23,abs(eye.y-.14*sign(local.x)*eye.x)+blink*.91-.4);
       vec3 eyelid=texture(pelt,uvFront-vec2(0,.068)).rgb*.62;
       fur=mix(fur,mix(eyelid,gold,blinkMask),emphasis);
     }
   }
   if(kind>=4.){
     float t=kind-4.;
     fur+=vec3(.126,.107,.09)*t*(key+.21);
     color=vec4(fur,.046+.37*t);
   }else color=vec4(fur,1.);
 }`;function P(o){const e=o.getContext("webgl2",{alpha:!0,antialias:!0,premultipliedAlpha:!1,preserveDrawingBuffer:!0});if(!e)return;const i=e.createProgram();for(const[t,c]of[[e.VERTEX_SHADER,M],[e.FRAGMENT_SHADER,z]]){const y=e.createShader(t);if(e.shaderSource(y,c),e.compileShader(y),!e.getShaderParameter(y,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(y));e.attachShader(i,y)}if(e.linkProgram(i),e.useProgram(i),!e.getProgramParameter(i,e.LINK_STATUS))throw Error(e.getProgramInfoLog(i));e.enable(e.DEPTH_TEST),e.enable(e.BLEND),e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);function a(t,c){const y=e.createVertexArray();e.bindVertexArray(y),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,t,e.STATIC_DRAW),[3,3,1].forEach((w,R)=>{e.vertexAttribPointer(R,w,e.FLOAT,!1,28,R*12),e.enableVertexAttribArray(R)});const A=c?c.length:t.length/7;return c&&(e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ELEMENT_ARRAY_BUFFER,c,e.STATIC_DRAW)),()=>{e.bindVertexArray(y),c?e.drawElements(e.TRIANGLES,A,e.UNSIGNED_INT,0):e.drawArrays(e.LINES,0,A)}}const n={};for(const t of["body","angles","centre","blink"])n[t]=e.getUniformLocation(i,t);const h=(t,c)=>e.uniform1f(n[t],c),{skull:p,breast:m,nose:x,whiskers:E}=sculptCat(),f=e.createTexture();e.bindTexture(e.TEXTURE_2D,f),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,window.pelt),e.generateMipmap(e.TEXTURE_2D),e.uniform1i(e.getUniformLocation(i,"pelt"),0);const r=t=>a(t.verts,t.idx),u=r(p),l=a(p.hair),v=r(m),d=a(m.hair),s=r(x),_=a(E);return(t,c,y,A)=>{e.viewport(0,0,o.width,o.height),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT);const w=A?0:Math.sin(c*2.25);e.uniform3f(n.angles,-1.219*(1-t)+t*y*.035,.401*(1-t)+.043*t-.111*Math.sin(t*Math.PI),.152*(1-t)+w*.004),e.uniform3f(n.centre,1033-t*8,272+34*t+w*1.8,239+7*t),h("blink",A?0:Math.exp(-(((c+.64)%8-4.52)**2)*156)),h("body",1),v(),e.depthMask(!1),d(),e.depthMask(!0),h("body",0),u(),s(),e.depthMask(!1),l(),_(),e.depthMask(!0)}}let T;function S(){const o=document.createElement("div");o.id="inBloom",o.setAttribute("aria-hidden","true"),o.innerHTML='<div class="painting"><canvas></canvas><canvas></canvas><canvas class="front-orchid"></canvas></div>';const[e,i,a]=o.querySelectorAll("canvas"),n=o.firstChild;function h(){const f=innerWidth,r=innerHeight,u=f/r<1.3,l=u?Math.max(f*1.19,r*.996):Math.max(f,r*1.61),v=l*822/1360;Object.assign(n.style,{width:l+"px",height:v+"px",left:(f-l)*(u?.879:.67)+"px",top:(r-v)*(u?.99:.41)+"px"});const d=Math.min(1.68,Math.max(1.34,devicePixelRatio),2410/l);for(const s of[i,e,a])s.width!==Math.round(l*d)&&(s.width=Math.round(l*d),s.height=Math.round(v*d))}h();const p=makeOrchids(e),m=P(i),x=a.getContext("2d"),E=(...f)=>{if(p(...f),!x)return;const r=Math.floor(e.width*.68),u=Math.floor(e.height*.66),l=e.width-r,v=e.height-u;x.clearRect(r,u,l,v),x.drawImage(e,r,u,l,v,r,u,l,v)};return m?(document.body.insertBefore(o,document.querySelector("#inside")),{layer:o,flower:E,animal:m,fit:h}):null}const g=o=>(o=Math.min(1,Math.max(0,o)),o*o*(3-2*o));function L(){if(T||(T=S()),!T)return;const{layer:o,flower:e,animal:i,fit:a}=T;a();const n=matchMedia("(prefers-reduced-motion:reduce)").matches;let h,p,m=-1,x=0,E=0,f=-1;function r(d){h||(h=d);const s=(d-h)*.001,_=s-m;if(n||_>=.032){m=s,E+=(x-E)*(1-Math.exp(-_*4.3));const t=n?1:f<0?g((s-1.32)/2.28):1-g((s-f)/1.26)+g((s-f-1.89)/1.85);i(t,s,E,n),e(n?1:g((s-.54)/1.59),n?0:s,E);const c=n?1:g((s-.64)/.65);o.style.opacity=c,o.style.filter=c===1?"none":"brightness("+(1-.42*Math.sin(c*Math.PI))+")"}n||(p=requestAnimationFrame(r))}function u(d){x=d.clientX*2/innerWidth-1}function l(d){m<3.6||d.target.closest("a,button,header")||m-f<3.8||(f=m)}function v(){a(),n&&r(performance.now())}return addEventListener("resize",v),addEventListener("pointermove",u),addEventListener("click",l),p=requestAnimationFrame(r),()=>{cancelAnimationFrame(p),removeEventListener("resize",v),removeEventListener("pointermove",u),removeEventListener("click",l),o.style.opacity=0}}let b;function k(){if(b&&(b(),b=null),location.hash==="#contact"){const o=()=>{try{b=L()}catch(a){console.warn("展画模式",a)}};let e=0,i=!0;if(!window.loadCoat){const a=document.createElement("script");a.src="./coat.js";const n=new Promise((h,p)=>{a.onload=h,a.onerror=p});document.head.append(a),window.loadCoat=n.then(()=>window.pelt.decode())}window.loadCoat.then(()=>{i&&(e=requestAnimationFrame(o))}).catch(()=>{}),b=()=>{i=!1,cancelAnimationFrame(e)}}}window.addEventListener("hashchange",k),k()})();
