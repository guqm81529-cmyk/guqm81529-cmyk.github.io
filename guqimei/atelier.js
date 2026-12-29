(()=>{const{sin:o,cos:s,pow:U,PI:C,abs:oe,max:O,min:Y,sqrt:ie}=Math,G=2*C,ae=(_,t,w)=>_+(t-_)*w,se=_=>O(0,Y(1,_));function z(_,t,w){const e=se((w-_)/(t-_));return e*e*(3-2*e)}function re(_,t,w,e,F){const f=(w-.5)*G,M=o(f),L=s(f),D=t>=3,I=t===1||t===2,d=t===2,n=z(.32,1,e),p=1-z(0,.28,e),h=Math.exp(-((e-.138)**2)*166),B=Math.exp(-((e-.328)**2)*81),S=Math.exp(-((e-.475)**2)*60);let u,x,b,y=w,A=1;if(_===0){const i=o(f+.5),l=s(f-.88);if(I){const m=d?.75:1,r=f-.6*e+.48*d,E=U(.5+.5*s(r+1.16),1.7),T=.525*E+.248+.19*s(2*r-.58)+.074*s(4*r+.74),P=f+.41*e+.25*o(f)*e-.33,c=.21+.07*s(r*2+.7)+e*m*(T+.08*o(r*7)+.036*s(r*15)+.02*o(30*r));u=o(P)*c-.04+.03*d,b=s(P)*(.75*c+.045)+.017,x=.61-.101*M-.15*d+e*(.147+.354*E+.076*s(6*r)+.057*o(12*r)-.125*M)+.044*o(f*2+4*e),y+=.058*e,A=.76+.244*e}else{const m=f+.53*o(e*4-1.32)+.28*o(2*f+e*2.7);let r=.28+.071*h-.082*B+.084*S+.592*U(n,1.75);const E=s(f-.18+1.65*e);if(r+=.015*s(m*3+e*12)*p,r+=n*(.13*s(m*6-1.9*e)+.068*o(m*11+1.4*e)+.032*o(m*16)+.08*E),r+=.014*s(31*f+e*17)*(.27+n),u=r*M+.037*p+(0+.128*n)*n,b=r*L*(.65+.22*n)+.046*h+.04*n,x=.35+(.565-.11*i-.076*L*L)*O(0,1-e/.32)-1.42*O(0,(e-.32)/.68)+n*n*(.224*l+.114*s(f*2-1.1)+.087*s(m*4)+.048*s(m*6)),y+=.165*e+.014*o(f*2+e*8),A=.83+.17*z(.41,.84,e),D){const T=z(.22,.7,e),c=(.34+.5*s(f-.2+e*4.9)+.28*o(2*f-e*3.8))*e*e*T,a=1+.116*T+.214*c;u=u*a+.032*c,b=b*a,x+=.076+.338*c+.159*n*o(3*f+e+.3),y=w+.071*e+.027*o(f*3+e*4.3)}}}else if(_===1)if(I){const i=f-.22*o(4*e)+d*.52,l=U(.5+.5*s(i*5+.6),.65),m=o(C*e*.84),r=.226+(.71-.15*d)*U(e,.86)+.216*l*e+.04*e*s(16*i)+.04*e*s(26*i),E=i+.21*e;u=o(E)*r,b=s(E)*r*(.74+.12*e),x=.607+.097*d+(.316+.198*d)*m+(-.405+.372*l)*e-.17*s(E)+.05*e*s(11*i)+.1*o(E*2),y+=.03*o(e*4.1),A=.5+.5*e}else{const i=f+.155*o(e*6.3+.6),l=o(i*8-.75*e),m=.304+.089*h-.115*B+.178*S+.44*o(n*2.6)+.19*n+(.01+.12*n)*l+(.014+n*.047)*o(15*i-.7);if(u=M*m,b=L*m*(.72+.2*n)+.06*h,x=1.049-2.037*e+.023*z(.35,1,e)+.145*p*s(4*i)+n*(.083*l+.137*s(4*i)+.076*o(3*i)),y+=.034*o(e*6.3+.6),A=.87-.2*z(0,.5,e)+.33*n,D){const r=.488*U(n,1.22)+.095*o(5*f+2.1*e)*n;u=M*(m+r),b=L*(m*.86+r),x+=.36*n+.163*s(5*i)*n+.063*o(8*i)*n,y=w+.038*o(e*6.3-1)}}else if(I){const i=.1+w*(G-.2)+(1-2*w)*(.89*e+.066*p)+.172*o(e*5),l=U(oe(o(i)),4.4),m=s(i+.87*e),r=.166+.494*z(.042,.234,e)-.361*z(.24,.405,e)+.643*n+.2*l*o(C*e)+.029*s(i*12+.04)*e+.066*o(i*5+2*e)*n+.048*z(.12,.235,e)*s(i*9+e*2)+.044*o(16*i-3*e)*n;u=r*o(i)*(1-.185*d)+.05*n,b=r*s(i)*.61-.309*n,x=1.185-(2.236-.803*d)*e+.044*o(i*2+e*4)-.122*d+.224*m*e+.052*l*p+.28*l*z(.07,.196,e)*(1-z(.23,.44,e)),y+=.067*e,A=.69+.31*z(0,.25,e)}else{const i=f-.45*e,l=.276+.049*h-.076*B+.106*S+.128*n+.028*s(i*8+2*e)*n+.025*o(i*3+e*8);if(u=M*l,b=L*l*.78+.052*h,x=1.04-2.215*e+.044*p*s(2*f)+.154*n*n*s(f-.4),y-=.09*e,A=.94,D){const m=.196+.675*z(.04,.264,e)-.146*z(.277,.46,e)+.48*n,r=(w-.5)*(G-1.75-.978*e)+.087*o(f*3+e*3.6)+C;u=o(r)*m,b=s(r)*m*.61-.24*n,x=1.145-1.82*e+.452*o(3*r+3.57*e)*n+.056*s(12*r)*n+.25*o(C*e)*s(2*r*2),y=w+.098*e}}if(t===4){const i=e-.48;if(_===0){const l=f+.36*i,m=1.176+.087*o(3*l-.2)+.14*i+.033*o(4*i+7*l);u=o(l)*m+.037,b=s(l)*m*.858,x=-.47+.4*o(l+.37+i)+.191*o(3*l+.29*i)+.161*i-.137*s(2*l+4*i)}else if(_===1){const l=f+.031*i,m=U(.5+.5*s(l*5+.5*i),.64),r=1.063+.173*m+.18*i;u=o(l)*r,b=s(l)*r*.84,x=.462+.354*m+.122*o(l+.8)+.084*o(7*l)+.116*i-.104*s(6*l+i)}else{const l=f+.12*i+.24,m=.824+.16*s(2*l+1.5*i)+.282*i;u=o(l)*m,b=s(l)*m*.762,x=.03+.831*s(l+.7+i*.32)+.12*o(4*l)+.088*i}y=w,A=1}F[0]=u,F[1]=x,F[2]=b,F[3]=y,F[4]=A}const ce=`#version 300 es
precision highp float;
layout(location=0) in vec2 uv;
layout(location=1) in vec3 aP;
layout(location=2) in vec3 aN;
layout(location=3) in vec2 aMat;
layout(location=4) in vec3 bP;
layout(location=5) in vec3 bN;
layout(location=6) in vec2 bMat;
uniform float time, blend, part, scale, open;
uniform vec2 view, angle, wind;
uniform vec3 atelier;
out vec3 pos, normal;
out vec4 woven;
const float PI=3.14159265;
mat2 rot(float a){float s=sin(a),c=cos(a);return mat2(c,s,-s,c);}
vec3 rotate(vec3 p){
 p.xz=rot(angle.x)*p.xz;
 p.yz=rot(angle.y)*p.yz;
 return p;
}
// Open the center-back seam into a single loom width. The facing and
// fly pieces fold back onto the reverse as the selvedges separate.
vec3 cloth(vec2 st){
 float x=st.x,y=st.y;
 float d=(part<.5||part==5.?0.:part*.026);
 float r=6.2831853*(x-.5);
 float t=time*1.1;
 float phase=1.12*r+.55*sin(3.*y+t*.7)-.84*t+.33*wind.x;
 float fold=3.7*r-1.1*y+.85*sin(r+1.53*t+1.83*y);
 float wave=sin(phase);
 float puff=sin(fold);
 vec3 q=vec3((x-.5)*2.88-.103*sin(phase*1.01)+.225*(y-.47)*wave,
      (.5-y)*1.32+.294*wave+.116*sin(2.3*r+t+1.4*y)+.085*puff-.168*(x-.44),
      .238*sin(phase+1.9)+.099*puff+.083*cos(6.*y+.7*r+t)+.026*sin(2.61*fold+2.3*y));
 q.x+=.13*wind.x*(y-.11);
 q.y+=.14*wind.y*cos(r+wind.x);
 q.z+=.026*sin(15.*r+4.3*y+1.7*t);
 q+=d*vec3(.72*wave,-.58,-1.1);
 return q;
}
vec3 displace(vec3 p){
 float f=clamp(.48-p.y*.5,0.,1.);
 float hem=f*f;
 float ripple=sin(5.7*p.z+time*1.25+4.*p.y)*.56+sin(6.2*p.x+6.*p.y-time*1.9)*.44;
 float flutter=sin(time*1.44+3.*p.y-1.2*p.z+2.6*p.x);
 float w=.049+.055*abs(wind.x);
 float wing=pow(min(1.,abs(p.x)),2.);
 float drift=sin(2.1*p.y+time*1.07+2.3*p.z);
 p.x+=w*(.08+.81*hem+.25*wing)*drift + (wind.x*.19+sin(time)*.046)*hem;
 p.y+=w*(.11+hem+.49*wing)*ripple+(wind.y*.15+.078*flutter)*wing;
 p.z+=w*(.12+hem+.37*wing)*flutter + .037*ripple*hem;
 return p;
}
// The three samples share one continuous selvage, including the fringe.
vec3 swatch(vec2 st){
 float x=st.x,y=st.y,r=x*6.283185307;
 float p=time*.77-.2*wind.x;
 float high=dot(atelier,vec3(1.-smoothstep(.28,.39,x),smoothstep(.28,.39,x)-smoothstep(.62,.73,x),smoothstep(.62,.73,x)));
 float f=sin(r*4.34+.48*cos(r*3.-p)+p);
 float q=sin(r*2.14+1.66+y*.64-p);
 float l=sin(11.*r-1.46*y+.72*p);
 float s=(.5-y)*(.93+.27*high+.065*l);
 return vec3((x-.5)*1.905+.027*q*(y-.48)+.011*f, .072+.18*q+s+.093*f+.042*l+.082*high, .143*q+.13*f+.024*l+.04*sin(3.*r+4.*y+p));
}
void main(){
 if(part==6.||part==7.){
   vec3 c=swatch(uv);
   normal=normalize(cross(swatch(uv+vec2(0.,.001))-c,swatch(uv+vec2(.001,0.))-c));
   pos=c;
   woven=vec4(uv.x,uv.y,1.,uv.x);
   if(part==7.){
     float phase=uv.x*722.3;
     c=swatch(vec2(uv.x,1.));
     c.y-=uv.y*(.122+.059*sin(phase)+.043*sin(phase*2.3));
     c.x+=uv.y*(.008*cos(phase*.89)+.026*sin(time*1.72+uv.x*9.1));
     c.z+=.01;
   }
   gl_Position=vec4(c.xy*vec2(.983,.897),-.3*c.z,1.);
   return;
 }
 float wave=sin(blend*PI);
 float t=smoothstep(.0,1.,clamp(blend+wave*(.31-.62*uv.y+.051*sin(uv.x*6.283)),0.,1.));
 vec3 p=mix(aP,bP,t);
 vec3 n=normalize(mix(aN,bN,t)+vec3(.0001));
 mat2 turn=rot(wave*(.45-.8*uv.y));
 p.xz=turn*p.xz*(1.+wave*.16);
 n.xz=turn*n.xz;
 vec3 tangent=normalize(cross(n,abs(n.y)>.8?vec3(1.,0.,0.):vec3(0.,1.,0.)));
 vec3 side=cross(n,tangent);
 vec3 r=displace(p);
 vec3 sn=normalize(cross(displace(p+tangent*.01)-r,displace(p+side*.01)-r));
 pos=rotate(r);
 pos.y+=.024*sin(time*1.07)+.025;
 normal=rotate(sn);
 vec2 yarn=mix(aMat,bMat,t);
 woven=vec4(yarn.x,uv.y,yarn.y,uv.x);
 if(open>.0001){
   float s=open*open*(3.-2.*open);
   float k=.25*sin(s*PI)*(.5-uv.y);
   float f=s+k;
   float unravel=sin(PI*s);
   float pick=sin(uv.x*37.6991-1.62*time-2.6*uv.y);
   f+=.061*unravel*pick;
   vec3 c=cloth(uv);
   if(part==4.){
     vec2 st=vec2(uv.x,1.+uv.y*.053);
     c=cloth(st)+vec3(.0,.028,.044);
   }
   vec3 dy=cloth(uv+vec2(.0,.002))-c;
   vec3 dx=cloth(uv+vec2(.002,.0))-c;
   vec3 cn=normalize(cross(dy,dx));
   pos=mix(pos,c,f);
   pos.x+=.15*unravel*(sin(3.4*uv.y+time+2.1*uv.x)-.32);
   pos.y+=.149*unravel*pick;
   pos.z+=.123*unravel*cos(uv.x*31.4159+time);

   normal=mix(normal,cn,f)+.0001;
   woven.x=mix(yarn.x,uv.x,f);
   woven.z=mix(yarn.y,1.,f);
   if(part==5.)pos.z+=.008;
 }
 float depth=1.-pos.z*.058;
 gl_Position=vec4(pos.xy*view*scale,-pos.z*.3,depth);
}`,le=`#version 300 es
precision highp float;
uniform vec3 atelier;
uniform float time,part,blend,open;
in vec3 pos,normal;
in vec4 woven;
out vec4 pixel;
float sat(float p){return clamp(p,0.,1.);}
float sq(float x){return x*x;}
float band(float x,float scale){return exp(-sq(x*scale));}
float thread(float f){return .5+.5*sin(f*6.2831853)*(1.-smoothstep(.25,.56,fwidth(f)));}
vec3 dyeMix;
vec3 pigments(vec3 a,vec3 b,vec3 c){return a*dyeMix.x+b*dyeMix.y+c*dyeMix.z;}
void main(){
 float u=woven.x,v=woven.y,a=woven.w*6.2831853;
 dyeMix=atelier;
 if(part>5.5){
   float s1=smoothstep(.327,.339,u),s2=smoothstep(.661,.672,u);
   dyeMix=vec3(1.-s1,s1-s2,s2);
   if(part==7.){
     pixel=vec4(pigments(vec3(.024,.235,1.),vec3(1.,.135,.178),vec3(.05,.064,.191))+.23*abs(sin(u*642.)),.84);
     return;
   }
 }
 if(part==4.){
   vec3 tone=pigments(vec3(.025,.275,1.),vec3(1.,.092,.256),vec3(.084,.088,.186));
   float power=(.58+.27*cos(4.*a+5.*v+time*.67))*(.38+.46*pow(v,2.));
   pixel=vec4(mix(tone,vec3(.95,.96,1.),.11+.24*abs(sin(a*1.5+v+.48))),power);
   return;
 }
 float hem=min(v,1.-v);
 if(part==5.){
  vec3 silk=pigments(vec3(.087,.318,1.),vec3(1.,.065,.249),vec3(.027,.063,.135));
  float wave=pow(max(0.,sin(open*3.14159)),1.6);
  float l=.5+.5*sin(a*9.+v*5.-time*1.84);
  pixel=vec4(mix(silk,vec3(.82,.944,1.),.62*l*l),(.53+.41*l)*wave);
  return;
 }
 float strands=part==6.?93.:(part<.5?92.:122.);
 float t=u*strands;
 float rib=thread(t);
 float split=thread(t+.25);
 float grain=thread(t*2.);
 float bound=thread(t*4.);
 float zone=thread(.5*t+.2*sin(a*7.+6.*v));
 float grooves=.2*thread(v*94.)+.8*bound;
 vec3 eye=normalize(vec3(0.,0.,11.)-pos);
 vec3 n=normalize(normal);
 vec3 weft=normalize(cross(abs(n.y)>.97?vec3(.0,.0,1.):vec3(.0,1.,.0),n));
 vec3 tangent=normalize(cross(n,weft));
 n=dot(n,eye)<0.?-n:n;
 vec3 refl=reflect(-eye,n);
 vec3 key=normalize(vec3(-.56,.92,.75));
 float rim=pow(max(0.,1.-abs(dot(n,eye))),1.75);
 float lit=.47+.5*dot(n,key);
 float k=.5+.5*sin(2.8*pos.x-1.1*pos.z+4.25*pos.y+.098*cos(time*.48)+1.06*sin(a*2.+v*3.2));
 float spec=sat(.84*band(dot(normalize(key+eye),tangent),4.)+.35*band(refl.z-.42,7.));
 float reflX=refl.x*.68+refl.y*.35-.14*sin(pos.y*4.+pos.x*2.);
 float strip=.59*band(reflX+.1,4.7)+.42*band(reflX-.62,7.)+.32*band(refl.y-.62,10.);
 float light=lit*.5+.098*pos.z+rim*.36+.13*spec+.125*strip-.064*dyeMix.z+.07*(k-.5);
 vec3 dark=pigments(vec3(.018,.008,.112),vec3(.4,.002,.04),vec3(.001,.001,.008));
 vec3 mid=pigments(vec3(.029,.118,.924),vec3(.964,.072,.116),vec3(.048,.056,.086));
 vec3 sun=pigments(vec3(.0,.77,.98),vec3(1.,.49,.047),vec3(.89,.952,.992));
 vec3 hue=pigments(vec3(.578,.348,1.),vec3(1.,.332,.608),vec3(.313,.35,.599));
 vec3 silk=mix(dark,mid,smoothstep(.254,.619,light));
 silk=mix(silk,mix(sun,hue,smoothstep(.32,.88,k)),smoothstep(.427,.84,light+.16*(k-.33)));
 silk+=(.27*strip+.062*spec)*mix(hue,sun,k)+.16*rim+.11*spec;
 silk=mix(silk,vec3(.975,.933,1.),.075*pow(1.-k,2.));
 silk+=vec3(.87,.932,1.)*.37*dyeMix.z*pow(strip,1.68);;
 float glint=smoothstep(.64,1.,split);
 silk*=.74+.22*rib+.072*grain+.21*grooves+.12*zone;
 silk+=vec3(.88,.93,1.)*(.235*glint+.102*pow(grooves,2.))*(lit+.8*spec);
 silk*=woven.z;
 // Double line of contrasting yarn near a rolled edge.
 float hemPx=max(.001,fwidth(v));
 float seam=(band((v-.973)/hemPx,1.2)+.6*band((v-.965)/hemPx,1.4));
 silk=mix(silk,pigments(vec3(.71,.935,1.),vec3(1.,.92,.35),vec3(.92,.93,1.)),.64*sat(seam));
 float edge=1.-smoothstep(0.,max(.002,.82*fwidth(hem)),hem);
 silk=mix(silk,vec3(1.),.57*edge);
 float haze=.042*(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))-.5);
 float weight=part<.5?1.:.67+.16*glint+.24*rim;
 if(part>2.5){
    float line=thread(u*222.);
    weight=.126+.342*pow(line,2.4)+.29*rim+.30*edge;
    silk=mix(silk,sun,.26*line);
 }
 if(part>.5)weight*=1.-smoothstep(.19,.7,open);
 else weight*=1.-.83*pow(max(0.,sin(open*3.14159265)),2.);
 if(part==6.){weight=1.;silk*=.915+.105*dot(atelier,dyeMix);}
 pixel=vec4(silk+haze,weight);
}`;function fe(_){const t=_.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"});if(!t)throw Error("No WebGL2");const w=t.createProgram();for(const[d,n]of[[t.VERTEX_SHADER,ce],[t.FRAGMENT_SHADER,le]]){const p=t.createShader(d);if(t.shaderSource(p,n),t.compileShader(p),!t.getShaderParameter(p,t.COMPILE_STATUS))throw Error(t.getShaderInfoLog(p));t.attachShader(w,p),t.deleteShader(p)}if(t.linkProgram(w),!t.getProgramParameter(w,t.LINK_STATUS))throw Error(t.getProgramInfoLog(w));t.useProgram(w);const e={};for(const d of["view","scale","time","open","angle","wind","atelier","blend","part"])e[d]=t.getUniformLocation(w,d);t.enable(t.DEPTH_TEST),t.enable(t.BLEND),t.depthFunc(t.LEQUAL),t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA),t.clearColor(0,0,0,0);const F=(d,n=t.ARRAY_BUFFER)=>{const p=t.createBuffer();return t.bindBuffer(n,p),t.bufferData(n,d,t.STATIC_DRAW),p};function f(d,n,p){const h=n+1,B=h*(p+1),S=new Float32Array(2*B),u=new Uint16Array(6*n*p);let x=0;for(let c=0;c<=p;c++)for(let a=0;a<=n;a++){const g=a+c*h;S[g*2]=a/n,S[g*2+1]=c/p,!(a===n||c===p)&&(u[x++]=g,u[x++]=g+h,u[x++]=g+1,u[x++]=g+h,u[x++]=g+h+1,u[x++]=g+1)}const b=d===4||d===7,y=b?new Uint16Array(d===4?2*n*(p+1):2*p*(n+1)):null;if(d===7)for(let c=0;c<(n+1)*p;c++)y[2*c]=c,y[2*c+1]=c+h;if(d===4)for(let c=0;c<n*(p+1);c++){const a=c+Math.floor(c/n);y[c*2]=a,y[c*2+1]=a+1}const A=y||u;let i;if(!d){const c=new Uint16Array((n+1)*p*2);for(let a=0;a<h*p;a++)c[a*2]=a,c[a*2+1]=a+h;i=F(c,t.ELEMENT_ARRAY_BUFFER)}const l=F(A,t.ELEMENT_ARRAY_BUFFER),m=F(S),r=[],E=new Map;function T(c){if(r[c])return r[c];const a=new Float32Array(8*B),g=new Float64Array(5);for(let k=0;k<=p;k++)for(let R=0;R<=n;R++){const v=8*(R+k*h);d<6&&re(c,d,R/n,k/p,g),a[v]=g[0],a[v+1]=g[1],a[v+2]=g[2],a[v+6]=g[3],a[v+7]=g[4]}const q=c===2&&d;for(let k=0;k<=p;k++)for(let R=0;R<=n;R++){const v=8*(R+k*h),N=R===0?q?v:v+8*(n-1):v-8,H=R===n?q?v:v-8*(n-1):v+8,X=k?v-8*h:v,V=k===p?v:v+8*h,Q=a[V]-a[X],J=a[V+1]-a[X+1],$=a[V+2]-a[X+2],ee=a[H]-a[N],te=a[H+1]-a[N+1],ne=a[H+2]-a[N+2],W=J*ne-$*te,j=$*ee-Q*ne,Z=Q*te-J*ee,K=1/(ie(W*W+j*j+Z*Z)||1);a[v+3]=W*K,a[v+4]=j*K,a[v+5]=Z*K}return r[c]=F(a)}function P(c,a){const g=c*3+a;if(E.has(g))return E.get(g);const q=t.createVertexArray();t.bindVertexArray(q),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,l);function k(R,v,N=0,H=0){t.enableVertexAttribArray(R),t.vertexAttribPointer(R,v,t.FLOAT,!1,N*4,H*4)}return t.bindBuffer(t.ARRAY_BUFFER,m),k(0,2),[c,a].forEach((R,v)=>{const N=1+3*v;t.bindBuffer(t.ARRAY_BUFFER,T(R)),k(N,3,8),k(N+1,3,8,3),k(N+2,2,8,6)}),E.set(g,q),q}return(c,a,g)=>{t.bindVertexArray(P(c,a)),t.uniform1f(e.part,d),t.drawElements(b?t.LINES:t.TRIANGLES,A.length,t.UNSIGNED_SHORT,0),!d&&g>.01&&g<.99&&(t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,i),t.uniform1f(e.part,5),t.drawElements(t.LINES,h*p*2,t.UNSIGNED_SHORT,0),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,l))}}const M=[f(0,256,94),f(1,256,52),f(2,256,52),f(3,256,58),f(4,182,12)],L=f(6,180,19),D=f(7,205,2);function I(d,n,p,h,B,S,u,x,b,y=0,A){const[i,l,m,r]=A?.stage||[0,0,t.drawingBufferWidth,t.drawingBufferHeight];t.viewport(i,l,m,r),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT);const E=[0,0,0],T=z(0,1,h);E[n]=1-T,E[p]+=T,t.uniform3fv(e.atelier,E),t.uniform2f(e.view,Y(1,r/m),Y(1,m/r)),t.uniform2f(e.angle,B,S),t.uniform2f(e.wind,u,x),t.uniform1f(e.time,d),t.uniform1f(e.open,y),t.uniform1f(e.scale,b*ae(.592,.53,y)),t.uniform1f(e.blend,h);for(let P=0;P<M.length;P++)(P===0||P===4||y<.7)&&M[P](n,p,y);A?.ribbon&&(t.viewport(...A.ribbon),L(0,0),D(0,0))}return I.close=()=>t.getExtension("WEBGL_lose_context")?.loseContext(),I}window.weaveCloth=fe})();
