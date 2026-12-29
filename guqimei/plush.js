window.makeBloomToy=function(b){const t=b.getContext("webgl2",{antialias:!0,alpha:!0,depth:!0,preserveDrawingBuffer:!0});if(!t)throw Error("WebGL2 unavailable");const c=t.createProgram();function V(e,s){const o=t.createShader(e);if(t.shaderSource(o,`#version 300 es
precision highp float;
`+s),t.compileShader(o),!t.getShaderParameter(o,t.COMPILE_STATUS))throw Error(t.getShaderInfoLog(o));t.attachShader(c,o)}if(V(t.VERTEX_SHADER,`
    layout(location=0) in vec3 point;
    layout(location=1) in vec3 loom;
    layout(location=2) in vec3 tint;
    uniform vec4 pinch;
    uniform vec4 state;
    uniform bool strands;
    out vec3 color;
    void main(){
      float tip=strands?float(gl_VertexID&1):0.;
      vec3 p=point;
      vec2 delta=p.xy-pinch.xy;
      float press=state.x;
      float d=dot(delta,delta);
      float mass=exp(-d*4.3);
      float contact=exp(-d*15.);
      float squeeze=press*contact;
      vec2 push=pinch.zw;
      float turn=state.z*.04*sin(state.y*2.)-press*.06*pinch.x;
      mat2 twist=mat2(cos(turn),sin(turn),-sin(turn),cos(turn));
      // Compression along the local normal pushes material into the rim.
      p.xy+=mass*push*.92+delta*(.92*squeeze-.18*mass*press);
      p.z-=.205*squeeze;
      p.y+=.085*press*mass+.07*press*abs(p.x)*p.x;
      p.x*=1.-press*.043;
      p.xy=.968*twist*p.xy;
      p.xy+=p.z*vec2(.05,-.025)*state.z;
      p.xy*=1.-.12*length(push)*mass;
      p.xy=clamp(p.xy,-.77,.77)+.16*tanh((p.xy-clamp(p.xy,-.77,.77))/.16);
      vec3 hair=loom;
      hair.xy+=delta*squeeze*.15+push*.045*contact;
      p+=hair*tip*(1.-squeeze*.52);
      gl_Position=vec4(p.x,-p.y,-p.z,1.);
      gl_PointSize=max(2.5,state.w*.0105);
      vec3 light=tint;
      light*=1.-squeeze*.65-.56*mass*press*(delta.x+delta.y);
      light+=vec3(.02,.043,.13)*state.z*mass;
      // Parting the long blue fibres catches the violet underside of each tuft.
      vec2 swipe=delta-push*.54;
      float parted=exp(-8.2*dot(swipe,swipe))*smoothstep(.18,.91,press);
      float combLight=.28+.54*tip+.27*tint.b;
      light+=parted*combLight*vec3(.97,.026,.62);
      color=light*(strands?mix(.76,1.16,tip):.69);
    }`),V(t.FRAGMENT_SHADER,`
    in vec3 color;
    out vec4 frag;
    void main(){frag=vec4(color,1.);}
  `),t.linkProgram(c),!t.getProgramParameter(c,t.LINK_STATUS))throw Error(t.getProgramInfoLog(c));t.useProgram(c),t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL);const st=t.getUniformLocation(c,"pinch"),at=t.getUniformLocation(c,"state"),Y=t.getUniformLocation(c,"strands"),{min:nt,max:G,sqrt:W,sin:h,cos:u,abs:ht,pow:rt}=Math;let X=251712;const n=()=>((X=Math.imul(X,1664525)+1013904223|0)>>>0)/4294967296,R=[[-1.23,.385,.349,.258,.249,-.038],[-.11,.417,.366,.26,.25,-.023],[1.07,.4,.35,.255,.249,.046],[2.296,.395,.363,.28,.23,.079],[3.433,.405,.363,.26,.241,.017],[0,0,.28,.28,.152,-.08]].map(([e,s,o,m,d,g])=>({c:u(e),s:h(e),x:s*u(e),y:s*h(e),z:g,l:o,w:m,h:d})),F=25900,r=new Float32Array(F*R.length*9);let w=0;for(const e of R){const{c:s,s:o,x:m,y:d,z:g,l:f,w:A,h:j}=e;for(let z=0;z<F;z++){const x=1-2*(z+n())/F;if(x<-.44)break;const K=z*2.399963+.016*(n()-.5),Q=W(1-x*x),E=Q*u(K),S=Q*h(K),y=m+f*E*s-A*S*o,p=d+f*E*o+A*S*s,v=g+j*x,I=s*E/f-o*S/A,B=o*E/f+s*S/A,U=x/j,D=1/W(I*I+B*B+U*U),k=I*D,q=B*D,T=U*D;let l=1;for(const a of R){if(e===a)continue;const Z=y-a.x,J=p-a.y,pt=v-a.z,$=(Z*a.c+J*a.s)/a.l,tt=(J*a.c-Z*a.s)/a.w,et=pt/a.h,ot=$*$+tt*tt+et*et-1;if(ot<-.14){l=0;break}l*=nt(1,.41+ot*.52)}if(l===0)continue;const L=h(y*37+u(p*23)*2+v*36)*u(p*43-v*16),C=h(y*121+p*57+L*2)*h(p*92+v*45),P=.009*L+.005*C,N=.029+.033*n()+.009*L+.01*C+(n()<.018?.028:0),it=(k+.45*L+.6*(n()-.5)-.34*p)*N,ct=(q+.24+.35*C+.55*(n()-.5)+.4*y)*N,lt=(T+.52*(n()-.5))*N,O=G(0,-.47*k-.68*q+.57*T),H=rt(1-G(0,T),3.5),M=n()<.07?n()*.29:0,_=(.325+.615*O+.28*H+M+.28*(n()-.5)+P*5)*l,i=w++*9;r[i]=y+k*P,r[i+1]=p+q*P,r[i+2]=v+T*P,r[i+3]=it,r[i+4]=ct,r[i+5]=lt,r[i+6]=.016+.064*_+.19*H*l+M*.33+.13*O**8*l,r[i+7]=.006+.132*_*_+.21*H*l+M*.33+.16*O**8*l,r[i+8]=.115+1.145*_}}t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,r.subarray(0,w*9),t.STATIC_DRAW);for(let e=0;e<3;e++)t.enableVertexAttribArray(e),t.vertexAttribPointer(e,3,t.FLOAT,!1,36,e*12),t.vertexAttribDivisor(e,1);return({time:e=0,press:s=0,x:o=0,y:m=0,dx:d=0,dy:g=0,hover:f=0})=>{t.viewport(0,0,b.width,b.height),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.uniform4f(st,o,m,d,g),t.uniform4f(at,s,e,f,b.width),t.uniform1i(Y,0),t.drawArraysInstanced(t.POINTS,0,1,w),t.uniform1i(Y,1),t.drawArraysInstanced(t.LINES,0,2,w)}};
