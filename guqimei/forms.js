(()=>{const M=document.getElementById("tree"),u=new Image;M.src=opticalSources[0],u.src=opticalSources[1];const{sin:p,cos:d,max:x,min:v,pow:k,round:b}=Math;function y(a){const t=document.createElement("canvas");t.width=900,t.height=507;const m=t.getContext("2d",{willReadFrequently:!0});m.drawImage(M,0,0,t.width,t.height);const i=m.getImageData(0,0,t.width,t.height).data,c=new Float32Array(t.width);for(let e=0;e<t.width;e++){let r=0;for(;r<t.height;r++){const s=(r*t.width+e)*4;if(i[s]+i[s+1]+i[s+2]<695)break}c[e]=r/t.height}window.treeRidge=c;const o=new Float32Array(a*7);let n=908756;const l=()=>((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296;for(let e=0;e<a*7;){const r=l(),s=l(),h=4*(Math.floor(s*t.height)*t.width+Math.floor(r*t.width)),f=(.28*i[h]+.61*i[h+1]+.11*i[h+2])/255;if(f>.951)continue;const w=.13*p(r*4+p(s*4))+.025*f;o[e++]=r,o[e++]=s,o[e++]=w,o[e++]=i[h]/255,o[e++]=i[h+1]/255,o[e++]=i[h+2]/255,o[e++]=.65+.68*l()}return o}window.naturePrints=a=>{const t=[new Float32Array(a*7)];function m(o,n){for(let l=0;l<a;l++){const e=l*7+6;o[e]=(Math.floor(o[e]*16)+(n(l)?.75:.25))/16}return o}window.printReady=o=>o!==4&&o!==1||!!t[o];const i=()=>window.dispatchEvent(new Event("printready"));for(let[o,n,l]of[[1,M,y],[4,u,window.iris]]){let e=function(){const r=t[o]=l(a,n);o===4&&m(r,s=>s<Math.floor(a*.734)||s>=Math.floor(a*.978)),i()};var c=e;n.complete&&n.naturalWidth?e():n.addEventListener("load",e,{once:!0})}return o=>t[o]||(o===2?t[2]=bloom(a):o===3?t[3]=m(orbit(a),n=>n>=Math.floor(a*.704)):t[0])};const C=["M15 17 C11 -1 -6 2 5 14 Q8 17 14 16 C-2 18 11 34 15 17 C21 35 31 16 16 16 Q23 18 28 8 C30 -3 16 8 15 17 M16 16 Q15 8 12 7 M16 14 Q16 9 20 7","M7 18 Q14 5 21 17 C35 32 15 23 14 24 C8 25 0 27 7 18 M7 11 C6 6 0 7 2 13 C4 18 9 15 7 11 M13 6 C11 -1 6 4 9 9 Q14 14 13 6 M22 6 C23 0 15 2 16 8 Q19 15 22 6 M28 13 C31 6 24 6 23 12 C22 17 27 16 28 13","M16 14 C5 0 24 -2 17 12 C26 -1 34 14 19 15 C34 18 23 30 17 18 C22 33 7 31 13 18 C3 30 -3 14 12 15 C-4 11 7 0 14 13 M15 13 C9 15 17 20 18 15 Q17 12 15 13","M6 18 C2 4 20 0 24 11 C30 25 11 30 6 18 M5 15 C-12 29 35 8 27 9 L23 10 M1 20 Q12 16 17 14","M1 16 Q13 0 29 14 Q16 29 1 16 M20 15 A5.5 6 0 1 0 9 15 A5.5 6 0 1 0 20 15 M4 12 L1 9 M9 8 L8 5 M15 7 L15 3 M21 8 L23 4 M26 10 L29 7 M16 14 A1.5 2 0 1 0 16 15"];window.printMarks=C,window.printGestureGLSL=`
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
 `;const g=[0,0];window.paintPrintGesture=(a,t,m,i,c)=>{const o=c.press,n=c.theta;let l=a,e=t;if(c.form)if(c.form===2){const r=a+.03,s=t-.01,h=v(1,Math.hypot(r,s)*2.3),f=-.62*h*o,w=1-.64*o+.17*p(n*Math.PI)*h;l=(d(f)*r-p(f)*s)*w-.03,e=(p(f)*r+d(f)*s)*w+.01-.16*h*o}else if(c.form===3){const r=m<i*.704?.19*n:.49*p(n*.67)+o*.12;l=d(r)*a-p(r)*t,e=p(r)*a+d(r)*t}else(m<i*.734||m>=i*.978)&&(l+=c.mx*.109,e+=c.my*.038-c.mx*.015),e+=o*(.056*(1-l*l*4.96)+.008-.144*l-e);else{const r=o*(.43+.41*p(c.t*13-(t>0?.62:0)+.14*Math.sign(a)));l=a*d(r),e-=.14*Math.abs(a)*p(r)}return g[0]=a+(l-a)*(1-c.spread),g[1]=t+(e-t)*(1-c.spread),g}})();
