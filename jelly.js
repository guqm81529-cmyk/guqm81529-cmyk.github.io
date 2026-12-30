window.makeJellyToy=function(l){const e=l.getContext("webgl2",{antialias:!0,alpha:!0,depth:!0,preserveDrawingBuffer:!0});if(!e)throw Error("WebGL2 unavailable");const i=e.createProgram();function v(o,r){const t=e.createShader(o);if(e.shaderSource(t,`#version 300 es
precision highp float;
`+r),e.compileShader(t),!e.getShaderParameter(t,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(t));e.attachShader(i,t),e.deleteShader(t)}if(v(e.VERTEX_SHADER,`
   layout(location=0) in vec3 sphere;
   uniform vec4 grip;
   uniform float press,hover,time;
   out vec3 n,point,before;
   mat2 spin(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
   vec3 shape(vec3 u) {
     float t=max(0.,-u.y);
     vec3 a=u*vec3(.74-.3*u.y-.12*u.y*u.y,.834,.48);
     a.y+=.368*t*t*t*exp(-u.x*u.x*13.)-.025;
     a.z*=.92+.12*cos(8.*u.x)-.17*u.y;
     a.z-=u.z*.24*exp(-42.*u.x*u.x)*t*t;
     a.xz=spin(-.19-.084*hover-.28*grip.z)*a.xz;
     a.xy=spin(-.235-.07*hover+.13*press)*a.xy;
     a.yz=spin(.18+.07*press-.22*grip.w)*a.yz;
     vec2 d=a.xy-grip.xy;
     float hit=exp(-4.1*dot(d,d))*(.35+.65*smoothstep(-.31,.16,a.z));
     float dent=exp(-11.*dot(d,d))*smoothstep(-.32,.11,a.z);
     float wave=.011*sin(15.*a.y+2.*time+3.*a.z)*hover;
     a.xy+=grip.zw*(.22+.92*hit);
     a.xy+=press*(.17*hit*d+vec2(.14,-.213)*a.xy+.026*grip.xy);
     a.z+=wave-press*(.335*dent+.07*a.z);
     a.xy+=u.xy*wave;
     // Limit extension at the edges without clipping a dragged tip.
     vec2 q=abs(a.xy);
     a.xy=sign(a.xy)*(min(q,vec2(.85))+.14*tanh(max(q-.85,0.)/.14));
     return a;
   }
   void main(){
     vec3 u=sphere;
     vec3 t=normalize(cross(u,abs(u.x)<.84?vec3(1,0,0):vec3(0,1,0)));
     vec3 b=cross(u,t);
     vec3 a=shape(u);
     vec3 tangent=shape(normalize(u+.003*t))-shape(normalize(u-.003*t));
     vec3 bitangent=shape(normalize(u+.003*b))-shape(normalize(u-.003*b));
     n=normalize(cross(tangent,bitangent));
     point=a;before=u;
     gl_Position=vec4(a.x,-a.y,-a.z,1.);
   }`),v(e.FRAGMENT_SHADER,`
   in vec3 n,point,before;
   out vec4 outColor;
   uniform float time,press;
   vec2 hash(vec2 p){
     vec3 q=fract(vec3(p.xyx)*vec3(.1131,.1031,.0973));
     q+=dot(q,q.yzx+33.33);
     return fract((q.xx+q.yz)*q.zy);
   }
   float spot(vec3 ray,vec3 light,vec2 rad,float blur){
     vec3 k=normalize(light),a=normalize(cross(k,vec3(0,1,0)));
     vec2 d=vec2(dot(ray,a),dot(ray,cross(k,a)))/rad;
     return (1.-smoothstep(1.-blur,1.+blur,pow(abs(d.x),3.)+pow(abs(d.y),3.)))*smoothstep(.2,.5,dot(k,ray));
   }
   void bubbles(inout vec3 c,vec2 q,float diam,float strength){
     vec2 id=floor(q),s=hash(id),loc=hash(id+22.19);
     float size=diam*(.12+.88*pow(s.x,3.));
     vec2 r=(fract(q)-.22-.56*loc)/size;
     float z=length(r);
     float aa=clamp(fwidth(z),.045,.32);
     if(z>1.28||s.y>.58)return;
     float cap=1.-smoothstep(1.-aa,1.+aa,z);
     float rim=smoothstep(.51,1.,z);
     c*=1.-cap*strength*(rim*.42+.17);
     c+=cap*strength*(.92*(1.-smoothstep(.09,.41,length(r+vec2(.31,.38))))+vec3(.99,.49,.34)*(.14+rim*.72)*smoothstep(.12,.78,r.y));
   }
   // An inclusion inside the sugar, seen through its changing refraction.
   float wing(vec2 q,vec2 center,vec2 size,float spin){
     q-=center;
     q=mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*q;
     return length(q/size);
   }
   vec3 nectar(vec3 c,vec2 q){
     float opening=smoothstep(.37,.98,press);
     if(opening<.001)return c;
     float tilt=.36+.1*sin(time*2.);
     q=mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt))*q;
     q.x=abs(q.x)/(.88+.13*sin(time*6.));
     float f=wing(q,vec2(.151,-.087),vec2(.215,.077),.596);
     float b=wing(q,vec2(.097,.077),vec2(.118,.089),-.81);
     float stalk=length(q*vec2(60.,7.));
     float d=min(min(f,b),stalk);
     float angle=atan(q.y+.015,q.x+.001);
     float edge=1.-smoothstep(.91,1.015,d);
     float lines=pow(.5+.5*cos(22.*angle+sin(19.*q.x)+2.*d),6.);
     vec3 gold=mix(vec3(.35,.005,.018),vec3(1.46,.73,.135),smoothstep(.66,.91,d)+.47*lines);
     gold+=vec3(.29,.053,.012)*sin(q.y*24.+time*3.);
     return mix(c,gold,opening*edge*.9);
   }
   void main(){
     vec3 N=normalize(n);
     vec3 I=normalize(vec3(point.xy*.09,-1));
     float F=clamp(dot(-I,N),0.,1.);
     vec3 R=reflect(I,N);
     vec3 T=refract(I,N,.71);
     vec2 inside=before.xy+.28*T.xy;
     float lens=.44+.56*abs(sin(inside.x*2.6+inside.y*4.1+point.z*2.4));
     float path=clamp(.1+F*(.6+.53*point.z+.23*before.x-.34*before.y),.07,1.5);
     vec3 body=mix(vec3(1.,.047,.058),vec3(.535,.001,.054),smoothstep(.3,1.47,path));
     body+=vec3(.36,.21,.015)*pow(1.-F,1.2);
     body+=vec3(.45,.17,.018)*lens*smoothstep(.08,.92,inside.y);
     float ring=exp(-abs(F-.36)*14.)*(.4+.6*lens);
     body+=ring*vec3(.65,.34,.13);
     body*=.35+.65*smoothstep(.015,.21,F);
     body+=vec3(.12,.031,.02)*max(0.,-N.y);
     body=nectar(body,before.xy+.087*T.xy);
     bubbles(body,inside*6.9,.157,.97);
     bubbles(body,before.xy*17.3+.22*T.xy,.19,.8);
     bubbles(body,inside*32.1,.135,.58);
     vec2 r=R.xy;
     float silk=.16*exp(-abs(r.y+.63+.14*r.x)*6.);
     float flare=spot(R,vec3(-.46,-.81,.24),vec2(.34,.184),.29);
     flare+=.89*spot(R,vec3(.67,-.48,.54),vec2(.115,.34),.35);
     flare+=.87*spot(R,vec3(-.9,.21,-.43),vec2(.132,.57),.39);
     flare+=.8*spot(R,vec3(.1,-.44,-.89),vec2(.51,.068),.25);
     flare+=.6*spot(R,vec3(.48,.82,-.64),vec2(.32,.067),.4);
     flare+=.56*spot(R,vec3(-.28,-.82,.48),vec2(.087,.035),.44);
     vec3 c=body+(silk+flare)*vec3(1.,.955,.93);
     c+=.59*pow(1.-F,6.);
     c+=.019*(hash(gl_FragCoord.xy).x-.5);
     outColor=vec4(c,1.);
   }`),e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS))throw Error(e.getProgramInfoLog(i));e.useProgram(i);const p=[],f=[],s=136,h=96;for(let o=0;o<=h;o++){let r=Math.PI*(o/h-.5);for(let t=0;t<=s;t++){let c=Math.PI*2*t/s;if(p.push(Math.cos(r)*Math.sin(c),Math.sin(r),Math.cos(r)*Math.cos(c)),t&&o){const a=o*(s+1)+t;f.push(a-s-2,a-s-1,a-1,a-1,a-s-1,a)}}}e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array(p),e.STATIC_DRAW),e.vertexAttribPointer(0,3,e.FLOAT,!1,0,0),e.enableVertexAttribArray(0),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ELEMENT_ARRAY_BUFFER,new Uint16Array(f),e.STATIC_DRAW),e.enable(e.DEPTH_TEST);const n={};for(const o of["time","press","grip","hover"])n[o]=e.getUniformLocation(i,o);return function({x:r,y:t,dx:c,dy:a,time:d,press:u,hover:m}){e.viewport(0,0,l.width,l.height),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.uniform4f(n.grip,r,t,c,a),e.uniform1f(n.press,u),e.uniform1f(n.hover,m),e.uniform1f(n.time,d),e.drawElements(e.TRIANGLES,f.length,e.UNSIGNED_SHORT,0)}};
