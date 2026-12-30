(()=>{const h=document.getElementById("tree"),w=new Image,v=location.protocol==="file:";function y(){if(window.opticalSources){h.src=opticalSources[0],w.src=opticalSources[1];return}const r=document.createElement("script");r.src="./media/optics.js",r.onload=()=>{window.opticalSources&&y()},document.head.append(r)}v?y():(h.addEventListener("error",()=>{h.src="./web/leopard-original.webp"},{once:!0}),w.addEventListener("error",()=>{w.src="./media/art/babel-poster.jpg"},{once:!0}),h.src="./web/leopard.webp");const{sin:p,cos:M,max:k,min:x,pow:C,round:Q}=Math;function b(r){const e=document.createElement("canvas");e.width=900,e.height=507;const f=e.getContext("2d",{willReadFrequently:!0});f.drawImage(h,0,0,e.width,e.height);const n=f.getImageData(0,0,e.width,e.height).data,c=new Float32Array(e.width);for(let t=0;t<e.width;t++){let o=0;for(;o<e.height;o++){const s=(o*e.width+t)*4;if(n[s]+n[s+1]+n[s+2]<695)break}c[t]=o/e.height}window.treeRidge=c;const l=new Float32Array(r*7);let a=908756;const i=()=>((a=Math.imul(a,1664525)+1013904223|0)>>>0)/4294967296;for(let t=0;t<r*7;){const o=i(),s=i(),d=4*(Math.floor(s*e.height)*e.width+Math.floor(o*e.width)),m=(.28*n[d]+.61*n[d+1]+.11*n[d+2])/255;if(m>.951)continue;const u=.13*p(o*4+p(s*4))+.025*m;l[t++]=o,l[t++]=s,l[t++]=u,l[t++]=n[d]/255,l[t++]=n[d+1]/255,l[t++]=n[d+2]/255,l[t++]=.65+.68*i()}return l}window.naturePrints=r=>{const e=[new Float32Array(r*7)];function f(a,i){for(let t=0;t<r;t++){const o=t*7+6;a[o]=(Math.floor(a[o]*16)+(i(t)?.75:.25))/16}return a}let n;window.requestPrint=a=>{a!==4||e[4]||n||(!v&&!w.src&&(w.src="./web/tower.webp"),n=setTimeout(()=>{e[4]||l(4,window.iris,null)},410))},window.printReady=a=>a!==4&&a!==1||!!e[a];const c=()=>window.dispatchEvent(new Event("printready"));function l(a,i,t){const o=e[a]=i(r,t);a===4&&(clearTimeout(n),f(o,s=>s<Math.floor(r*.734)||s>=Math.floor(r*.978))),c()}for(let[a,i,t]of[[1,h,b],[4,w,window.iris]]){const o=()=>l(a,t,i);i.complete&&i.naturalWidth?o():i.addEventListener("load",o,{once:!0})}return a=>e[a]||(a===2?e[2]=bloom(r):a===3?e[3]=f(orbit(r),i=>i>=Math.floor(r*.704)):e[0])};const L=["M15 9 C11 1 1 3 2 12 Q3 19 15 27 C38 9 24 -2 15 9 M5 12 Q5 8 8 8","M7 18 Q14 5 21 17 C35 32 15 23 14 24 C8 25 0 27 7 18 M7 11 C6 6 0 7 2 13 C4 18 9 15 7 11 M13 6 C11 -1 6 4 9 9 Q14 14 13 6 M22 6 C23 0 15 2 16 8 Q19 15 22 6 M28 13 C31 6 24 6 23 12 C22 17 27 16 28 13","M3 18 C0 0 22 -3 25 9 Q27 15 29 17 M5 22 C10 18 2 10 12 7 C23 3 20 16 27 22 M9 25 C15 18 7 11 14 11 C20 10 16 18 24 26 M14 27 Q17 23 15 16 M19 23 L21 28","M13 5a2.8 2.8 0 1 0 5.6 0a2.8 2.8 0 1 0 -5.6 0 M4 12a2.5 2.5 0 1 0 .1 0 M26 10a2.5 2.5 0 1 0 .1 0 M8 22a2.5 2.5 0 1 0 .1 0 M22 21a2.5 2.5 0 1 0 .1 0 M12 16a3 3 0 1 0 6 0a3 3 0 1 0 -6 0 M6 13L13 6 M18 6L24 10 M26 15L23 21 M20 24L11 25 M6 22L4 17 M7 15L12 16 M18 15L24 12 M14 19L10 22 M18 18L21 21 M15 8L15 13","M1 16 Q13 0 29 14 Q16 29 1 16 M20 15 A5.5 6 0 1 0 9 15 A5.5 6 0 1 0 20 15 M4 12 L1 9 M9 8 L8 5 M15 7 L15 3 M21 8 L23 4 M26 10 L29 7 M16 14 A1.5 2 0 1 0 16 15"];window.printMarks=L,window.printGestureGLSL=`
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
 `;const g=[0,0];window.paintPrintGesture=(r,e,f,n,c)=>{const l=c.press,a=c.theta;let i=r,t=e;if(c.form)if(c.form===2){const o=r+.03,s=e-.01,d=x(1,Math.hypot(o,s)*2.3),m=-.62*d*l,u=1-.64*l+.17*p(a*Math.PI)*d;i=(M(m)*o-p(m)*s)*u-.03,t=(p(m)*o+M(m)*s)*u+.01-.16*d*l}else if(c.form===3){const o=f<n*.704?.19*a:.49*p(a*.67)+l*.12;i=M(o)*r-p(o)*e,t=p(o)*r+M(o)*e}else(f<n*.734||f>=n*.978)&&(i+=c.mx*.109,t+=c.my*.038-c.mx*.015),t+=l*(.056*(1-i*i*4.96)+.008-.144*i-t);else{const o=l*(.43+.41*p(c.t*13-(e>0?.62:0)+.14*Math.sign(r)));i=r*M(o),t-=.14*Math.abs(r)*p(o)}return g[0]=r+(i-r)*(1-c.spread),g[1]=e+(t-e)*(1-c.spread),g}})();
