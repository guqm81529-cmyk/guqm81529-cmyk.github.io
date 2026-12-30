(()=>{const{PI:U,sin:c,cos:O,pow:D,sqrt:ft,abs:tt,min:$,max:j,floor:I,exp:et}=Math;let V=87123;function u(){return V=Math.imul(V,1664525)+1013904223>>>0,V/4294967296}const ot=`
 precision highp float;
 attribute vec4 point;
 attribute vec4 foil;
 attribute vec4 ink;
 attribute vec3 natural;
 attribute vec4 tint;
 attribute vec3 motif;
 attribute vec4 dye;
 uniform float emblem;
 uniform float form,dissolve;
 uniform vec4 forest, surge;
 uniform vec2 port;uniform float charge;
 uniform vec2 screen,center,pointer,parallax;
 uniform vec4 trail[8];
 uniform float size,px,space,time,spread,press,rotation,hover,flight;
 varying vec4 tone; varying float edge;
 mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
 void main(){
   float t=time;
   float r=point.w;
   float side=sign(point.x);
   float lower=step(0.0,point.y);
   float a=abs(point.x);
   float v=point.y;
   float depth=ink.w;
   float breeze=.49+.36*sin(t*1.76-.78*lower+.12*side)+.105*sin(t*4.2+v*3.);
   float flap=.13+breeze*.41+.09*side*parallax.x;
   flap+=press*(.43+.41*sin(t*13.-.62*lower+.14*side));
   vec3 p=vec3(point.x*cos(flap),v-.13*a*sin(flap)+.008*sin(t*1.5+1.9*side)*a,a*sin(flap)+.027*depth);
   p.y+=sin(9.*a+t*1.3)*.031*a;
   p.xy+=p.z*vec2(-.061,.127)*sin(t*.65+.24);
   float s=spread;
   float progress=smoothstep(0.,1.,clamp((s-.19*r)/.81,0.,1.));
   vec3 q=foil.xyz;
   q.yz=rot(.07*sin(.73*t+q.x*4.))*q.yz;
   q.xz=rot(.135*sin(t*.4)+.31*parallax.x)*q.xz;
   q.xy+=.013*vec2(sin(t*.93+q.y*6.+q.z),sin(t*.8+6.*q.x-3.*q.z));
   float middle=sin(progress*3.14159);
   p=mix(p,q,progress);
   p.xy+=vec2(sin(ink.w*9.+point.x*7.+t),cos(point.y*8.+t+ink.w*8.))*(.13*middle+.012*press);
   p.z+=middle*(.45*r-.19);
   if(form>.5){
     p=natural;
     if(form<1.5){
       // At rest each rosette aligns with its own photographic grain.
       p.xy=(forest.xy+p.xy*forest.zw-center)/size;
       p.z=0.;
     }else{
       p.xz=rot(parallax.x*.21+.042*sin(.61*t))*p.xz;
       p.yz=rot(parallax.y*.18+.032*cos(.81*t))*p.yz;
       p.y+=.005*cos(t*1.6+p.x*6.);
       if(form<2.5)p.x+=.018*sin(1.6*t+p.y*5.)*p.y;
     }
     p=mix(p,q,progress);
     p.xy+=middle*.088*vec2(sin(ink.w*12.+t),cos(8.*point.w+t));
   }else p.xy=rot(rotation)*p.xy;
   ${window.printGestureGLSL||""}
   // The familiar object opens into the original particle illustration on
   // touch. The grain order persists through both shapes and the long press.
   float image=smoothstep(.0,1.,clamp((emblem-.17*r)/.83,0.,1.))*(1.-progress);
   if(image>0.){
     vec3 m=motif;
     if(form<.5){
       float beat=.019*pow(.5+.5*sin(t*3.4),4.);
       m.xy=rot(-.105+.05*parallax.x)*m.xy*vec2(1.+beat+.22*press,1.+beat-.26*press);
       m.y+=.026*press;
       m.xz=rot(parallax.x*.22)*m.xz;
     }else if(form<2.5){
       m.xy=rot(-.13+parallax.x*.058)*m.xy;
       m.x+=.013*sin(2.1*t+11.*m.y+4.*m.x)*(.24+abs(m.y));
       m.z+=.021*cos(t*1.45+9.*m.x-3.*m.y);
     }else{
       m.xz=rot(.17*t+rotation)*m.xz;
       m.yz=rot(.23+.18*sin(t*.56)+parallax.y*.26)*m.yz;
     }
     p=mix(p,m,image);
     p.xy+=sin(image*3.14159)*vec2(-p.y,p.x)*(.36+.31*r);
   }
   float stepOut=dissolve*dissolve*(3.-2.*dissolve);
   // Each print falls into the selected hand-drawn sign and opens out again.
   float wisp=fract(ink.w*58.2+r*26.821);
   float drift=wisp*wisp;
   float onWing=smoothstep(0.,1.,clamp((stepOut-.28*r)/.72,0.,1.));
   p.xy+=(.16*parallax)*p.z;
   p.xy*=1./(1.-.6*p.z);
   vec2 xy=center+p.xy*size;
   // A shared pixel-space origin avoids a jump when the layout switches
   // between the full-bleed animal and the smaller illustration.
   float span=clamp(min(screen.x,screen.y)*.14,52.,152.);
   vec2 flock=port+span*vec2(.58*foil.x+.24*sin(6.7*wisp)*(r-.2),drift*.58+.47*foil.y-.13);
   xy=mix(xy,flock,onWing)+sin(onWing*3.14159)*size*vec2(.123*sin(ink.w*20.+t),.083*cos(ink.w*8.-t));
   vec2 d=(xy-pointer)/size;
   float turbulence=0.;
   vec2 swirl=vec2(0.);
   for(int i=0;i<8;i++){
     vec2 dist=(xy-trail[i].xy)/size;
     float force=exp(-dot(dist,dist)*58.)*trail[i].z;
     turbulence=max(turbulence,force);
     swirl+=vec2(dist.y,-dist.x)*force*.36;
   }
   vec2 push=d/(.007+length(d));
   float front=0.,scan=0.,grain=0.;
   if(form>.5&&form<1.5&&abs(surge.w)>.5){
      float arc=length((natural.xy-surge.xy)*vec2(1.,.5628));
      front=1.-smoothstep(.004,.043,abs(arc-surge.z+.018*(tint.r-.5)));
      xy+=front*size*vec2((ink.w-.5)*.035,-.077*r*r+.018)*surge.w;
   }
   if(form>.5&&form<1.5&&charge>.01){
      vec2 uv=natural.xy;
      float ch=length((uv-vec2(.58,.66))*vec2(1.3,1.));
      float coat=(1.-smoothstep(.83,.895,uv.y))*smoothstep(.127,.27,ch);
      float band=fract(uv.x*.83+uv.y*.15-.156*t+.05*sin(uv.y*8.));
      float glow=1.-smoothstep(.0,.057,abs(band-.41));
      float lift=sin(uv.x*11.-t*1.7+2.*uv.y);
      float inked=smoothstep(.12,.56,tint.r);
      scan=charge*coat*glow;
      grain=coat*charge*smoothstep(.71,.97,r)*inked;
      float veil=grain*(1.-smoothstep(.49,.67,uv.y));
      xy+=size*veil*vec2(.036*cos(24.*r+lift),-.096*(.63+.37*lift));
      xy.y-=size*scan*.019*wisp;
   }
   // At rest the leopard plate lifts its own sampled fur and exposes the sky.
   // Reserve the general point cloud for the wave, long press and print change.
   float wind=(form>.5&&form<1.5)?turbulence*max(progress,stepOut):turbulence;
   xy+=size*(push*wind*(.042+.14*r*r*r)+swirl*.44+wind*(vec2(ink.w,r)-.5)*.09)*(1.-onWing);
   float floating=point.z;
   floating*=(1.-.88*image)*(1.-onWing);
   if(form>.5)floating*=.33;
   if(form>.5&&form<1.5)floating*=progress;
   float layer=.5+.5*sin(ink.w*16.+t*.51+point.y*8.);
   xy+=size*floating*vec2(.55+.52*sin(t*.36+v*13.+r*1.3),-.73+.57*cos(a*12.+t*.38+r*5.))*(1.-.71*progress);
   float k=1.+p.z*.92;
   float radius=mix(1.12*(.83+ink.w*.33),.67+foil.w*.52+r*.51,progress)*space*px;
   radius*=k*(1.-min(.79,floating*.96))*(.92+.19*layer);
   vec3 color=ink.rgb;
   float u=foil.w;
   vec3 heat=mix(vec3(.19,.21,1.),vec3(.10,.44,1.),smoothstep(.0,.26,u));
   heat=mix(heat,vec3(.0,.86,1.),smoothstep(.27,.43,u));
   heat=mix(heat,vec3(1.,.037,.56),smoothstep(.43,.57,u));
   heat=mix(heat,vec3(1.,.18,.028),smoothstep(.62,.84,u));
   heat=mix(heat,vec3(1.,.71,.04),smoothstep(.85,1.,u));
   color=mix(color,heat,.86*progress)+progress*.075;
   color=mix(color,ink.brg,wind*.47);
   float opacity=(1.-floating*.64)*mix(.99,.87,progress);
   if(form>.5){
      float tree=1.-step(1.5,form);
      float nearby=smoothstep(.036,.66,wind);
      vec3 pigment=mix(tint.rgb,heat,wind*.36+progress*.61);
      if(tree>.5){
         pigment=mix(vec3(.046,.026,.96),vec3(.03,.96,1.),smoothstep(.12,.67,tint.g));
         pigment=mix(pigment,vec3(.78,.0,1.),smoothstep(.60,.94,ink.w));
         pigment=mix(pigment,vec3(.8,.98,1.),front*.84+scan*.52);
         pigment=mix(pigment,heat,progress);
         float cheek=length((natural.xy-vec2(.586,.67))*vec2(1.3,1.));
         float protect=smoothstep(.19,.31,cheek);
         float glow=smoothstep(.916,.974,natural.y)*smoothstep(.21,.52,tint.r);
         float ray=pow(.5+.5*cos(23.*natural.x+9.*natural.y-t*1.9),6.);
         opacity*=max(max((nearby*.49+front*.72+scan*.48+grain*.57)*protect+ray*glow*.06,progress),stepOut);
      }
      color=mix(pigment,heat,stepOut);
      radius=mix((1.25+tree*.36)*tint.a*space*px*k,radius,progress);
   }
   color=mix(color,mix(dye.rgb,heat,wind*.25),image);
   color=mix(color,heat,stepOut);
   radius=mix(radius,1.28*dye.a*space*px*k,image);
   radius=mix(radius,px*.83,onWing);
   tone=vec4(color,opacity*(1.-.87*stepOut));
   gl_PointSize=max(1.,radius+.6);
   edge=1./gl_PointSize;
   gl_Position=vec4((xy/screen*2.-1.)*vec2(1.,-1.),0.,1.);
 }`,rt=`
 precision mediump float;
 varying vec4 tone;varying float edge;
 void main(){
   float a=1.-smoothstep(.5-edge,.5,length(gl_PointCoord-.5));
   gl_FragColor=vec4(tone.rgb,a*tone.a);
 }`;function it(n){const t=document.createElement("canvas");t.width=n,t.height=n;const E=t.getContext("2d",{willReadFrequently:!0});window.paintButterfly(E,{x:n*.5,y:n*.5,size:n*.986,time:1.08,tilt:0,press:0,flight:0});const a=E.getImageData(0,0,n,n).data,q=[];for(let A=0;A<n;A++)for(let r=0;r<n;r++){const l=(A*n+r)*4;if(a[l+3]<90)continue;let v=(r+.5)/n-.5,z=(A+.5)/n-.5;const h=v<0?-1:1,C=tt(v),S=z>-.008,e=u(),o=u(),i=2*U*o;let y=D(u(),.57),P=S?1:-1;const d=c(U*o),w=53;let s=(I(e*w)+.45*u())/w;const B=s*U*2+3.88*o+h*.24,R=c(B+1.65*c(U*o))*c(i),k=(S?.289:.449)*(.81+.24*s);let b=h*(.017+k*d*(.87+.12*O(i+s*4))+.056*R),L=P*(d*(S?.175:.221)*(.54+s*.54)+c(i)*(.074+s*.038))+.038*R,Y=d*(.148*O(B)+.06*c(2*i))+.034*P;L+=.022*c(4*i+s*3)*d,b+=.014*h*c(i+3.6*s)*O(B);let T=D(u(),6)*.011;u()<.035&&(T*=8),b+=T*(u()-.5),L+=T*(u()-.5);const N=D(u(),7)*(.015+.145*D(C*2,1.3)*(.42+.53*c(v*23+z*13)+.18*h)),W=.5+.46*c(1.85*U*s+o*2.8+.74*P+.74*h),M=Array.from(a.slice(l,l+3),G=>j(0,$(1,(G/255-.44)*1.14+.41)));q.push(v,z,j(0,N),u(),b*1.1,L*1.18,Y,W,...M,u())}return[new Float32Array(q),t]}window.pollen=n=>{const t=n.getContext("webgl",{antialias:!1,alpha:!0,depth:!1,powerPreference:"low-power"}),E=innerWidth<680?294:464,[a]=it(E),q=window.naturePrints(a.length/12),A=e=>window.portfolioMotifs.get(e,a.length/12);if(!t){const e=n.getContext("2d");return o=>{const{w:i,h:y,dpr:P,x:d,y:w,size:s,theta:B}=o;e.setTransform(P,0,0,P,0,0),e.clearRect(0,0,i,y),e.save(),e.translate(d,w);const R=q(o.form),k=A(o.form),b=k?o.emblem*(1-o.spread):0,L=o.form===3?o.theta+.17*o.t:o.form===2?-.13:-.105,Y=O(L),T=c(L),N=O(B),W=c(B),M=o.port||[d,w],G=o.dissolve*o.dissolve*(3-2*o.dissolve);if(o.form===1&&o.spread<.06&&o.dissolve<.08){e.restore();return}for(let f=0;f<a.length;f+=24){let x=o.spread,p=(1-x)*a[f]+x*a[f+4],m=(1-x)*a[f+1]+x*a[f+5];const _=f/12*7;if(o.form){let g=R[_],F=R[_+1];o.form===1&&(g=(o.tree[0]+g*o.tree[2]-d)/s,F=(o.tree[1]+F*o.tree[3]-w)/s),p=(1-x)*g+x*a[f+4],m=(1-x)*F+x*a[f+5]}if(o.form!==1&&window.paintPrintGesture){const g=window.paintPrintGesture(p,m,_/7,R.length/7,o);p=g[0],m=g[1]}if(!o.form){const g=p;p=N*p-W*m,m=W*g+N*m}if(b){const g=k[_],F=k[_+1],nt=k[_+2],st=Y*g-T*(o.form===3?nt:F),lt=o.form===3?F:T*g+Y*F;p+=(st-p)*b,m+=(lt-m)*b}p+=((M[0]-d+a[f+4]*52)/s-p)*G,m+=((M[1]-w+a[f+5]*52)/s-m)*G;let X=p-(o.fx-d)/s,K=m-(o.fy-w)/s,at=X*X+K*K,J=o.activity*et(-at*58)*(.38+a[f+3]*1.4),Q=s/E*(1.68-.32*x);const H=b>.5?k:o.form>1&&x<.5?R:a,Z=H===a?f+8:_+3;e.fillStyle="rgb("+I(H[Z]*255)+","+I(H[Z+1]*255)+","+I(H[Z+2]*255)+")",e.fillRect(s*(p+X*J),s*(m+K*J),Q,Q)}e.restore()}}let r={},l,v,z,h,C;function S(){l=t.createProgram();for(const[e,o]of[[t.VERTEX_SHADER,ot],[t.FRAGMENT_SHADER,rt]]){let i=t.createShader(e);if(t.shaderSource(i,o),t.compileShader(i),!t.getShaderParameter(i,t.COMPILE_STATUS))throw Error(t.getShaderInfoLog(i));t.attachShader(l,i)}if(t.linkProgram(l),!t.getProgramParameter(l,t.LINK_STATUS))throw Error(t.getProgramInfoLog(l));t.useProgram(l),t.enable(t.BLEND),t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA),t.clearColor(0,0,0,0),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,a,t.STATIC_DRAW),["point","foil","ink"].forEach((e,o)=>{const i=t.getAttribLocation(l,e);t.enableVertexAttribArray(i),t.vertexAttribPointer(i,4,t.FLOAT,!1,48,o*16)}),z=null,v=t.createBuffer(),t.bindBuffer(t.ARRAY_BUFFER,v);for(const[e,o,i]of[["natural",3,0],["tint",4,12]]){const y=t.getAttribLocation(l,e);t.enableVertexAttribArray(y),t.vertexAttribPointer(y,o,t.FLOAT,!1,28,i)}C=null,h=t.createBuffer(),t.bindBuffer(t.ARRAY_BUFFER,h);for(const[e,o,i]of[["motif",3,0],["dye",4,12]]){const y=t.getAttribLocation(l,e);t.enableVertexAttribArray(y),t.vertexAttribPointer(y,o,t.FLOAT,!1,28,i)}t.bufferData(t.ARRAY_BUFFER,a.length/12*28,t.DYNAMIC_DRAW),r.emblem=t.getUniformLocation(l,"emblem");for(let e of"form dissolve forest surge port charge screen center pointer parallax size time spread px space press rotation".split(" "))r[e]=t.getUniformLocation(l,e);r.trail=t.getUniformLocation(l,"trail[0]")}return S(),n.addEventListener("webglcontextlost",e=>e.preventDefault()),n.addEventListener("webglcontextrestored",S),e=>{const o=q(e.form),i=A(e.form);i&&C!==i&&(t.bindBuffer(t.ARRAY_BUFFER,h),t.bufferSubData(t.ARRAY_BUFFER,0,i),C=i),t.uniform1f(r.emblem,i?e.emblem:0),z!==o&&(t.bindBuffer(t.ARRAY_BUFFER,v),t.bufferData(t.ARRAY_BUFFER,o,t.STATIC_DRAW),z=o),t.uniform2f(r.port,e.port?.[0]??e.x,e.port?.[1]??e.y),t.uniform1f(r.charge,e.charged?e.wave?j(0,$(1,e.wave[2]*1.8)):1:0),t.uniform1f(r.form,e.form),t.uniform1f(r.dissolve,e.dissolve),t.uniform4fv(r.forest,e.tree),e.wave?t.uniform4fv(r.surge,e.wave):t.uniform4f(r.surge,0,0,0,0),t.viewport(0,0,n.width,n.height),t.clear(t.COLOR_BUFFER_BIT),t.uniform2f(r.screen,e.w,e.h),t.uniform2f(r.center,e.x,e.y),t.uniform2f(r.pointer,e.fx,e.fy),t.uniform2f(r.parallax,e.mx,e.my),t.uniform4fv(r.trail,e.trail),t.uniform1f(r.size,e.size),t.uniform1f(r.time,e.t),t.uniform1f(r.spread,e.spread),t.uniform1f(r.px,e.dpr),t.uniform1f(r.space,e.size/E),t.uniform1f(r.press,e.press),t.uniform1f(r.rotation,e.theta),t.drawArrays(t.POINTS,0,a.length/12)}}})();
