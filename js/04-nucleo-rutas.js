function setText(){$$("[data-i18n]").forEach(e=>e.textContent=X(e.dataset.i18n))}
function renderAbout(){
 $("#abp").innerHTML=AB.p.map(x=>`<p class="pp">${t(x)}</p>`).join("");
 $("#facts").innerHTML=["📍 Terrassa, Barcelona","🎂 13/11/2006","🎓 UAB · 3º","✈️ Linköping, Sweden"].map(x=>"<span>"+x+"</span>").join("");
 $("#abd").innerHTML=AP.map((p,i)=>`<figure class="d${i+1}"><img src="images/fotos/${p[0]}.jpg" alt="${t(p[1])}" width="900" height="1200" decoding="async"></figure>`).join("");
 $("#abq").textContent=t(AB.q);
 const ph=p=>`<figure><img src="images/fotos/${p[0]}.jpg" alt="${t([p[1],p[2]])}" width="900" height="1200" loading="lazy" decoding="async" style="object-position:${p[3]}"></figure>`;
 $("#b1").innerHTML=B1.map(ph).join("");$("#b2").innerHTML=B2.map(ph).join("");
 $("#sph").textContent=t(AB.sh);$("#spl").textContent=t(AB.sl);
 $("#sli").innerHTML=SP.map(s=>`<li${s[5]?' class="hot"':""}><i>${s[0]}</i><div><b>${t([s[1],s[2]])}</b><span>${t([s[3],s[4]])}</span></div></li>`).join("");
 $("#langs").innerHTML=LG.map(l=>`<div><div class="lr">${l[0]}<span>${t([l[1],l[2]])}</span></div><div class="bar"><div class="fill" style="--w:${l[3]}%"></div></div></div>`).join("");
 $("#goh").textContent=t(GO.h);$("#gop").innerHTML=GO.p.map(x=>`<p class="pp">${t(x)}</p>`).join("");
 $("#gor").innerHTML=GO.r.map(r=>`<div><dt>${t([r[0],r[1]])}</dt><dd>${t([r[2],r[3]])}</dd></div>`).join("");
 hpBuild();hpHud();if(!hp.raf)hp.raf=requestAnimationFrame(hpLoop)}
/* Mini juego de baloncesto (Sobre mí): marcador que oscila, pulsa cuando esté en el verde */
const hp={s:0,k:0,b:0,m:0,go:0,raf:0,ph:2450,lt:0,on:0};
function hpHud(){const e=$("#hph");if(e)e.textContent=t(AB.hs)+" "+hp.s+" · "+t(AB.hk)+" "+hp.k+" · "+t(AB.hb)+" "+hp.b;const n=$("#hpn");if(n)n.textContent=t(AB.hint);$("#hp").setAttribute("aria-label",t(AB.al))}
function hpBuild(){const h=$("#hp");if(h.dataset.on)return;h.dataset.on=1;
 h.innerHTML=`<svg viewBox="0 0 320 170" class="hps" aria-hidden="true" shape-rendering="crispEdges"><rect class="hfl" x="0" y="154" width="320" height="16"/><rect class="hln" x="0" y="154" width="320" height="2"/><rect class="hpole" x="276" y="82" width="4" height="72"/><rect class="hbb" x="272" y="30" width="8" height="52"/><rect class="hbbi" x="274" y="44" width="4" height="22"/>
<g class="hpl"><rect x="34" y="104" width="12" height="12" fill="#e0ac82"/><rect x="34" y="102" width="12" height="4" fill="#3b2a1e"/><rect x="32" y="116" width="16" height="18" style="fill:var(--y)"/><rect x="32" y="134" width="16" height="8" fill="#222"/><rect x="34" y="142" width="4" height="10" fill="#e0ac82"/><rect x="42" y="142" width="4" height="10" fill="#e0ac82"/><rect x="32" y="152" width="7" height="2" fill="#eee"/><rect x="41" y="152" width="7" height="2" fill="#eee"/>
<g class="had"><rect x="28" y="118" width="4" height="14" fill="#e0ac82"/><rect x="48" y="118" width="4" height="14" fill="#e0ac82"/></g><g class="hau"><rect x="46" y="96" width="4" height="22" fill="#e0ac82"/><rect x="28" y="118" width="4" height="14" fill="#e0ac82"/></g></g>
<g id="hpb" transform="translate(60 148)"><circle class="hball" r="6"/><path class="hbl" d="M-6 0H6M0-6V6"/></g>
<rect class="hrim" x="246" y="76" width="28" height="3"/><path class="hnet" d="M248 79L252 94M254 79L256 94M260 79L260 94M266 79L264 94M272 79L268 94"/><text id="hpt" class="hpt" x="150" y="26" text-anchor="middle"></text></svg>
<div class="hpm"><b></b><i id="hpi"></i></div><p class="hpd" id="hph"></p><p class="hpd" id="hpn"></p>`;
 h.addEventListener("pointerdown",e=>{e.preventDefault();hpShoot()});
 ["pointerenter","focus"].forEach(v=>h.addEventListener(v,()=>hp.on=1));["pointerleave","blur"].forEach(v=>h.addEventListener(v,()=>hp.on=0));
 h.addEventListener("keydown",e=>{if(e.key===" "||e.key==="Enter"){e.preventDefault();hpShoot()}})}
function hpLoop(now){if(cur!=="about"){hp.raf=0;hp.lt=0;return}
 const dt=hp.lt?now-hp.lt:0;hp.lt=now;
 if(!hp.go&&(hp.on||!matchMedia("(hover:hover)").matches)){hp.ph+=dt;hp.m=.5+.5*Math.sin(hp.ph/520);const i=$("#hpi");if(i)i.style.left=hp.m*100+"%"}
 hp.raf=requestAnimationFrame(hpLoop)}
function hpShoot(){if(hp.go)return;hp.go=1;
 const sv=$(".hps"),b=$("#hpb"),tx=$("#hpt"),p=hp.m,ok=Math.abs(p-.5)<.15,x0=52,y0=100,hx=260,hy=74,fl=148,ex=ok?hx:hx+(p<.5?-1:1)*(18+Math.abs(p-.5)*50),mv=(x,y)=>b.setAttribute("transform","translate("+x+" "+y+")");
 sv.classList.add("up");const t0=performance.now();
 (function f(now){const u=Math.min(1,(now-t0)/950);mv(x0+(ex-x0)*u,y0+(hy-y0)*u-168*u*(1-u));if(u<1)return requestAnimationFrame(f);
  const t1=performance.now();
  (function g(n2){const q=Math.min(1,(n2-t1)/900),x=ok?ex:ex-28*q;let y;if(q<.6)y=hy+(fl-hy)*Math.pow(q/.6,2);else{const w=(q-.6)/.4;y=fl-16*4*w*(1-w)}mv(x,y);if(q<1)return requestAnimationFrame(g);
   if(ok){hp.s++;hp.k++;hp.b=Math.max(hp.b,hp.k)}else hp.k=0;
   tx.textContent=t(ok?AB.mk:AB.ms);tx.style.opacity=1;setTimeout(()=>tx.style.opacity=0,900);
   hpHud();mv(60,148);sv.classList.remove("up");hp.go=0})(t1)})(t0)}
function renderSkills(){
 $("#tabs").innerHTML=["all","data","sys","web","game","tools"].map(k=>`<button class="tab${k===sk?" on":""}" data-k="${k}">${X("c_"+(k==="all"?"all":k))}</button>`).join("");
 $$(".tab").forEach(b=>b.onclick=()=>{sk=b.dataset.k;renderSkills()});
 $("#sg").innerHTML=S.filter(s=>sk==="all"||s[0]===sk).map((s,i)=>`<div class="sk2" style="--c:var(--${s[5]});animation-delay:${i*40}ms"><b>${Array.isArray(s[1])?t(s[1]):s[1]}</b><span class="dots">${[1,2,3,4,5].map(n=>`<i class="${n<=s[2]?"f":""}"></i>`).join("")}</span><p>${t([s[3],s[4]])}</p></div>`).join("")}
let ZS=1,ANC=[],LW=400;
const px=x=>{let p=T0,s=0;for(const[e,r]of SEG){const q=Math.min(x,e);if(q>p){s+=(q-p)*r;p=q}if(x<=e)break}return Math.round(X0+s*PPY)};
const yr=xp=>{let s=(xp-X0)/PPY,p=T0;for(const[e,r]of SEG){const c=(e-p)*r;if(s<=c||e>1e8)return p+s/r;s-=c;p=e}};
const VM=()=>matchMedia("(max-width:700px),(max-height:520px)").matches;/* vista vertical de la Trayectoria: móvil (y móvil en horizontal) */
const chipsH=(s,es,cl)=>{const fm=n=>n.toLocaleString(es?"es-ES":"en-US",{minimumFractionDigits:1});return s.split(";").map(r=>{const a=r.split("|"),n=PU[a[0]];return `<button class="ch${a[2]?" mh":""}${n?" hn":""}" data-k="${a[0].replace(/"/g,"&quot;")}" data-g="${a[1]||""}" data-cl="${cl}">${t(SN[a[0]]||[a[0],a[0]])}${a[1]?` <em>${fm(+a[1])}</em>`:""}${a[2]?` <b class="st" title="${es?"Matrícula de Honor":"Honours distinction"}">★</b>`:""}</button>`}).join("")};
function pathM(){/* Trayectoria vertical: una tarjeta por hito, ordenadas por fecha */
 const es=L==="es",fi=n=>`images/trayectoria/${n}.webp`,N=[];
 PA.forEach(p=>N.push({k:0,x:p[0],t:"p",d:p}));PT.forEach(q=>N.push({k:1,x:q[0],t:"e",d:q}));CL.forEach(c=>N.push({k:2,x:c[0],t:"c",d:c}));N.push({k:1.5,x:NOW,t:"n"});
 N.sort((a,b)=>a.x-b.x||a.k-b.k);
 const pic=m=>{const al=t(m.alt),c=`--c:var(--${m.c})`;
  if(!m.photo)return `<figure class="vim vl" style="${c}"><img class="vb" src="${fi(m.logo)}" alt="${al}" decoding="async" draggable="false"></figure>`;
  return `<figure class="vim" style="${c}"><img class="vp" src="${fi(m.photo)}" alt="${al}" loading="lazy" decoding="async" draggable="false"${m.pos?` style="object-position:${m.pos}"`:""}>${m.logo?`<img class="vb" src="${fi(m.logo)}" alt="" decoding="async" draggable="false">`:""}</figure>`};
 return `<div class="vt">`+N.map(n=>{
  if(n.t==="n")return `<div class="vnow"><i></i><span>${es?"Ahora":"Now"}</span></div>`;
  const d=n.d;
  if(n.t==="c")return `<div class="vc${d[5]?" fut":""}" style="--c:var(--${d[2]})"><h5>${t(d[3])}</h5><div class="chs">${chipsH(d[4],es,t(d[3]))}</div></div>`;
  const ims=IM.filter(m=>Math.abs(m.y-n.x)<1e-6).map(pic).join(""),im=ims?`<div class="vims">${ims}</div>`:"";
  return n.t==="p"?`<article class="vn${d[7]?" cur":""}" style="--c:var(--${d[2]})"><span class="pill">${t(d[6])}</span><h3>${t(d[3])}</h3><b>${t(d[4])}</b><p>${t(d[5])}</p>${im}</article>`
   :`<article class="vn${d[5]?" fut":""}" style="--c:var(--${d[1]})"><span class="pill">${t(d[2])}</span><h3>${t(d[3])}</h3><p>${t(d[4])}</p>${im}</article>`}).join("")+`</div>`}
function renderPath(){
 tlw=$("#tlw");const wm=$("#world"),vm=VM();wm.className=vm?"world vm":"world";
 if(vm){wm.style.width="";wm.innerHTML=pathM();$$(".ch.hn").forEach(b=>b.onclick=()=>openPop(b.dataset.k,b.dataset.g,b.dataset.cl));tlUpd();return}
const vw=tlw.clientWidth||innerWidth,es=L==="es";ZS=1;PPY=Math.max(vw/2.4,480);LW=Math.round(Math.min(400,PPY*.72-30));
 const em=parseFloat(getComputedStyle($("#world")).fontSize)||16;let sp=T0;SEG.forEach(g=>{if(g[2])g[1]=Math.max(1,g[2]*em/((g[0]-sp)*PPY));sp=g[0]});/* tramos con anchura mínima en em */
 const fm=n=>n.toLocaleString(es?"es-ES":"en-US",{minimumFractionDigits:1}),nx=px(NOW);let h=`<i class="ln"></i>`;
 for(let y=T0;y<2022;y++)h+=`<div class="yl ys" style="left:${px(y)}px">${y}</div>`;
 for(let y=2022;y<=2028;y++)h+=`<i class="yb${y%2?"":" o"}" style="left:${px(y)}px;width:${px(y+1)-px(y)}px"></i><div class="yl" style="left:${px(y)}px">${y}</div>`;
 PA.forEach(p=>{const a=px(p[0]),b=px(p[1]),c="--c:var(--"+p[2]+")";
  if(p[7]){h+=`<i class="bar" style="left:${a}px;width:${nx-a}px;${c}"></i><i class="bar fut" style="left:${nx}px;width:${b-nx}px;${c}"></i>`}else h+=`<i class="bar" style="left:${a}px;width:${b-a}px;${c}"></i>`;
  h+=`<div class="seg" style="left:${a}px;width:${b-a}px;${c}"><div class="lab" style="--lw:${LW}px"><span class="pill">${t(p[6])}</span><h3>${t(p[3])}</h3><b>${t(p[4])}</b><p>${t(p[5])}</p></div></div>`});
 PT.forEach(q=>{const x=px(q[0]),c="--c:var(--"+q[1]+")",ns=PA.map(p=>px(p[0])).filter(a=>a>x+4).sort((a,b)=>a-b)[0],lim=ns?ns+20-x-32:0;
  h+=`<div class="pe${q[5]?" fut":""}" style="left:${x}px;${c}${lim?`;max-width:${lim}px`:""}"><span class="pill">${t(q[2])}</span><h4>${t(q[3])}</h4><p>${t(q[4])}</p></div><i class="stem" style="left:${x}px;${c}"></i><i class="dot" style="left:${x-8}px;${c}"></i>`});
 h+=`<div class="now" style="left:${nx}px"><i></i><span>${es?"Ahora":"Now"}</span></div>`;
 CL.forEach(k=>{h+=`<div class="cl${k[5]?" fut":""}" style="left:${px(k[0])}px;width:${Math.round(PPY*k[1]*.93)}px;--c:var(--${k[2]})"><h5>${t(k[3])}</h5><div class="chs">`+chipsH(k[4],es,t(k[3]))+`</div></div>`});
 const fi=n=>`images/trayectoria/${n}.webp`;
 IM.forEach(m=>{const k=m.photo?(m.logo?"imc":"imo"):"iml",al=t(m.alt),
  ph=m.photo?`<img class="imp" src="${fi(m.photo)}" alt="${al}" loading="lazy" decoding="async" draggable="false"${m.pos?` style="object-position:${m.pos}"`:""}>`:"",
  bd=m.logo?`<img class="imb" src="${fi(m.logo)}" alt="${m.photo?"":al}" decoding="async" draggable="false">`:"";
  h+=`<figure class="im ${m.at==="a"?"ia":"ib"} ${k}" style="left:calc(${px(m.y)+Math.round(PPY*(m.pp||0))}px${m.lw?` + ${LW}px`:""} + ${m.dx||0}em);--c:var(--${m.c})">${ph}${bd}</figure>`});
 const an=[...PA.map(p=>p[0]),...PT.map(q=>q[0])].sort((a,b)=>a-b);ANC=[];an.forEach(v=>{const x=px(v);if(!ANC.length||x-ANC[ANC.length-1]>=PPY*.3)ANC.push(x)});
 const wd=$("#world");wd.style.width=(px(2028.6)+160)+"px";wd.innerHTML=h;
 $$(".ch.hn").forEach(b=>b.onclick=()=>openPop(b.dataset.k,b.dataset.g,b.dataset.cl));tlUpd()}
function tlStep(d){tlw.scrollBy({left:d*Math.round(tlw.clientWidth*.65),behavior:"smooth"})}
function tlUpd(){if(!tlw)return;const y=tlw.scrollLeft<8?T0:Math.floor(yr((tlw.scrollLeft+tlw.clientWidth*.3)/ZS));$("#yrd").textContent=Math.max(T0,Math.min(2027,y));$("#tp").disabled=tlw.scrollLeft<8;$("#tn").disabled=tlw.scrollLeft>tlw.scrollWidth-tlw.clientWidth-8}
function count(){$$(".stat b").forEach(b=>{const n=+b.dataset.n,d=+b.dataset.d||0,t0=performance.now();(function f(now){const p=Math.min(1,(now-t0)/1300),e=1-Math.pow(1-p,3);b.textContent=(n*e).toLocaleString(L==="es"?"es-ES":"en-US",{minimumFractionDigits:d,maximumFractionDigits:d});if(p<1)requestAnimationFrame(f)})(t0)})}
function rot(){$("#rot").textContent=t(R[ri%R.length]);$("#rot").animate([{opacity:0,transform:"translateY(8px)"},{opacity:1,transform:"none"}],{duration:400})}
setInterval(()=>{ri++;rot()},2600);
function setLang(l){L=l;document.documentElement.lang=l;setText();$("#lang").textContent=l==="es"?"EN":"ES";$("#rlang").textContent=l==="es"?"EN":"ES";$("#alang").textContent=l==="es"?"EN":"ES";$("#slang").textContent=l==="es"?"EN":"ES";try{localStorage.setItem("l",l)}catch(e){}renderAbout();renderSkills();renderPath();rot();renderGames();renderAI();renderAS();renderOT();window.homeLabels&&homeLabels()}
$("#lang").onclick=()=>setLang(L==="es"?"en":"es");
$("#theme").onclick=()=>{const r=document.documentElement;r.dataset.theme=r.dataset.theme==="dark"?"light":"dark";col()};
const PG=["home","about","skills","path","contact","games","ai","assets","others"];
function show(n){if(n==="work"){if(["games","ai","assets","others"].includes(cur)&&window.backFromProject){backFromProject();return}n="home"}if(!PG.includes(n))n="home";cur=n;if(n==="ai"&&window.aiStart)aiStart();document.body.classList.toggle("retro",n==="games");document.body.classList.toggle("aip",n==="ai");document.body.classList.toggle("ast",n==="assets");if(n==="assets"&&window.asStart)asStart();document.documentElement.classList.toggle("onp",n==="path");document.body.classList.toggle("onp",n==="path");PG.forEach(p=>{const e=$("#pg-"+p);if(e)e.hidden=p!==n});$$(".nav nav a[data-p]").forEach(a=>a.classList.toggle("on",a.dataset.p===n));scrollTo(0,0);if(location.hash!=="#"+n)location.hash=n;if(n==="home")count();if(n==="about")renderAbout();if(n==="path")renderPath()}
addEventListener("hashchange",()=>{const n=location.hash.slice(1);if(n!==cur)show(n)});
const tw0=$("#tlw");let dr=0,dx0=0,sl0=0;
$("#tp").onclick=()=>tlStep(-1);$("#tn").onclick=()=>tlStep(1);tw0.addEventListener("scroll",tlUpd);
tw0.addEventListener("pointerdown",e=>{if(e.pointerType==="mouse"){dr=1;dx0=e.clientX;sl0=tw0.scrollLeft}});
addEventListener("pointermove",e=>{if(dr)tw0.scrollLeft=sl0-(e.clientX-dx0)});addEventListener("pointerup",()=>dr=0);
let vm0=VM(),vw0=innerWidth;addEventListener("resize",()=>{if(cur!=="path")return;const v=VM(),w=innerWidth;if(v&&vm0&&w===vw0)return;vm0=v;vw0=w;renderPath()});
addEventListener("keydown",e=>{if(cur==="path"&&off.classList.contains("gone")){if(e.key==="ArrowRight")tlStep(1);if(e.key==="ArrowLeft")tlStep(-1)}});
function toast(m){const e=$("#toast");e.textContent=m;e.classList.add("on");setTimeout(()=>e.classList.remove("on"),1600)}
$$(".cb").forEach(b=>b.onclick=()=>{const v=b.dataset.v,ok=()=>toast(X("copied"));if(navigator.clipboard)navigator.clipboard.writeText(v).then(ok,()=>fb());else fb();function fb(){const a=document.createElement("textarea");a.value=v;document.body.appendChild(a);a.select();try{document.execCommand("copy")}catch(e){}a.remove();ok()}});
$("#pg-home").addEventListener("pointermove",e=>{const h=$("#pg-home");h.style.setProperty("--mx",e.clientX-innerWidth/2);h.style.setProperty("--my",e.clientY-innerHeight/2)});
/* Menú desplegable (móvil/tablet) */
const nvb=$(".nav"),bgr=$("#burger");
function menu(o){nvb.classList.toggle("open",o);bgr.setAttribute("aria-expanded",o)}
bgr.onclick=()=>menu(!nvb.classList.contains("open"));
$$(".nav nav a").forEach(a=>a.addEventListener("click",()=>menu(false)));
addEventListener("hashchange",()=>menu(false));
document.addEventListener("pointerdown",e=>{if(!nvb.contains(e.target))menu(false)});
addEventListener("keydown",e=>{if(e.key==="Escape")menu(false)});
addEventListener("resize",()=>{if(innerWidth>1000)menu(false)});
/* Flechas del carrusel de 3 fotos (Sobre mí, móvil/tablet) */
const b1=$("#b1"),b1p=$("#b1p"),b1n=$("#b1n");
function b1Upd(){b1p.disabled=b1.scrollLeft<8;b1n.disabled=b1.scrollLeft>b1.scrollWidth-b1.clientWidth-8}
function b1Pos(){/* posiciones exactas (las mismas del scroll-snap: foto centrada) y nunca más allá del final */
 const mx=b1.scrollWidth-b1.clientWidth,r0=b1.getBoundingClientRect().left,P=[];
 [...b1.children].forEach(f=>{const r=f.getBoundingClientRect(),p=Math.max(0,Math.min(mx,Math.round(r.left-r0+b1.scrollLeft+r.width/2-b1.clientWidth/2)));if(!P.length||p-P[P.length-1]>4)P.push(p)});return P}
function b1Go(d){const s=b1.scrollLeft,P=b1Pos(),p=d>0?P.find(x=>x>s+4):[...P].reverse().find(x=>x<s-4);if(p!=null)b1.scrollTo({left:p,behavior:"smooth"})}
b1p.onclick=()=>b1Go(-1);b1n.onclick=()=>b1Go(1);b1.addEventListener("scroll",b1Upd,{passive:true});
if(window.ResizeObserver)new ResizeObserver(b1Upd).observe(b1);b1Upd();
