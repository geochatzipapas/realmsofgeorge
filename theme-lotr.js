/* ===== Θέμα 1: Μέση Γη (εμπνευσμένο από τον Άρχοντα των Δαχτυλιδιών) ===== */
const LOTR_DRAW={
shire(x,y){for(let yy=0;yy<36;yy++){const t=(35-yy)/35,w=Math.round(Math.sqrt(1-t*t)*31);R('#1f5a30',x+32-w-1,y+9+yy,2*w+2,1);R(yy<9?'#7fdc78':'#4fb65a',x+32-w,y+9+yy,2*w,1)}
 R('#3a8f48',x+1,y+44,62,4);R('#7fdc78',x+14,y+15,12,2);R('#ffd54f',x+40,y+17,2,2);R('#ff6b81',x+46,y+23,2,2);R('#fff',x+22,y+12,2,2);
 R('#222',x+49,y+3,7,9);R('#8a8a8a',x+50,y+4,5,8);RA('#fff',x+50,y-2-Math.floor(time*3)%3,3,3,.6);
 disc(x+24,y+40,9,'#5b3a1a');disc(x+24,y+40,8,'#2f9e57');R('#1f7a42',x+24,y+33,1,15);R('#ffd54f',x+27,y+41,2,2);
 disc(x+46,y+36,5,'#5b3a1a');disc(x+46,y+36,4,'#ffe8a0');R('#5b3a1a',x+46,y+32,1,9);R('#5b3a1a',x+42,y+36,9,1)},
rohan(x,y){for(let j=0;j<28;j++){const w=40+Math.round(j*.85),L=Math.round(x+32-w/2);R('#222',L-1,y+2+j,w+2,1);R(j%4?'#d9b34f':'#b8902e',L,y+2+j,w,1)}
 R('#5b3a1a',x+27,y-2,2,3);R('#5b3a1a',x+35,y-2,2,3);R('#5b3a1a',x+29,y+1,6,2);
 R('#222',x+4,y+30,56,18);R('#8a5a2b',x+5,y+31,54,16);for(let i=0;i<9;i++)R('#6b4423',x+8+i*6,y+31,1,16);
 disc(x+9,y+39,4,'#222');disc(x+9,y+39,3,'#c0392b');disc(x+9,y+39,1,'#ffd54f');
 R('#3f8f4a',x+46,y+32,8,12);R('#fff',x+48,y+36,4,3);R('#222',x+46,y+44,8,1);
 R('#222',x+17,y+33,14,15);R('#5b3a1a',x+18,y+34,12,14);R('#3a2410',x+24,y+34,1,14);R('#ffd54f',x+22,y+41,2,2);R('#ffd54f',x+26,y+41,2,2)},
rivendell(x,y){disc(x+16,y+20,13,'#222');disc(x+16,y+20,12,'#4fa98e');disc(x+13,y+16,5,'#7ed0b5');
 disc(x+44,y+14,15,'#222');disc(x+44,y+14,14,'#4fa98e');disc(x+40,y+9,6,'#7ed0b5');R('#ffd54f',x+43,y-4,2,6);
 R('#222',x+4,y+22,56,26);R('#efe6cf',x+5,y+23,54,24);R('#d6c9a8',x+5,y+43,54,4);
 [6,52].forEach(px=>{R('#222',x+px,y+22,5,26);R('#fff7e6',x+px+1,y+23,3,25)});
 arch(x+42,y+30,8,13,'#222');arch(x+42,y+31,6,12,'#8ecae6');arch(x+10,y+34,0+8,0+10,'#222');
 arch(x+24,y+32,14,16,'#c9a84a');arch(x+24,y+33,12,15,'#5b3a1a');R('#ffd54f',x+27,y+42,2,2);
 R('#f0a24a',x+6,y+14,2,2);R('#d9742e',x+52,y+8,2,2);R('#f0a24a',x+34,y+20,2,2)},
loth(x,y){[[22,14,13],[44,14,14],[33,9,14]].forEach(([a,b,r])=>disc(x+a,y+b,r+1,'#8a5f10'));[[22,14,13],[44,14,14],[33,9,14]].forEach(([a,b,r])=>disc(x+a,y+b,r,'#e0a82a'));
 disc(x+28,y+6,6,'#ffd75e');disc(x+48,y+10,4,'#ffd75e');disc(x+14,y+12,4,'#ffd75e');
 R('#222',x+13,y+20,24,28);R('#b8a58a',x+14,y+21,22,27);R('#8f7d62',x+28,y+21,8,27);for(let j=0;j<5;j++)R('#8f7d62',x+16,y+24+j*5,5,1);
 R('#222',x+44,y+26,12,22);R('#b8a58a',x+45,y+27,10,21);R('#8f7d62',x+51,y+27,4,21);
 arch(x+24,y+32,12,16,'#3b2410');arch(x+24,y+35,6,12,'#ffe27a');
 [8,58,38].forEach((px,i)=>{R('#fff3a8',x+px,y+24+i*3,2,3);RA('#fff3a8',x+px-2,y+22+i*3,6,7,.25+.15*Math.sin(time*3+i))});
 R('#d8c9a8',x+36,y+32,8,2);R('#d8c9a8',x+38,y+40,8,2)},
moria(x,y){for(let j=0;j<48;j++){const w=36+Math.round(j*.6),L=Math.round(x+32-w/2);R('#222',L-1,y+j,w+2,1);R(j%7?'#6e6e7a':'#85859a',L,y+j,w,1)}
 R('#5a5a68',x+40,y+6,20,42);R('#85859a',x+24,y+2,5,2);R('#85859a',x+36,y+6,6,2);
 R('#4a4a56',x+12,y+28,4,20);R('#4a4a56',x+32,y+28,4,20);arch(x+24,y+28,20,20,'#222');arch(x+24,y+30,14,18,'#0b0b10');RA('#ff7a00',x+19,y+40,10,8,.5+.2*Math.sin(time*5));R('#ffb84d',x+22,y+44,4,4);
 for(let i=0;i<7;i++)R((i+Math.floor(time*3))%3?'#9ad7ff':'#fff',x+13+i*3,y+24,2,2);
 R('#222',x+41,y+41,12,4);R('#555566',x+42,y+42,10,2);R('#555566',x+45,y+45,4,3);R('#222',x+54,y+40,7,8);R('#555566',x+55,y+41,5,7);RA('#ff7a00',x+55,y+36-Math.floor(time*6)%2,5,4,.9)},
gondor(x,y){R('#222',x+2,y+28,60,20);R('#f4f4f8',x+3,y+29,58,18);R('#c8ccd8',x+3,y+43,58,4);for(let i=0;i<15;i++)R('#f4f4f8',x+3+i*4,y+26,2,3);
 R('#222',x+10,y+16,44,13);R('#f4f4f8',x+11,y+17,42,12);R('#c8ccd8',x+11,y+25,42,3);
 R('#222',x+26,y+2,12,15);R('#f4f4f8',x+27,y+3,10,14);R('#5f7fa8',x+30,y+7,2,6);
 for(let j=0;j<10;j++){const w=2+j,L=Math.round(x+32-w/2);R('#222',L-1,y-8+j,w+2,1);R('#5f7fa8',L,y-8+j,w,1)}
 R('#c8ccd8',x+32,y-16,1,8);R('#111',x+33,y-15,8,6);R('#fff',x+36,y-14,2,4);R('#fff',x+35,y-12,4,1);
 R('#5f7fa8',x+40,y+34,5,9);R('#5f7fa8',x+50,y+34,5,9);R('#5f7fa8',x+16,y+19,4,6);R('#5f7fa8',x+44,y+19,4,6);
 arch(x+24,y+32,14,16,'#c8ccd8');arch(x+24,y+33,12,15,'#5b3a1a');R('#c8ccd8',x+24,y+34,1,14);R('#ffd54f',x+27,y+42,2,2)},
mordor(x,y){const pu=Math.sin(time*2.2);RA('#ff3b00',x-2,y+38,68,12,.22+.1*Math.sin(time*2));
 [[0,34,12,14],[52,32,12,16]].forEach(([a,b,w,h])=>{R('#0a0708',x+a,y+b,w,h);R('#2a2226',x+a+1,y+b+1,w-2,h-2)});
 [8,34].forEach(sd=>{R('#0a0708',x+sd-1,y-10,8,58);R('#2a2226',x+sd,y-9,6,57);R('#4a3a40',x+sd,y-9,1,57);R('#0a0708',x+sd+2,y-17,2,8)});
 for(let j=-30;j<48;j++){const w=10+Math.round((j+30)*.31),L=Math.round(x+24-w/2);R('#0a0708',L-1,y+j,w+2,1);R(j%9?'#2a2226':'#3a2f33',L,y+j,w,1);R('#4a3a40',L,y+j,2,1)}
 R('#0a0708',x+13,y-42,3,14);R('#0a0708',x+32,y-42,3,14);R('#0a0708',x+22,y-47,4,19);
 RA('#ff6a00',x+6,y-46,36,26,.1+.1*pu);R('#ff5a00',x+16,y-37,16,8);R('#ffb300',x+18,y-36,12,6);R('#000',x+23-(pu>0?1:0),y-38,2+(pu>0?2:0),10);
 R('#ff9a1f',x+22,y-12,2,5);R('#ff9a1f',x+26,y-2,2,5);R('#ff9a1f',x+21,y+8,2,4);R('#ff9a1f',x+27,y+16,2,4);
 arch(x+24,y+30,15,18,'#0b0b10');RA('#ff3b2f',x+19,y+36,10,12,.3+.2*pu);R('#ff6a00',x+23,y+42,2,6)},
erebor(x,y){for(let j=0;j<48;j++){const w=20+Math.round(j*.9),L=Math.round(x+32-w/2);R('#222',L-1,y+j,w+2,1);R(j<7?'#f4f4f8':(j%6?'#8a5a3a':'#a8704a'),L,y+j,w,1)}
 R('#6b432c',x+40,y+10,16,38);R('#6b432c',x+4,y+30,12,18);
 R('#5a3a28',x+13,y+26,3,22);R('#5a3a28',x+32,y+26,3,22);
 arch(x+24,y+26,20,22,'#222');arch(x+24,y+28,16,20,'#c9921a');arch(x+24,y+31,10,17,'#ffe27a');RA('#fff',x+22,y+34,4,10,.35+.25*Math.sin(time*4));
 R('#ffd54f',x+38,y+42,12,5);R('#ffb300',x+42,y+39,7,4);R('#fff3a8',x+40+Math.floor(time*3)%8,y+41,1,1);R('#ffd54f',x+52,y+44,6,3)},
island(x,y){disc(x+24,y+6,8,'#222');R('#222',x+10,y+20,28,28);R('#f8f8fc',x+11,y+21,26,27);R('#d6d9e4',x+11,y+43,26,4);
 R('#222',x+17,y+5,14,17);R('#f8f8fc',x+18,y+6,12,17);disc(x+24,y+5,7,'#ffd54f');disc(x+22,y+3,3,'#fff3a8');R('#fff',x+24,y-8,2,8);RA('#bfe9ff',x+19,y-12,12,12,.2+.15*Math.sin(time*3));
 [[19,24],[28,24]].forEach(([a,b])=>{arch(x+a+2,y+b,5,9,'#6fb8d8')});
 arch(x+24,y+32,14,16,'#c8ccd8');arch(x+24,y+33,12,15,'#6fb8d8');R('#fff',x+24,y+34,1,14);
 R('#6b4423',x+46,y+24,4,24);disc(x+48,y+20,10,'#8a5f10');disc(x+48,y+20,9,'#e0a82a');disc(x+45,y+16,4,'#ffd75e');
 R('#6b4423',x+4,y+34,3,14);disc(x+5,y+31,6,'#e0a82a')}
};
function lotrBoat(bx,by){R('#222',bx,by+9,34,2);R('#f4f4f8',bx+1,by+10,32,4);R('#c8ccd8',bx+3,by+14,28,2);R('#222',bx+3,by+16,28,1);
 R('#f4f4f8',bx+33,by+5,3,8);R('#f4f4f8',bx+31,by+2,4,4);R('#ffd54f',bx+35,by+3,2,1);R('#222',bx+31,by+1,1,3);
 R('#c8ccd8',bx+21,by-8,2,17);R('#e8f0ff',bx+23,by-7,9,12);R('#c8d8f0',bx+23,by+2,9,3);R('#fff',bx+26,by-3,3,3);R('#222',bx+23,by-8,9,1);
 R('#bfe9ff',bx+19,by-8,2,3);RA('#bfe9ff',bx+16,by-11,8,9,.25+.12*Math.sin(time*3))}
function lotrEaglePerched(x,y){R('#222',x+3,y+3,10,13);R('#6b4a2a',x+4,y+5,8,10);R('#3b2a1a',x+4,y+11,8,4);R('#f4f4f8',x+4,y,8,6);R('#222',x+3,y+1,1,4);R('#ffb300',x+11,y+2,3,2);R('#111',x+9,y+2,1,1);R('#8a6a42',x+5,y+7,2,6)}
function lotrEagleFly(cx,cy){const A=Math.sin(time*10)*6;for(let i=0;i<16;i++){const dy=Math.round(-A*i/16*1.2+i*.15);[-1,1].forEach(sg=>{const x=sg<0?cx-5-i:cx+4+i;R('#222',x,cy-4+dy,1,1);R(i>12?'#8a6a42':'#6b4a2a',x,cy-3+dy,1,5-Math.floor(i/6))})}
 R('#222',cx-5,cy-6,10,14);R('#6b4a2a',cx-4,cy-5,8,12);R('#f4f4f8',cx-3,cy-9,6,5);R('#ffb300',cx-1,cy-5,2,2);R('#3b2a1a',cx-3,cy+8,6,5)}

function lotrIntro(c,w,h){const o=ctx;ctx=c;
 const gy=Math.round(h*.72),pu=Math.sin(time*2.2),k=Math.max(1,Math.min(Math.round(h/340),Math.floor((gy-8)/260)));
 for(let y=0;y<gy;y+=6){const t=y/gy;R(`rgb(${Math.round(12+t*125)},${Math.round(6+t*26)},${Math.round(42-t*22)})`,0,y,w,6)}
 for(let i=0;i<Math.round(w*h/2400);i++){if((i*7+Math.floor(time*2))%6===0)continue;const x=Math.floor(hash(i,1)*w),y=Math.floor(hash(i,2)*gy*.7);R(i%9?'#fff':'#ffd54f',x,y,i%9?1:2,i%9?1:2)}
 for(let x=0;x<w;x+=4){const hh=Math.round((46+Math.sin(x*.05/k)*18+Math.sin(x*.13/k)*9)*k);R('#1b1034',x,gy-hh,4,hh)}
 ctx.save();ctx.translate(Math.round(w/2),gy);ctx.scale(k,k);
 for(let j=1;j<=4;j++){ctx.globalAlpha=.06+.02*pu;ellipseFill(0,-150,30+j*22,40+j*26,'#ff6a00')}ctx.globalAlpha=1;
 for(let y=-160;y<0;y+=2){const hw=Math.round(8+(y+160)*.115);R('#0a0612',-hw,y,2*hw,2);R('#2a1c40',-hw,y,2,2)}
 R('#0a0612',-17,-176,6,26);R('#0a0612',11,-176,6,26);R('#0a0612',-2,-190,4,38);
 [[-5,-120],[3,-96],[-3,-70],[5,-44]].forEach(([a,b])=>R('#ff9a1f',a,b,2,4));
 R('#ff5a00',-11,-166,22,8);R('#ffd54f',-8,-165,16,6);R('#000',-1+(pu>0?-1:0),-167,2+(pu>0?2:0),10);
 for(let a=0;a<6.28;a+=.25)R('#ffd54f',Math.round(Math.cos(a)*13),Math.round(-232+Math.sin(a)*11),2,2);
 for(let a=0;a<6.28;a+=.4){const x=Math.round(Math.cos(a+time)*19),y=Math.round(-232+Math.sin(a+time)*16);RA('#ff9a1f',x,y,1,1,.5+.5*pu)}
 RA('#ffd54f',-14,-244,28,24,.05+.04*pu);
 ctx.restore();
 R('#0a120d',0,gy,w,h-gy);
 for(let x=0;x<w;x+=12*k){const hh=(14+Math.floor(hash(x,3)*12))*k;for(let j=0;j<hh;j+=2){const ww=(2+j/k)*k;R('#0a120d',x+6*k-ww/2,gy-hh+j,ww,2)}}
 ctx=o}

THEMES.lotr={
 id:'lotr',name:'Middle-earth',sub:'inspired by The Lord of the Rings',seed:11,
 css:{'--ac':'#c0392b','--scroll-bg':'#f4e7c3','--scroll-fg':'#3b2410','--scroll-ac':'#a0281c','--scroll-bd':'#5b3a1a','--t-color':'#ffd54f','--t-shadow':'#3b0d0d','--t-glow':'#ff9a1f','--p-bg':'#e8d4a0','--p-fg':'#3b2410','--p-bd':'#5b3a1a','--p-ac':'#8a1f14'},
 title:['THE JOURNEY','BEGINS'],
 slots:[{id:'personal',kind:'shire'},{id:'experience',kind:'rohan'},{id:'education',kind:'rivendell'},{id:'soft',kind:'loth'},{id:'hard',kind:'moria'},{id:'languages',kind:'gondor'},{id:'dark',kind:'mordor'},{id:'repos',kind:'erebor'}],
 island:{id:'writing',kind:'island'},contactKind:'havens',
 regions:{shire:'The Shire',rohan:'Rohan',rivendell:'Rivendell',loth:'Lothlórien',moria:'Moria',gondor:'Gondor',mordor:'Mordor',erebor:'Erebor',island:'Tol Eressëa',havens:'The Grey Havens'},
 hint:'A hidden island awaits those who find the eagle',
 water:{base:'#3f93c9',hi:'#b8e2f5'},pier:{a:'#d8d2c0',b:'#a9a28c',c:'#8f8a78'},
 bio:{
  shire:{g:['#6fd16a','#66c862'],d:'#9be88f',road:['#d6b98a','#a8895c','#c2a374'],tree:'round',t:['#3fa656','#74d17f','#1f5a30','#2f8a45'],f:['#fff','#ffd54f','#ff6b81'],b:['#1f5a30','#3fa656','#74d17f']},
  rohan:{g:['#cdc66a','#c3bd62'],d:'#e6e08a',open:.7,road:['#dcc88f','#a8925a','#c8b47a'],tree:'pine',t:['#8a9a3a','#b0c04a','#4a5a1f','#6a7a2a'],f:['#fff','#fff7b0','#fff'],b:['#4a5a1f','#8a9a3a','#c0cc6a']},
  rivendell:{g:['#5fb59a','#58ac92'],d:'#e8a85a',road:['#d8cfc0','#9d9588','#c4baa8'],tree:'round',t:['#d9742e','#f0a24a','#7a3a15','#b85a1f'],f:['#f0a24a','#d9742e','#ffd54f'],b:['#7a3a15','#d9742e','#f0a24a']},
  loth:{g:['#c9b04a','#bfa642'],d:'#ffe27a',road:['#ecdfb0','#b4a56a','#d8c98c'],tree:'round',t:['#e0a82a','#ffd75e','#8a5f10','#c08a18'],f:['#fff3a8','#ffd75e','#fff3a8'],b:['#8a5f10','#e0a82a','#ffe27a']},
  moria:{g:['#6b6b78','#62626f'],d:'#85859a',road:['#4c4c58','#2a2a33','#3d3d48'],tree:'rock',t:[],f:['#7ac8ff','#bde6ff','#7ac8ff'],b:['#2a2a33','#6e6e7a','#9a9aa8']},
  gondor:{g:['#9fd6b0','#96cca8'],d:'#c8eed4',road:['#f0f0f4','#b4b8c8','#dcdce6'],tree:'pine',t:['#3d8f66','#63c496','#1a4a33','#2a6a4a'],f:['#fff','#e0e8ff','#fff'],b:['#1a4a33','#3d8f66','#7cd0a0']},
  mordor:{g:['#3a2f33','#342a2e'],d:'#5a4a50',road:['#2a2226','#120c0e','#3d3236'],tree:'dead',t:[],f:['#ff6a00','#ffb300','#ff6a00'],b:['#120c0c','#3a2a2a','#5a3a3a']},
  erebor:{g:['#8a5a4a','#80523f'],d:'#b0786a',road:['#6e5a4a','#3a2e24','#5a4838'],tree:'rock',t:[],f:['#ffd54f','#fff3a8','#ffd54f'],b:['#4a2f20','#8a5a3a','#b58a5a']},
  island:{g:['#8fdc9a','#86d391'],d:'#c8f0d0',road:['#e8e0c8','#a9a28c','#d8d0b8'],tree:'round',t:['#4cae6a','#8ae0a0','#1f6a3a','#3a8a52'],f:['#fff','#fff3a8','#bfe9ff'],b:['#1f6a3a','#4cae6a','#8ae0a0']}},
 rooms:{shire:{wall:'#e8d0a0',fl:['#a9763f','#9a6a38'],ban:'#4fb65a'},rohan:{wall:'#d9b878',fl:['#8a5a2b','#7d5428'],ban:'#3f8f4a'},rivendell:{wall:'#efe6cf',fl:['#d8c9a8','#cbbd9a'],ban:'#4fa98e'},loth:{wall:'#f0dc9a',fl:['#c9a45a','#bd984f'],ban:'#e0a82a'},moria:{wall:'#6e6e7a',fl:['#4c4c58','#444450'],ban:'#9a3a2a'},gondor:{wall:'#f2f2f6',fl:['#c8ccd8','#bcc0cd'],ban:'#2a3f6a'},island:{wall:'#f4f0e0',fl:['#e8e0c8','#ddd4b8'],ban:'#6fb8d8'},mordor:{wall:'#2f2629',fl:['#1c1618','#171214'],ban:'#c0392b'},erebor:{wall:'#8a5a3a',fl:['#5a3a28','#503222'],ban:'#d9a82a'},havens:{wall:'#dfe8f0',fl:['#b9a98a','#ad9d7e'],ban:'#2a6f9a'}},
 draw:LOTR_DRAW,
 boat:lotrBoat,
 mount:{name:'eagle',perched:lotrEaglePerched,fly:lotrEagleFly,rider:[-8,-16],riderFirst:false,back:'🦅 Fly back'},
 intro:lotrIntro,
 preview(c,w,h){previewScene(c,w,h,this,'mordor',[[12,6,42],[120,28,22],1],['#0a120d','#2a1c40','#1b1034'])}
};

/* Sauron – εμφανίζεται όταν πλησιάζεις τη Μόρντορ */
THEMES.lotr.villain={tint:'#a01400',draw(cx,cy,v){
 const A=(c,x,y,w,h,a=1)=>RA(c,Math.round(x),Math.round(y),w,h,a*v),p=.5+.5*Math.sin(time*5);
 A('#ff3a00',cx-44,cy-56,88,90,.16+.1*p);
 for(let i=0;i<12;i++){const t=(time*.8+i/12)%1;A('#ff9a1f',cx-34+i*6+Math.sin(t*9+i)*3,cy+26-t*70,2,3,1-t)}
 A('#0a0a0e',cx-13,cy+2,26,30);A('#14141a',cx-16,cy-16,32,20);A('#2a2a36',cx-16,cy-16,32,3);A('#3a3a48',cx-3,cy-12,6,14);
 A('#1c1c24',cx-24,cy-20,10,7);A('#1c1c24',cx+14,cy-20,10,7);
 [-23,-19,15,19].forEach((a,i)=>A('#2a2a36',cx+a,cy-27+(i%2)*3,2,8));
 A('#14141a',cx-8,cy-33,16,17);A('#2a2a36',cx-8,cy-33,16,2);
 [[-9,-42,9],[-4,-47,14],[1,-47,14],[6,-42,9]].forEach(([a,b,h])=>A('#1c1c24',cx+a,cy+b,2,h));
 A('#ff6a00',cx-6,cy-26,5,2);A('#ff6a00',cx+1,cy-26,5,2);A('#ffe27a',cx-5,cy-26,2,1);A('#ffe27a',cx+2,cy-26,2,1);A('#ff3a00',cx-8,cy-27,16,4,.25*p);
 A('#14141a',cx+16,cy-12,5,18);A('#14141a',cx-21,cy-12,5,16);
 A('#3a3a44',cx+21,cy-38,2,56);A('#1c1c24',cx+17,cy-45,10,10);A('#ff3a00',cx+17,cy-45,10,2,.8);A('#ff3a00',cx+19,cy-49,2,4,.8);A('#ff3a00',cx+24,cy-47,3,2,.8)}};

THEMES.lotr.sign=[
"You shall not pass...\nwithout a warm welcome!\n— George",
"One does not simply walk\ninto Realms of George...\nbut you did. Welcome!",
"My precious... visitor!\nWelcome to my realm.\n— George",
"Even the smallest hobbit\nis welcome here.\n— George",
"Fly, you fools?\nNo, stay and explore!\n— George",
"Speak, friend, and enter.\nYou're already in. Welcome!\n— George"];
/* Nazgûl – περνάει πετώντας κάθε τόσο */
THEMES.lotr.ambient={kind:'fly',every:[22,40],draw(cx,cy,d,t){
 const A=Math.sin(t*6)*6;
 for(let i=0;i<22;i++)[-1,1].forEach(s=>{const x=cx+s*(4+i),top=cy-3+Math.round(i*.22-A*i/22*1.5),h=Math.max(1,Math.round(9-i*.38));R(i>17?'#0a0a0e':'#1c1c26',x,top,1,h);if(i%6===5)R('#0a0a0e',x,top+h,1,3)});
 R('#14141a',cx-6,cy-4,12,9);R('#14141a',cx+d*6,cy-9,4,8);R('#1c1c26',cx+d*8,cy-11,7,4);R('#7a6a50',cx+d*14,cy-9,3,2);R('#7fff9a',cx+d*11,cy-10,1,1);
 R('#14141a',cx-d*13,cy+1,9,2);R('#14141a',cx-d*18,cy+2,6,1);
 R('#050508',cx-2,cy-14,6,11);R('#050508',cx-1,cy-17,4,4);R('#7fff9a',cx+d*1,cy-15,1,1);R('#050508',cx-d*8,cy-12,7,3);R('#050508',cx-d*12,cy-10,5,2)}};
