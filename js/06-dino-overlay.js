const off=$("#off");
function openOff(){off.classList.remove("gone","proj");unfitProj();window.dinoStill&&dinoStill(0);off.scrollTop=0;document.documentElement.classList.add("lock")}
function closeOff(){off.classList.add("gone");off.classList.remove("proj");unfitProj();window.dinoStill&&dinoStill(0);document.documentElement.classList.remove("lock")}
// Desde dónde se entró a un proyecto: "game" (puerta del dino) o "list" (lista de proyectos). Sirve para el botón de volver.
let dnFrom="game";
function go(id,from){dnFrom=from||"game";closeOff();show({p0:"games",p4:"ai",p5:"assets",p6:"others"}[id]||"home")}
function backFromProject(){show("home");openOff();if(dnFrom==="list")skip()}
document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest("a[data-back],a[href=\"#work\"]");if(a){e.preventDefault();backFromProject()}},true);
function skip(){if(off.classList.contains("proj"))return;off.classList.add("proj");off.scrollTop=0;window.dinoStill&&dinoStill(1);fitProj()}
$("#pback").onclick=()=>{off.classList.remove("proj");off.scrollTop=0;unfitProj();window.dinoStill&&dinoStill(0)};
$$("#offp [data-g]").forEach(a=>a.onclick=e=>{e.preventDefault();go(a.dataset.g,"list")});
// Escenario del dino en la lista de proyectos: ocupa todo el ancho y el alto que sobra, sin provocar scroll
function fitProj(){
 if(!off.classList.contains("proj"))return;
 const c=$("#game"),st=(p,v)=>c.style.setProperty(p,v,"important");
 off.scrollTop=0;st("width","100%");st("max-width","none");st("min-height","0");st("max-height","none");st("height","0");
 const room=off.clientHeight-$("#offp").getBoundingClientRect().bottom-parseFloat(getComputedStyle(off).paddingBottom)-10;
 st("height",Math.round(Math.max(90,Math.min(room,c.clientWidth/3.158)))+"px")}
function unfitProj(){$("#game").style.cssText=""}
addEventListener("resize",fitProj);
new MutationObserver(fitProj).observe($("#offp"),{childList:true,subtree:true,characterData:true});
if(document.fonts)document.fonts.ready.then(fitProj);
$("#skip").onclick=skip;
// Botón "Página principal" (pantalla del juego y lista de proyectos) y textos de todos los botones [data-hm]
function goHome(){closeOff();show("home")}
$("#offhome").onclick=goHome;$("#pbhome").onclick=goHome;
function homeLabels(){$$("[data-hm]").forEach(e=>e.textContent=t(["Página principal","Home page"]))}
try{homeLabels()}catch(e){}
$$("[data-open]").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();a.dataset.i18n==="back"?openOff():loseSignal()}));
const nl=$("#nl"),ldb=$("#ldb"),ldt=$("#ldt");let busy=0;
function loseSignal(){if(busy)return;busy=1;const rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
 ldt.className="on";$("#ldtx").textContent=X("ld_t");ldb.style.cssText="transition:none;width:0;opacity:1";nl.classList.remove("run");void nl.offsetWidth;nl.classList.add("run");
 setTimeout(()=>{ldb.style.transition="width .7s cubic-bezier(.2,.8,.3,1)";ldb.style.width="62%"},40);
 setTimeout(()=>{ldb.style.transition="width 1.3s linear";ldb.style.width="80%"},900);
 setTimeout(()=>{ldb.style.background="#ff5a5f";ldb.style.boxShadow="0 0 10px #ff5a5f";ldt.className="on fail";$("#ldtx").textContent=X("ld_x")},1900);
 setTimeout(()=>{ldb.style.transition="opacity .3s";ldb.style.opacity="0"},2150);
 setTimeout(()=>{$("#blk").classList.add("on");ldt.className="";nl.classList.remove("run");ldb.style.cssText=""},rm?300:2450);
 setTimeout(()=>{openOff();requestAnimationFrame(()=>{$("#blk").classList.remove("on");busy=0})},rm?600:3250)}
addEventListener("keydown",e=>{if(e.code==="Escape"&&!off.classList.contains("gone"))skip()});
