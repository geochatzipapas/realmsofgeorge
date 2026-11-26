/* ===== Θέμα 4: Hawkins (εμπνευσμένο από το Stranger Things) – πρωτότυπη pixel-art ζωγραφιά, με επιλογή Upside Down ===== */
const BULB=['#ff3b4a','#4aa8ff','#ffd54f','#4aff7a'];
function bulbs(x,y,n,step,off=0){for(let i=0;i<n;i++){const on=(Math.floor(time*2.2)+i+off)%4!==0;R(on?BULB[(i+off)%4]:'#333',x+i*step,y,2,2);if(on)RA(BULB[(i+off)%4],x+i*step-1,y-1,4,4,.25)}}
const ST_DRAW={
byers(x,y){
 box(x+6,y+22,52,26,'#9a7a56');for(let j=0;j<4;j++)R('#826444',x+7,y+27+j*5,50,1);
 tri(x+32,y+6,64,17,'#4a3a3a');R('#2f2424',x+4,y+22,56,2);
 bulbs(x+8,y+22,13,4);bulbs(x+9,y+14,6,4,1);
 R('#222',x+46,y+6,7,12);R('#6a5a4a',x+47,y+7,5,11);smoke(x+49,y+6);
 win(x+10,y+29,9,9,'#ffd98a');win(x+43,y+29,9,9,'#ffd98a');
 doorA(x+25,y+32,12,15,'#5b3a1a');R('#ffd54f',x+34,y+40,2,2);R('#6a4a2a',x+20,y+46,22,2);
 for(let i=0;i<9;i++)R(BULB[i%4],x+8+i*3,y+30+(i%3),1,1)},
mall(x,y){
 box(x+2,y+16,60,32,'#d9c8a8');R('#b8a888',x+2,y+16,60,3);
 R('#222',x+6,y+6,52,12);R('#14142a',x+7,y+7,50,10);
 const on=Math.floor(time*3)%7!==0;for(let i=0;i<6;i++)R(['#ff3b4a','#4aa8ff','#ff3b4a','#ffd54f','#4aa8ff','#ff3b4a'][i],x+10+i*8,y+9,5,6);
 if(!on)R('#14142a',x+10,y+9,5,6);RA('#4aa8ff',x+4,y+3,56,18,.1+.06*Math.sin(time*5));
 R('#222',x+20,y+26,24,22);R('#9fd8ee',x+21,y+27,10,21);R('#9fd8ee',x+33,y+27,10,21);R('#222',x+32,y+27,1,21);
 R('#c0392b',x+16,y+22,32,4);win(x+6,y+28,10,10,'#9fd8ee');win(x+48,y+28,10,10,'#9fd8ee')},
school(x,y){
 box(x+4,y+18,56,30,'#a8523a');for(let j=0;j<5;j++)R('#8a4230',x+5,y+23+j*5,54,1);
 R('#6a2a22',x+2,y+16,60,4);R('#222',x+30,y-4,1,18);R('#3a5a9a',x+31,y-3,9,5);
 for(let i=0;i<4;i++){win(x+8+i*13,y+24,8,8,'#ffd98a')}
 box(x+22,y+10,20,10,'#b8624a');tri(x+32,y+2,22,8,'#6a2a22');
 doorA(x+25,y+33,14,14,'#2a2a3a');R('#c8c8c8',x+22,y+46,20,2);R('#c8c8c8',x+20,y+47,24,1)},
arcade(x,y){
 box(x+4,y+14,56,34,'#2a2a44');R('#1a1a2e',x+4,y+14,56,4);
 const f=Math.floor(time*4)%9!==0;R('#222',x+10,y+4,44,12);R('#14142a',x+11,y+5,42,10);
 if(f){for(let i=0;i<6;i++)R(i%2?'#4af0ff':'#ff4ad0',x+14+i*6,y+8,4,5)}RA('#ff4ad0',x+6,y+1,52,18,.12+.08*Math.sin(time*6));
 win(x+8,y+24,10,10,'#4af0ff');win(x+46,y+24,10,10,'#ff4ad0');
 doorA(x+26,y+30,12,17,'#14142a');RA('#4af0ff',x+24,y+30,16,18,.12+.08*Math.sin(time*3));
 R('#ff4ad0',x+30,y+38,4,4);R('#fff',x+31,y+36,2,3)},
lab(x,y){
 box(x+4,y+22,56,26,'#8f959c');R('#6e747b',x+4,y+22,56,3);R('#a8aeb5',x+4,y+44,56,4);
 R('#222',x+44,y+6,2,16);R('#8f959c',x+36,y+8,16,6);disc(x+44,y+10,6,'#222');disc(x+44,y+10,5,'#b8bec5');R('#6e747b',x+44,y+4,1,10);
 const bl=Math.floor(time*2)%2;R('#222',x+10,y+14,6,8);R(bl?'#ff3b3b':'#6a1a1a',x+11,y+15,4,4);RA('#ff3b3b',x+7,y+11,12,12,bl?.25:0);
 doorA(x+25,y+31,14,16,'#5a6068');R('#ffd54f',x+25,y+30,14,1);
 for(let i=0;i<8;i++)R('#555',x+4+i*8,y+40,1,8);R('#555',x+4,y+42,56,1);
 win(x+8,y+28,8,6,'#ffd98a');win(x+48,y+28,8,6,'#ffd98a')},
cabin(x,y){
 box(x+8,y+22,48,26,'#7a5230');for(let j=0;j<5;j++){R('#5a3a1e',x+8,y+25+j*5,48,1);}
 for(let j=0;j<27;j++){const w=40+Math.round(j*.9),L=Math.round(x+32-w/2);R('#222',L-1,y+6+j-5,w+2,1);R(j%5?'#3a5a3a':'#2f4a2f',L,y+5+j-5,w,1)}
 R('#222',x+44,y+2,7,12);R('#6a5a4a',x+45,y+3,5,12);smoke(x+47,y+2);
 doorA(x+25,y+32,12,15,'#4a2f18');R('#ffd54f',x+33,y+40,2,2);win(x+12,y+29,8,8,'#ffd98a');win(x+44,y+29,8,8,'#ffd98a');
 R('#5a3a1e',x+2,y+38,6,10);for(let i=0;i<3;i++)R('#8a6a3e',x+2,y+39+i*3,6,2)},
creel(x,y){
 box(x+8,y+16,48,32,'#2a2430');R('#1a1620',x+8,y+16,48,3);
 tri(x+32,y-8,56,26,'#14101a');tri(x+14,y+2,16,16,'#14101a');tri(x+50,y+2,16,16,'#14101a');
 R('#14101a',x+30,y-16,3,10);
 const fl=Math.floor(time*5+x)%3;
 win(x+13,y+26,8,10,fl?'#ff9a3a':'#7a3a14');win(x+43,y+26,8,10,fl?'#ff9a3a':'#7a3a14');win(x+28,y+8,7,8,'#ffb040');R('#14101a',x+16,y+26,1,10);R('#14101a',x+46,y+26,1,10);
 doorA(x+26,y+32,12,15,'#0a080e');RA('#ff9a3a',x+24,y+32,16,16,.12+.08*Math.sin(time*3));
 R('#14101a',x+3,y+14,2,34);R('#14101a',x+1,y+22,6,1);R('#14101a',x+5,y+18,1,5);R('#14101a',x+58,y+20,2,28);R('#14101a',x+57,y+26,6,1)},
library(x,y){
 box(x+4,y+24,56,24,'#cfc4a8');R('#a89c80',x+4,y+44,56,4);
 tri(x+32,y+6,60,18,'#cfc4a8');R('#a89c80',x+4,y+22,56,2);disc(x+32,y+17,4,'#222');disc(x+32,y+17,3,'#ffd98a');
 [8,14,42,48,54].forEach(a=>{box(x+a-2,y+26,4,19,'#e8dfc8');R('#a89c80',x+a+1,y+27,1,18)});
 doorA(x+26,y+32,12,15,'#5b3a1a');R('#ffd54f',x+34,y+40,1,2);
 box(x+20,y+30,2,3,'#a02a1a');box(x+42,y+30,2,3,'#2a4a8a')},
treehouse(x,y){
 R('#4a3220',x+26,y+14,12,34);R('#3a2616',x+34,y+14,4,34);R('#4a3220',x+22,y+42,6,6);R('#4a3220',x+38,y+42,8,6);
 const C=[[32,6,12],[18,12,8],[46,12,8],[24,2,8],[40,2,8]];C.forEach(([a,b,r])=>disc(x+a,y+b,r+1,'#14301c'));C.forEach(([a,b,r])=>disc(x+a,y+b,r,'#2a6a3a'));
 box(x+20,y+20,24,16,'#8a6a3e');R('#6a4a2a',x+20,y+20,24,2);tri(x+32,y+14,28,8,'#5a3a1e');
 win(x+24,y+25,6,6,'#ffd98a');R('#222',x+35,y+26,6,10);R('#4a2f18',x+36,y+27,4,9);
 R('#222',x+44,y+4,1,12);R('#c0392b',x+45,y+4,8,5);
 for(let i=0;i<7;i++)R('#c8b890',x+17,y+36+i*2,3,1);R('#c8b890',x+16,y+36,1,14);R('#c8b890',x+20,y+36,1,14);
 bulbs(x+22,y+34,10,2,2)}
};

function stBikePerched(x,y){R('#222',x+1,y+8,8,8);R('#222',x+9,y+8,8,8);R('#555',x+2,y+9,6,6);R('#555',x+10,y+9,6,6);R('#222',x+3,y+10,4,4);R('#222',x+11,y+10,4,4);R('#d8393a',x+5,y+6,8,2);R('#d8393a',x+8,y+3,2,5);R('#222',x+7,y+2,6,2)}
function stBikeFly(cx,cy){
 const p=.5+.5*Math.sin(time*6);RA('#ffd54f',cx-16,cy-2,32,22,.12+.1*p);
 [-8,8].forEach(a=>{disc(cx+a,cy+7,5,'#222');disc(cx+a,cy+7,4,'#aaa');disc(cx+a,cy+7,3,'#222')});
 R('#d8393a',cx-6,cy+3,12,2);R('#d8393a',cx-1,cy-3,2,8);R('#222',cx-3,cy-4,6,2);
 for(let i=0;i<6;i++){const t=(time*1.2+i/6)%1;RA('#ffd54f',Math.round(cx-14+i*5+Math.sin(t*8+i)*2),Math.round(cy+14+t*10),2,2,1-t)}}
function stBoat(bx,by){R('#222',bx+2,by+10,30,2);R('#4a6a8a',bx+3,by+11,28,4);R('#6a8aaa',bx+3,by+11,28,1);R('#2f4a64',bx+6,by+15,22,2);
 R('#222',bx+16,by-4,1,14);R('#222',bx+14,by-6,5,3);R('#ffd54f',bx+15,by-5,3,2);RA('#ffd54f',bx+9,by-12,16,16,.2+.12*Math.sin(time*4));
 R('#2f4a64',bx+9,by+8,16,2)}

function stIntro(c,w,h){const o=ctx;ctx=c;
 const gy=Math.round(h*.68);
 for(let y=0;y<gy;y+=6){const t=y/gy;R(`rgb(${Math.round(10+t*80)},${Math.round(10+t*10)},${Math.round(36+t*26)})`,0,y,w,6)}
 for(let i=0;i<Math.round(w*h/2600);i++){if((i*5+Math.floor(time*2))%8===0)continue;R('#fff',Math.floor(hash(i,1)*w),Math.floor(hash(i,2)*gy*.7),1,1)}
 const fl=Math.floor(time*1.1)%6===0&&(time*1.1%1)<.2;if(fl)RA('#ff3040',0,0,w,gy,.25);
 R('#0a0610',0,gy,w,h-gy);
 const k=Math.max(1,Math.min(Math.round(h/340),3));
 for(let x=-10;x<w;x+=14*k){const hh=(16+((hash(x,3)*22)|0))*k;for(let j=0;j<hh;j+=2){const ww=(2+j/k)*k;R('#050308',x+7*k-ww/2,gy-hh+j+4,ww,2)}}
 ctx.save();ctx.translate(Math.round(w*.5-32*k),gy-Math.round(38*k));ctx.scale(k,k);
 box(6,22,52,26,'#1a1420');tri(32,6,64,17,'#0e0a14');R('#0e0a14',46,6,7,12);
 win(10,29,9,9,'#ffd98a');win(43,29,9,9,'#ffd98a');win(26,31,12,16,'#ffb040');
 ctx.restore();
 const wy=Math.round(h*.16);
 for(let x=0;x<w;x+=3){const sag=Math.round(Math.sin(x/w*Math.PI*2*1.5)*8*k/2+10*k);R('#222',x,wy+sag,3,1)}
 for(let x=6*k,i=0;x<w;x+=14*k,i++){const sag=Math.round(Math.sin(x/w*Math.PI*2*1.5)*8*k/2+10*k),on=(Math.floor(time*2.4)+i)%5!==0;R(on?BULB[i%4]:'#333',x,wy+sag+1,3*k,3*k);if(on)RA(BULB[i%4],x-2*k,wy+sag-1,7*k,7*k,.22)}
 for(let i=0;i<40;i++){const t=(time*.15+hash(i,5))%1,x=Math.round(hash(i,6)*w+Math.sin(time+i)*6),y=Math.round(gy-t*gy*.9);RA('#ff9a3a',x,y,2,2,.8*(1-t))}
 ctx=o}

function stVecnaDraw(cx,cy,v){
 const A=(c,x,y,w,h,a=1)=>RA(c,Math.round(x),Math.round(y),w,h,a*v),p=.5+.5*Math.sin(time*4);
 A('#ff2030',cx-40,cy-50,80,96,.12+.08*p);
 for(let s=-1;s<=1;s+=2)for(let i=0;i<26;i++){const x=cx+s*(8+i*1.5),y=cy-16+Math.sin(i*.45+time*3+s)*6+i*.55;A('#2a0c12',x-1,y-1,5,5);A('#7a1020',x,y,3,3);A('#ff3a4a',x,y,1,1,.8)}
 for(let k=-3;k<=3;k++)for(let i=0;i<16;i++){const x=cx+k*6+Math.sin(i*.5+time*2+k)*3,y=cy+22+i;A('#2a0c12',x-1,y,4,2);A('#7a1020',x,y,2,2)}
 A('#1a0a0e',cx-7,cy-2,14,26);A('#3a1018',cx-9,cy-24,18,22);A('#14080a',cx-9,cy-24,18,2);
 for(let i=0;i<6;i++){A('#a0182a',cx-7+i*3,cy-22+(i%2)*3,1,16-(i%3)*3);}A('#ff3a4a',cx-2,cy-18,1,12,.7);
 A('#2a1014',cx-6,cy-37,12,14);A('#3a1a20',cx-6,cy-37,12,2);A('#6a1a28',cx-6,cy-30,3,7);A('#6a1a28',cx+3,cy-33,3,9);
 A('#ffb000',cx-4,cy-31,3,2);A('#ffb000',cx+1,cy-31,3,2);A('#ffe27a',cx-3,cy-31,1,1);A('#ffe27a',cx+2,cy-31,1,1);A('#ff3a4a',cx-4,cy-26,8,1,.6);
 if(Math.floor(time*7)%4===0){let x=cx+14,y=cy-48;for(let i=0;i<9;i++){const nx=x+(Math.floor(hash(i,Math.floor(time*7)))*8-3),ny=y+6;A('#ff4a5a',Math.min(x,nx),y,Math.abs(nx-x)+2,ny-y+2,.9);x=nx;y=ny}}}

const ST_BIO=(g1,g2,d,rd,tree,t,f,b,open)=>({g:[g1,g2],d,road:rd,tree,t,f,b,...(open?{open}:{})});
THEMES.st={
 id:'st',name:'Hawkins',sub:'inspired by Stranger Things · with Upside Down',seed:47,upside:true,
 css:{'--ac':'#b3202a','--scroll-bg':'#1c1218','--scroll-fg':'#f0d8d8','--scroll-ac':'#ff4a5a','--scroll-bd':'#b3202a','--t-color':'#ff3b4a','--t-shadow':'#1a0008','--t-glow':'#ff3b4a','--p-bg':'#1c1218','--p-fg':'#f0d8d8','--p-bd':'#b3202a','--p-ac':'#ff4a5a'},
 title:['HAWKINS','AWAITS'],
 slots:[{id:'personal',kind:'byers'},{id:'experience',kind:'mall'},{id:'education',kind:'school'},{id:'soft',kind:'arcade'},{id:'hard',kind:'lab'},{id:'languages',kind:'cabin'},{id:'dark',kind:'creel'},{id:'repos',kind:'library'}],
 island:{id:'writing',kind:'treehouse'},contactKind:'lake',
 regions:{byers:'The Byers House',mall:'Starcourt Mall',school:'Hawkins Middle School',arcade:'Palace Arcade',lab:'Hawkins Lab',cabin:'Hopper’s Cabin',creel:'Creel House',library:'Hawkins Library',treehouse:'Castle Byers',lake:'Lover’s Lake'},
 hint:'A hidden treehouse awaits those who find the bike',
 water:{base:'#2a4a6a',hi:'#8ab4d8'},pier:{a:'#7a5a3a',b:'#5a3f26',c:'#3f2a18'},
 bio:{
  byers:ST_BIO('#6a8a4a','#628246','#8aaa66',['#b8a47a','#8a7650','#a48e66'],'pine',['#2f5a3a','#4a8a58','#173a22','#244a2e'],['#e8c84a','#fff','#e8c84a'],['#173a22','#2f5a3a','#6a9a58']),
  mall:ST_BIO('#7a7a82','#72727a','#9a9aa2',['#5a5a62','#33333a','#484850'],'round',['#4a6a5a','#7a9a8a','#2a4034','#385448'],['#ff4a5a','#4aa8ff','#fff'],['#2a4034','#4a6a5a','#7a9a8a']),
  school:ST_BIO('#7a9a52','#72924e','#9aba6e',['#b8a47a','#8a7650','#a48e66'],'redleaf',['#c0502a','#e8803a','#8a3418','#a64422'],['#e8c84a','#fff','#c0502a'],['#8a3418','#c0502a','#e8803a']),
  arcade:ST_BIO('#4a4a62','#44445a','#62627e',['#6a6a82','#2f2f44','#4a4a62'],'round',['#4a4a7a','#7a7ab0','#242444','#34345e'],['#ff4ad0','#4af0ff','#ff4ad0'],['#242444','#4a4a7a','#7a7ab0']),
  lab:ST_BIO('#8a9086','#82887e','#a4aaa0',['#a8aeb5','#6e747b','#8f959c'],'rock',[],['#fff','#cfd4d0','#fff'],['#5a6058','#8a9086','#b4bab0']),
  cabin:ST_BIO('#3f7a48','#3a7242','#5a9a62',['#8a6a42','#5a4228','#745636'],'pine',['#245a34','#3f8a52','#103a1e','#1a4a2a'],['#ffd54f','#fff','#ff9a3c'],['#103a1e','#245a34','#3f8a52'],.2),
  creel:ST_BIO('#4a3a4a','#443444','#5e4a5e',['#3a2e3a','#1a141a','#2a202a'],'dead',[],['#7a3a8a','#ff9a3a','#7a3a8a'],['#1a141a','#3a2e3a','#5a4a5a']),
  library:ST_BIO('#8a9a6a','#829262','#a8ba84',['#d0c4a8','#a89c80','#bcb094'],'round',['#4a7a4a','#7aaa72','#265a2e','#386a3c'],['#fff','#ff9ac0','#fff'],['#265a2e','#4a7a4a','#7aaa72']),
  treehouse:ST_BIO('#5a9a5a','#529252','#7aba7a',['#b8a47a','#8a7650','#a48e66'],'round',['#2a6a3a','#4a9a58','#14401e','#1f5a2e'],['#fff','#ffd54f','#ff9ac0'],['#14401e','#2a6a3a','#4a9a58'])},
 rooms:{byers:{wall:'#8a6a4a',fl:['#5a4028','#523a24'],ban:'#b3202a'},mall:{wall:'#d9c8a8',fl:['#9a8a6a','#8e7e60'],ban:'#4aa8ff'},school:{wall:'#c9a89a',fl:['#7a6a5a','#706050'],ban:'#3a5a9a'},arcade:{wall:'#2a2a44',fl:['#1a1a2e','#14142a'],ban:'#ff4ad0',sky:'#0a0a1a'},lab:{wall:'#8f959c',fl:['#5a6068','#50565e'],ban:'#c0392b'},cabin:{wall:'#7a5230',fl:['#4a3220','#42291a'],ban:'#2f6a3a'},creel:{wall:'#2a2430',fl:['#14101a','#100c16'],ban:'#7a1020',sky:'#14080a'},library:{wall:'#cfc4a8',fl:['#7a5a3a','#704f32'],ban:'#2a4a8a'},treehouse:{wall:'#8a6a3e',fl:['#5a3a1e','#52341a'],ban:'#c0392b'},lake:{wall:'#2a3f5a',fl:['#3a2f24','#32281f'],ban:'#2a6f9a',sky:'#0b1022'}},
 deco(P,w,h,wh){const y0=Math.round(wh*.06);for(let x=0;x<w;x+=3){const sag=Math.round(Math.sin(x/w*Math.PI*5)*5+8);R('#222',x,y0+sag,3,1)}
  for(let x=6,i=0;x<w;x+=16,i++){const sag=Math.round(Math.sin(x/w*Math.PI*5)*5+8),on=(Math.floor(time*2.4)+i)%5!==0;R(on?BULB[i%4]:'#333',x,y0+sag+1,3,4);if(on)RA(BULB[i%4],x-3,y0+sag-2,9,9,.2)}},
 draw:ST_DRAW,boat:stBoat,
 mount:{name:'bike',perched:stBikePerched,fly:stBikeFly,rider:[-8,-13],riderFirst:false,back:'🚲 Fly back'},
 villain:{tint:'#a0102a',draw:stVecnaDraw},
 intro:stIntro,
 preview(c,w,h){previewScene(c,w,h,this,'treehouse',[[10,10,36],[120,30,56],1],['#0a0610','#1a1420','#1a1420'])}
};

THEMES.st.sign=[
"Welcome to Hawkins!\nFriends don't lie:\nthis is a great CV. — George",
"Welcome, Eleven!\nPlease don't flip the tables.\n— George",
"Mornings are for coffee\nand a quick look at my CV.\n— George",
"Run? Never.\nStay and explore the\nUpside Down! — George",
"Lights flickering?\nThat's just George\nsaying hello.",
"This is a safe place.\nNo demogorgons (probably).\nWelcome! — George"];
/* Demodogs – περπατούν στους δρόμους, εκεί που περπατά και ο χαρακτήρας */
THEMES.st.ambient={kind:'walk',every:[20,36],draw(x,y,d,t,mv){
 const st=mv?Math.floor(t*6)%2:0,fx=d>0?0:1;
 const X=(a,w)=>fx?x+16-a-w:x+a;
 R('#222',X(2,12),y+7,12,5);R('#3a3036',X(3,10),y+7,10,4);R('#5a4a52',X(3,10),y+7,10,1);
 R('#222',X(3,2),y+11+st,2,3);R('#222',X(9,2),y+11+(1-st),2,3);R('#222',X(5,2),y+11+(1-st),2,3);R('#222',X(11,2),y+11+st,2,3);
 R('#3a3036',X(0,4),y+8,4,2);R('#3a3036',X(-2,3),y+9,3,2);
 R('#222',X(12,5),y+4,5,6);R('#3a3036',X(12,4),y+5,4,4);
 const o=.5+.5*Math.sin(t*5);R('#ff3a5a',X(14,3),y+3,3,3);R('#c0182e',X(13,1),y+4,1,2);R('#c0182e',X(16,1),y+5,1,2);R('#ffb0c0',X(15,1),y+4,1,1);if(o>.5){R('#ff3a5a',X(15,2),y+2,2,1)}}};
