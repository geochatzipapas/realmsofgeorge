/* ===== Γεννήτρια κόσμου: προσαρμόζεται σε ΟΠΟΙΑΔΗΠΟΤΕ οθόνη ===== */
/* Υπολογίζει πόσα tiles χωράνε στην οθόνη (ακέραιο scale όπου γίνεται) */
function calcView(vw,vh){
 const land=vw>=vh*1.1,needW=land?32:20,needH=land?22:30,short=Math.min(vw,vh);
 let s=1,bd=1e9;
 for(let k=1;k<=8;k++){const d=Math.abs(short/(T*k)-30);if(d<bd){bd=d;s=k}}
 while(Math.max(vw,vh)/(T*s)>64&&s<8)s++;
 s=Math.min(s,vw/(needW*T),vh/(needH*T));
 return{s,land,W:Math.max(needW,Math.ceil(vw/(s*T))),H:Math.max(needH,Math.ceil(vh/(s*T)))};
}

/* theme.slots: 8 είδη σπιτιών με τη σειρά (personal, experience, education, soft, hard, languages, ai, repos) */
function makeWorld(Wt,Ht,land,theme){
 let sd=(theme.seed||11)+Wt*7+Ht*13;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};rnd();rnd();
 const seaRows=Math.max(6,Math.round(Ht*.2)),SEA0=Ht-seaRows;
 const g=[...Array(Ht)].map(()=>Array(Wt).fill('x'));
 for(let r=SEA0;r<Ht;r++)g[r].fill('w');
 const mainC=Math.floor(Wt/2)-1,y0=SEA0<20?3:4,yLast=SEA0-6;
 for(let r=2;r<SEA0;r++){g[r][mainC]=g[r][mainC+1]='r'}
 for(let r=SEA0;r<=SEA0+2;r++){g[r][mainC]=g[r][mainC+1]='d'}
 g[SEA0+3][mainC]=g[SEA0+3][mainC+1]='B';
 const mg=Math.max(2,Math.min(5,Math.round(Wt*.06)));
 const jit=m=>Math.floor(rnd()*(Math.min(2,Math.max(0,m))+1));
 const pos=[];
 if(!land){
  const p0=Math.floor((yLast-y0)/3),st=p0>=7?2:p0>=6?1:0,pitch=Math.floor((yLast-y0-st)/3);
  const jmL=mainC-6-mg,jmR=(Wt-mg-4)-(mainC+5);
  for(let i=0;i<4;i++){pos.push({x:mg+jit(jmL),y:y0+i*pitch,side:'L'});pos.push({x:Wt-mg-4-jit(jmR),y:y0+i*pitch+st,side:'R'})}
 }else{
  const slL=mainC-mg-12,slR=Wt-mg-mainC-14;
  [y0,yLast].forEach(base=>{
   const jo1=jit(Math.floor(slL/2)),ji1=jit(slL-jo1),ji2=jit(Math.floor(slR/2)),jo2=jit(slR-ji2);
   const up=()=>rnd()<.5?1:0;
   pos.push({x:mg+jo1,y:base+up(),side:'L'},{x:mainC-7-ji1,y:base-up(),side:'L'},{x:mainC+5+ji2,y:base-up(),side:'R'},{x:Wt-mg-4-jo2,y:base+up(),side:'R'});
  });
 }
 const houses=pos.map((p,i)=>{
  const sl=theme.slots[i];
  const h={id:sl.id,kind:sl.kind,region:theme.regions[sl.kind],x:p.x,y:p.y,side:p.side};
  h.door=[h.x+1,h.y+2];return h});
 houses.forEach(h=>{
  for(let r=0;r<3;r++)for(let c=0;c<4;c++)g[h.y+r][h.x+c]='h';
  g[h.y+2][h.x+1]='D';
  const a=h.side==='L'?h.x+1:mainC+1,b=h.side==='L'?mainC:h.x+1;
  for(let c=a;c<=b;c++)if(g[h.y+3][c]!=='h')g[h.y+3][c]='r';
 });
 /* νησί */
 const rx=Math.min(4.6,(Wt-2-(mainC+4))/2),ry=Math.min(3.2,(seaRows-1.5)/2);
 const icx=Wt-2-rx,icy=SEA0+.8+ry;
 for(let r=SEA0;r<Ht;r++)for(let c=0;c<Wt;c++)if(((c+.5-icx)/rx)**2+((r+.5-icy)/ry)**2<=1)g[r][c]='i';
 const hx=Math.round(icx)-2,hy=Math.round(icy-2);
 for(let r=0;r<3;r++)for(let c=0;c<4;c++)g[hy+r][hx+c]='h';
 for(let c=hx;c<hx+4;c++)if(g[hy+3]&&g[hy+3][c]==='w')g[hy+3][c]='i';
 const island={id:theme.island.id,kind:theme.island.kind,region:theme.regions[theme.island.kind],x:hx,y:hy,island:true,door:[hx+1,hy+2]};
 /* αετός/ιπτάμενο όχημα: στο τέλος ενός δρόμου στην ακτή */
 const eC=Math.max(mainC+6,Math.min(Wt-2,Math.round(icx)));
 for(let c=mainC+2;c<eC;c++)g[SEA0-1][c]='r';
 g[SEA0-1][eC]='E';
 /* γέμισμα: γρασίδι κοντά σε σπίτια/δρόμους, δέντρα αλλού */
 const near=(c,r,d,set)=>{for(let j=-d;j<=d;j++)for(let i=-d;i<=d;i++){const k=(g[r+j]||[])[c+i];if(k&&set.includes(k))return 1}return 0};
 const bio=g.map((row,r)=>row.map((_,c)=>{
  if(g[r][c]==='i'||(r>=SEA0&&c+.5>icx-rx&&c+.5<icx+rx))return theme.island.kind;
  let bd=1e9,bk=houses[0].kind;
  houses.forEach(h=>{const d=Math.hypot(c-(h.x+2),(r-(h.y+1.5))*.9)+Math.sin(c*1.3+r*.9)*.8+Math.cos(r*1.7-c*.6)*.6;if(d<bd){bd=d;bk=h.kind}});
  return bk}));
 for(let r=0;r<Ht;r++)for(let c=0;c<Wt;c++)if(g[r][c]==='x'){
  const b=theme.bio[bio[r][c]]||{};
  const gr=near(c,r,2,'hD')||near(c,r,1,'rd');
  if(!gr)g[r][c]=(b.open&&rnd()<b.open)?'g':'T';
  else{const q=rnd();g[r][c]=q<.13?'b':q<.22?'f':'g'}}
 for(let r=SEA0;r<Ht;r++)for(let c=0;c<Wt;c++)if(g[r][c]==='i'&&r>=SEA0+3&&!near(c,r,1,'wdBh')&&rnd()<.2)g[r][c]='T';
 g[y0][mainC+2]='S';
 const fx0=eC*T+8,fy0=(SEA0-1)*T+8,fx1=(hx+1)*T+8,fy1=(hy+3)*T+4;
 return{W:Wt,H:Ht,land,g,bio,houses,island,SEA0,seaRows,mainC,sign:[mainC+2,y0],start:[mainC,Math.min(y0+5,SEA0-8)],eagle:[eC,SEA0-1],
  fly:[[fx0,fy0],[(fx0+fx1)/2+14,Math.min(fy0,fy1)-34],[fx1,fy1]],boat:[mainC,SEA0+3],icx,icy,rx,ry};
}

/* έλεγχος: όλα τα σημεία ενδιαφέροντος είναι προσβάσιμα με περπάτημα (χρησιμοποιείται στα τεστ) */
function worldReachable(w){
 const walk=new Set(['r','d','B','E']),seen=new Set(),q=[w.start.slice()];seen.add(w.start.join(','));
 while(q.length){const[c,r]=q.pop();[[1,0],[-1,0],[0,1],[0,-1]].forEach(([dx,dy])=>{const n=[c+dx,r+dy],k=n.join(',');if(!seen.has(k)&&w.g[n[1]]&&walk.has(w.g[n[1]][n[0]])){seen.add(k);q.push(n)}})}
 const bad=[];
 w.houses.forEach(h=>{if(!seen.has([h.door[0],h.door[1]+1].join(',')))bad.push(h.id)});
 if(!seen.has(w.boat.join(',')))bad.push('boat');
 if(!seen.has(w.eagle.join(',')))bad.push('eagle');
 return bad;
}
