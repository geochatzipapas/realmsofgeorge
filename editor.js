/* ===== ΤΡΟΠΟΠΟΙΗΣΗ (✎ Edit): αλλαγή/προσθήκη δεδομένων σε όλες τις περιοχές εκτός από το AI ===== */
const TPL={item:'- **Title** – Place\n  *2024 – Present*\n  Short description',para:'New paragraph text',head:'## New heading',link:'[link text](https://example.com)'};
function exportCode(){
 const q=s=>'`'+String(s).replace(/\\/g,'\\\\').replace(/`/g,'\\`').replace(/\$\{/g,'\\${')+'`',j=JSON.stringify,c=getSec('contact');
 return '/* content.js – παράγεται από το ✎ Edit */\nconst OWNER = '+j(OWNER)+';\nconst SITE_NAME = '+j(SITE_NAME)+';\nconst SITE_SUB = '+j(SITE_SUB)+';\nconst GITHUB_USER = '+j(localStorage.getItem('cvvillage.gh')||GITHUB_USER)+';\nconst SNOW = '+j(SNOW)+';\n\nconst SECTIONS = [\n'
 +SECTIONS.map(s=>{const o=getSec(s.id);return '{ id: '+j(s.id)+', title: '+j(o.title)+', text: '+q(o.text)+' }'}).join(',\n\n')+'\n];\n\nconst CONTACT = { title: '+j(c.title)+', text: '+q(c.text)+' };\n'}
function openEditor(){
 openPanel({title:'✎ Edit',sub:'Changes are saved in this browser',kind:WORLD.houses[2].kind,big:true,html:'<h2>✎ Edit</h2><div class="rg">Changes are saved in this browser</div>'
 +'<label>Section <select id="ed-sel"></select></label><label>Title <input id="ed-title"></label>'
 +'<div class="tb"><button data-t="item">+ Item</button><button data-t="para">+ Paragraph</button><button data-t="head">+ Heading</button><button data-t="link">+ Link</button><button data-w="**">B</button><button data-w="*">I</button></div>'
 +'<textarea id="ed-text" rows="11"></textarea>'
 +'<div id="ed-gh" style="display:none"><label>GitHub username <input id="ed-user" placeholder="your-username"></label><div class="tb"><button id="ed-sync">Sync repositories from GitHub</button></div></div>'
 +'<div class="tb"><button id="ed-save">Save</button><button id="ed-prev">Preview</button><button id="ed-reset">Reset section</button></div>'
 +'<div class="msg" id="ed-msg"></div><div class="pv" id="ed-pv"></div>'
 +'<div class="tb"><button id="ed-exp">Export all (content.js)</button><button id="ed-all">Reset ALL</button></div>'
 +'<textarea id="ed-out" rows="6" readonly style="display:none"></textarea><div class="tb"><button id="ed-copy" style="display:none">Copy</button></div>'
 +'<div class="hlp">Syntax: “- item” = bullet (indent next lines with 2 spaces) · “## heading” · **bold** · *italic* · [text](https://link) · blank line = new paragraph.</div>'});
 const ids=WORLD.houses.map(h=>h.id).filter(i=>i!=='dark').concat(WORLD.island.id,'contact');
 const sel=$('ed-sel'),ti=$('ed-title'),ta=$('ed-text'),msg=$('ed-msg'),pv=$('ed-pv');let cur=ids[0],dirty=false;
 const regionOf=id=>id==='contact'?TH.regions[TH.contactKind]:(WORLD.houses.concat(WORLD.island).find(h=>h.id===id)||{}).region;
 const label=id=>getSec(id).title+' · '+regionOf(id);
 const fill=()=>{sel.innerHTML='';ids.forEach(id=>{const o=document.createElement('option');o.value=id;o.textContent=label(id);sel.appendChild(o)});sel.value=cur};
 const load=()=>{const s=getSec(cur);ti.value=s.title;ta.value=s.text;pv.style.display='none';dirty=false;$('ed-gh').style.display=cur==='repos'?'block':'none'};
 const say=t=>{msg.textContent=t};
 const save=()=>{const ok=saveSec(cur,ti.value.trim()||getDefault(cur).title,ta.value);dirty=false;buildMenu();fill();say(ok?'Saved ✔ (stored in this browser – use “Export” to make it permanent for everyone)':'Saved for this visit only (browser storage is blocked here)')};
 fill();load();
 sel.onchange=()=>{if(dirty)save();cur=sel.value;load();say('')};
 ti.oninput=ta.oninput=()=>{dirty=true};
 $('ed-save').onclick=save;
 $('ed-prev').onclick=()=>{pv.innerHTML='<h2>'+escH(ti.value)+'</h2>'+md(ta.value);pv.style.display=pv.style.display==='block'?'none':'block'};
 $('ed-reset').onclick=()=>{resetSec(cur);buildMenu();fill();load();say('Section restored to the original text')};
 sc.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{
  const t=TPL[b.dataset.t];
  if(b.dataset.t==='link'){ta.setRangeText(t,ta.selectionStart,ta.selectionEnd,'end')}
  else{const v=ta.value.replace(/\s+$/,''),last=v.split('\n').pop(),list=b.dataset.t==='item'&&(/^- /.test(last)||/^\s{2}/.test(last));ta.value=v+(v?(list?'\n':'\n\n'):'')+t+'\n'}
  dirty=true;ta.focus();ta.scrollTop=ta.scrollHeight});
 sc.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{const m=b.dataset.w,a=ta.selectionStart,e=ta.selectionEnd;ta.setRangeText(m+ta.value.slice(a,e)+m,a,e,'end');dirty=true;ta.focus()});
 try{$('ed-user').value=localStorage.getItem('cvvillage.gh')||GITHUB_USER||''}catch(e){}
 $('ed-sync').onclick=async()=>{
  const u=$('ed-user').value.trim();if(!u){say('Type your GitHub username first');return}
  try{localStorage.setItem('cvvillage.gh',u)}catch(e){}
  say('Contacting GitHub…');
  try{const r=await fetch('https://api.github.com/users/'+encodeURIComponent(u)+'/repos?per_page=100&sort=updated');if(!r.ok)throw new Error('HTTP '+r.status);
   const a=(await r.json()).filter(x=>!x.fork);
   ta.value='## GitHub: [@'+u+'](https://github.com/'+u+')\n\n'+a.map(x=>{const meta=[x.language,x.stargazers_count?'★ '+x.stargazers_count:''].filter(Boolean).join(' · ');return '- **['+x.name+']('+x.html_url+')**\n  '+(x.description||'No description')+(meta?'\n  *'+meta+'*':'')}).join('\n');
   dirty=true;say(a.length+' repositories loaded – press Save')}
  catch(e){say('Could not reach GitHub from this page ('+(e.message||e)+'). You can add repositories manually with “+ Item”.')}};
 $('ed-exp').onclick=()=>{const o=$('ed-out');o.value=exportCode();o.style.display='block';$('ed-copy').style.display='inline-block';o.scrollIntoView()};
 $('ed-copy').onclick=()=>{const o=$('ed-out');o.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}
  if(navigator.clipboard)navigator.clipboard.writeText(o.value).then(()=>say('Copied ✔'),()=>say(ok?'Copied ✔':'Select the text and copy it manually'));else say(ok?'Copied ✔':'Select the text and copy it manually')};
 let armed=false;$('ed-all').onclick=function(){if(!armed){armed=true;this.textContent='Click again to confirm';setTimeout(()=>{armed=false;this.textContent='Reset ALL'},4000);return}resetAll();buildMenu();fill();load();armed=false;this.textContent='Reset ALL';say('Everything restored to the original text')}}
