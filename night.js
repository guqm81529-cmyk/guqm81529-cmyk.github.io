(()=>{const N=`#version 300 es
 precision highp float;
 layout(location=0) in vec3 position;
 layout(location=1) in vec2 kind;
 layout(location=2) in vec3 relaxed;
 out vec2 cartilage;
 uniform vec3 angles;
 uniform vec3 centre;
 uniform vec4 gesture;
 out vec3 local;
 out vec2 tag;
 out vec2 screen;
 mat2 spin(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
 void main(){
   vec3 p=position;
   tag=kind;local=position;cartilage=vec2(0.);
   if(kind.x>4.5){
      float flex=gesture.x*.92+.08*gesture.x*gesture.x;
      p.x-=kind.y*flex;
      p.y+=kind.y*.00046*(centre.y-310.);
      p.z+=kind.y*flex*.26;
      screen=p.xy;
      gl_Position=vec4(p.x/836.-1.,1.-p.y/470.5,.90-p.z*.00072,1.);
      return;
   }
   if(kind.x>2.5&&kind.x<3.5){
      screen=p.xy;
      gl_Position=vec4(p.x/836.-1.,1.-p.y/470.5,.99,1.);
      return;
   }
   if(kind.x>.5&&kind.x<1.5){
     vec3 folded=relaxed;
     folded.yz=vec2(0.,232.)+spin(.10908308)*(folded.yz-vec2(0.,232.));
     cartilage=vec2(.61566148*folded.x-.78801075*folded.z,folded.y);
     p=mix(relaxed,p,gesture.x);
     vec2 pivot=vec2(sign(p.x)*189.,-72.);
     p.xy=pivot+spin(sign(p.x)*gesture.y)*(p.xy-pivot);
   }else{
     p.y-=23.5*(1.-smoothstep(-226.,-78.,p.y));
   }
   if(kind.x>1.5&&kind.x<2.5)p.y+=gesture.z*kind.y*kind.y;
   p.yz=vec2(0.,232.)+spin(angles.y)*(p.yz-vec2(0.,232.));
   p.xz=spin(angles.x)*p.xz;
   p.xy=spin(angles.z)*p.xy;
   screen=p.xy*centre.z+centre.xy;
   gl_Position=vec4(screen.x/836.-1.,1.-screen.y/470.5,-p.z*.0015,1.);
 }`,C=`#version 300 es
 precision highp float;
 in vec2 cartilage;
 in vec3 local;
 in vec2 tag;
 in vec2 screen;
 uniform sampler2D print;
 uniform sampler2D ground;
 uniform vec4 gesture;
 uniform vec2 aim;
 out vec4 shade;
 vec3 read(vec2 p){return texture(print,p/vec2(1672.,941.)).rgb;}
 vec2 onPage(vec2 hv){return vec2(1230.,333.)+mat2(.927184,-.374607,.374607,.927184)*hv;}
 float ramp(float l,float h,float x){return smoothstep(l,h,x);}
 // Only uncover bare paper where the head moves. The shoulder and the
 // original painted orchid retain their actual position, colour and texture.
 vec3 studio(vec2 p){
   vec3 painted=read(p);
   float y=p.y,x=p.x;
   float left=ramp(775.,845.,x)*(1.-ramp(440.,474.,y))+ramp(890.,940.,x)*ramp(440.,474.,y);
   float shoulder=mix(1457.,1373.,ramp(454.,664.,y));
   float erase=left*(1.-ramp(shoulder-23.,shoulder+35.,x))*(1.-ramp(710.,730.,y));
   vec3 paper=read(vec2(80.+(x-775.)*.8,y))*.95;
   paper+=vec3(.021,.02,.017)*ramp(210.,689.,y);
   // Preserve every petal, including the shaded tip behind the muzzle.
   if(x>972.&&x<1006.&&y>582.&&y<623.){
     float edge=585.+.0174*(x-966.)*(x-966.);
     float rim=ramp(edge-.8,edge+.8,y)*(1.-ramp(598.,619.,y));
     vec3 ivory=read(vec2(1934.-x,y+1.5));
     painted=mix(painted,ivory,rim*(1.-ramp(.26,.63,painted.r)));
   }
   float petal=ramp(.23,.48,painted.r)*ramp(575.,581.,y)*(1.-ramp(1075.,1091.,x));
   petal=max(petal,ramp(645.,665.,y)*(1.-ramp(1031.,1091.,x)));
   petal=max(petal,ramp(600.,640.,y)*ramp(1206.,1252.,x));
   petal=max(petal,ramp(681.,705.,y)*ramp(1147.,1191.,x));
   if(y>247.&&y<541.&&x>1300.&&painted.r>.142)
     painted=min(painted,min(read(p+vec2(0.,5.)),read(p-vec2(0.,4.))));
   return mix(painted,paper,erase*(1.-petal));
 }
 void main(){
   float r=gesture.x;
   if(tag.x>4.5){
      // The inner neck curves beneath the jaw. Its pigment is taken from
      // the unoccluded lower shoulder and the base of the reference neck.
      float x=screen.x,y=screen.y;
      vec3 page=read(screen);
      vec2 q=vec2(1478.+.52*(local.x-1285.),553.+(y-200.)*.527);
      q.x=clamp(q.x,1399.,1668.);
      vec3 coat=mix(read(vec2(1485.+.55*(local.x-1370.),70.+.69*y)),read(q),ramp(105.,217.,y));
      vec2 uv=vec2(715.+(x-1205.)*1.12-(y-600.)*.33,1002.+(y-560.)*.74);
      vec3 throat=texture(ground,clamp(uv,vec2(517.,948.),vec2(1086.,1253.))/1254.).rgb;
      float inner=1.-ramp(1220.,1507.,x);
      float under=1.-ramp(378.,710.,y);
      float shadow=1.-.61*inner*(.53+.47*under);
      vec3 pigment=mix(coat,throat*vec3(.97,1.05,1.11),inner*ramp(419.,566.,y));
      vec3 neck=pigment*shadow;
      float keep=ramp(1401.,1502.,x);
      keep=max(keep,ramp(730.,924.,y)*ramp(1322.,1371.,x));
      keep=max(keep,ramp(1433.,1481.,x)*(1.-ramp(116.,235.,y)));
      // The original whiskers are thin and very light on a dark shoulder.
      if(x>1360.&&y>240.&&y<586.)page=mix(page,min(page,min(read(screen+vec2(0.,4.)),read(screen-vec2(0.,4.)))),ramp(.13,.23,page.r));
      vec3 col=mix(neck,page,keep);
      float yEdge=19.+.00194*pow(max(0.,1540.-x),2.);
      float line=y-yEdge+.91*sin(1.3*x)+.6*cos(.28*x);
      col=mix(studio(screen),col,ramp(-1.,8.,line));
      float flower=ramp(632.,648.,y)*(1.-ramp(1307.,1324.,x))*ramp(.26,.49,page.r);
      float stem=ramp(713.,749.,y)*(1.-ramp(750.,787.,y))*ramp(.085,.19,page.g)*(1.-ramp(1360.,1379.,x));
      col=mix(col,page,max(flower,stem));
      shade=vec4(col,1.);
      return;
   }
   if(tag.x>3.5){
      if(screen.y>576.&&screen.x<1081.&&read(screen).r>.36)discard;
      float light=tag.x-4.;
      vec3 fibre=vec3(.034,.027,.023)+vec3(.45,.41,.39)*light;
      shade=vec4(fibre,(1.-ramp(.0,.96,tag.y))*.53);
      return;
   }
   if(tag.x>2.5){shade=vec4(studio(screen),1.);return;}
   float side=sign(local.x);
   if(tag.x>1.5){
      float body=ramp(.0,.172,tag.y)*(1.-ramp(.5,1.,tag.y));
      float opacity=body*(tag.x-2.)*(2.63-.93*r);
      if(side<0.)opacity*=ramp(.04,.64,r)*.87;
      if(screen.y>463.&&screen.y<735.&&screen.x<1066.)
         opacity*=1.-ramp(.39,.65,read(screen).r);
      shade=vec4(.94,.83,.7,opacity);
      return;
   }
   // Orthographic calibration of the two paintings. The bridge hides the
   // far orbit at grazing angles. Never mirror the visible eye across it.
   vec3 p=local;
   float ca=.61566148,sa=.78801075;
   p.y-=23.5*(1.-ramp(-226.,-78.,p.y));
   float z=(p.z-232.)*.994056+p.y*.10887+232.;
   vec2 hv=vec2(ca*p.x-sa*z, .994056*p.y-.10887*(p.z-232.));
   if(tag.x>.5)hv=cartilage;
   vec2 front=local.xy/.6+vec2(631.,457.);
   float x=abs(p.x);

   if(tag.x<.5&&front.y<230.){
     float crown=91.+.00115*(front.x-631.)*(front.x-631.);
     front.y+=max(.0,crown-front.y)*.94+2.5*(1.-ramp(100.,192.,front.y));
   }
   vec3 pigment=read(onPage(hv));
   vec3 face=texture(ground,front/1254.).rgb;
   vec2 orbit=(vec2(abs(front.x-631.),front.y)-vec2(169.,449.));
   float eye=1.-ramp(.97,1.24,length(orbit/vec2(62.,50.)));
   float warmEye=1.-ramp(37.,57.,length(orbit));
   float brow=1.-ramp(0.,110.,abs(p.y+29.));
   float light=ramp(-165.,185.,p.x);
   // Preserve the texture of dark ink. The forehead, nose and pads catch
   // light at different angles, independent of the brightness of the iris.
   float bridge=(1.-ramp(35.,85.,x))*ramp(14.,116.,p.y)*(1.-ramp(153.,193.,p.y));
   float pads=ramp(108.,169.,p.y)*(1.-ramp(213.,267.,p.y));
   float cheek=ramp(59.,157.,x)*ramp(-56.,26.,p.y)*(1.-ramp(62.,174.,p.y));
   float value=.755+.15*light-.08*cheek-.055*pads+.154*bridge;
   vec3 tint=vec3(.899,.972,1.033)*value;
   // Motions of the eyelids are limited to the orbit. The eye corners
   // stay fixed while the upper and lower lids meet along the lash line.
   if(eye>.001&&tag.x<.5){
      vec2 relative=orbit-vec2(aim.x*side,aim.y)*eye;
      vec3 eyePaint=texture(ground,(front-aim*eye)/1254.).rgb;
      float u=relative.x/50.;
      float curve=relative.y+.26*relative.x;
      float arc=max(.0,1.-u*u);
      float upper=-26.*sqrt(arc)+gesture.w*41.*sqrt(arc);
      float lower=37.*sqrt(arc)-gesture.w*22.*sqrt(arc);
      vec2 lidUV=vec2(front.x,387.+relative.y*.28);
      vec3 lid=texture(ground,lidUV/1254.).rgb*.75;
      float fold=ramp(upper-3.,upper+1.,curve)*(1.-ramp(lower-1.,lower+3.,curve))*(1.-ramp(.31,.82,gesture.w));
      eyePaint=mix(eyePaint,lid*(1.-.37*gesture.w),(1.-fold)*ramp(.025,.16,gesture.w));
      eyePaint*=1.-.79*(1.-ramp(.25,3.1,abs(curve-upper)))*gesture.w;
      float shine=1.-ramp(.3,2.4,length(relative-vec2(side*3.,-15.)));
      eyePaint+=shine*vec3(.71,.65,.56)*fold;
      face=mix(face,eyePaint,eye);
      tint=mix(tint,vec3(.88+.14*light),warmEye);
   }
   // Long whiskers are individual ribbons, clear their painted paths
   // from the cheek without sacrificing the coat's short guard hairs.
   if(tag.x<.5 && x>83. && p.y>73.){
     float hairs=ramp(86.,140.,x)*ramp(81.,125.,p.y);
     vec3 shortFur=texture(ground,(front+vec2(0.,5.))/1254.).rgb;
     vec3 shadeFur=texture(ground,(front-vec2(0.,5.))/1254.).rgb;
     face=mix(face,min(face,max(shortFur,shadeFur)),hairs*ramp(.14,.28,face.r));
   }
   face*=tint;
   // The profile has paper and flowers outside its field of view. Prefer
   // the forward material where the side photograph cannot see the mesh.
   float hidden=1.-ramp(-168.,-74.,p.x);
   float weight=ramp(.03,.64,r);
   weight=max(weight,(1.-ramp(22.,96.,p.x))*ramp(239.,314.,p.y));
   weight=max(weight,hidden*ramp(0.,.14,r));
   weight=max(weight,eye*ramp(.018,.29,r));
   float nose=(1.-ramp(58.,126.,x))*ramp(36.,118.,p.y)*(1.-ramp(218.,259.,p.y));
   weight=max(weight,nose*ramp(.018,.241,r));
   float ear=step(.5,tag.x);
   float midEye=1.-ramp(26.,54.,length((hv-vec2(-117.,-7.))*vec2(.95,1.45)));
   float cheekMask=ramp(87.,120.,hv.y)*ramp(-226.,-134.,hv.x);
   vec3 brush=read(onPage(vec2(-48.+.36*hv.x,46.+.46*(hv.y-153.))));
   pigment=mix(pigment,min(pigment,min(brush,vec3(.117))),cheekMask*ramp(.098,.17,pigment.r));
   float isPaper=ramp(.038,.077,pigment.r-pigment.b)*ramp(.098,.224,pigment.r);
   float outside=(1.-midEye)*(1.-.97*nose)*max(isPaper,ramp(.27,.58,pigment.r));
   weight=max(weight,outside);
   weight=max(weight,ear*ramp(0.,.3,r));
   if(tag.x<.5&&hv.y>137.&&hv.y<259.&&hv.x< -222.){
      pigment=mix(pigment,face,ramp(.198,.317,pigment.r));
   }
   vec3 col=mix(pigment,face,weight);
   if(p.x<0.&&ear>.5)col=mix(min(pigment,vec3(.13,.121,.118)),face,ramp(.04,.48,r));
   float temple=ramp(124.,212.,x)*(1.-ramp(36.,217.,p.z));
   float edge=ramp(123.,206.,x)*ramp(75.,180.,p.y);
   float sideburn=(1.-ear)*max(temple,edge);
   vec3 collar=read(vec2(1468.+(screen.x-1370.)*.91,558.+.72*(screen.y-86.)));
   collar=min(collar,vec3(.157,.143,.136));
   col=mix(col,collar*(.59+.27*light),sideburn*(.03+.48*sin(r*3.14159)+.26*r));
   if(p.z<0.&&ear<.5)col*=1.-.42*ramp(0.,98.,-p.z);
   if(ear>.5)col*=.9+.10*light;
   if(local.x<0.&&eye>.0){
     float reveal=ramp(.21,.435,r);
     col*=1.-eye*(1.-reveal)*.83;
   }
   if(screen.y>582.&&screen.x<1075.&&screen.y<688.){
     vec3 bloom=read(screen);
     col=mix(col,bloom,ramp(.4,.58,bloom.r));
   }
   shade=vec4(col,1.);
 }`;function q(r){const e=r.getContext("webgl2",{alpha:!0,antialias:!0,premultipliedAlpha:!1,preserveDrawingBuffer:!0});if(!e)return;const a=e.createProgram();for(const[t,i]of[[e.VERTEX_SHADER,N],[e.FRAGMENT_SHADER,C]]){const l=e.createShader(t);if(e.shaderSource(l,i),e.compileShader(l),!e.getShaderParameter(l,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(l));e.attachShader(a,l)}if(e.linkProgram(a),e.useProgram(a),!e.getProgramParameter(a,e.LINK_STATUS))throw Error(e.getProgramInfoLog(a));e.enable(e.DEPTH_TEST),e.enable(e.BLEND),e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);function o(t,i,l){const g=e.createVertexArray();e.bindVertexArray(g),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,t,e.STATIC_DRAW),[3,2].forEach((_,w)=>{e.vertexAttribPointer(w,_,e.FLOAT,!1,20,w*12),e.enableVertexAttribArray(w)}),l&&(e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,l,e.STATIC_DRAW),e.vertexAttribPointer(2,3,e.FLOAT,!1,12,0),e.enableVertexAttribArray(2));const R=i?i.length:t.length/5;return i&&(e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ELEMENT_ARRAY_BUFFER,i,e.STATIC_DRAW)),()=>{e.bindVertexArray(g),i?e.drawElements(e.TRIANGLES,R,e.UNSIGNED_INT,0):e.drawArrays(e.LINES,0,R)}}for(const[t,i,l]of[[0,"print",window.pelt],[1,"ground",window.regard]]){e.activeTexture(e.TEXTURE0+t);const g=e.createTexture();e.bindTexture(e.TEXTURE_2D,g),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,l),e.generateMipmap(e.TEXTURE_2D),e.uniform1i(e.getUniformLocation(a,i),t)}const n=t=>o(t.verts,t.idx),{skull:c,whiskers:s,neck:p,ears:d,folded:f}=sculptCat(),h=o(d.verts,d.idx,f),v=n(p),u=o(new Float32Array([0,0,0,3,0,1672,0,0,3,0,0,941,0,3,0,1672,941,0,3,0]),new Uint32Array([0,1,2,2,1,3])),A=n(c),m=n(s),y=t=>e.getUniformLocation(a,t),k=y("centre"),S=y("angles"),U=y("gesture"),z=y("aim"),P=Math.PI/180;return(t,i,l,g,R,_,w)=>{e.viewport(0,0,r.width,r.height),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT);const L=g?0:Math.sin(i*1.41),D=g?0:Math.exp(-(((i+3.1)%9.7-5.2)**2)*28),x=Math.sin(Math.PI*t),G=1-(1-t)**2,V=52-48*t-1.63*t*l;e.uniform3f(S,P*V,P*(6.25-5.3*G+.81*x+1.1*t*_),P*(-22+20.2*t+1.4*x+.29*L*t)),e.uniform3f(k,1230-(11+w.inset)*t-19*x,333-24*t-11*x+1.7*L*t+w.drop*t,1+.027*t),e.uniform2f(z,3.6*x+.95*t+R*3.8*t,-2.2*x+_*2.7*t);const B=(i+1.15)%7.97-6.16,W=g?0:Math.exp(-B*B*(B<0?172:74));e.uniform4f(U,t,.041*D-.018*x,2.8*L+6*x,W),u(),v(),h(),A(),e.depthMask(!1),m(),e.depthMask(!0)}}let M;window.orchidFrame=(r,e)=>{if(M?.w===r&&M.h===e)return M;const a=r/e<=1.3,o=r/e<=.75,n=a?e*(o?.67:.79)*1672/941:Math.max(r,e*1672/941),c=n*941/1672,s=(r-n)*(a?o?.76:.83:.57),p=(e-c)*(a?1:.5),d=n/1672,f=Math.min(65,r*.08)*.53+6,h=[[761,510],[837,500],[948,590],[1022,625]],[v,u]=h.find(([m])=>s+m*d>=f)||h[h.length-1],A=[s+v*d,p+u*d];return M={w:r,h:e,width:n,height:c,left:s,top:p,phone:o,vertical:a,perch:A},M};let E;function O(){const r=document.createElement("div");r.id="inBloom",r.setAttribute("aria-hidden","true"),r.innerHTML='<div class="painting"><canvas></canvas></div>';const e=r.querySelector("canvas"),a=r.firstChild,o={};function n(){const{width:s,height:p,left:d,top:f,phone:h,vertical:v}=window.orchidFrame(innerWidth,innerHeight);o.inset=h?67:0,o.drop=v?0:Math.min(61,Math.max(0,-f*1672/s)*.55),Object.assign(a.style,{width:s+"px",height:p+"px",left:d+"px",top:f+"px"});const u=Math.min(2,Math.max(1.25,devicePixelRatio),2480/s);e.width!==Math.round(s*u)&&(e.width=Math.round(s*u),e.height=Math.round(p*u))}n();const c=q(e);return c?(e.addEventListener("webglcontextlost",s=>{s.preventDefault(),E?.layer===r&&(b?.(),b=null,E=null),r.remove()},{once:!0}),document.body.insertBefore(r,document.querySelector("#inside")),{layer:r,animal:c,frame:o,fit:n}):null}const T=r=>(r=Math.min(1,Math.max(0,r)),r*r*(3-2*r));function X(r){if(E||(E=O()),!E)return;E.layer.style.opacity=0;const{layer:e,animal:a,frame:o,fit:n}=E;n();const c=matchMedia("(prefers-reduced-motion:reduce)").matches;a(0,0,0,!0,0,0,o);const s=Math.max(r+3e3,performance.now());let p,d=-1,f=0,h=0,v=0,u=0,A=0,m=-1;function y(t){if(t<s){p=requestAnimationFrame(y);return}const i=(t-s)*.001,l=i-d,g=i<2.35||m>=0&&i-m<6.17,R=Math.abs((i+1.15)%7.97-6.16)<.24,_=Math.abs(f-v)+Math.abs(h-u)>.015;if(c||l>=(g||R||_?.015:.043)){d=i,A+=(f-A)*(1-Math.exp(-l*4.3));const w=c?1:m<0?T((i-.2)/2.08):1-T((i-m)/1.26)+T((i-m-4.26)/1.85),L=1-Math.exp(-l*13);v+=(f-v)*L,u+=(h-u)*L,a(w,i,A,c,v,u,o);const D=i-m,x=m<0?1:1-T((D-1.04)/.22)+T((D-4.26)/.23);e.style.opacity=c?1:x*T(i/.4)}c||(p=requestAnimationFrame(y))}function k(t){f=t.clientX*2/innerWidth-1,h=t.clientY*2/innerHeight-1}function S(){f=h=0}function U(t){t.pointerType==="touch"&&S()}function z(t){d<2.55||t.target.closest("a,button,header")||m>=0&&d-m<6.17||(m=d)}function P(){n(),c&&y(performance.now())}return addEventListener("resize",P),addEventListener("pointermove",k),addEventListener("pointerdown",k),addEventListener("pointerup",U),document.addEventListener("pointerleave",S),addEventListener("click",z),p=requestAnimationFrame(y),()=>{cancelAnimationFrame(p),removeEventListener("resize",P),removeEventListener("pointermove",k),removeEventListener("pointerdown",k),removeEventListener("pointerup",U),document.removeEventListener("pointerleave",S),removeEventListener("click",z),e.style.opacity=0}}let b;const I=matchMedia("(prefers-reduced-motion:reduce)");function H(){if(window.loadCoat)return window.loadCoat;if(location.protocol==="file:"){const r=e=>new Promise((a,o)=>{const n=document.createElement("script");n.src=e,n.onload=a,n.onerror=o,document.head.append(n)});window.loadCoat=Promise.all([r("./coat.js"),r("./regard.js")]).then(()=>Promise.all([window.pelt.decode(),window.regard.decode()]))}else{async function r(a,o){if(!window[a]?.naturalWidth)for(let n=0;n<2;n++){const c=new Image;c.decoding="async",c.src=o;try{await c.decode(),window[a]=c;return}catch(s){if(n||location.hash!=="#contact"||!navigator.onLine)throw s;await new Promise(p=>setTimeout(p,650))}}}const e=r("pelt","./web/ink.webp").then(()=>{document.body.style.setProperty("--contact-picture",'url("./web/ink.webp")')});window.loadCoat=Promise.all([e,r("regard","./web/regard.webp")])}return window.loadCoat.catch(()=>{window.loadCoat=null}),window.loadCoat}function F(){if(b&&(b(),b=null),location.hash!=="#contact"||I.matches)return;const r=performance.now();let e=0,a=!0;const o=()=>{if(!(!a||I.matches||location.hash!=="#contact"))try{b=X(r)}catch(n){console.warn("展画模式",n)}};H().then(()=>{a&&(e=requestAnimationFrame(o))}).catch(()=>{a&&window.addEventListener("online",F,{once:!0})}),b=()=>{a=!1,cancelAnimationFrame(e),window.removeEventListener("online",F)}}I.addEventListener?.("change",F),window.addEventListener("hashchange",F),F()})();
