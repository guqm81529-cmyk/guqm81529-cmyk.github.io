(()=>{const m=document.getElementById("tree"),u=new Image,y=location.protocol==="file:";function M(){if(window.opticalSources){m.src=opticalSources[0],u.src=opticalSources[1];return}const r=document.createElement("script");r.src="./media/optics.js",r.onload=()=>{window.opticalSources&&M()},document.head.append(r)}function C(r){r===4&&!y&&!u.src&&(u.src="./media/art/babel-poster.jpg")}y?M():(m.addEventListener("error",M,{once:!0}),u.addEventListener("error",M,{once:!0}),m.src="./web/leopard.webp"),window.requestPrint=C;const{sin:p,cos:w,max:L,min:x,pow:Q,round:E}=Math;function b(r){const o=document.createElement("canvas");o.width=900,o.height=507;const f=o.getContext("2d",{willReadFrequently:!0});f.drawImage(m,0,0,o.width,o.height);const n=f.getImageData(0,0,o.width,o.height).data,c=new Float32Array(o.width);for(let e=0;e<o.width;e++){let a=0;for(;a<o.height;a++){const s=(a*o.width+e)*4;if(n[s]+n[s+1]+n[s+2]<695)break}c[e]=a/o.height}window.treeRidge=c;const t=new Float32Array(r*7);let l=908756;const i=()=>((l=Math.imul(l,1664525)+1013904223|0)>>>0)/4294967296;for(let e=0;e<r*7;){const a=i(),s=i(),d=4*(Math.floor(s*o.height)*o.width+Math.floor(a*o.width)),h=(.28*n[d]+.61*n[d+1]+.11*n[d+2])/255;if(h>.951)continue;const g=.13*p(a*4+p(s*4))+.025*h;t[e++]=a,t[e++]=s,t[e++]=g,t[e++]=n[d]/255,t[e++]=n[d+1]/255,t[e++]=n[d+2]/255,t[e++]=.65+.68*i()}return t}window.naturePrints=r=>{const o=[new Float32Array(r*7)];function f(t,l){for(let i=0;i<r;i++){const e=i*7+6;t[e]=(Math.floor(t[e]*16)+(l(i)?.75:.25))/16}return t}window.printReady=t=>t!==4&&t!==1||!!o[t];const n=()=>window.dispatchEvent(new Event("printready"));for(let[t,l,i]of[[1,m,b],[4,u,window.iris]]){let e=function(){const a=o[t]=i(r,l);t===4&&f(a,s=>s<Math.floor(r*.734)||s>=Math.floor(r*.978)),n()};var c=e;l.complete&&l.naturalWidth?e():l.addEventListener("load",e,{once:!0})}return t=>(C(t),o[t]||(t===2?o[2]=bloom(r):t===3?o[3]=f(orbit(r),l=>l>=Math.floor(r*.704)):o[0]))};const k=["M15 17 C11 -1 -6 2 5 14 Q8 17 14 16 C-2 18 11 34 15 17 C21 35 31 16 16 16 Q23 18 28 8 C30 -3 16 8 15 17 M16 16 Q15 8 12 7 M16 14 Q16 9 20 7","M7 18 Q14 5 21 17 C35 32 15 23 14 24 C8 25 0 27 7 18 M7 11 C6 6 0 7 2 13 C4 18 9 15 7 11 M13 6 C11 -1 6 4 9 9 Q14 14 13 6 M22 6 C23 0 15 2 16 8 Q19 15 22 6 M28 13 C31 6 24 6 23 12 C22 17 27 16 28 13","M16 14 C5 0 24 -2 17 12 C26 -1 34 14 19 15 C34 18 23 30 17 18 C22 33 7 31 13 18 C3 30 -3 14 12 15 C-4 11 7 0 14 13 M15 13 C9 15 17 20 18 15 Q17 12 15 13","M6 18 C2 4 20 0 24 11 C30 25 11 30 6 18 M5 15 C-12 29 35 8 27 9 L23 10 M1 20 Q12 16 17 14","M1 16 Q13 0 29 14 Q16 29 1 16 M20 15 A5.5 6 0 1 0 9 15 A5.5 6 0 1 0 20 15 M4 12 L1 9 M9 8 L8 5 M15 7 L15 3 M21 8 L23 4 M26 10 L29 7 M16 14 A1.5 2 0 1 0 16 15"];window.printMarks=k,window.printGestureGLSL=`
   if(form>1.5 && form<2.5){
     vec2 heart=vec2(-.03,.01);
     vec2 petal=p.xy-heart;
     float reach=smoothstep(.01,.43,length(petal));
     float curl=(.66+.34*reach)*press;
     vec2 blossom=rot(-.62*curl*reach)*petal*(1.-.64*curl);
     blossom.y-=.16*curl*reach;
     float pollen=smoothstep(.79,.996,r)*sin(3.14159*rotation);
     blossom+=pollen*(.41*petal+.18*vec2(sin(60.*r+rotation*3.),cos(54.*r+rotation*3.)));
     p.xy=mix(p.xy,heart+blossom,1.-progress);
     p.z+=(1.-progress)*(.13*curl*reach+.08*pollen);
   }
   if(form>2.5 && form<3.5){
     vec2 local=rot(.405)*(p.xy+vec2(.012,-.005));
     float depthScale=1.34;
     vec2 arc=rot(rotation)*vec2(local.x,p.z*depthScale);
     vec2 globe=vec2(arc.x,local.y);
     float ring=step(.5,fract(tint.a*16.));
     vec2 tilted=rot(.49*sin(rotation*.67)+press*.12)*local;
     vec2 spun=mix(globe,tilted,ring);
     p.xy=mix(p.xy,rot(-.405)*spun+vec2(-.012,.005),1.-progress);
     p.z=mix(p.z,arc.y/depthScale,(1.-progress)*(1.-ring));
   }
   if(form>3.5){
     vec2 origin=vec2(.0,.008);
     vec2 look=rot(.144)*(p.xy-origin);
     float pupil=step(.5,fract(tint.a*16.));
     look+=pupil*vec2(.11*parallax.x,.038*parallax.y);
     float rim=max(0.,1.-look.x*look.x*4.96);
     look.y=mix(look.y,clamp(look.y,-.217*rim,.205*rim),pupil);
     look.y=mix(look.y,.056*rim,press);
     p.xy=mix(p.xy,rot(-.144)*look+origin,1.-progress);
     p.z*=1.-press*(1.-progress);
   }
 `;const v=[0,0];window.paintPrintGesture=(r,o,f,n,c)=>{const t=c.press,l=c.theta;let i=r,e=o;if(c.form)if(c.form===2){const a=r+.03,s=o-.01,d=x(1,Math.hypot(a,s)*2.3),h=-.62*d*t,g=1-.64*t+.17*p(l*Math.PI)*d;i=(w(h)*a-p(h)*s)*g-.03,e=(p(h)*a+w(h)*s)*g+.01-.16*d*t}else if(c.form===3){const a=f<n*.704?.19*l:.49*p(l*.67)+t*.12;i=w(a)*r-p(a)*o,e=p(a)*r+w(a)*o}else(f<n*.734||f>=n*.978)&&(i+=c.mx*.109,e+=c.my*.038-c.mx*.015),e+=t*(.056*(1-i*i*4.96)+.008-.144*i-e);else{const a=t*(.43+.41*p(c.t*13-(o>0?.62:0)+.14*Math.sign(r)));i=r*w(a),e-=.14*Math.abs(r)*p(a)}return v[0]=r+(i-r)*(1-c.spread),v[1]=o+(e-o)*(1-c.spread),v}})();
