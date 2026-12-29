(()=>{const{sin:o,cos:s,pow:U,PI:C,abs:ne,max:H,min:O,sqrt:oe}=Math,Y=2*C,ae=(A,t,g)=>A+(t-A)*g,ie=A=>H(0,O(1,A));function k(A,t,g){const e=ie((g-A)/(t-A));return e*e*(3-2*e)}function se(A,t,g,e,M){const m=(g-.5)*Y,T=o(m),B=s(m),I=t>=3,u=t===1||t===2,f=t===2,n=k(.32,1,e),h=1-k(0,.28,e),S=Math.exp(-((e-.138)**2)*166),N=Math.exp(-((e-.328)**2)*81),_=Math.exp(-((e-.475)**2)*60);let x,w,d,b=g,P=1;if(A===0){const a=o(m+.5),r=s(m-.88);if(u){const p=f?.75:1,c=m-.6*e+.48*f,R=U(.5+.5*s(c+1.16),1.7),F=.525*R+.248+.19*s(2*c-.58)+.074*s(4*c+.74),l=m+.41*e+.25*o(m)*e-.33,i=.21+.07*s(c*2+.7)+e*p*(F+.08*o(c*7)+.036*s(c*15)+.02*o(30*c));x=o(l)*i-.04+.03*f,d=s(l)*(.75*i+.045)+.017,w=.61-.101*T-.15*f+e*(.147+.354*R+.076*s(6*c)+.057*o(12*c)-.125*T)+.044*o(m*2+4*e),b+=.058*e,P=.76+.244*e}else{const p=m+.53*o(e*4-1.32)+.28*o(2*m+e*2.7);let c=.28+.071*S-.082*N+.084*_+.592*U(n,1.75);const R=s(m-.18+1.65*e);if(c+=.015*s(p*3+e*12)*h,c+=n*(.13*s(p*6-1.9*e)+.068*o(p*11+1.4*e)+.032*o(p*16)+.08*R),c+=.014*s(31*m+e*17)*(.27+n),x=c*T+.037*h+(0+.128*n)*n,d=c*B*(.65+.22*n)+.046*S+.04*n,w=.35+(.565-.11*a-.076*B*B)*H(0,1-e/.32)-1.42*H(0,(e-.32)/.68)+n*n*(.224*r+.114*s(m*2-1.1)+.087*s(p*4)+.048*s(p*6)),b+=.165*e+.014*o(m*2+e*8),P=.83+.17*k(.41,.84,e),I){const F=k(.22,.7,e),i=(.34+.5*s(m-.2+e*4.9)+.28*o(2*m-e*3.8))*e*e*F,v=1+.116*F+.214*i;x=x*v+.032*i,d=d*v,w+=.076+.338*i+.159*n*o(3*m+e+.3),b=g+.071*e+.027*o(m*3+e*4.3)}}}else if(A===1)if(u){const a=m-.22*o(4*e)+f*.52,r=U(.5+.5*s(a*5+.6),.65),p=o(C*e*.84),c=.226+(.71-.15*f)*U(e,.86)+.216*r*e+.04*e*s(16*a)+.04*e*s(26*a),R=a+.21*e;x=o(R)*c,d=s(R)*c*(.74+.12*e),w=.607+.097*f+(.316+.198*f)*p+(-.405+.372*r)*e-.17*s(R)+.05*e*s(11*a)+.1*o(R*2),b+=.03*o(e*4.1),P=.5+.5*e}else{const a=m+.155*o(e*6.3+.6),r=o(a*8-.75*e),p=.304+.089*S-.115*N+.178*_+.44*o(n*2.6)+.19*n+(.01+.12*n)*r+(.014+n*.047)*o(15*a-.7);if(x=T*p,d=B*p*(.72+.2*n)+.06*S,w=1.049-2.037*e+.023*k(.35,1,e)+.145*h*s(4*a)+n*(.083*r+.137*s(4*a)+.076*o(3*a)),b+=.034*o(e*6.3+.6),P=.87-.2*k(0,.5,e)+.33*n,I){const c=.488*U(n,1.22)+.095*o(5*m+2.1*e)*n;x=T*(p+c),d=B*(p*.86+c),w+=.36*n+.163*s(5*a)*n+.063*o(8*a)*n,b=g+.038*o(e*6.3-1)}}else if(u){const a=.1+g*(Y-.2)+(1-2*g)*(.89*e+.066*h)+.172*o(e*5),r=U(ne(o(a)),4.4),p=s(a+.87*e),c=.166+.494*k(.042,.234,e)-.361*k(.24,.405,e)+.643*n+.2*r*o(C*e)+.029*s(a*12+.04)*e+.066*o(a*5+2*e)*n+.048*k(.12,.235,e)*s(a*9+e*2)+.044*o(16*a-3*e)*n;x=c*o(a)*(1-.185*f)+.05*n,d=c*s(a)*.61-.309*n,w=1.185-(2.236-.803*f)*e+.044*o(a*2+e*4)-.122*f+.224*p*e+.052*r*h+.28*r*k(.07,.196,e)*(1-k(.23,.44,e)),b+=.067*e,P=.69+.31*k(0,.25,e)}else{const a=m-.45*e,r=.276+.049*S-.076*N+.106*_+.128*n+.028*s(a*8+2*e)*n+.025*o(a*3+e*8);if(x=T*r,d=B*r*.78+.052*S,w=1.04-2.215*e+.044*h*s(2*m)+.154*n*n*s(m-.4),b-=.09*e,P=.94,I){const p=.196+.675*k(.04,.264,e)-.146*k(.277,.46,e)+.48*n,c=(g-.5)*(Y-1.75-.978*e)+.087*o(m*3+e*3.6)+C;x=o(c)*p,d=s(c)*p*.61-.24*n,w=1.145-1.82*e+.452*o(3*c+3.57*e)*n+.056*s(12*c)*n+.25*o(C*e)*s(2*c*2),b=g+.098*e}}if(t===4){const a=e-.48;if(A===0){const r=m+.36*a,p=1.176+.087*o(3*r-.2)+.14*a+.033*o(4*a+7*r);x=o(r)*p+.037,d=s(r)*p*.858,w=-.47+.4*o(r+.37+a)+.191*o(3*r+.29*a)+.161*a-.137*s(2*r+4*a)}else if(A===1){const r=m+.031*a,p=U(.5+.5*s(r*5+.5*a),.64),c=1.063+.173*p+.18*a;x=o(r)*c,d=s(r)*c*.84,w=.462+.354*p+.122*o(r+.8)+.084*o(7*r)+.116*a-.104*s(6*r+a)}else{const r=m+.12*a+.24,p=.824+.16*s(2*r+1.5*a)+.282*a;x=o(r)*p,d=s(r)*p*.762,w=.03+.831*s(r+.7+a*.32)+.12*o(4*r)+.088*a}b=g,P=1}M[0]=x,M[1]=w,M[2]=d,M[3]=b,M[4]=P}const re=`#version 300 es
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
 float d=(part<.5||part==5.||part==7.?0.:part*.026);
 float r=6.2831853*(x-.5);
 float t=time*1.1;
 float phase=1.12*r+.55*sin(3.*y+t*.7)-.84*t+.33*wind.x;
 float fold=3.7*r-1.1*y+.85*sin(r+1.53*t+1.83*y);
 float wave=sin(phase);
 float puff=sin(fold);
 vec3 q=vec3((x-.5)*2.88-.103*sin(phase*1.01)+.225*(y-.47)*wave,
      (.5-y)*1.606+.343*wave+.116*sin(2.3*r+t+1.4*y)+.085*puff-.168*(x-.44),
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
void main(){
 if(part==7.){
   float strand=uv.x*1263.9;
   pos=cloth(vec2(uv.x,1.));
   pos.y-=uv.y*(.156+.037*sin(strand)+.036*sin(strand*2.11));
   pos.x+=uv.y*(.014*cos(strand*.89)+.034*sin(time*1.24+uv.x*9.1));
   pos.z+=.009+uv.y*.034*sin(strand*2.);
   normal=vec3(0.,0.,1.);
   woven=vec4(uv.x,uv.y,1.,uv.x);
   gl_Position=vec4(pos.xy*view*scale,-pos.z*.3,1.-pos.z*.058);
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
}`,ce=`#version 300 es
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
// A thread from the same pair of jeans appears in every repeat.
// These colours come from the three sample looks in the diary.
vec3 yarn(float p){
 vec3 denim=vec3(53.,80.,125.)/255.;
 vec3 shirt=pigments(vec3(35.,70.,168.),vec3(192.,83.,61.),vec3(246.,244.,239.))/255.;
 vec3 layer=pigments(vec3(215.,183.,147.),vec3(223.,214.,199.),vec3(53.,80.,125.))/255.;
 vec3 ink=pigments(vec3(31.,31.,34.),vec3(31.,31.,34.),vec3(246.,244.,239.))/255.;
 // Wide threads, narrow double bar, interrupted pinstripe.
 float k=abs(fract(p)-.5);
 float g=clamp(fwidth(p)*.49,.0003,.035);
 vec3 c=mix(shirt,layer,smoothstep(.161-g,.161+g,k));
 c=mix(c,denim,smoothstep(.278-g,.278+g,k));
 c=mix(c,ink,smoothstep(.398-g,.398+g,k));
 c=mix(c,layer,smoothstep(.449-g,.449+g,k));
 c=mix(c,denim,1.-smoothstep(.006,.007+g,abs(k-.091)));
 c=mix(c,ink,1.-smoothstep(.004,.005+g,abs(k-.149)));
 c=mix(c,shirt,1.-smoothstep(.015,.017+g,abs(k-.35)));
 c=mix(c,layer,1.-smoothstep(.005,.006+g,abs(k-.382)));
 return c;
}
vec3 memory(vec2 uv,vec3 n,vec3 eye,float gloss,float ambient){
 vec2 uv1=uv+vec2(.00054*sin(147.*uv.y)+.0004*sin(391.*uv.y),.00066*cos(174.*uv.x));
 vec2 st=uv1*vec2(3.8,2.48)+vec2(.114,.39);
 vec2 warp=uv1*vec2(286.,182.);
 float q=thread(warp.x),h=thread(warp.y);
 float twill=thread((warp.x-warp.y)/3.);
 vec3 base=mix(yarn(st.x),yarn(st.y),.24+.36*twill+.08*h-.09*q);
 float farSide=max(0.,1.-abs(dot(n,eye)));
 vec3 sun=normalize(vec3(-.45,.62,.69));
 float key=.5+.5*dot(n,sun);
 float nap=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))-.5;
 float sheen=pow(farSide,2.)*.132+gloss*.13;
 float ridges=.69+.22*q+.18*h+.15*twill+.124*nap;
 vec3 cloth=base*(.55+.48*key+.17*ambient)*ridges;
 cloth+=vec3(.84,.881,1.)*sheen*(.72+.52*q)+.074*nap;
 return cloth;
}
void main(){
 float u=woven.x,v=woven.y,a=woven.w*6.2831853;
 dyeMix=atelier;
 if(part==7.){
   pixel=vec4(yarn(u*3.8+.114)*(.86+.29*abs(sin(u*1756.))),smoothstep(.87,.99,open));
   return;
 }
 if(part==4.){
   vec3 tone=pigments(vec3(.025,.275,1.),vec3(1.,.092,.256),vec3(.084,.088,.186));
   float power=(1.-smoothstep(.19,.7,open))*(.58+.27*cos(4.*a+5.*v+time*.67))*(.38+.46*pow(v,2.));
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
 float strands=part<.5?92.:122.;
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
 silk+=vec3(.87,.932,1.)*.37*dyeMix.z*pow(strip,1.68);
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
 vec3 diary=memory(vec2(u,v),n,eye,.83*strip+.44*spec,lit)*woven.z;
 float area=smoothstep(.07,.865,open);
 float panel=part<.5?.74+.22*smoothstep(.24,.61,v):.86;
 silk=mix(silk,diary,mix(panel,1.,area));
 float trim=band((v-.976)/hemPx,.87)+band((v-.985)/hemPx,.87);
 silk+=sat(trim)*.19*vec3(.91,.88,.79);

 pixel=vec4(silk+haze,weight);
}`;function le(A){const t=A.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"});if(!t)throw Error("No WebGL2");const g=t.createProgram();for(const[u,f]of[[t.VERTEX_SHADER,re],[t.FRAGMENT_SHADER,ce]]){const n=t.createShader(u);if(t.shaderSource(n,f),t.compileShader(n),!t.getShaderParameter(n,t.COMPILE_STATUS))throw Error(t.getShaderInfoLog(n));t.attachShader(g,n),t.deleteShader(n)}if(t.linkProgram(g),!t.getProgramParameter(g,t.LINK_STATUS))throw Error(t.getProgramInfoLog(g));t.useProgram(g);const e={};for(const u of["view","scale","time","open","angle","wind","atelier","blend","part"])e[u]=t.getUniformLocation(g,u);t.enable(t.DEPTH_TEST),t.enable(t.BLEND),t.depthFunc(t.LEQUAL),t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA),t.clearColor(0,0,0,0);const M=(u,f=t.ARRAY_BUFFER)=>{const n=t.createBuffer();return t.bindBuffer(f,n),t.bufferData(f,u,t.STATIC_DRAW),n};function m(u,f,n){const h=f+1,S=h*(n+1),N=new Float32Array(2*S),_=new Uint16Array(6*f*n);let x=0;for(let l=0;l<=n;l++)for(let i=0;i<=f;i++){const v=i+l*h;N[v*2]=i/f,N[v*2+1]=l/n,!(i===f||l===n)&&(_[x++]=v,_[x++]=v+h,_[x++]=v+1,_[x++]=v+h,_[x++]=v+h+1,_[x++]=v+1)}const w=u===4||u===7,d=w?new Uint16Array(u===4?2*f*(n+1):2*n*(f+1)):null;if(u===7)for(let l=0;l<(f+1)*n;l++)d[2*l]=l,d[2*l+1]=l+h;if(u===4)for(let l=0;l<f*(n+1);l++){const i=l+Math.floor(l/f);d[l*2]=i,d[l*2+1]=i+1}const b=d||_;let P;if(!u){const l=new Uint16Array((f+1)*n*2);for(let i=0;i<h*n;i++)l[i*2]=i,l[i*2+1]=i+h;P=M(l,t.ELEMENT_ARRAY_BUFFER)}const a=M(b,t.ELEMENT_ARRAY_BUFFER),r=M(N),p=[],c=new Map;function R(l){if(p[l])return p[l];const i=new Float32Array(8*S),v=new Float64Array(5);for(let E=0;E<=n;E++)for(let z=0;z<=f;z++){const y=8*(z+E*h);u!==7&&se(l,u,z/f,E/n,v),i[y]=v[0],i[y+1]=v[1],i[y+2]=v[2],i[y+6]=v[3],i[y+7]=v[4]}const q=l===2&&u;for(let E=0;E<=n;E++)for(let z=0;z<=f;z++){const y=8*(z+E*h),L=z===0?q?y:y+8*(f-1):y-8,D=z===f?q?y:y-8*(f-1):y+8,G=E?y-8*h:y,X=E===n?y:y+8*h,K=i[X]-i[G],Q=i[X+1]-i[G+1],J=i[X+2]-i[G+2],$=i[D]-i[L],ee=i[D+1]-i[L+1],te=i[D+2]-i[L+2],V=Q*te-J*ee,W=J*$-K*te,j=K*ee-Q*$,Z=1/(oe(V*V+W*W+j*j)||1);i[y+3]=V*Z,i[y+4]=W*Z,i[y+5]=j*Z}return p[l]=M(i)}function F(l,i){const v=l*3+i;if(c.has(v))return c.get(v);const q=t.createVertexArray();t.bindVertexArray(q),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,a);function E(z,y,L=0,D=0){t.enableVertexAttribArray(z),t.vertexAttribPointer(z,y,t.FLOAT,!1,L*4,D*4)}return t.bindBuffer(t.ARRAY_BUFFER,r),E(0,2),[l,i].forEach((z,y)=>{const L=1+3*y;t.bindBuffer(t.ARRAY_BUFFER,R(z)),E(L,3,8),E(L+1,3,8,3),E(L+2,2,8,6)}),c.set(v,q),q}return(l,i,v)=>{t.bindVertexArray(F(l,i)),t.uniform1f(e.part,u),t.drawElements(w?t.LINES:t.TRIANGLES,b.length,t.UNSIGNED_SHORT,0),!u&&v>.01&&v<.99&&(t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,P),t.uniform1f(e.part,5),t.drawElements(t.LINES,h*n*2,t.UNSIGNED_SHORT,0),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,a))}}const T=[m(0,256,94),m(1,256,52),m(2,256,52),m(3,256,58),m(4,182,12)],B=m(7,497,2);function I(u,f,n,h,S,N,_,x,w,d=0,b){const[P,a,r,p]=b?.stage||[0,0,t.drawingBufferWidth,t.drawingBufferHeight];t.viewport(P,a,r,p),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT);const c=[0,0,0],R=k(0,1,h);c[f]=1-R,c[n]+=R,t.uniform3fv(e.atelier,c),t.uniform2f(e.view,O(1,p/r),O(1,r/p)),t.uniform2f(e.angle,S,N),t.uniform2f(e.wind,_,x),t.uniform1f(e.time,u),t.uniform1f(e.open,d),t.uniform1f(e.scale,w*ae(.592,.53,d)),t.uniform1f(e.blend,h);for(let F=0;F<T.length;F++)(F===0||d<.7)&&T[F](f,n,d);d>.87&&B(0,0)}return I.close=()=>t.getExtension("WEBGL_lose_context")?.loseContext(),I}window.weaveCloth=le})();
