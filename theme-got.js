/* ===== Θέμα 3: Βασίλεια της Ανατολής/Δύσης (εμπνευσμένο από το Game of Thrones) – πρωτότυπη pixel-art ζωγραφιά ===== */
const GOT_DRAW={
winterfell(x,y){
 box(x+4,y+18,13,30,'#7f868e');box(x+47,y+14,13,34,'#7f868e');tri(x+10,y+8,17,12,'#e8f0f8');tri(x+53,y+4,17,12,'#e8f0f8');
 box(x+14,y+12,36,36,'#8d949c');for(let j=0;j<6;j++)R('#767d85',x+15,y+18+j*6,34,1);
 for(let i=0;i<6;i++){R('#8d949c',x+14+i*6,y+7,4,6);R('#fff',x+14+i*6,y+6,4,2)}
 R('#5b3a1a',x+29,y+10,1,22);R('#e8eef4',x+30,y+14,8,16);R('#8d949c',x+32,y+18,4,6);
 doorA(x+24,y+32,14,15,'#2a1f14');for(let i=0;i<3;i++)R('#6a6a78',x+20+i*4,y+34,1,12);
 R('#5b3a1a',x+15,y+31,2,5);flame(x+15,y+30);R('#5b3a1a',x+34,y+31,2,5);flame(x+34,y+30);
 lit(x+8,y+26,3,5);lit(x+52,y+24,3,5);lit(x+22,y+19,4,5);lit(x+41,y+19,4,5)},
landing(x,y){
 box(x+10,y+22,44,26,'#b8503a');R('#8a2a2a',x+10,y+24,44,2);for(let j=0;j<4;j++)R('#a0432f',x+11,y+30+j*5,42,1);
 [[3,10,40],[34,12,50],[50,10,38]].forEach(([a,w,h])=>{box(x+a,y+48-h,w,h,'#b8503a');tri(x+a+w/2,y+48-h-13,w+4,14,'#8a2a2a')});
 R('#5b3a1a',x+40,y-24,1,10);R('#8a1f1f',x+41,y-24,9,6);disc(x+45,y-21,2,'#ffd54f');
 lit(x+7,y+18,3,5);lit(x+38,y+4,3,5);lit(x+55,y+20,3,5);lit(x+38,y+24,3,5);
 doorA(x+24,y+33,12,14,'#2a1f14');win(x+14,y+30,6,8,'#ffe9a0')},
hightower(x,y){
 box(x+8,y+28,46,20,'#c2cad4');for(let i=0;i<12;i++)R('#c2cad4',x+8+i*4,y+25,2,4);
 [26,22,18,14,10].forEach((w,i)=>{const top=y+28-(i+1)*6;box(x+31-w/2,top,w,7,i%2?'#e0e6ee':'#d0d8e2');if(i>0)lit(x+29,top+2,3,4)});
 R('#222',x+27,y-10,8,8);const f=Math.floor(time*8)%2;R('#ff9a1f',x+28,y-14-f,6,5+f);R('#ffe27a',x+30,y-12,2,3);RA('#ff9a1f',x+18,y-26,26,26,.14+.1*Math.sin(time*3));
 doorA(x+24,y+34,10,13,'#5b3a1a');win(x+12,y+33,7,8,'#ffe9a0');win(x+41,y+33,7,8,'#ffe9a0')},
highgarden(x,y){
 box(x+8,y+24,48,24,'#e8e4d0');for(let i=0;i<12;i++)R('#e8e4d0',x+8+i*4,y+21,2,4);
 [[2,12,36],[50,12,36]].forEach(([a,w,h])=>{box(x+a,y+48-h,w,h,'#ddd8c0');tri(x+a+w/2,y+48-h-12,w+4,13,'#2f8a40')});
 box(x+22,y+8,20,17,'#ece8d6');tri(x+32,y-3,24,12,'#3fa650');R('#5b3a1a',x+32,y-10,1,8);R('#3fa650',x+33,y-10,7,5);
 doorA(x+24,y+33,12,14,'#6a4a2a');win(x+10,y+30,7,8,'#9fd8ee');win(x+45,y+30,7,8,'#9fd8ee');lit(x+29,y+13,4,6);
 [[6,46,'#ff5a78'],[14,47,'#ffd54f'],[40,46,'#ff9ac0'],[48,47,'#ff5a78'],[56,46,'#ffd54f']].forEach(([a,b,c])=>disc(x+a,y+b,2,c))},
wall(x,y){
 R('#222',x,y+2,64,46);R('#cfe6f8',x+1,y+3,62,45);
 for(let i=0;i<8;i++)R('#a8c8e4',x+4+i*8,y+6,2,42);for(let j=0;j<5;j++)R('#b8d6ee',x+1,y+10+j*8,62,1);
 for(let i=0;i<16;i++)R('#eaf6ff',x+i*4,y+1+(i*7%3),4,3);R('#eaf6ff',x+1,y+3,62,3);
 box(x+40,y+14,14,34,'#2a2a34');R('#14141c',x+40,y+14,14,3);lit(x+45,y+22,4,6);lit(x+45,y+34,4,6);
 for(let j=0;j<8;j++)R('#6a4a2a',x+4+j*2,y+40-j*3,4,2);R('#6a4a2a',x+2,y+42,3,6);
 doorA(x+24,y+33,14,15,'#14141c');for(let i=0;i<3;i++)R('#6a6a78',x+20+i*4,y+36,1,11);
 R('#5b3a1a',x+15,y+31,2,5);flame(x+15,y+30);R('#5b3a1a',x+34,y+31,2,5);flame(x+34,y+30)},
braavos(x,y){
 [[0,20,36,'#d9a066'],[20,22,44,'#c27a5a'],[42,22,36,'#e8c88a']].forEach(([a,w,h,c],i)=>{const top=y+46-h;box(x+a,top,w,h,c);R('#a8523a',x+a,top,w,4);R('#7a3a2a',x+a,top+4,w,1);
  const n=Math.floor((w-4)/9);for(let j=0;j<n;j++){arch(x+a+6+j*9,top+9,7,10,'#222');arch(x+a+6+j*9,top+10,5,8,i===1?'#4a8ac8':'#e8c88a');R(['#3a5a8a','#c0392b','#2f8a5a'][(i+j)%3],x+a+2+j*9,top+10,1,8)}});
 doorA(x+24,y+33,10,13,'#3a5a8a');
 R('#3a6b8f',x,y+45,64,3);RA('#a8cde6',x+6+Math.floor(time*6)%12,y+46,5,1,.8);RA('#a8cde6',x+36+Math.floor(time*4)%10,y+46,5,1,.8)},
weirwood(x,y){
 R('#e8e4dc',x+28,y+14,12,34);R('#c8c4bc',x+36,y+14,4,34);R('#222',x+27,y+14,1,34);R('#222',x+40,y+14,1,34);
 R('#e8e4dc',x+24,y+40,6,8);R('#e8e4dc',x+38,y+40,8,8);R('#e8e4dc',x+44,y+20,12,3);
 const C=[[32,8,13],[20,14,9],[46,14,9],[26,3,8],[40,4,8]];
 C.forEach(([a,b,r])=>disc(x+a,y+b,r+1,'#6a0f18'));C.forEach(([a,b,r])=>disc(x+a,y+b,r,'#b3202a'));
 disc(x+28,y+5,4,'#e0505a');disc(x+44,y+11,3,'#e0505a');
 R('#8a1018',x+30,y+22,3,5);R('#8a1018',x+36,y+22,3,5);R('#8a1018',x+32,y+30,5,7);R('#5a0a10',x+33,y+31,3,5);
 doorA(x+24,y+36,9,12,'#120c10');
 for(let i=0;i<5;i++){const t=(time*.25+i*.2)%1;RA('#e0505a',x+10+i*10+Math.round(Math.sin(t*9+i)*3),Math.round(y+10+t*38),2,2,1-t*.6)}
 R('#111',x+50,y+17,5,3);R('#111',x+53,y+15,3,3);R('#e0505a',x+55,y+16,1,1)},
casterly(x,y){
 for(let j=0;j<48;j++){const w=26+Math.round(j*.8),L=Math.round(x+32-w/2);R('#222',L-1,y+j,w+2,1);R(j%7?'#8a7a5a':'#a89870',L,y+j,w,1);if(j%11===4)R('#c8a84a',L+3,y+j,w-6,1)}
 [[34,6,10,16],[46,12,10,12],[20,10,9,14]].forEach(([a,b,w,h])=>{box(x+a,y+b,w,h,'#a89870');tri(x+a+w/2,y+b-8,w+3,9,'#b8503a')});
 R('#5b3a1a',x+39,y-3,1,8);R('#b8503a',x+40,y-3,6,4);
 arch(x+24,y+26,20,22,'#222');arch(x+24,y+28,16,20,'#c9921a');arch(x+24,y+31,10,17,'#ffe27a');RA('#fff',x+22,y+34,4,10,.3+.25*Math.sin(time*4));
 R('#c8a84a',x+48,y+34,6,2);R('#c8a84a',x+52,y+40,5,2)},
dragonstone(x,y){
 for(let j=0;j<48;j++){const w=34+Math.round(j*.5),L=Math.round(x+32-w/2);R('#14101c',L-1,y+j,w+2,1);R(j%6?'#2a2638':'#34304a',L,y+j,w,1)}
 [[6,16,12,34],[24,2,16,46],[46,12,12,36]].forEach(([a,b,w,h])=>{box(x+a,y+b,w,h,'#34304a');tri(x+a+w/2,y+b-10,w+3,11,'#14101c');R('#14101c',x+a,y+b+10,w,1)});
 for(let i=0;i<6;i++){const p=.5+.5*Math.sin(time*2+i);RA('#ff6a00',x+8+i*9,y+36+(i%2)*5,3,1,.5+.4*p)}
 R('#ff6a00',x+30,y+42,1,6);RA('#ff6a00',x+22,y+38,20,10,.12+.08*Math.sin(time*3));
 lit(x+30,y+10,4,6);lit(x+10,y+22,3,5);lit(x+50,y+20,3,5);
 R('#1a1620',x+31,y-14,1,8);R('#1a1620',x+32,y-14,8,6);disc(x+36,y-11,2,'#c0392b');smoke(x+16,y+4,3)}
};

function gotMountPerched(x,y){R('#222',x+2,y+5,12,10);R('#2f4a3a',x+3,y+6,10,8);R('#222',x+8,y,6,7);R('#2f4a3a',x+9,y+1,4,5);R('#d8d0b0',x+8,y-2,1,3);R('#d8d0b0',x+13,y-2,1,3);R('#ffb300',x+11,y+2,1,1);R('#a02a1a',x+2,y+3,5,6);R('#222',x+2,y+3,5,1);R('#2f4a3a',x,y+10,3,2)}
function gotMountFly(cx,cy){
 for(let i=0;i<20;i++){const dy=Math.round(-Math.sin(time*10)*6*i/20*1.3+i*.12);[-1,1].forEach(sg=>{const x=sg<0?cx-5-i:cx+4+i;R('#222',x,cy-5+dy,1,1);R(i%5===0?'#222':'#a02a1a',x,cy-4+dy,1,6-Math.floor(i/5))})}
 R('#222',cx-5,cy-8,10,18);R('#2f4a3a',cx-4,cy-7,8,16);R('#2f4a3a',cx-3,cy-13,6,6);R('#d8d0b0',cx-4,cy-15,1,3);R('#d8d0b0',cx+3,cy-15,1,3);R('#ffb300',cx-2,cy-11,1,1);R('#ffb300',cx+1,cy-11,1,1);
 R('#2f4a3a',cx-1,cy+9,2,8);R('#2f4a3a',cx,cy+16,1,4)}
function gotBoat(bx,by){R('#222',bx,by+9,35,2);R('#6a4a2a',bx+1,by+10,33,4);R('#46341f',bx+3,by+14,29,2);
 for(let i=0;i<5;i++)R(i%2?'#e8d8a8':'#b3202a',bx+5+i*6,by+10,4,3);
 R('#6a4a2a',bx+33,by+4,3,8);R('#6a4a2a',bx+35,by+2,2,3);R('#46341f',bx+17,by-10,2,20);
 for(let i=0;i<6;i++)R(i%2?'#e8e0d0':'#b3202a',bx+9+i*3,by-9,3,13);R('#222',bx+9,by-10,18,1)}

function gotIntro(c,w,h){const o=ctx;ctx=c;
 const gy=Math.round(h*.72),k=Math.max(1,Math.min(Math.round(h/340),Math.floor((gy-8)/230)));
 for(let y=0;y<gy;y+=6){const q=(y/gy)**2;R(`rgb(${Math.round(20+q*150)},${Math.round(24+q*60)},${Math.round(36+q*20)})`,0,y,w,6)}
 for(let i=0;i<10;i++){const cx=((hash(i,1)*w*1.4)+time*(6+i))%(w+160)-80,cy=Math.round(gy*(.08+hash(i,2)*.5));RA('#0c1018',cx,cy,70+hash(i,3)*60,10+hash(i,4)*8,.35)}
 const wy=gy-Math.round(34*k);
 R('#cfe6f8',0,wy,w,34*k);for(let x=0;x<w;x+=8*k){R('#a8c8e4',x,wy,2*k,34*k);R('#eaf6ff',x+4*k,wy-((hash(x,5)*3)|0)*k,4*k,3*k)}R('#eaf6ff',0,wy,w,3*k);
 ctx.save();ctx.translate(Math.round(w*.3),wy);ctx.scale(k,k);
 R('#0a0a10',-18,-46,36,46);R('#0a0a10',-26,-30,12,30);R('#0a0a10',14,-62,12,62);tri(20,-76,16,15,'#0a0a10',null);tri(-20,-44,16,14,'#0a0a10',null);
 [[-8,-34],[0,-22],[-22,-20],[18,-48]].forEach(([a,b])=>R('#ff9a1f',a,b,2,4));
 const f=Math.floor(time*8)%2;R('#ff9a1f',18,-82-f,5,6+f);R('#ffe27a',19,-80,2,3);RA('#ff9a1f',8,-96,26,26,.16+.1*Math.sin(time*3));
 ctx.restore();
 ctx.save();ctx.translate(Math.round((time*46)%(w+240))-120,Math.round(gy*.28+Math.sin(time*1.4)*10));ctx.scale(k,k);
 R('#0a0a10',-14,-3,30,6);R('#0a0a10',16,-5,8,5);R('#0a0a10',-30,-1,16,3);R('#0a0a10',-36,0,6,2);R('#ff6a00',22,-3,1,1);
 for(let i=0;i<22;i++){const up=Math.round(Math.sin(time*5)*i*.6+i*.5);R('#0a0a10',-4-i,-3-up,2,Math.round(2+i*.25));R('#3a0a0a',-4-i,-3-up+2,1,2)}
 ctx.restore();
 R('#dfe8f2',0,gy,w,h-gy);R('#c4d2e2',0,gy,w,2*k);
 for(let x=-6;x<w;x+=18*k){const hh=(16+((hash(x,6)*14)|0))*k,by2=gy+Math.round((6+hash(x,9)*20)*k);for(let j=0;j<hh;j+=2){const ww=(2+j/k)*k;R('#10241c',x+8*k-ww/2,by2-hh+j,ww,2);if(j%8<4)R('#f4f8ff',x+8*k-ww/2+k,by2-hh+j,Math.max(2,ww-2*k),2)}}
 ctx=o}

THEMES.got={
 id:'got',name:'Westeros',sub:'inspired by Game of Thrones',seed:37,
 css:{'--ac':'#8a1f1f','--scroll-bg':'#d9dfe8','--scroll-fg':'#1a2230','--scroll-ac':'#8a1f1f','--scroll-bd':'#3a4658','--t-color':'#dfeeff','--t-shadow':'#0a1a2a','--t-glow':'#7fbfff','--p-bg':'#cfd8e4','--p-fg':'#1a2230','--p-bd':'#3a4658','--p-ac':'#8a1f1f'},
 title:['THE REALM','AWAITS'],
 slots:[{id:'personal',kind:'winterfell'},{id:'experience',kind:'landing'},{id:'education',kind:'hightower'},{id:'soft',kind:'highgarden'},{id:'hard',kind:'wall'},{id:'languages',kind:'braavos'},{id:'dark',kind:'weirwood'},{id:'repos',kind:'casterly'}],
 island:{id:'writing',kind:'dragonstone'},contactKind:'narrow',
 regions:{winterfell:'Winterfell',landing:'King’s Landing',hightower:'The Citadel',highgarden:'Highgarden',wall:'The Wall',braavos:'Braavos',weirwood:'The Weirwood',casterly:'Casterly Rock',dragonstone:'Dragonstone',narrow:'The Narrow Sea'},
 hint:'A hidden isle awaits those who find the dragon',
 water:{base:'#3a6b8f',hi:'#a8cde6'},pier:{a:'#6a5238',b:'#46341f',c:'#2f2214'},
 bio:{
  winterfell:{g:['#dfe8f2','#d6e0ec'],d:'#f8fbff',open:.3,road:['#b9c4d2','#7f8ea3','#a2b0c2'],tree:'snowpine',t:['#2f6a4a','#4f9a72','#163a28','#245040'],f:['#fff','#bfe0ff','#fff'],b:['#163a28','#2f6a4a','#dfe8f2']},
  landing:{g:['#b08a62','#a8825a'],d:'#c9a47a',road:['#d8c7a0','#a08c64','#c4b088'],tree:'round',t:['#7a8a3a','#a0b04a','#3f4a1f','#5a6a2a'],f:['#c94a3a','#ffd54f','#c94a3a'],b:['#3f4a1f','#7a8a3a','#a0b04a']},
  hightower:{g:['#a6b4c4','#9eacbc'],d:'#c4d0dc',road:['#cfd6de','#8e98a6','#b8c0ca'],tree:'round',t:['#4a7a6a','#7aaa98','#244a3e','#376858'],f:['#fff','#ffd54f','#fff'],b:['#244a3e','#4a7a6a','#7aaa98']},
  highgarden:{g:['#7fd16a','#76c860'],d:'#b2f098',road:['#e8dcb0','#b4a56a','#d8cc9c'],tree:'round',t:['#3fa650','#7fdc7a','#1f6a30','#2f8a40'],f:['#ff5a78','#ffd54f','#ff9ac0'],b:['#1f6a30','#3fa650','#7fdc7a']},
  wall:{g:['#c4dcf0','#bcd4ea'],d:'#eaf6ff',road:['#9fbad4','#6a88a8','#88a6c4'],tree:'snowpine',t:['#3a6a5a','#5f9a88','#1a3a30','#285042'],f:['#fff','#bfe9ff','#fff'],b:['#3a6a5a','#7aaac8','#dfeeff']},
  braavos:{g:['#8fa0a8','#879aa2'],d:'#b0c0c8',road:['#b9a890','#7a6a58','#a09078'],tree:'round',t:['#5a7a6a','#8aaa98','#2f4a3e','#44685a'],f:['#e08a3c','#4a8ac8','#e08a3c'],b:['#2f4a3e','#5a7a6a','#8aaa98']},
  weirwood:{g:['#e8edf2','#e0e6ec'],d:'#fff',open:.2,road:['#b8c0cc','#808a9a','#a0a8b6'],tree:'redleaf',t:['#b3202a','#e0505a','#6a0f18','#8a1822'],f:['#b3202a','#fff','#b3202a'],b:['#6a0f18','#b3202a','#e0505a']},
  casterly:{g:['#a89870','#a09068'],d:'#c8b88a',road:['#8a7a5a','#5a4a32','#74644a'],tree:'rock',t:[],f:['#ffd54f','#fff3a8','#ffd54f'],b:['#5a4a32','#8a7a5a','#c8a84a']},
  dragonstone:{g:['#4a4458','#443e52'],d:'#6a6480',road:['#5a5468','#2f2a3c','#464058'],tree:'rock',t:[],f:['#ff6a00','#ffb300','#ff6a00'],b:['#2f2a3c','#5a5468','#8a84a0']}},
 rooms:{winterfell:{wall:'#8d949c',fl:['#5a606a','#535962'],ban:'#cfd6de'},landing:{wall:'#b8503a',fl:['#6a3a2a','#5f3326'],ban:'#8a1f1f'},hightower:{wall:'#d8dee6',fl:['#a8b0bc','#9ea6b2'],ban:'#4a6a9a'},highgarden:{wall:'#e8e4d0',fl:['#b8a878','#ae9e70'],ban:'#3fa650'},wall:{wall:'#a8c8e4',fl:['#6a88a8','#607e9e'],ban:'#2a2a34'},braavos:{wall:'#d9a066',fl:['#8a6a4a','#806044'],ban:'#3a5a8a'},weirwood:{wall:'#d8d4cc',fl:['#5a3a3a','#523232'],ban:'#b3202a'},casterly:{wall:'#a89870',fl:['#5a4a32','#52442e'],ban:'#c9921a'},dragonstone:{wall:'#34304a',fl:['#1c1a28','#171520'],ban:'#c0392b',sky:'#1a1420'},narrow:{wall:'#5a6a7a',fl:['#46341f','#3e2c1a'],ban:'#8a1f1f'}},
 deco(P,w,h,wh){[.16,.84].forEach(a=>{const x=Math.round(w*a),y=Math.round(wh*.42);R('#5b3a1a',x,y,3,12);R('#222',x-1,y-1,5,2);const f=Math.floor(x)%2;R('#ff9a1f',x,y-5-f,3,5+f);R('#ffe27a',x+1,y-3,1,3);RA('#ff9a1f',x-6,y-12,15,16,.18)})},
 draw:GOT_DRAW,boat:gotBoat,
 mount:{name:'dragon',perched:gotMountPerched,fly:gotMountFly,rider:[-8,-10],riderFirst:false,back:'🐉 Fly back'},
 intro:gotIntro,
 preview(c,w,h){previewScene(c,w,h,this,'dragonstone',[[20,24,36],[170,84,56],0],['#dfe8f2','#c4d2e2','#fff'])}
};

/* Ο Night King – εμφανίζεται στο Weirwood */
THEMES.got.villain={tint:'#2a6ad0',draw(cx,cy,v){
 const A=(c,x,y,w,h,a=1)=>RA(c,Math.round(x),Math.round(y),w,h,a*v),p=.5+.5*Math.sin(time*3);
 A('#7fe9ff',cx-34,cy-48,68,86,.12+.08*p);
 A('#141c2a',cx-13,cy-2,26,34);A('#2a3a50',cx-13,cy-18,26,16);A('#3a5070',cx-13,cy-18,26,2);A('#7fc8ee',cx-2,cy-12,4,8,.7);
 A('#3a5070',cx-20,cy-21,9,8);A('#3a5070',cx+11,cy-21,9,8);A('#cfeaff',cx-20,cy-22,3,3);A('#cfeaff',cx+17,cy-22,3,3);
 A('#bcd6e8',cx-6,cy-33,12,15);A('#8fb0cc',cx-6,cy-24,12,2);
 A('#7fe9ff',cx-4,cy-28,3,2);A('#7fe9ff',cx+1,cy-28,3,2);A('#e8ffff',cx-3,cy-28,1,1);A('#e8ffff',cx+2,cy-28,1,1);
 for(let i=0;i<5;i++)A('#cfeaff',cx-10+i*5,cy-44+(i%2)*4,2,11-(i%2)*4);
 A('#8fd0ff',cx+17,cy-34,2,50);A('#cfeaff',cx+13,cy-4,10,2);A('#e8ffff',cx+17,cy-34,1,48,.7);
 A('#2a3a50',cx+14,cy-14,4,14);A('#2a3a50',cx-18,cy-14,4,18);
 for(let i=0;i<16;i++){const x=((time*80+i*17)%110)-55;A('#fff',cx+x,cy-42+((i*29)%80),3,1,.7)}}};

THEMES.got.sign=[
"Winter is coming,\nbut you are welcome here.\n— George",
"A Lannister pays his debts.\nGeorge pays in clean code.\nWelcome, traveller!",
"You know nothing, visitor...\nyet. Explore and learn!\n— George",
"Valar Dohaeris:\nall guests are welcome.\n— George",
"Hold the door...\nfor the next visitor!\n— George",
"Bend the knee?\nNo need, just say hi!\n— George"];
/* Δράκος – περνάει πετώντας και φτύνει φωτιά */
THEMES.got.ambient={kind:'fly',every:[26,44],draw(cx,cy,d,t){
 const A=Math.sin(t*5)*7;
 for(let i=0;i<26;i++)[-1,1].forEach(s=>{const x=cx+s*(4+i),top=cy-4+Math.round(i*.25-A*i/26*1.6),h=Math.max(1,Math.round(10-i*.34));R(i%7===6?'#222':'#a02a1a',x,top,1,h);R('#222',x,top-1,1,1)});
 R('#222',cx-10,cy-5,22,11);R('#2f4a3a',cx-9,cy-4,20,9);R('#3f6a4f',cx-6,cy-4,14,2);
 R('#2f4a3a',cx+d*10,cy-9,4,6);R('#222',cx+d*12-(d>0?0:5),cy-12,8,6);R('#2f4a3a',cx+d*12-(d>0?-1:5),cy-11,6,4);R('#ffb300',cx+d*15-(d>0?0:1),cy-10,1,1);R('#d8d0b0',cx+d*13-(d>0?0:2),cy-14,1,3);
 R('#2f4a3a',cx-d*14,cy,10,3);R('#2f4a3a',cx-d*22,cy+2,10,2);R('#2f4a3a',cx-d*28,cy+3,6,1);
 if(Math.floor(t*.8)%3===0&&(t*.8)%1<.6)for(let i=0;i<8;i++)R(i%2?'#ffe27a':'#ff6a00',cx+d*(20+i*3),cy-8+Math.round(Math.sin(t*20+i)*2)+i%3,3,2)}};
