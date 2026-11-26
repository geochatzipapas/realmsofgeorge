/* Βοηθητικά δεδομένων: μετατροπή κειμένου -> HTML και αποθήκευση των αλλαγών στον browser */
const STORE_KEY='cvvillage.v1';
let saved={};try{saved=JSON.parse(localStorage.getItem(STORE_KEY)||'{}')||{}}catch(e){saved={}}
const escH=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function persist(){try{localStorage.setItem(STORE_KEY,JSON.stringify(saved));return true}catch(e){return false}}
function getDefault(id){return id==='contact'?CONTACT:SECTIONS.find(s=>s.id===id)}
function getSec(id){const d=getDefault(id)||{title:id,text:''},o=saved[id]||{};return{id,title:o.title!=null?o.title:d.title,text:o.text!=null?o.text:d.text}}
function saveSec(id,title,text){saved[id]={title,text};return persist()}
function resetSec(id){delete saved[id];return persist()}
function resetAll(){saved={};return persist()}
function md(t){
 const inl=s=>escH(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\*(.+?)\*/g,'<i>$1</i>').replace(/\[(.+?)\]\(((?:https?:|mailto:|tel:)[^\s)]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>');
 let out='',ul=false,li=null;
 const endLi=()=>{if(li!==null){out+='<li>'+li+'</li>';li=null}},endUl=()=>{endLi();if(ul){out+='</ul>';ul=false}};
 String(t).split('\n').forEach(line=>{
  if(/^- /.test(line)){endLi();if(!ul){out+='<ul>';ul=true}li=inl(line.slice(2))}
  else if(/^\s{2,}\S/.test(line)&&li!==null)li+='<br>'+inl(line.trim());
  else if(!line.trim())endUl();
  else if(/^## /.test(line)){endUl();out+='<h3>'+inl(line.slice(3))+'</h3>'}
  else{endUl();out+='<p>'+inl(line)+'</p>'}});
 endUl();return out}
