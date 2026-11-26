/* ===== Μητρώο θεμάτων + κοινά βοηθητικά για τις παραστάσεις ===== */
const THEMES={};
const THEME_ORDER=['lotr','hp','got','st'];

/* μικρή σκηνή για τις κάρτες επιλογής θέματος: ουρανός + έδαφος + ένα χαρακτηριστικό κτίριο */
function previewScene(c,w,h,th,kind,sky,ground){const o=ctx,ot=time;ctx=c;time=0;
 for(let y=0;y<h;y+=4){const t=y/h,a=sky[0],b=sky[1];R(`rgb(${Math.round(a[0]+(b[0]-a[0])*t)},${Math.round(a[1]+(b[1]-a[1])*t)},${Math.round(a[2]+(b[2]-a[2])*t)})`,0,y,w,4)}
 for(let i=0;i<26;i++)if(sky[2])R('#fff',Math.floor(hash(i,5)*w),Math.floor(hash(i,6)*h*.5),1,1);
 R(ground[0],0,h-18,w,18);R(ground[1],0,h-18,w,2);
 for(let x=0;x<w;x+=10)R(ground[2]||ground[1],x+3,h-12+(x%20?2:0),2,2);
 const bx=Math.round(w/2-32),by=h-62;
 th.draw[kind](bx,by);
 ctx=o;time=ot}

/* λευκή "σκόνη" χιονιού πάνω σε δέντρα και γρασίδι (στατικό layer) */
function snowDress(x,y,k,b){
 if(k==='T'){R('#f4f8ff',x+5,y+2,6,2);R('#fff',x+6,y+1,4,1);R('#f4f8ff',x+3,y+7,3,1);R('#f4f8ff',x+10,y+8,3,1)}
 else if(k==='b'){R('#f4f8ff',x+4,y+4,8,2)}
 else if(k==='g'||k==='f'||k==='i'){R('#fff',x+2+(x%5),y+3+(y%7),3,1);R('#eef4ff',x+9,y+10,3,1);R('#fff',x+5,y+13,2,1)}
}

/* μισός θόλος/ελλειπτική οροφή (arch() για μεγάλα πλάτη ξεφεύγει προς τα κάτω) */
function dome(cx,top,w,h,c){for(let j=0;j<h;j++){const hw=Math.round(w/2*Math.sqrt(1-((h-j-.5)/h)**2));R(c,cx-hw,top+j,2*hw,1)}}
/* φτερά για πετούμενα (αετός/ιππόγριφος): col=[κύριο, άκρο] */
function wingSpread(cx,cy,col,span=16){const A=Math.sin(time*10)*6;for(let i=0;i<span;i++){const dy=Math.round(-A*i/span*1.2+i*.15);[-1,1].forEach(sg=>{const x=sg<0?cx-5-i:cx+4+i;R('#222',x,cy-4+dy,1,1);R(i>span*.75?col[1]:col[0],x,cy-3+dy,1,5-Math.floor(i/6))})}}
