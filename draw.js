/* ===== Βοηθητικά pixel-art ζωγραφικής. Όλα ζωγραφίζουν στο τρέχον ctx ===== */
let ctx=null,time=0;
const T=16;
const R=(c,x,y,w,h)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
const RA=(c,x,y,w,h,a)=>{ctx.globalAlpha=a;R(c,x,y,w,h);ctx.globalAlpha=1};
const disc=(cx,cy,r,c)=>{for(let j=-r;j<=r;j++){const w=Math.round(Math.sqrt(r*r-j*j));R(c,cx-w,cy+j,2*w+1,1)}};
const arch=(cx,top,w,h,c)=>{R(c,cx-w/2,top+w/2,w,h-w/2);disc(cx,top+w/2,w/2,c)};
const box=(x,y,w,h,f,o='#222')=>{R(o,x,y,w,h);R(f,x+1,y+1,w-2,h-2)};
const tri=(cx,top,w,h,f,o='#222')=>{for(let j=0;j<h;j++){const ww=Math.max(2,Math.round(w*(j+1)/h)),L=Math.round(cx-ww/2);if(o)R(o,L-1,top+j,ww+2,1);R(f,L,top+j,ww,1)}};
const win=(x,y,w=8,h=9,c='#8ecae6')=>{box(x,y,w,h,c);R('#fff',x+1,y+1,w-2,1)};
const lit=(x,y,w=4,h=6)=>box(x,y,w,h,'#ffd54f');
const flame=(x,y)=>{const f=Math.floor(time*8+x)%2;R('#ff9a1f',x,y-3-f,2,3+f);R('#ffe27a',x,y-1-f,1,2)};
const doorA=(cx,top,w,h,c='#8a5a2b')=>{arch(cx,top,w+2,h+1,'#222');arch(cx,top+1,w,h,c)};
const ellipseFill=(cx,cy,rx,ry,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(cx,cy,rx,ry,0,0,7);ctx.fill()};
const smoke=(x,y,n=3)=>{for(let i=0;i<n;i++){const t=(time*.7+i/n)%1;RA('#fff',Math.round(x+Math.sin(t*6+i)*3),Math.round(y-t*18),3,3,.55*(1-t))}};

/* δέντρα και θάμνοι – το b είναι το biome */
function drawTree(x,y,b){const t=b.t,s=b.tree;
 if(s==='pine'||s==='snowpine'){for(let r=0;r<14;r++){let w=r<7?2+r:Math.min(14,6+(r-6)*2);w&=~1;const l=x+8-w/2;R(t[2],l-1,y+r,w+2,1);R(r%3?t[0]:t[1],l,y+r,w,1);R(t[3],x+8,y+r,w/2,1);if(s==='snowpine'&&r%4<2)R('#f4f8ff',l+1,y+r,Math.max(2,w-2),1)}R('#6b4423',x+7,y+14,2,2)}
 else if(s==='round'||s==='redleaf'){[6,10,12,14,14,14,14,12,10,6].forEach((w,j)=>{R(t[2],x+8-w/2-1,y+1+j,w+2,1);R(t[0],x+8-w/2,y+1+j,w,1);if(j<5)R(t[1],x+8-w/2+1,y+1+j,Math.max(1,w/2-2),1)});R(s==='redleaf'?'#e8e4dc':'#6b4423',x+7,y+11,2,5)}
 else if(s==='dead'){R('#120c0c',x+7,y+3,2,13);R('#120c0c',x+4,y+6,3,1);R('#120c0c',x+3,y+4,1,3);R('#120c0c',x+9,y+8,4,1);R('#120c0c',x+12,y+5,1,4);R('#120c0c',x+5,y+10,2,1)}
 else{R('#222',x+2,y+5,12,10);R('#8a8a98',x+3,y+6,10,8);R('#a8a8b8',x+4,y+7,4,2);R('#6a6a78',x+9,y+11,4,3)}}
function drawBush(x,y,b){const q=b.b;R(q[0],x+2,y+5,12,10);R(q[0],x+4,y+3,8,2);R(q[1],x+3,y+6,10,8);R(q[1],x+5,y+4,6,2);R(q[2],x+5,y+6,3,2)}

/* ο παίκτης (γκρίζα μαλλιά) */
const HR='#a9a9a9',HH='#d3d3d3',SK='#f0c8a8',SS='#d99b73';
function player(x,y,d,st){const l=st?(Math.floor(st*8)%2?1:-1):0;y+=st?-1:0;
 R('rgba(0,0,0,.28)',x+3,y+15,10,2);
 R('#111',x+4,y+12+(l>0?-1:0),3,4);R('#1c2a30',x+5,y+12+(l>0?-1:0),2,3);R('#111',x+9,y+12+(l<0?-1:0),3,4);R('#1c2a30',x+9,y+12+(l<0?-1:0),2,3);
 R('#111',x+3,y+7,10,6);R('#7a2a3a',x+4,y+8,8,4);R('#d04848',x+4,y+11,8,1);R(SK,x+3,y+10,1,2);R(SK,x+12,y+10,1,2);
 R('#111',x+3,y,10,8);R(HR,x+5,y-1,2,1);R(HR,x+10,y-1,1,1);
 if(d==='up'){R(HR,x+4,y+1,8,6);R(HH,x+6,y+2,3,1)}
 else{R(HR,x+4,y+1,8,3);R(HH,x+6,y+1,4,1);R(SK,x+4,y+4,8,3);
  if(d==='down'){R(SS,x+4,y+4,1,3);R(HR,x+4,y+4,1,1);R('#111',x+5,y+5,1,2);R('#111',x+10,y+5,1,2)}
  else if(d==='left'){R(HR,x+9,y+3,3,4);R('#111',x+5,y+5,1,2)}
  else{R(HR,x+4,y+3,3,4);R('#111',x+10,y+5,1,2)}}}
function drawFace(c){const o=ctx;ctx=c;R(HR,3,0,2,1);R(HR,8,0,1,1);R('#111',1,1,10,8);R(HR,2,2,8,3);R(HH,4,2,4,1);R(SK,2,5,8,3);R(SS,2,5,1,3);R(HR,2,5,1,1);R('#111',3,6,1,2);R('#111',8,6,1,2);R('#111',1,9,10,3);R('#7a2a3a',2,9,8,3);R('#d04848',2,11,8,1);ctx=o}

/* πολύ μικρό ντετερμινιστικό random για διακόσμηση (ίδιο αποτέλεσμα κάθε φορά) */
const hash=(a,b=0)=>{let h=(a*374761393+b*668265263)|0;h=(h^(h>>>13))*1274126177|0;return ((h^(h>>>16))>>>0)/4294967296};
