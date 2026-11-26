/* ===== Μηχανή παιχνιδιού: full-screen responsive κόσμος, θέματα, δωμάτια, μενού, χιόνι ===== */
const $=id=>document.getElementById(id);
const cv=$('c'),cx=cv.getContext('2d'),snC=$('snow'),snX=snC.getContext('2d'),roomC=$('room'),rX=roomC.getContext('2d'),icC=$('ic'),icX=icC.getContext('2d');
const sc=$('scroll'),panelEl=$('panel'),menuEl=$('menu'),signEl=$('sign');
let TH=null,WORLD=null,VIEW=null,LAND=null,PATH=[],PATHLEN=0,WDASH=[],mode='theme',pending=false;
const P={x:0,y:0,d:'down',mv:false,onE:false,cool:0};
const KEYS={up:0,down:0,left:0,right:0};
const WALK=new Set(['r','d','B','E']);
const ICON={personal:'👤',experience:'💼',education:'🎓',soft:'🤝',hard:'🛠',languages:'🗣',ai:'🤖',repos:'🐙',writing:'✍',contact:'✉'};
const LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};

/* ---------- χιόνι ---------- */
const SN={mode:LS('cvvillage.snow')||'auto',on:false,fl:[]};
function snowActive(){
 if(SN.mode==='on')return true;if(SN.mode==='off')return false;
 const d=new Date(),v=(d.getMonth()+1)*100+d.getDate(),a=SNOW.from[0]*100+SNOW.from[1],b=SNOW.to[0]*100+SNOW.to[1];
 return a<=b?(v>=a&&v<=b):(v>=a||v<=b)}
function snowInit(){const W=VIEW.W*T,H=VIEW.H*T,n=Math.round(VIEW.W*VIEW.H/8);
 SN.fl=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,v:14+Math.random()*24,s:Math.random()<.22?2:1,p:Math.random()*6}))}
function snowStep(dt){
 const W=snC.width,H=snC.height;snX.clearRect(0,0,W,H);const ud=UDon();if(!SN.on&&!ud)return;
 snX.fillStyle=ud?'rgba(255,170,90,.85)':'rgba(255,255,255,.92)';
 for(const f of SN.fl){f.y+=(ud?-.6:1)*f.v*dt;f.x+=(Math.sin(time*.9+f.p)*9+(ud?0:4))*dt;if(f.y>H){f.y=-3;f.x=Math.random()*W}if(f.y<-4){f.y=H+2;f.x=Math.random()*W}if(f.x>W)f.x=0;snX.fillRect(Math.round(f.x),Math.round(f.y),f.s,f.s)}}
function snowLabel(){return SN.mode==='auto'?'Auto ('+(snowActive()?'snowing':'off-season')+')':SN.mode==='on'?'On':'Off'}
function snowCycle(){SN.mode={auto:'on',on:'off',off:'auto'}[SN.mode];LS('cvvillage.snow',SN.mode);SN.on=snowActive();if(WORLD)buildStatic();buildMenu()}

const UDon=()=>!!(TH&&TH.upside&&LS('cvvillage.ud')==='1');
let VIL=0,DT=0;
function villainTarget(){const d=WORLD&&WORLD.houses.find(h=>h.id==='dark');if(!d||!TH.villain||mode!=='walk')return 0;
 const dist=Math.hypot(P.x+8-(d.x*T+32),P.y+8-(d.y*T+24));return Math.max(0,Math.min(1,(7*T-dist)/(4*T)))}
/* ---------- θέμα / CSS ---------- */
function applyCss(){Object.entries(TH.css).forEach(([k,v])=>document.documentElement.style.setProperty(k,v))}
const bioAt=(c,r)=>TH.bio[WORLD.bio[r][c]]||TH.bio[Object.keys(TH.bio)[0]];
const setMode=m=>{mode=m;document.body.dataset.mode=m};

/* ---------- κόσμος ---------- */
function fit(){
 const W=VIEW.W*T,H=VIEW.H*T;
 [cv,snC,roomC,icC].forEach(c=>{if(c.width!==W)c.width=W;if(c.height!==H)c.height=H});
 cx.imageSmoothingEnabled=false;rX.imageSmoothingEnabled=false;icX.imageSmoothingEnabled=false}
function bez(t){const[a,b,c]=WORLD.fly,u=1-t;return[u*u*a[0]+2*u*t*b[0]+t*t*c[0],u*u*a[1]+2*u*t*b[1]+t*t*c[1]]}
function rebuild(resetPlayer){
 VIEW=calcView(innerWidth,innerHeight);fit();
 WORLD=makeWorld(VIEW.W,VIEW.H,VIEW.land,TH);
 const bad=worldReachable(WORLD);if(bad.length)console.warn('unreachable',bad);
 /* διαδρομή πτήσης */
 PATH=[];let L=0,prev=bez(0);for(let i=0;i<=60;i++){const p=bez(i/60);L+=Math.hypot(p[0]-prev[0],p[1]-prev[1]);prev=p}
 PATHLEN=L;const n=Math.max(6,Math.round(L/9));for(let i=0;i<=n;i++)PATH.push(bez(i/n));
 /* κύματα */
 WDASH=[];for(let r=WORLD.SEA0;r<WORLD.H;r++)for(let c=0;c<WORLD.W;c++){const k=WORLD.g[r][c];if(k==='w'||k==='B')WDASH.push({x:c*T+hash(c,r)*9,y:r*T+2+hash(r,c)*12,w:3+Math.round(hash(c+3,r)*5),p:hash(c,r+9)*6})}
 VIL=0;ambReset();SN.on=snowActive();snowInit();buildStatic();buildMenu();
 if(resetPlayer!==false)placePlayerStart()}
function placePlayerStart(){P.x=WORLD.mainC*T+8;P.y=WORLD.start[1]*T;P.d='down';P.onE=false;P.cool=0}

function drawTile(k,c,r){
 const X=c*T,Y=r*T,b=bioAt(c,r),g=WORLD.g;
 if(k==='w'||k==='B')return;
 if(k==='d'){const p=TH.pier;R(p.a,X,Y,T,T);for(let j=0;j<T;j+=4)R(p.b,X,Y+j,T,1);
  if(!'dB'.includes(g[r][c-1]||''))R(p.c,X,Y,2,T);if(!'dB'.includes(g[r][c+1]||''))R(p.c,X+T-2,Y,2,T);return}
 if(k==='r'||k==='E'){const rd=b.road;R(rd[0],X,Y,T,T);
  const nb=(dx,dy)=>{const q=(g[r+dy]||[])[c+dx];return q==='r'||q==='E'||q==='d'||q==='D'||q==='B'};
  if(!nb(0,-1))R(rd[1],X,Y,T,2);if(!nb(0,1))R(rd[1],X,Y+T-2,T,2);if(!nb(-1,0))R(rd[1],X,Y,2,T);if(!nb(1,0))R(rd[1],X+T-2,Y,2,T);
  for(let i=0;i<4;i++)R(rd[2],X+3+Math.floor(hash(c*5+i,r)*10),Y+3+Math.floor(hash(r*3+i,c)*10),2,1);return}
 /* έδαφος */
 const gg=b.g;R(gg[hash(c,r)<.5?0:1],X,Y,T,T);
 for(let i=0;i<3;i++)R(b.d,X+Math.floor(hash(c*3+i,r)*13),Y+Math.floor(hash(r*7+i,c)*12),1,2);
 if(k==='i'){const wn=(dx,dy)=>{const q=(g[r+dy]||[])[c+dx];return q==='w'||q==='B'||q==='d'};
  const s='#ecdfae';if(wn(0,-1))R(s,X,Y,T,2);if(wn(0,1))R(s,X,Y+T-2,T,2);if(wn(-1,0))R(s,X,Y,2,T);if(wn(1,0))R(s,X+T-2,Y,2,T)}
 if(k==='f'){const f=b.f;for(let i=0;i<3;i++){const fx=X+2+Math.floor(hash(c+i*9,r)*11),fy=Y+2+Math.floor(hash(r+i*5,c)*11);R(f[i%f.length],fx,fy,2,2);R('#ffd54f',fx,fy,1,1)}}
 else if(k==='b')drawBush(X,Y,b);
 else if(k==='T')drawTree(X,Y,b)}
function buildStatic(){
 const w=WORLD,c=document.createElement('canvas');c.width=w.W*T;c.height=w.H*T;
 const x=c.getContext('2d');x.imageSmoothingEnabled=false;const o=ctx;ctx=x;
 for(let r=0;r<w.H;r++)for(let q=0;q<w.W;q++)drawTile(w.g[r][q],q,r);
 if(SN.on)for(let r=0;r<w.H;r++)for(let q=0;q<w.W;q++){const k=w.g[r][q];
  if('Tbgfi'.includes(k))snowDress(q*T,r*T,k,bioAt(q,r));
  else if(k==='r'||k==='E'){for(let i=0;i<3;i++)R('#fff',q*T+Math.floor(hash(q+i,r)*13),r*T+Math.floor(hash(r+i,q)*13),2,1)}}
 ctx=o;LAND=c}

/* ---------- σχεδίαση κόσμου ---------- */
function drawWater(){const w=WORLD;R(TH.water.base,0,w.SEA0*T,w.W*T,w.seaRows*T);
 ctx.globalAlpha=.55;for(const d of WDASH)R(TH.water.hi,Math.round(d.x+Math.sin(time*1.2+d.p)*3),d.y,d.w,1);ctx.globalAlpha=1}
function lamp(x,y){R('#222',x,y,2,9);R('#ffd54f',x-1,y-3,4,4);RA('#ffe27a',x-6,y-8,14,14,.14+.08*Math.sin(time*3+x))}
let boatX=0,sail=null,fl=null;
function drawWorld(){
 const w=WORLD,m=TH.mount;ctx=cx;
 drawWater();cx.drawImage(LAND,0,0);
 /* διακεκομμένη φωτεινή διαδρομή προς το νησί */
 const gl=TH.css['--t-glow'];
 PATH.forEach((p,i)=>{const a=.3+.4*Math.sin(time*3-i*.55);RA(gl,Math.round(p[0])-2,Math.round(p[1])-2,5,5,.12*a+.04);RA('#fff',Math.round(p[0])-1,Math.round(p[1])-1,2,2,a*.9);R(gl,Math.round(p[0]),Math.round(p[1]),1,1)});
 /* επιγραφή */
 const sX=w.sign[0]*T,sY=w.sign[1]*T;R('#222',sX+6,sY+8,4,8);R('#6a4a2a',sX+7,sY+9,2,7);R('#222',sX,sY,16,10);R('#0b0f14',sX+1,sY+1,14,8);R('#3ddc84',sX+3,sY+3,6,1);R('#3ddc84',sX+3,sY+5,9,1);if(Math.floor(time*2)%2)R('#3ddc84',sX+3,sY+7,3,1);
 /* σπίτια */
 w.houses.forEach(h=>TH.draw[h.kind](h.x*T,h.y*T));TH.draw[w.island.kind](w.island.x*T,w.island.y*T);
 /* αποβάθρα + πλοίο */
 lamp(w.mainC*T-3,(w.SEA0+1)*T);lamp((w.mainC+2)*T+1,(w.SEA0+1)*T);
 const bob=Math.round(Math.sin(time*1.6)*1.2),bx0=w.boat[0]*T-1,by=w.boat[1]*T-4+bob;
 const bx=mode==='sail'||(mode==='panel'&&sail&&sail.out)?sail.x:bx0;
 TH.boat(Math.round(bx),by);
 /* όχημα πτήσης */
 const E=w.eagle,ex=E[0]*T,ey=E[1]*T;
 if(!(mode==='fly'||(mode==='panel'&&fl)))m.perched(ex,ey);
 /* παίκτης */
 if(mode==='sail'||(mode==='panel'&&sail&&sail.out))player(Math.round(bx+10),by-6,'left',0);
 else if(mode==='fly'||(mode==='panel'&&fl)){const t=fl.t,[fx,fy]=bez(Math.max(0,Math.min(1,t))),bo=Math.round(Math.sin(time*5)*1.5);
  if(m.riderFirst)player(Math.round(fx+m.rider[0]),Math.round(fy+m.rider[1]+bo),'down',0);
  m.fly(Math.round(fx),Math.round(fy+bo));
  if(!m.riderFirst)player(Math.round(fx+m.rider[0]),Math.round(fy+m.rider[1]+bo),'down',0)}
 else{player(Math.round(P.x),Math.round(P.y),P.d,P.mv?time:0);
  const dh=doorAt();if(dh&&mode==='walk'){const u=Math.round(Math.sin(time*6)*1.5),X=Math.round(P.x)+3,Y=Math.round(P.y)-12+u;R('#222',X,Y,10,9);R('#fff',X+1,Y+1,8,7);R('#c0392b',X+4,Y+2,2,1);R('#c0392b',X+3,Y+3,4,1);R('#c0392b',X+2,Y+4,6,1);R('#222',X+4,Y+9,2,2)}}
 ambDraw();
 if(UDon()){ctx.globalCompositeOperation='multiply';R('#6a78b8',0,0,w.W*T,w.H*T);ctx.globalCompositeOperation='source-over';
  RA('#b01020',0,0,w.W*T,w.H*T,.1+.04*Math.sin(time*2));const ph=time*1.3;if(Math.floor(ph)%7===0&&ph%1<.14)RA('#ff2030',0,0,w.W*T,w.H*T,.22)}
 VIL+=(villainTarget()-VIL)*Math.min(1,DT*3);
 if(VIL>.02&&TH.villain){const d=w.houses.find(h=>h.id==='dark');
  RA(TH.villain.tint,0,0,w.W*T,w.H*T,.3*VIL*(.85+.15*Math.sin(time*6)));
  TH.villain.draw(Math.round(d.x*T+32),Math.round(d.y*T+20),VIL)}
}

/* ---------- κίνηση ---------- */
function canStand(x,y){const g=WORLD.g;for(const[ax,ay]of[[5,12],[10,12],[5,15],[10,15]]){const c=Math.floor((x+ax)/T),r=Math.floor((y+ay)/T);if(r<0||c<0||r>=WORLD.H||c>=WORLD.W||!WALK.has(g[r][c]))return false}return true}
const tileOf=()=>[Math.floor((P.x+8)/T),Math.floor((P.y+14)/T)];
function doorAt(){const[tx,ty]=tileOf();return WORLD.houses.find(h=>h.id!=='dark'&&ty===h.door[1]+1&&(tx===h.x+1||tx===h.x+2))||null}
function walkStep(dt){
 let dx=KEYS.right-KEYS.left,dy=KEYS.down-KEYS.up;P.cool=Math.max(0,P.cool-dt);
 P.mv=!!(dx||dy);
 if(P.mv){if(dx&&dy){dx*=.7071;dy*=.7071}
  P.d=Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up');
  const sp=64*dt;let nx=P.x+dx*sp;if(canStand(nx,P.y))P.x=nx;let ny=P.y+dy*sp;if(canStand(P.x,ny))P.y=ny}
 const[tx,ty]=tileOf(),k=(WORLD.g[ty]||[])[tx];
 if(k==='B'){startSail();return}
 if(k==='E'){if(!P.onE){P.onE=true;startFly();return}}else P.onE=false;
 const d=doorAt();if(d&&KEYS.up&&P.cool<=0){KEYS.up=0;enterHouse(d);return}
 signStep(dt)}

/* ---------- περαστικά πλάσματα (Nazgûl, κουκουβάγια, δράκος, demodogs) ---------- */
const AMB={next:0,a:[]};
const rnd=(a,b)=>a+Math.random()*(b-a);
function ambReset(){AMB.a=[];AMB.next=time+rnd(6,12)}
function ambSpawn(){
 const am=TH.ambient,W=WORLD.W*T,H=WORLD.H*T,g=WORLD.g;
 if(am.kind==='fly'){const d=Math.random()<.5?1:-1;AMB.a.push({k:'fly',d,x:d>0?-50:W+50,y:rnd(.1,.55)*H,vx:d*rnd(55,75),ph:Math.random()*6});return}
 const roads=[];for(let r=0;r<WORLD.H;r++)for(let c=0;c<WORLD.W;c++)if(g[r][c]==='r')roads.push([c,r]);
 const far=roads.filter(([c,r])=>Math.hypot(c*T-P.x,r*T-P.y)>7*T),pool=far.length?far:roads;if(!pool.length)return;
 const st=pool[Math.floor(Math.random()*pool.length)],n=1+(Math.random()<.5?1:0)+(Math.random()<.25?1:0);
 for(let k=0;k<n;k++){
  const path=[st];let cur=st,dir=null;
  for(let s=0;s<26;s++){const opts=[[1,0],[-1,0],[0,1],[0,-1]].filter(([dx,dy])=>(g[cur[1]+dy]||[])[cur[0]+dx]==='r');if(!opts.length)break;
   const fwd=dir&&opts.find(o=>o[0]===dir[0]&&o[1]===dir[1]),back=dir&&opts.filter(o=>!(o[0]===-dir[0]&&o[1]===-dir[1]));
   dir=(fwd&&Math.random()<.65)?fwd:((back&&back.length)?back[Math.floor(Math.random()*back.length)]:opts[Math.floor(Math.random()*opts.length)]);
   cur=[cur[0]+dir[0],cur[1]+dir[1]];path.push(cur)}
  AMB.a.push({k:'walk',path,i:0,x:st[0]*T,y:st[1]*T,d:1,delay:k*1.4})}}
function ambStep(dt){
 const am=TH&&TH.ambient;if(!am||!WORLD)return;
 if(time>=AMB.next){ambSpawn();AMB.next=time+rnd(am.every[0],am.every[1])}
 const W=WORLD.W*T;
 for(const a of AMB.a){
  if(a.k==='fly'){a.x+=a.vx*dt;a.y+=Math.sin(time*1.3+a.ph)*8*dt;continue}
  if(a.delay>0){a.delay-=dt;continue}
  const t=a.path[a.i+1];if(!t)continue;const tx=t[0]*T,ty=t[1]*T,dx=tx-a.x,dy=ty-a.y,dist=Math.hypot(dx,dy),sp=30*dt;
  if(dx)a.d=dx>0?1:-1;
  if(dist<=sp){a.x=tx;a.y=ty;a.i++}else{a.x+=dx/dist*sp;a.y+=dy/dist*sp}}
 AMB.a=AMB.a.filter(a=>a.k==='fly'?(a.vx>0?a.x<W+70:a.x>-70):a.i<a.path.length-1)}
function ambDraw(){const am=TH.ambient;if(!am)return;
 for(const a of AMB.a){if(a.k==='fly')am.draw(Math.round(a.x),Math.round(a.y),a.d,time);else if(!(a.delay>0))am.draw(Math.round(a.x),Math.round(a.y),a.d,time,true)}}

/* ---------- επιγραφή ---------- */
const SG={i:0,show:false,msg:'',pos:0};
function signStep(dt){
 const s=WORLD.sign,d=Math.hypot(P.x+8-(s[0]*T+8),P.y+8-(s[1]*T+8));
 if(!SG.show&&d<3.4*T){SG.show=true;SG.msg=TH.sign[SG.i%TH.sign.length];SG.pos=0;signEl.style.display='block'}
 else if(SG.show&&d>5.2*T){SG.show=false;SG.i++;signEl.style.display='none'}
 if(SG.show&&SG.pos<SG.msg.length){SG.pos=Math.min(SG.msg.length,SG.pos+dt*34);signEl.querySelector('pre').textContent=SG.msg.slice(0,Math.floor(SG.pos))+(Math.floor(time*3)%2?'█':' ')}}
function hideSign(){SG.show=false;signEl.style.display='none'}

/* ---------- πλοίο / αετός ---------- */
function startSail(){
 clearKeys();setMode('sail');hideSign();const bx0=WORLD.boat[0]*T-1;sail={x:bx0,t:0,out:false,v:(bx0+60)/5.5}}
function sailStep(dt){sail.x-=sail.v*dt;sail.t+=dt;
 if(sail.x<-45){sail.out=true;const c=TH.contactKind,s=getSec('contact');
  openPanel({title:s.title,sub:TH.regions[c],kind:c,html:'<h2>'+escH(s.title)+'</h2><div class="rg">'+escH(TH.regions[c])+'</div>'+md(s.text),
   back:'⛵ Sail back',onClose(){sail=null;P.x=WORLD.mainC*T+8;P.y=(WORLD.SEA0+2)*T;P.d='up';P.cool=.5}})}}
function startFly(){clearKeys();setMode('fly');hideSign();fl={t:0,dir:1,dur:Math.max(2.4,PATHLEN/80)}}
function flyStep(dt){fl.t+=fl.dir*dt/fl.dur;
 if(fl.dir>0&&fl.t>=1){fl.t=1;openSection(WORLD.island.id,TH.mount.back,instant=>{if(instant){landBack()}else{setMode('fly');fl.dir=-1}})}
 else if(fl.dir<0&&fl.t<=0)landBack()}
function landBack(){fl=null;P.x=(WORLD.eagle[0]-1)*T;P.y=WORLD.eagle[1]*T;P.d='left';P.onE=false;P.cool=.5;setMode('walk');checkPending()}

/* ---------- πάνελ & δωμάτια ---------- */
let PANEL=null;
function openPanel(o){
 clearKeys();hideSign();PANEL=o;setMode('panel');
 sc.className=o.big?'big':'';sc.innerHTML=o.html;sc.scrollTop=0;
 $('cl').textContent=o.back||'Leave (Esc)';panelEl.style.display='block';panelEl.classList.remove('in');void panelEl.offsetWidth;panelEl.classList.add('in');
 drawRoom(rX,roomC.width,roomC.height,o.kind);closeMenu()}
function closePanel(instant){
 if(mode!=='panel')return;panelEl.style.display='none';const o=PANEL;PANEL=null;
 setMode('walk');P.cool=.4;clearKeys();
 if(o&&o.onClose)o.onClose(!!instant);
 if(mode==='walk')checkPending()}
function openSection(id,back,onClose){
 const all=WORLD.houses.concat(WORLD.island),h=all.find(x=>x.id===id);
 const s=getSec(id);
 openPanel({title:s.title,sub:h.region,kind:h.kind,back,onClose,html:'<h2>'+escH(s.title)+'</h2><div class="rg">'+escH(h.region)+'</div>'+md(s.text)})}
function enterHouse(h){openSection(h.id)}

function drawRoom(c,w,h,kind){
 const o=ctx;ctx=c;const rm=TH.rooms[kind]||{wall:'#ddd',fl:['#999','#888'],ban:'#c0392b'},wh=Math.round(h*.46),dark=!!rm.sky;
 R(rm.wall,0,0,w,wh);for(let y=7;y<wh;y+=14){R('rgba(0,0,0,.07)',0,y,w,1);for(let x=(y/14%2)*16;x<w;x+=32)R('rgba(0,0,0,.05)',x,y,1,14)}
 R('rgba(0,0,0,.2)',0,wh-16,w,16);R('rgba(255,255,255,.12)',0,wh-16,w,1);
 R(rm.fl[0],0,wh,w,h-wh);for(let y=wh+6,j=0;y<h;y+=12,j++){R(rm.fl[1],0,y,w,6);for(let x=(j%2)*24;x<w;x+=48)R('rgba(0,0,0,.18)',x,y-6,1,12)}
 R('rgba(0,0,0,.4)',0,wh-2,w,4);R('rgba(0,0,0,.18)',0,wh+2,w,14);
 /* παράθυρα + πανό */
 const n=Math.max(2,Math.round(w/190)),ww=34,wy=Math.round(wh*.12);
 for(let i=0;i<n;i++){const X=Math.round((i+.5)*w/n-ww/2);
  R('#222',X-3,wy-3,ww+6,ww+10,'');R('#5b3a1a',X-2,wy-2,ww+4,ww+8);R(rm.sky||'#9fd8ee',X,wy,ww,ww+4);
  if(dark){for(let s=0;s<5;s++)R('#fff',X+3+Math.floor(hash(i+s*3,7)*(ww-6)),wy+3+Math.floor(hash(i,s+9)*(ww-4)),1,1);disc(X+ww-9,wy+9,4,'#f4f0d8')}
  else{R('#fff',X+4,wy+6,12,3);R('#fff',X+10,wy+10,10,3)}
  R('#5b3a1a',X+ww/2-1,wy,2,ww+4);R('#5b3a1a',X,wy+ww/2,ww,2)}
 for(let i=1;i<n;i++){const X=Math.round(i*w/n-9),t=wy+4;R('#222',X-1,t-1,20,38);R(rm.ban,X,t,18,36);R('#ffd54f',X,t+5,18,2);R('#ffd54f',X+8,t+8,2,12);for(let j=0;j<9;j++)R(rm.ban,X+j*2,t+36,2,Math.max(0,5-Math.abs(j-4)));R('rgba(0,0,0,.2)',X+14,t,4,36)}
 /* έπιπλα στα άκρα */
 const bx=Math.round(w*.03),by=wh-70;R('#222',bx-1,by-1,64,76);R('#6a4a2a',bx,by,62,74);
 for(let s=0;s<3;s++){R('#4a3320',bx+3,by+3+s*23,56,2);for(let k=0;k<9;k++){R(['#a02a1a','#2a4a8a','#2f6a3a','#c9a84a','#6a3a8a'][(k+s)%5],bx+5+k*6,by+7+s*23,5,16-(k*s)%4)}}
 const tx=Math.round(w*.97)-70,ty=wh+30;R('#222',tx-1,ty-1,72,36);R('#7a5230',tx,ty,70,22);R('#5a3a1a',tx,ty+20,70,2);R('#5b3a1a',tx+4,ty+22,6,16);R('#5b3a1a',tx+60,ty+22,6,16);
 R('#e8e0c8',tx+10,ty-3,18,5);R('#fff',tx+12,ty-6,8,3);R('#c0392b',tx+42,ty-8,6,8);
 {const rx=Math.round(w*.5),ry=h-34;R(rm.ban,rx-70,ry-4,140,22);R('rgba(0,0,0,.25)',rx-70,ry+14,140,4);for(let i=0;i<12;i++)R('#ffd54f',rx-66+i*12,ry,5,2)}
 if(TH.deco)TH.deco(null,w,h,wh);
 if(UDon()){ctx.globalCompositeOperation='multiply';R('#6a78b8',0,0,w,h);ctx.globalCompositeOperation='source-over';RA('#b01020',0,0,w,h,.1)}
 R('rgba(0,0,0,.28)',0,0,w,2);
 ctx=o}

/* ---------- μενού ---------- */
function closeMenu(){menuEl.classList.remove('open')}
function buildMenu(){
 if(!WORLD)return;menuEl.innerHTML='';
 const add=(txt,sub,fn,cls)=>{const b=document.createElement('button');b.innerHTML=txt+(sub?'<small>'+escH(sub)+'</small>':'');if(cls)b.className=cls;b.onclick=e=>{e.stopPropagation();closeMenu();fn()};menuEl.appendChild(b)};
 add('🎨 Change world','back to the start · pick another theme',()=>{if(mode==='panel')closePanel(true);sail=null;fl=null;PANEL=null;panelEl.style.display='none';showThemes()},'top');
 const go=fn=>{if(mode==='panel')closePanel(true);if(mode!=='walk')return;fn()};
 WORLD.houses.concat(WORLD.island).filter(h=>h.id!=='dark').forEach(h=>add((ICON[h.id]||'•')+' '+escH(getSec(h.id).title),h.region,()=>go(()=>openSection(h.id))));
 add('✉ '+escH(getSec('contact').title),TH.regions[TH.contactKind],()=>go(()=>{const s=getSec('contact'),c=TH.contactKind;openPanel({title:s.title,sub:TH.regions[c],kind:c,html:'<h2>'+escH(s.title)+'</h2><div class="rg">'+escH(TH.regions[c])+'</div>'+md(s.text)})}));
 if(location.hash==='#edit')add('✎ Edit','change or add your data',()=>go(()=>openEditor()),'sep');
 if(TH.upside)add('🌀 Upside Down: '+(UDon()?'On':'Off'),'enter the other side',()=>{LS('cvvillage.ud',UDon()?'0':'1');buildMenu()},'top');
 add('❄ Snow: '+snowLabel(),'tap to switch Auto / On / Off',snowCycle)}

/* ---------- επιλογή θέματος + εισαγωγή ---------- */
const PREV=[];
function buildThemeCards(){
 const g=$('tgrid');g.innerHTML='';PREV.length=0;const last=LS('cvvillage.theme');
 THEME_ORDER.forEach((id,i)=>{const t=THEMES[id],b=document.createElement('button');b.className='tcard';b.dataset.id=id;
  b.innerHTML='<canvas width="192" height="112"></canvas><b>'+(i+1)+'. '+escH(t.name)+'</b><small>'+escH(t.sub)+'</small>'+(id===last?'<em>★ last visit</em>':'');
  b.onclick=()=>pickTheme(id);g.appendChild(b);PREV.push({id,c:b.querySelector('canvas').getContext('2d')})})}
function showThemes(){hideSign();clearKeys();setMode('theme');$('intro').style.display='none';$('themes').style.display='flex';buildThemeCards();snowInit0()}
function snowInit0(){if(!VIEW)VIEW=calcView(innerWidth,innerHeight);fit();SN.on=snowActive();snowInit()}
function pickTheme(id){
 TH=THEMES[id];applyCss();LS('cvvillage.theme',id);
 rebuild(true);$('themes').style.display='none';showIntro()}
function showIntro(){
 setMode('intro');const t=TH,I=$('intro');I.style.display='block';I.classList.remove('out');I.dataset.t=Date.now();
 $('ititle').innerHTML=escH(t.title[0])+'<br>'+escH(t.title[1])+'<small>'+escH(SITE_NAME)+' · '+escH(SITE_SUB)+'</small>';
 $('itxt').innerHTML='<b>~ HOW TO TRAVEL ~</b>'
  +'<p>⬆⬇⬅➡ / WASD – walk along the roads <span class="tc">(touch: use the arrows)</span></p>'
  +'<p>🏠 Stand under a door and press ▲ – step inside</p>'
  +'<p>🙂 Face button (top right) – menu, 🎨 world</p>'
  +'<p>🗺 Every house is a region of '+escH(t.name)+'</p>'
  +'<p>'+escH(t.mount.back.split(' ')[0])+' '+escH(t.hint)+'</p>'
  +'<p>⛵ Walk onto the boat at the pier – contact</p>'
  +'<p>❄ Snow falls by itself at Christmas time</p>'
  +'<em>▶ press any key or tap to begin ◀</em>'}
function startGame(){
 if(mode!=='intro')return;const I=$('intro');I.classList.add('out');setMode('walk');placePlayerStart();
 setTimeout(()=>{if(mode!=='intro')I.style.display='none'},700)}

/* ---------- είσοδος ---------- */
function clearKeys(){KEYS.up=KEYS.down=KEYS.left=KEYS.right=0}
const KMAP={ArrowUp:'up',w:'up',W:'up',ArrowDown:'down',s:'down',S:'down',ArrowLeft:'left',a:'left',A:'left',ArrowRight:'right',d:'right',D:'right'};
addEventListener('keydown',e=>{
 if(e.key==='Escape'&&mode==='panel'){closePanel();return}
 if(/INPUT|TEXTAREA|SELECT/.test((e.target||{}).tagName||''))return;
 if(mode==='theme'){if(e.key==='Enter'){const l=LS('cvvillage.theme');if(l&&THEMES[l])pickTheme(l)}return}
 if(mode==='intro'){if(Date.now()-(+$('intro').dataset.t||0)>350)startGame();return}
 if(e.key==='Escape'){if(menuEl.classList.contains('open'))closeMenu();else closePanel();return}
 const k=KMAP[e.key];if(k&&mode==='walk'){KEYS[k]=1;e.preventDefault()}});
addEventListener('keyup',e=>{const k=KMAP[e.key];if(k)KEYS[k]=0});
addEventListener('blur',clearKeys);
$('intro').addEventListener('pointerdown',()=>{if(Date.now()-(+$('intro').dataset.t||0)>350)startGame()});
$('cl').onclick=()=>closePanel();
$('mbtn').onclick=e=>{e.stopPropagation();menuEl.classList.toggle('open')};
addEventListener('pointerdown',e=>{if(!menuEl.contains(e.target)&&e.target!==$('mbtn')&&!$('mbtn').contains(e.target))closeMenu()});
document.querySelectorAll('#pad button').forEach(b=>{const k=b.dataset.k;
 const on=e=>{e.preventDefault();if(mode==='walk')KEYS[k]=1},off=e=>{e.preventDefault();KEYS[k]=0};
 b.addEventListener('pointerdown',on);b.addEventListener('pointerup',off);b.addEventListener('pointerleave',off);b.addEventListener('pointercancel',off);b.addEventListener('contextmenu',e=>e.preventDefault())});

/* ---------- αλλαγή μεγέθους ---------- */
let rzT=0;
function checkPending(){if(!pending||mode!=='walk')return;pending=false;doResize()}
function doResize(){
 const nv=calcView(innerWidth,innerHeight);
 if(!VIEW){VIEW=nv;return}
 const big=nv.land!==VIEW.land||Math.abs(nv.W-VIEW.W)>=3||Math.abs(nv.H-VIEW.H)>=3;
 if(!big)return;
 if(!TH){VIEW=nv;fit();snowInit();return}
 if(mode==='walk'||mode==='intro'){rebuild(true)}
 else if(mode==='theme'){VIEW=nv;fit();snowInit()}
 else pending=true}
addEventListener('resize',()=>{clearTimeout(rzT);rzT=setTimeout(doResize,160)});
addEventListener('orientationchange',()=>{clearTimeout(rzT);rzT=setTimeout(doResize,300)});

/* ---------- κύριος βρόχος ---------- */
let last=0,acc=0;
function frame(ts){
 const dt=Math.min(.05,(ts-last)/1000||0);DT=dt;last=ts;time+=dt;acc+=dt;
 if(mode==='walk'||mode==='sail'||mode==='fly'){
  if(mode==='walk')walkStep(dt);else if(mode==='sail')sailStep(dt);else flyStep(dt);
  ambStep(dt);
  if(WORLD&&LAND)drawWorld();snowStep(dt)}
 else if(mode==='panel'){if(acc>.1){acc=0;drawRoom(rX,roomC.width,roomC.height,PANEL&&PANEL.kind)}}
 else if(mode==='intro'){snowStep(dt);if(acc>.04){acc=0;TH.intro(icX,icC.width,icC.height)}}
 else if(mode==='theme'){snowStep(dt);if(acc>.12){acc=0;PREV.forEach(p=>{const t=THEMES[p.id];p.c.imageSmoothingEnabled=false;t.preview(p.c,192,112)})}}
 requestAnimationFrame(frame)}

/* ---------- εκκίνηση ---------- */
(function boot(){
 document.title=SITE_NAME+' – '+SITE_SUB;$('brandn').textContent=SITE_NAME;$('brands').textContent=SITE_SUB;const y=new Date().getFullYear();$('foot').textContent='© '+y+' '+OWNER+'. All rights reserved.';
 if(location.hash==='#snow-on')SN.mode='on';
 ctx=cx;drawFace($('face').getContext('2d'));
 VIEW=calcView(innerWidth,innerHeight);fit();SN.on=snowActive();snowInit();
 const m=/#go-(\w+)/.exec(location.hash);
 if(m&&THEMES[m[1]]){TH=THEMES[m[1]];applyCss();rebuild(true);$('themes').style.display='none';$('intro').style.display='none';setMode('walk')}
 else showThemes();
 requestAnimationFrame(frame)})();

addEventListener('hashchange',()=>{if(WORLD)buildMenu()});
