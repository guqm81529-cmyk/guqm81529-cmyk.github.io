window.makeChromeToy=function(i){const e=i.getContext("webgl",{alpha:!0,depth:!1,stencil:!1,antialias:!1,preserveDrawingBuffer:!0});if(!e)throw Error("WebGL unavailable");const n=`attribute vec2 v; varying vec2 uv;
 void main(){gl_Position=vec4(v,0.,1.);uv=vec2(v.x,-v.y);}`,f=`precision highp float;
 varying vec2 uv;
 uniform float px,tm,press,hover;
 uniform vec2 tip,drag;
 float sq(float a){return a*a;}
 float gauss(float a){return exp(-a*a);}
 mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
 vec2 bounded(vec2 p){
   // The tips move freely until they approach the limit of the photograph.
   vec2 edge=max(vec2(0.),abs(p)-.76);
   vec2 comp=edge*edge*edge/max(vec2(.011),vec2(.051)-edge*edge);
   return p+sign(p)*comp*smoothstep(.01,.31,length(drag));
 }
 vec2 local(vec2 p) {
   p=bounded(p);
   float q=press;
   vec2 d=tip+.74*drag;
   p-=.84*drag*exp(-3.4*dot(p-d,p-d));
   p.y-=q*.115;
   p=rot(.148+.022*hover*sin(tm*1.71)+.073*q+.12*drag.x)*p;
   p/=vec2(.718*(1.+.155*q),.853*(1.-.254*q));
   p.x+=p.y*(.034*p.y-.025)+.022*sin(6.*p.y)*p.y;
   p.y+=p.x*(.048*p.x+.019)+.04*p.x*sin(p.x*4.);
   return p;
 }
 vec2 skin(vec2 pos){
   vec2 p=local(pos);
   vec2 pp=p*p;
   float r2=pp.x+pp.y, K=16.3;
   float f=1.-r2-K*pp.x*pp.y;
   vec2 grad=2.*p*(1.+K*pp.yx);
   float dist=2.*f/(length(grad)+sqrt(max(.01,dot(grad,grad)+4.*f*(1.+K*r2))));
   if(f<0.)return vec2(dist,0.);
   float B=2.+K*r2;
   float z=sqrt(max(.00001,2.*f/(B+sqrt(sq(B)+4.*K*f))));
   float v=sin(p.x*6.3-p.y*3.1+.24)*sin(p.y*6.7+p.x*2.6-.2);
   z+=.012*v*f+.006*sin(2.*p.x+7.*p.y+.06)*f+.0035*sin(14.*p.y+4.*p.x)*f;
   float e=(1.-smoothstep(.0,.25,dist));
   float a=atan(p.y,p.x+1.e-7)+.016*sin(18.*p.y-5.*p.x);
   float fold=sin(65.*a+2.*sin(18.*a)+14.*dist);
   float strand=sin(142.*a+1.6*sin(a*53.)-11.*dist);
   z+=e*e*(.0017*fold+.00065*strand)*(.7+.38*sin(19.*a));
   z+=.0018*gauss((dist-.012)/.007)-.0015*gauss((dist-.022)/.008);
   vec2 contact=(pos-tip-.68*drag)*vec2(1.,1.3);
   float r=length(contact);
   float ring=gauss((r-.29)/.14);
   float crinkle=sin(6.*p.x+34.*p.y+3.*sin(p.x*7.))+.36*sin(p.y*44.+p.x*12.+r*5.);
   z+=press*smoothstep(0.,.2,dist)*(-.117*gauss(r/.25)+ring*(.008+.0013*crinkle)+.009*cos(16.*p.y+3.*p.x)*e);
   return vec2(dist,z);
 }
 float panel(float a,float lo,float hi,float blur){
   return smoothstep(lo-blur,lo+blur,a)-smoothstep(hi-blur,hi+blur,a);
 }
 vec3 studio(vec3 r,float nearEdge) {
   r.xz=rot(.22+.7*drag.x+.06*hover*cos(tm)) * r.xz;
   r.xy=rot(-.17+.09*press) * r.xy;
   float rough=.025+.038*nearEdge+.04*abs(press);
   float y=r.y+.17*r.x+.12*r.z;
   float x=r.x-.09*r.z-.035*r.y;
   float l=.2+.73*(1.-smoothstep(-.83,-.1,y));
   l=mix(l,.98,smoothstep(.01,.52,y));
   l=mix(l,.24,panel(y+.15*r.x,-.915,-.83,.046));
   l=mix(l,.045,panel(y,-.2,.028,rough));
   l=mix(l,.96,panel(y,-.59,-.25,.055));
   l=mix(l,.25,panel(y,.72,.84,.076));
   l=mix(l,.99,panel(y,.86,1.12,.055));
   float u=r.x+.3*r.y;
   l=mix(l,.025,panel(u,.51,.92,rough)*(1.-smoothstep(.2,.6,y)));
   l=mix(l,.94,panel(u,.70,.80,rough)*(1.-smoothstep(-.2,.4,y)));
   l=mix(l,.03,panel(x,-.975,-.74,.024)*smoothstep(-.64,-.2,y));
   l=mix(l,.93,panel(x,-.91,-.88,.015));
   l=mix(l,.99,panel(x,-.52,-.18,rough)*panel(y,-.85,-.03,rough));
   l=mix(l,.22,panel(x-.28*r.y,-.67,-.56,.034)*panel(y,-.93,-.24,.045));
   l=mix(l,.05,smoothstep(.3,.91,-r.z)*(1.-smoothstep(.04,.62,abs(r.y))));
   l+=.19*gauss((y+.28)/.037)+.16*gauss((u-.5)/.024);
   vec3 rgb=vec3(.952,.975,1.)*l+vec3(.006,.009,.014);
   // A stressed foil has split coloured reflections only at the bend.
   float d=y+.18*x+.036*sin(tm*3.+x*8.);
   float caustic=.63*gauss((d+.112)/.136)+.34*gauss((x-.46)/.078);
   vec3 band=.5+.5*cos(24.*d+3.*u+vec3(.12,4.1,2.05));
   rgb+=band*caustic*smoothstep(.04,.94,press);
   return mix(rgb,vec3(1.),smoothstep(.88,1.13,l));
 }
 void main(){
   vec2 h=skin(uv);if(h.x<-.72*px)discard;
   float eps=max(px*.55,.0018);
   vec2 d=vec2(eps,0.);
   vec2 grad=vec2(skin(uv+d).y-skin(uv-d).y,skin(uv+d.yx).y-skin(uv-d.yx).y);
   vec3 n=normalize(vec3(-grad,2.*eps));
   vec3 R=reflect(normalize(vec3(.093*uv,-1.)),n);
   vec3 rgb=studio(R,1.-smoothstep(.018,.16,h.x));
   rgb*=.58+.42*smoothstep(0.,.008,h.x);
   float alpha=smoothstep(-.69*px,.69*px,h.x);
   gl_FragColor=vec4(clamp(rgb,0.,1.)*alpha,alpha);
 }`,t=e.createProgram();for(const[o,s]of[[e.VERTEX_SHADER,n],[e.FRAGMENT_SHADER,f]]){const r=e.createShader(o);if(e.shaderSource(r,s),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(r));e.attachShader(t,r),e.deleteShader(r)}if(e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS))throw Error(e.getProgramInfoLog(t));e.useProgram(t),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);const p=e.getAttribLocation(t,"v");e.vertexAttribPointer(p,2,e.FLOAT,!1,0,0),e.enableVertexAttribArray(p);const a={};for(const o of["press","tm","tip","drag","px","hover"])a[o]=e.getUniformLocation(t,o);return function({time:s=0,press:r=0,x:c=0,y:d=0,dx:g=0,dy:m=0,hover:u=0}){const l=e.drawingBufferWidth,v=e.drawingBufferHeight;e.viewport(0,0,l,v),e.clear(e.COLOR_BUFFER_BIT),e.uniform1f(a.px,2/l),e.uniform1f(a.press,r),e.uniform1f(a.tm,s),e.uniform1f(a.hover,u),e.uniform2f(a.tip,c,d),e.uniform2f(a.drag,g,m),e.drawArrays(e.TRIANGLES,0,3)}};
