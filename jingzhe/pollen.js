(()=>{const{PI:P,sin:u,cos:U,pow:O,sqrt:K,abs:G,min:Y,max:I,floor:q,exp:H}=Math;let D=87123;function c(){return D=Math.imul(D,1664525)+1013904223>>>0,D/4294967296}const V=`
 precision highp float;
 attribute vec4 point;
 attribute vec4 foil;
 attribute vec4 ink;
 attribute vec3 natural;
 attribute vec4 tint;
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
   float stepOut=dissolve*dissolve*(3.-2.*dissolve);
   // Each print falls into the selected hand-drawn sign and opens out again.
   float wisp=fract(ink.w*58.2+r*26.821);
   float drift=wisp*wisp;
   vec2 orbit=(port-center)/size;
   vec3 flock=vec3(orbit+vec2(foil.x*.24+.29*sin(6.7*wisp+.36)*(r-.14),.014+drift*.38+.23*abs(foil.y)),.055*foil.z);
   float onWing=smoothstep(0.,1.,clamp((stepOut-.28*r)/.72,0.,1.));
   p=mix(p,flock,onWing);
   p.xy+=sin(onWing*3.14159)*vec2(.136*sin(ink.w*20.+t),.078*cos(ink.w*8.-t));
   p.xy+=(.16*parallax)*p.z;
   p.xy*=1./(1.-.6*p.z);
   vec2 xy=center+p.xy*size;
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
   xy+=size*(push*wind*(.042+.14*r*r*r)+swirl*.44+wind*(vec2(ink.w,r)-.5)*.09);
   float floating=point.z;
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
   color=mix(color,heat,stepOut);tone=vec4(color,opacity*(1.-.69*stepOut));
   gl_PointSize=max(1.,radius+.6);
   edge=1./gl_PointSize;
   gl_Position=vec4((xy/screen*2.-1.)*vec2(1.,-1.),0.,1.);
 }`,j=`
 precision mediump float;
 varying vec4 tone;varying float edge;
 void main(){
   float a=1.-smoothstep(.5-edge,.5,length(gl_PointCoord-.5));
   gl_FragColor=vec4(tone.rgb,a*tone.a);
 }`;function X(i){const t=document.createElement("canvas");t.width=i,t.height=i;const A=t.getContext("2d",{willReadFrequently:!0});window.paintButterfly(A,{x:i*.5,y:i*.5,size:i*.986,time:1.08,tilt:0,press:0,flight:0});const a=A.getImageData(0,0,i,i).data,F=[];for(let r=0;r<i;r++)for(let l=0;l<i;l++){const b=(r*i+l)*4;if(a[b+3]<90)continue;let h=(l+.5)/i-.5,k=(r+.5)/i-.5;const e=h<0?-1:1,o=G(h),s=k>-.008,R=c(),v=c(),g=2*P*v;let T=O(c(),.57),p=s?1:-1;const S=u(P*v),y=53;let d=(q(R*y)+.45*c())/y;const n=d*P*2+3.88*v+e*.24,f=u(n+1.65*u(P*v))*u(g),x=(s?.289:.449)*(.81+.24*d);let m=e*(.017+x*S*(.87+.12*U(g+d*4))+.056*f),w=p*(S*(s?.175:.221)*(.54+d*.54)+u(g)*(.074+d*.038))+.038*f,L=S*(.148*U(n)+.06*u(2*g))+.034*p;w+=.022*u(4*g+d*3)*S,m+=.014*e*u(g+3.6*d)*U(n);let z=O(c(),6)*.011;c()<.035&&(z*=8),m+=z*(c()-.5),w+=z*(c()-.5);const N=O(c(),7)*(.015+.145*O(o*2,1.3)*(.42+.53*u(h*23+k*13)+.18*e)),B=.5+.46*u(1.85*P*d+v*2.8+.74*p+.74*e),C=Array.from(a.slice(b,b+3),_=>I(0,Y(1,(_/255-.44)*1.14+.41)));F.push(h,k,I(0,N),c(),m*1.1,w*1.18,L,B,...C,c())}return[new Float32Array(F),t]}window.pollen=i=>{const t=i.getContext("webgl",{antialias:!1,alpha:!0,depth:!1,powerPreference:"low-power"}),A=innerWidth<680?294:464,[a]=X(A),F=window.naturePrints(a.length/12);if(!t){const e=i.getContext("2d");return o=>{const{w:s,h:R,dpr:v,x:g,y:T,size:p,theta:S}=o;e.setTransform(v,0,0,v,0,0),e.clearRect(0,0,s,R),e.save(),e.translate(g,T),e.rotate(o.form?0:S);const y=F(o.form);if(o.form===1&&o.spread<.06&&o.dissolve<.08){e.restore();return}for(let n=0;n<a.length;n+=24){let f=o.spread,x=(1-f)*a[n]+f*a[n+4],m=(1-f)*a[n+1]+f*a[n+5];const w=n/12*7;if(o.form){let E=y[w],W=y[w+1];o.form===1&&(E=(o.tree[0]+E*o.tree[2]-g)/p,W=(o.tree[1]+W*o.tree[3]-T)/p),x=(1-f)*E+f*a[n+4],m=(1-f)*W+f*a[n+5]}if(o.form!==1&&window.paintPrintGesture){const E=window.paintPrintGesture(x,m,w/7,y.length/7,o);x=E[0],m=E[1]}x+=(a[n+4]-x)*o.dissolve,m+=(a[n+5]-m)*o.dissolve;let L=x-(o.fx-g)/p,z=m-(o.fy-T)/p,N=L*L+z*z,B=o.activity*H(-N*58)*(.38+a[n+3]*1.4),C=p/A*(1.68-.32*f);const _=o.form>1&&f<.5?y:a,M=_===y?w+3:n+8;e.fillStyle="rgb("+q(_[M]*255)+","+q(_[M+1]*255)+","+q(_[M+2]*255)+")",e.fillRect(p*(x+L*B),p*(m+z*B),C,C)}e.restore()}}let r={},l,b,h;function k(){l=t.createProgram();for(const[e,o]of[[t.VERTEX_SHADER,V],[t.FRAGMENT_SHADER,j]]){let s=t.createShader(e);if(t.shaderSource(s,o),t.compileShader(s),!t.getShaderParameter(s,t.COMPILE_STATUS))throw Error(t.getShaderInfoLog(s));t.attachShader(l,s)}if(t.linkProgram(l),!t.getProgramParameter(l,t.LINK_STATUS))throw Error(t.getProgramInfoLog(l));t.useProgram(l),t.enable(t.BLEND),t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA),t.clearColor(0,0,0,0),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,a,t.STATIC_DRAW),["point","foil","ink"].forEach((e,o)=>{const s=t.getAttribLocation(l,e);t.enableVertexAttribArray(s),t.vertexAttribPointer(s,4,t.FLOAT,!1,48,o*16)}),h=null,b=t.createBuffer(),t.bindBuffer(t.ARRAY_BUFFER,b);for(const[e,o,s]of[["natural",3,0],["tint",4,12]]){const R=t.getAttribLocation(l,e);t.enableVertexAttribArray(R),t.vertexAttribPointer(R,o,t.FLOAT,!1,28,s)}for(let e of"form dissolve forest surge port charge screen center pointer parallax size time spread px space press rotation".split(" "))r[e]=t.getUniformLocation(l,e);r.trail=t.getUniformLocation(l,"trail[0]")}return k(),i.addEventListener("webglcontextlost",e=>e.preventDefault()),i.addEventListener("webglcontextrestored",k),e=>{const o=F(e.form);h!==o&&(t.bindBuffer(t.ARRAY_BUFFER,b),t.bufferData(t.ARRAY_BUFFER,o,t.STATIC_DRAW),h=o),t.uniform2f(r.port,e.port?.[0]??e.x,e.port?.[1]??e.y),t.uniform1f(r.charge,e.charged?e.wave?I(0,Y(1,e.wave[2]*1.8)):1:0),t.uniform1f(r.form,e.form),t.uniform1f(r.dissolve,e.dissolve),t.uniform4fv(r.forest,e.tree),e.wave?t.uniform4fv(r.surge,e.wave):t.uniform4f(r.surge,0,0,0,0),t.viewport(0,0,i.width,i.height),t.clear(t.COLOR_BUFFER_BIT),t.uniform2f(r.screen,e.w,e.h),t.uniform2f(r.center,e.x,e.y),t.uniform2f(r.pointer,e.fx,e.fy),t.uniform2f(r.parallax,e.mx,e.my),t.uniform4fv(r.trail,e.trail),t.uniform1f(r.size,e.size),t.uniform1f(r.time,e.t),t.uniform1f(r.spread,e.spread),t.uniform1f(r.px,e.dpr),t.uniform1f(r.space,e.size/A),t.uniform1f(r.press,e.press),t.uniform1f(r.rotation,e.theta),t.drawArrays(t.POINTS,0,a.length/12)}}})();
