/* ===== Θέμα 2: Κόσμος των μάγων (εμπνευσμένο από τον Χάρι Πότερ) – πρωτότυπη pixel-art ζωγραφιά ===== */
const HP_DRAW={
burrow(x,y){
 box(x+6,y+28,46,20,'#e8d6a8');for(let i=0;i<5;i++)R('#c9b484',x+9+i*9,y+29,1,18);
 tri(x+29,y+21,54,8,'#b8532e');
 box(x+14,y+14,31,13,'#dfcb98');R('#c9b484',x+14,y+21,31,1);
 tri(x+30,y+7,38,8,'#c0623a');
 box(x+23,y+3,20,11,'#d4bf88');tri(x+33,y-5,26,9,'#a84a28');
 R('#222',x+8,y+8,7,16);R('#8a5a4a',x+9,y+9,5,15);R('#222',x+7,y+6,9,3);smoke(x+12,y+6);
 win(x+9,y+32,8,8,'#ffe9a0');win(x+39,y+32,8,8,'#ffe9a0');win(x+19,y+17,7,6,'#ffe9a0');win(x+33,y+17,7,6,'#9fd8ee');lit(x+31,y+5,4,4);
 doorA(x+24,y+33,10,14,'#2f7fd1');R('#ffd54f',x+27,y+41,2,2);
 R('#ff6b81',x+7,y+44,2,2);R('#ffd54f',x+13,y+45,2,2);R('#fff',x+47,y+44,2,2);R('#ff6b81',x+52,y+45,2,2)},
diagon(x,y){
 [[0,14,34,'#cdb086','#4a5a8a'],[14,20,42,'#a9b6cc','#8a3a3a'],[34,24,37,'#cfaeae','#3a6a5a']].forEach(([sx,w,h,wc,rc],i)=>{
  const X=x+sx,top=y+48-h;box(X,top+7,w,h-7,wc);tri(X+w/2+(i-1)*2,top-3,w+4,11,rc);R('#222',X+w-6,top-6,4,8);R('#7a7a86',X+w-5,top-5,2,7);
  const n=Math.floor((w-4)/9);for(let j=0;j<n;j++){win(X+3+j*9,top+13,6,7,(i+j)%2?'#9fd8ee':'#ffe9a0');if(i!==1)win(X+3+j*9,top+25,6,7,'#9fd8ee')}});
 doorA(x+24,y+33,10,14,'#5b3a1a');R('#ffd54f',x+27,y+41,2,2);R('#5b3a1a',x+34,y+21,6,1);box(x+36,y+22,7,5,'#ffd54f');flame(x+11,y+30)},
beaux(x,y){
 [[4,12,34],[48,12,34]].forEach(([a,w,h])=>{box(x+a,y+14,w,h,'#e8f1fa');tri(x+a+w/2,y-4,w+4,19,'#7fb8d8');R('#ffd54f',x+a+w/2,y-10,1,6);lit(x+a+4,y+22,4,7)});
 box(x+14,y+24,36,24,'#dfeaf5');R('#ffd54f',x+14,y+24,36,2);
 dome(x+32,y+10,22,16,'#222');dome(x+32,y+11,20,15,'#9fd0ee');R('#ffd54f',x+32,y+4,1,7);disc(x+32,y+3,2,'#ffd54f');
 arch(x+24,y+30,16,18,'#c9a84a');arch(x+24,y+32,12,16,'#7fb8d8');R('#fff',x+24,y+34,1,14);
 win(x+36,y+32,7,9,'#bfe6f8');win(x+43,y+32,5,9,'#bfe6f8')},
hagrid(x,y){
 box(x+8,y+28,48,20,'#9a8f7a');for(let i=0;i<4;i++)R('#7a705f',x+10+i*12,y+29,1,18);R('#7a705f',x+9,y+38,46,1);
 for(let j=0;j<27;j++){const w=14+Math.round(j*1.8),L=Math.round(x+32-w/2);R('#222',L-1,y+4+j,w+2,1);R(j%4?'#d2a94e':'#b8902e',L,y+4+j,w,1)}
 R('#222',x+44,y+2,8,14);R('#7a6a5a',x+45,y+3,6,13);smoke(x+48,y+2);
 doorA(x+24,y+34,12,13,'#5b3a1a');R('#ffd54f',x+28,y+41,2,2);
 disc(x+46,y+38,4,'#222');disc(x+46,y+38,3,'#ffd54f');
 disc(x+8,y+45,3,'#e08a1e');disc(x+14,y+46,2,'#e08a1e');R('#3a6a2a',x+8,y+41,1,2)},
potions(x,y){
 box(x+6,y+18,52,30,'#46585a');for(let j=0;j<5;j++)for(let i=0;i<6;i++)R('#3a4a4c',x+8+i*8+(j%2)*4,y+21+j*6,6,1);
 for(let i=0;i<7;i++)box(x+6+i*8,y+13,6,6,'#46585a');
 R('#111',x+37,y+8,20,2);R('#111',x+39,y+10,16,6);R('#7dff9a',x+40,y+8,14,2);R('#111',x+40,y+16,2,3);R('#111',x+52,y+16,2,3);
 for(let i=0;i<3;i++){const t=(time*.9+i/3)%1;RA('#b5ffd0',Math.round(x+42+i*5+Math.sin(t*8)*2),Math.round(y+5-t*16),3,3,.8*(1-t))}
 doorA(x+24,y+34,12,13,'#1a2420');RA('#7dff9a',x+17,y+34,14,14,.14+.08*Math.sin(time*3));
 win(x+10,y+26,7,8,'#7dff9a');win(x+44,y+28,7,8,'#7dff9a')},
station(x,y){
 dome(x+32,y+2,60,28,'#222');dome(x+32,y+3,58,27,'#cfe0ea');
 for(let i=0;i<7;i++)R('#7a8a96',x+5+i*8,y+12+Math.abs(3-i)*2,1,16);
 box(x+4,y+24,56,24,'#a8483a');for(let j=0;j<4;j++)R('#8a382c',x+5,y+28+j*5,54,1);R('#6a2a22',x+4,y+24,56,3);
 box(x+34,y+32,24,12,'#b32a2a');R('#222',x+36,y+26,5,7);R('#555',x+37,y+27,3,6);R('#ffd54f',x+34,y+36,24,1);
 [38,46,54].forEach(a=>{disc(x+a,y+45,3,'#222');disc(x+a,y+45,1,'#aaa')});smoke(x+38,y+26,4);
 doorA(x+24,y+33,12,14,'#2b2b3a');box(x+19,y+25,10,6,'#fff');R('#b32a2a',x+21,y+27,2,2);R('#b32a2a',x+25,y+27,2,2);
 win(x+8,y+31,8,8,'#ffe9a0')},
tower(x,y){const pu=.5+.5*Math.sin(time*3);
 box(x+14,y+12,28,36,'#6a5aa8');for(let j=0;j<4;j++)R('#5a4a98',x+15,y+18+j*8,26,1);
 tri(x+28,y-12,36,26,'#2f2a6a');
 [[22,0],[30,-6],[26,8],[34,4]].forEach(([a,b])=>R('#ffd54f',x+a,y+b+4,2,2));
 disc(x+28,y-16,6,'#222');disc(x+28,y-16,5,'#7fe9ff');disc(x+27,y-17,2,'#e8ffff');RA('#9fe9ff',x+18,y-26,20,20,.1+.12*pu);
 lit(x+25,y+18,5,7);lit(x+19,y+30,4,6);lit(x+35,y+30,4,6);
 doorA(x+26,y+34,10,14,'#2a1f55');R('#ffd54f',x+29,y+42,2,2);
 box(x+44,y+36,12,12,'#5a4a98');tri(x+50,y+28,14,9,'#2f2a6a')},
gringotts(x,y){
 box(x+3,y+24,58,24,'#e8eaf0');R('#c8ccd8',x+3,y+44,58,4);R('#f4f4f8',x+1,y+46,62,2);
 tri(x+32,y+4,58,20,'#f4f4f8');disc(x+32,y+17,4,'#222');disc(x+32,y+17,3,'#ffd54f');
 [6,12,36,43,50].forEach(a=>{box(x+a,y+26,5,19,'#fafafc');R('#c8ccd8',x+a+3,y+27,1,18)});
 doorA(x+24,y+32,12,15,'#b8860b');R('#7a1f2a',x+23,y+34,2,13);R('#ffd54f',x+21,y+40,2,2);R('#ffd54f',x+27,y+40,2,2);R('#b8860b',x+8,y+22,48,2)},
hogwarts(x,y){
 box(x+2,y+30,60,18,'#7a7f90');for(let i=0;i<7;i++)R('#6a6f80',x+5+i*8,y+34,1,12);for(let i=0;i<14;i++)R('#7a7f90',x+3+i*4,y+28,2,3);
 [[4,10,12,32],[48,6,12,36],[26,-8,12,54]].forEach(([a,b,w,h])=>{box(x+a,y+b,w,h,'#8a8fa0');tri(x+a+w/2,y+b-16,w+4,17,'#26357a');R('#ffd54f',x+a+w/2,y+b-21,1,5)});
 [[7,16],[51,14],[29,0],[29,12],[8,32],[52,30],[29,24]].forEach(([a,b],i)=>{if((i+Math.floor(time*1.5))%5)lit(x+a,y+b,3,5)});
 doorA(x+32,y+33,12,14,'#4a3320');win(x+16,y+36,7,8,'#ffe9a0');win(x+42,y+36,7,8,'#ffe9a0')}
};

function hpMountPerched(x,y){R('#222',x+2,y+6,12,10);R('#8a6f55',x+3,y+7,10,8);R('#6e5a44',x+3,y+5,7,6);R('#222',x+9,y,6,8);R('#cfcfd6',x+10,y+1,4,6);R('#ffb300',x+14,y+3,2,2);R('#111',x+11,y+2,1,1);R('#8a6f55',x+4,y+14,2,3);R('#8a6f55',x+10,y+14,2,3);R('#5b4a3a',x+1,y+8,2,5)}
function hpMountFly(cx,cy){wingSpread(cx,cy,['#7a6650','#5b4a3a']);R('#222',cx-6,cy-6,12,16);R('#8a6f55',cx-5,cy-5,10,14);R('#cfcfd6',cx-3,cy-10,6,5);R('#ffb300',cx-1,cy-6,2,2);R('#8a6f55',cx-4,cy+9,2,4);R('#8a6f55',cx+2,cy+9,2,4);R('#5b4a3a',cx-1,cy+12,2,4)}
function hpBoat(bx,by){R('#222',bx+1,by+10,32,2);R('#8a5a2b',bx+2,by+11,30,4);R('#a9763f',bx+2,by+11,30,1);R('#5b3a1a',bx+5,by+15,24,2);
 R('#8a5a2b',bx+31,by+7,3,6);R('#5b3a1a',bx+14,by+9,10,2);R('#5b3a1a',bx+10,by+8,1,9);R('#5b3a1a',bx+22,by+8,1,9);
 R('#5b3a1a',bx+29,by-3,1,12);box(bx+27,by-8,5,6,'#ffd54f');RA('#ffe27a',bx+22,by-13,15,15,.2+.12*Math.sin(time*5))}

function hpIntro(c,w,h){const o=ctx;ctx=c;
 const gy=Math.round(h*.7),k=Math.max(1,Math.min(Math.round(h/340),Math.floor((gy-8)/250)));
 for(let y=0;y<gy;y+=6){const t=y/gy;R(`rgb(${Math.round(8+t*54)},${Math.round(10+t*34)},${Math.round(46+t*70)})`,0,y,w,6)}
 for(let i=0;i<Math.round(w*h/2200);i++){if((i*5+Math.floor(time*2))%7===0)continue;R(i%11?'#fff':'#ffe9a0',Math.floor(hash(i,1)*w),Math.floor(hash(i,2)*gy*.75),1,1)}
 const mx=Math.round(w*.78),my=Math.round(gy*.28),mr=Math.max(14,Math.round(16*k));
 RA('#f4f0d8',mx-mr*2,my-mr*2,mr*4,mr*4,.06);disc(mx,my,mr,'#f4f0d8');disc(mx-mr/3,my-mr/4,Math.round(mr/4),'#d8d2b8');disc(mx+mr/3,my+mr/3,Math.round(mr/6),'#d8d2b8');
 R('#0d1430',0,gy,w,h-gy);
 for(let y=gy;y<h;y+=3){const t=(y-gy)/(h-gy);R(`rgb(${Math.round(14+t*10)},${Math.round(22+t*14)},${Math.round(56+t*24)})`,0,y,w,3);const off=Math.round(Math.sin(y*.3+time*2)*4);if((y/3)%2)RA('#f4f0d8',mx-8+off,y,14,1,.35*(1-t))}
 ctx.save();ctx.translate(Math.round(w/2),gy);ctx.scale(k,k);
 ellipseFill(0,2,84,12,'#070b1a');
 R('#070b1a',-34,-62,68,62);for(let i=0;i<9;i++)R('#070b1a',-34+i*8,-67,5,6);
 [[-52,-96,14],[38,-112,14],[-8,-150,16],[-30,-84,10],[24,-80,10]].forEach(([a,b,w2])=>{R('#070b1a',a,b,w2,-b);tri(a+w2/2,b-24,w2+4,25,'#070b1a');R('#070b1a',a+w2/2,b-32,1,8)});
 for(let i=0;i<26;i++){if((i+Math.floor(time*1.7))%4===0)continue;const a=Math.floor(hash(i,7)*110)-55,b=-Math.floor(hash(i,8)*150)-6;R('#ffd54f',a,b,2,3)}
 ctx.restore();
 R('#070b1a',0,gy-4,w,6);for(let x=0;x<w;x+=10*k){const hh=(10+Math.floor(hash(x,4)*10))*k;for(let j=0;j<hh;j+=2){const ww=(2+j/k)*k;R('#050814',x+5*k-ww/2,gy-hh+j+4,ww,2)}}
 for(let i=0;i<18;i++){const x=Math.round(hash(i,11)*w),y=Math.round(gy*.12+hash(i,12)*gy*.6+Math.sin(time*1.6+i)*3);R('#f4f0d8',x,y,2,5);R('#ff9a1f',x,y-3,2,3);R('#ffe27a',x,y-2,1,1);RA('#ffe27a',x-3,y-6,8,8,.13)}
 const ox=Math.round((time*34)%(w+80))-40,oy=Math.round(gy*.34+Math.sin(time*2.4)*5),fl=Math.floor(time*8)%2;
 R('#e8e2d0',ox,oy,6,5);R('#8a7a5a',ox+1,oy+1,4,3);R('#ffb300',ox+5,oy+1,1,1);R('#e8e2d0',ox-3,oy-1+fl*2,3,2);R('#e8e2d0',ox+6,oy-1+fl*2,3,2);
 ctx=o}

THEMES.hp={
 id:'hp',name:'Wizarding World',sub:'inspired by Harry Potter',seed:23,
 css:{'--ac':'#7a1f2a','--scroll-bg':'#efe2c2','--scroll-fg':'#2a1a0a','--scroll-ac':'#7a1f2a','--scroll-bd':'#4a3320','--t-color':'#f0d98a','--t-shadow':'#1a0a2a','--t-glow':'#9f7fff','--p-bg':'#e8d8b0','--p-fg':'#2a1a0a','--p-bd':'#4a3320','--p-ac':'#7a1f2a'},
 title:['THE MAGIC','BEGINS'],
 slots:[{id:'personal',kind:'burrow'},{id:'experience',kind:'diagon'},{id:'education',kind:'beaux'},{id:'soft',kind:'hagrid'},{id:'hard',kind:'potions'},{id:'languages',kind:'station'},{id:'dark',kind:'tower'},{id:'repos',kind:'gringotts'}],
 island:{id:'writing',kind:'hogwarts'},contactKind:'lake',
 regions:{burrow:'The Burrow',diagon:'Diagon Alley',beaux:'Beauxbatons',hagrid:'Gamekeeper’s Hut',potions:'Potions Dungeon',station:'Platform 9¾',tower:'Divination Tower',gringotts:'Gringotts Bank',hogwarts:'Hogwarts Castle',lake:'The Black Lake'},
 hint:'A hidden castle awaits those who find the hippogriff',
 water:{base:'#2b6f8f',hi:'#9fd8ee'},pier:{a:'#9a7048',b:'#6b4a2a',c:'#4f351c'},
 bio:{
  burrow:{g:['#7fcf6a','#76c660'],d:'#a6e898',road:['#d8c08a','#a98c5a','#c4a874'],tree:'round',t:['#3f9a4e','#6fcf7a','#1f5a30','#2f7a40'],f:['#fff','#ffb3c7','#ffd54f'],b:['#1f5a30','#3f9a4e','#7fd68a']},
  diagon:{g:['#8c93a8','#848ba0'],d:'#aab1c6',road:['#a89f94','#6e665c','#8f877c'],tree:'round',t:['#4a6f66','#6f9a8f','#24403a','#35564e'],f:['#ffd54f','#c9a0ff','#fff'],b:['#24403a','#4a6f66','#6f9a8f']},
  beaux:{g:['#bfe0f0','#b4d8ea'],d:'#e8f6ff',road:['#f0f4fa','#b4c0d4','#dce4f0'],tree:'round',t:['#7fb8d8','#bfe6f8','#3a6f8f','#5a98b8'],f:['#fff','#bfe6f8','#fff'],b:['#3a6f8f','#7fb8d8','#bfe6f8']},
  hagrid:{g:['#4f8a4a','#487f44'],d:'#7fbf72',open:.2,road:['#8a6f4a','#5b452a','#745c3c'],tree:'pine',t:['#2f6a3a','#4f9a56','#163a20','#245030'],f:['#ff9a3c','#ffd54f','#ff9a3c'],b:['#163a20','#2f6a3a','#4f9a56']},
  potions:{g:['#4a6a68','#426260'],d:'#6f9a95',road:['#5a6a6a','#2f3a3a','#46585a'],tree:'dead',t:[],f:['#7dff9a','#b5ffd0','#7dff9a'],b:['#1f3030','#3f5a58','#5f8a85']},
  station:{g:['#8a8f98','#82878f'],d:'#a8adb6',road:['#6a6f78','#3a3e46','#555a63'],tree:'pine',t:['#44705a','#6a9a82','#1f3a2e','#2f5442'],f:['#c94a3a','#ffd54f','#c94a3a'],b:['#1f3a2e','#44705a','#6a9a82']},
  tower:{g:['#6a5a9a','#625290'],d:'#8f7fc4',road:['#a89fc8','#6a5f90','#8f86b4'],tree:'pine',t:['#4a3a8a','#7f6ac4','#241a50','#382c6a'],f:['#ffd54f','#bfe9ff','#ffd54f'],b:['#241a50','#4a3a8a','#7f6ac4']},
  gringotts:{g:['#c9ccd6','#c0c4ce'],d:'#e8eaf0',road:['#f2f2f6','#b4b8c8','#dcdce6'],tree:'round',t:['#5f8a6f','#8fc0a0','#2f5442','#44705a'],f:['#fff','#ffd54f','#fff'],b:['#2f5442','#5f8a6f','#8fc0a0']},
  hogwarts:{g:['#6fa88a','#669f81'],d:'#9fd0b4',road:['#a8a8b4','#6e6e7a','#8e8e9a'],tree:'pine',t:['#3a6a5a','#5f9a88','#1a3a30','#285042'],f:['#fff','#bfe9ff','#fff'],b:['#1a3a30','#3a6a5a','#5f9a88']}},
 rooms:{burrow:{wall:'#e8d0a0',fl:['#a9763f','#9a6a38'],ban:'#c0392b'},diagon:{wall:'#9aa6c0',fl:['#6a6f84','#60657a'],ban:'#4a5a8a'},beaux:{wall:'#e8f1fa',fl:['#cfdcea','#c4d2e2'],ban:'#7fb8d8'},hagrid:{wall:'#8a6f4a',fl:['#5b452a','#52402a'],ban:'#2f6a3a'},potions:{wall:'#46585a',fl:['#2f3a3a','#2a3434'],ban:'#2f8a5a'},station:{wall:'#c9a89a',fl:['#7a6f6a','#716661'],ban:'#b32a2a'},tower:{wall:'#5a4a8a',fl:['#2a2050','#241a48'],ban:'#7f6ac4',sky:'#1a1450'},gringotts:{wall:'#f2f2f6',fl:['#c8ccd8','#bcc0cd'],ban:'#b8860b'},hogwarts:{wall:'#8a8fa0',fl:['#555a68','#4e5360'],ban:'#7a1f2a'},lake:{wall:'#2a3f5a',fl:['#3a2f24','#32281f'],ban:'#2a6f9a',sky:'#0b1022'}},
 deco(P,w,h,wh){[[.12,.1],[.3,.2],[.52,.08],[.7,.18],[.9,.1],[.2,.32],[.8,.34]].forEach(([a,b])=>{const x=Math.round(w*a),y=Math.round(wh*b)+14;R('#f4f0d8',x,y,3,8);R('#c8c0a0',x,y+6,3,2);R('#ff9a1f',x,y-4,3,3);R('#ffe27a',x+1,y-3,1,2);RA('#ffe27a',x-3,y-7,9,9,.18)})},
 draw:HP_DRAW,boat:hpBoat,
 mount:{name:'hippogriff',perched:hpMountPerched,fly:hpMountFly,rider:[-8,-16],riderFirst:false,back:'🪽 Fly back'},
 intro:hpIntro,
 preview(c,w,h){previewScene(c,w,h,this,'hogwarts',[[8,10,46],[52,44,104],1],['#070b1a','#1a2040','#1a2040'])}
};

/* Το Σημάδι των Θανατοφάγων – εμφανίζεται πάνω από τον πύργο */
THEMES.hp.villain={tint:'#0f7a2a',draw(cx,cy,v){
 const A=(c,x,y,w,h,a=1)=>RA(c,Math.round(x),Math.round(y),w,h,a*v),p=.5+.5*Math.sin(time*4);
 A('#3dff6a',cx-36,cy-46,72,92,.13+.1*p);
 A('#d8f0d8',cx-9,cy-36,18,3);A('#d8f0d8',cx-13,cy-33,26,5);A('#d8f0d8',cx-15,cy-28,30,10);A('#d8f0d8',cx-13,cy-18,26,5);A('#d8f0d8',cx-9,cy-13,18,8);
 A('#a8c8a8',cx-15,cy-24,3,10);A('#a8c8a8',cx+12,cy-24,3,10);
 A('#06140a',cx-11,cy-27,8,8);A('#06140a',cx+3,cy-27,8,8);A('#3dff6a',cx-9,cy-25,3,3,.9);A('#3dff6a',cx+5,cy-25,3,3,.9);
 A('#06140a',cx-1,cy-19,2,4);for(let i=0;i<5;i++)A('#06140a',cx-7+i*3.5,cy-12,1,5);
 for(let i=0;i<34;i++){const x=cx+Math.sin(i*.33+time*3)*8*(1+i/60),y=cy-6+i*1.6,w=i>28?2:4;A('#06140a',x-1,y-1,w+2,w+2);A('#3dff6a',x,y,w,w)}
 const hx=cx+Math.sin(34*.33+time*3)*13,hy=cy-6+54;A('#06140a',hx-3,hy-1,8,6);A('#3dff6a',hx-2,hy,6,4);A('#ff3a3a',hx,hy+1,1,1);
 for(let i=0;i<8;i++){const t=(time*.5+i/8)%1;A('#3dff6a',cx-40+i*11,cy+30-t*70,2,2,1-t)}}};

THEMES.hp.sign=[
"Welcome to Hogwarts...\nerr, to my realm!\n— George",
"Yer a wizard, visitor!\nAnd a most welcome guest.\n— George",
"Ten points to whoever\nreads my whole CV!\n— George",
"Always... happy to see\nyou here.\n— George",
"I solemnly swear this site\nis up to no good\n(just a great CV). Welcome!",
"Mischief managed?\nNot yet. Come on in!\n— George"];
/* Κουκουβάγια – περνάει με γράμμα */
THEMES.hp.ambient={kind:'fly',every:[18,34],draw(cx,cy,d,t){
 const A=Math.sin(t*7)*6;
 for(let i=0;i<16;i++)[-1,1].forEach(s=>{const x=cx+s*(4+i),top=cy-3+Math.round(i*.18-A*i/16*1.4),h=Math.max(1,Math.round(7-i*.3));R(i>12?'#b8b8c4':'#f4f4f8',x,top,1,h);R('#222',x,top-1,1,1)});
 R('#222',cx-5,cy-4,10,10);R('#f4f4f8',cx-4,cy-3,8,8);R('#d8d8e0',cx-3,cy+1,6,3);
 R('#222',cx+d*3,cy-8,7,7);R('#f4f4f8',cx+d*3+(d>0?1:0),cy-7,6,5);R('#ffcc00',cx+d*5,cy-6,2,2);R('#ffcc00',cx+d*7+(d>0?0:-1),cy-6,2,2);R('#222',cx+d*5+(d>0?1:0),cy-6,1,1);R('#e8a020',cx+d*9,cy-4,2,1);
 R('#f4e8c0',cx+d*9-(d>0?0:3),cy-2,4,4);R('#c0392b',cx+d*10-(d>0?0:1),cy-1,1,1)}};
