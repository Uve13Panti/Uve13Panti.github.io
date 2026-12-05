// Tarjeta "terminal": se escribe sola, hace "clear" y vuelve a empezar.
// Para cambiar el texto, edita SC (comando, [salida ES, salida EN]).
(()=>{
const el=document.getElementById('termtx');if(!el)return;
const SC=[
 ["whoami",["estudiante de informática","computer science student"]],
 ["busco",["prácticas y proyectos con retos","internships and challenging projects"]]
];
const esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;");
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
let run=0;
const draw=(lines,cur)=>{
 const h=lines.map(l=>'<div class="ln">'+(l.p?'<span class="pr">'+l.p+'</span> ':'')+esc(l.t)+'</div>');
 if(cur){if(!h.length)h.push('<div class="ln"></div>');h[h.length-1]=h[h.length-1].replace(/<\/div>$/,'<span class="cur"></span></div>')}
 el.innerHTML=h.join("")};
const vis=()=>!document.hidden&&el.getClientRects().length>0;
async function wait(id,ms){await sleep(ms);while(id===run&&!vis())await sleep(400);return id===run}
async function type(id,lines,p,text,speed){
 const ln={p,t:""};lines.push(ln);
 for(const ch of text){ln.t+=ch;draw(lines,1);if(!await wait(id,speed+Math.random()*speed))return false}
 return true}
async function loop(){
 const id=++run,en=()=>(typeof L!=="undefined"&&L==="en")?1:0;
 if(still){const l=[];SC.forEach(([c,o])=>{l.push({p:"$",t:c},{p:">",t:o[en()]})});l.push({p:"$",t:""});draw(l,0);return}
 while(id===run){
  const lines=[];draw(lines,1);
  if(!await wait(id,500))return;
  for(const [cmd,out] of SC){
   if(!await type(id,lines,"$",cmd,45))return;
   if(!await wait(id,350))return;
   if(!await type(id,lines,">",out[en()],22))return;
   if(!await wait(id,450))return}
  if(!await type(id,lines,"$","clear",70))return;
  if(!await wait(id,700))return;
  lines.length=0;lines.push({p:"$",t:""});draw(lines,1);
  if(!await wait(id,1600))return}}
document.addEventListener("click",e=>{if(e.target.closest("#lang"))setTimeout(loop,50)});
loop();
})();
