/* ===== Fábrica de assets 3D ===== */
const AX={
title:["Fábrica de assets 3D con IA","3D asset factory with AI"],
lead:["Generé modelos 3D con IA (Tripo), los reparé en Blender y los vendí en FAB y CGTrader. Para escalar el catálogo programé, con ayuda de IA, scripts de Python (bpy) que convierten un modelo en bruto en un producto completo en 1 o 2 minutos, en lugar de 1 o 2 horas a mano.","I generated 3D models with AI (Tripo), repaired them in Blender and sold them on FAB and CGTrader. To scale the catalogue I wrote Python (bpy) scripts, with AI help, that turn a raw model into a complete product in 1 or 2 minutes instead of 1 or 2 hours by hand."],
chips:[["Proyecto personal","Personal project"],["Activo en FAB y CGTrader","Live on FAB and CGTrader"],["139 modelos de anillos","139 ring models"],["11 ventas","11 sales"]],
alt:["Anillo 3D interactivo","Interactive 3D ring"],hint:["Arrastra el anillo para girarlo","Drag the ring to spin it"],
mat:[["Oro","Gold"],["Plata","Silver"]],
p_t:["De modelo en bruto a producto","From raw model to product"],
p_p:["Un script recorre cada carpeta de modelos y hace todo esto sin tocar nada.","A script walks through every model folder and does all of this hands-free."],
PS:[[["Limpia","Clean up"],["Quita piezas flotantes, rellena huecos y recalcula normales para una malla manifold apta para impresión 3D.","Removes floating pieces, fills holes and recalculates normals for a manifold, 3D-printable mesh."]],
[["Optimiza","Optimise"],["Decima si pasa de 200.000 polígonos y suaviza el sombreado.","Decimates above 200,000 polygons and smooths the shading."]],
[["Escala","Scale"],["Lleva el modelo a milímetros reales y lo prepara en tres tallas: 18, 20 y 22 mm.","Brings the model to real millimetres in three sizes: 18, 20 and 22 mm."]],
[["Exporta","Export"],["STL, OBJ y FBX de cada talla, más el .blend a talla base.","STL, OBJ and FBX for each size, plus the .blend at base size."]],
[["Renderiza","Render"],["Estudio generado por código: 6 imágenes por anillo (4 en oro y 2 en plata) a 1080×1080 con Cycles.","A studio built by code: 6 images per ring (4 gold, 2 silver) at 1080×1080 with Cycles."]]],
t_t:["¿Cuánto tiempo ahorra?","How much time does it save?"],
T:{m:["A mano","By hand"],s:["Con el script","With the script"]},
TV:{m:[["60–120 min","60–120 min"],["140–280 horas","140–280 hours"],100],s:[["1–2 min","1–2 min"],["2–5 horas","2–5 hours"],2]},
tl:[["por anillo","per ring"],["los 139 modelos","all 139 models"]],tn:["Estimación mía.","My own estimate."],
s_t:["Dos scripts de Python","Two Python scripts"],
SC:[[["Props: texturas y exportación","Props: textures and export"],[["Exporta Base Color, Metallic, Roughness y Normal como PNG con nombres estándar.","Exports Base Color, Metallic, Roughness and Normal as PNGs with standard names."],["Rehace el normal map con un bake de Cycles a 2048 px.","Rebuilds the normal map with a 2048 px Cycles bake."],["Recarga la imagen en espacio Non-Color y limpia los nodos temporales.","Reloads the image in Non-Color space and clears temporary nodes."],["Exporta FBX, OBJ y .blend en carpetas ordenadas.","Exports FBX, OBJ and .blend into tidy folders."]]],
[["Anillos: fábrica por lotes","Rings: batch factory"],[["Procesa todas las carpetas de una ruta e importa el FBX de Tripo.","Processes every folder in a path and imports the Tripo FBX."],["Repara la malla con bmesh y el addon 3D Print Toolbox.","Repairs the mesh with bmesh and the 3D Print Toolbox addon."],["Monta el estudio y renderiza con Cycles en GPU y denoising.","Builds the studio and renders with Cycles on GPU with denoising."],["Maneja errores, funciona en varias versiones de Blender y resume lo procesado y lo omitido.","Handles errors, works across Blender versions and summarises what was processed and skipped."]]]],
b_t:["Dos fases de negocio","Two business phases"],
b_h:["Resultado hasta ahora","Results so far"],
b_n:["11","11"],b_u:["ventas","sales"],
b_s:["incluidas algunas ventas de packs de anillos","including some ring pack sales"],
b_r:["Generé 139 modelos de anillos y los preparé para impresión 3D, a unos 3 € la unidad. Un pack de 11 anillos dejó unos 30 € netos.","I generated 139 ring models and prepared them for 3D printing, at about €3 each. One 11-ring pack netted about €30."],
b_o:["Cómo empecé: packs para videojuegos","How I started: game packs"],
b_op:["Empecé con tres packs de 15 a 30 objetos para videojuegos (Sci-Fi, Mascot Horror y Minerales), publicados en FAB y CGTrader con un README para que las texturas carguen en Blender, Unreal y Unity. No conseguí ventas con ellos, así que investigué qué se buscaba y compraba más en CGTrader. Dominaban los anillos y migré a ellos.","I started with three packs of 15 to 30 objects for video games (Sci-Fi, Mascot Horror and Minerals), published on FAB and CGTrader with a README so textures load in Blender, Unreal and Unity. They made no sales, so I researched what people searched for and bought most on CGTrader. Rings dominated, so I moved to them."],
bn:["Los packs eran demasiado específicos para un videojuego concreto, así que su público era pequeño; los anillos tienen demanda amplia y recurrente. El resultado económico es modesto (precio bajo y comisión alta), pero validó el pipeline y la importancia de ajustar el producto a la demanda.","The packs were too specific to one game, so their audience was small; rings have broad, recurring demand. The financial result is modest (low price, high platform fee), but it validated the pipeline and the importance of matching the product to demand."],
c_t:["Retos y soluciones","Challenges and solutions"],
H:[[["Geometría rota en los modelos de IA","Broken geometry from AI models"],["Agujeros, piezas sueltas y normales invertidas. Regenero los muy malos, retoco los recuperables y en los anillos repara el script.","Holes, loose pieces and flipped normals. I regenerate the worst, hand-fix the recoverable ones and the ring script repairs the rest."]],
[["Normal maps que se veían mal","Normal maps that looked wrong"],["Un bake automatizado rehace el mapa y se reasigna en espacio Non-Color.","An automated bake rebuilds the map and it is reassigned in Non-Color space."]],
[["1–2 horas por anillo","1–2 hours per ring"],["Pipeline por lotes: 1–2 minutos con todos los exportables y las imágenes.","Batch pipeline: 1–2 minutes including every export and image."]],
[["Escala errónea en FBX","Wrong FBX scale"],["Con unidades en mm, el exportador aplicaba un 0,001 automático. Lo evité con ajustes explícitos.","With mm units the exporter applied an automatic 0.001. I avoided it with explicit settings."]],
[["Varias versiones de Blender","Multiple Blender versions"],["Funciones de exportación con alternativa entre las APIs nuevas y las antiguas.","Export functions with a fallback between the new and old APIs."]],
[["Ajustar el catálogo a la demanda","Matching the catalogue to demand"],["Analicé qué buscaba el mercado, vi que los anillos tenían mucha más demanda y reorienté el catálogo hacia ellos.","I analysed what the market was looking for, saw that rings had far more demand and reoriented the catalogue towards them."]]],
l_t:["Lo que aprendí","What I learned"],
L:[["Scripting con bpy y bmesh: importación, modificadores, exportadores, render, bake y nodos de shader por código.","Scripting with bpy and bmesh: import, modifiers, exporters, rendering, baking and shader nodes in code."],["Requisitos de las mallas para impresión 3D y preparación de assets para motores de juego.","Mesh requirements for 3D printing and asset prep for game engines."],["IA generativa 3D y sus límites, además de pricing, comisiones y publicación en marketplaces.","Generative 3D AI and its limits, plus pricing, fees and publishing on marketplaces."]],
n_t:["Qué mejoraría","What I’d improve"],
N:[["Validar la demanda antes de generar el catálogo y explorar nichos con mejor precio.","Validate demand before generating the catalogue and explore niches with better prices."],["Control de versiones con Git, rutas y configuración parametrizadas en vez de fijas.","Version control with Git, and parameterised paths and settings instead of hard-coded ones."],["Validaciones automáticas de malla y un addon de Blender con interfaz en lugar de scripts sueltos.","Automatic mesh checks and a Blender addon with a UI instead of loose scripts."],["Cuidar el SEO y las miniaturas de los listados.","Work on listing SEO and thumbnails."]],
stack:["Python","bpy","bmesh","Blender","Cycles","Tripo","FBX","OBJ","STL","FAB","CGTrader","Unreal Engine","Unity"],
ASI:"images/assets3d/",
rs:["Resultado del paso 5: renders de 1080×1080 con Cycles, en oro y plata.","Output of step 5: 1080×1080 Cycles renders in gold and silver."],
prev:["Foto anterior","Previous photo"],next:["Foto siguiente","Next photo"],pkl:["Cambiar de foto","Switch photo"],
pk_t:["Fase 1 en imágenes: los tres packs","Phase 1 in pictures: the three packs"],
pk_p:["Cada pack con su render final. Cambia de foto para ver otro ángulo o la malla en bruto.","Each pack with its final render. Switch photos to see another angle or the raw mesh."],
g_t:["Fase 2 en imágenes: catálogo de anillos","Phase 2 in pictures: ring catalogue"],
g_p:["Una muestra de los 139 modelos, renderizada por el script.","A sample of the 139 models, rendered by the script."],
g_h:["Usa las flechas, desliza la foto o toca una miniatura.","Use the arrows, swipe the photo or tap a thumbnail."],
cg:{n:"Uven2222",s:["Diseñador de modelos 3D · CGTrader","3D Model Designer · CGTrader"],b:["Ver mi catálogo en CGTrader","See my catalogue on CGTrader"],u:"https://www.cgtrader.com/designers/uven2222"},
PK:[{n:["Pack Sci-Fi","Sci-Fi pack"],ph:[["pack-scifi-render.webp",["Render final","Final render"]],["pack-scifi-malla.webp",["Malla en bruto","Raw mesh"]]]},
{n:["Pack Mascot Horror","Mascot Horror pack"],ph:[["pack-horror-general.webp",["Vista general","Overview"]],["pack-horror-camara-baja.webp",["Cámara baja","Low angle"]]]},
{n:["Pack Minerales","Minerals pack"],ph:[["pack-minerales-general.webp",["Vista general","Overview"]],["pack-minerales-primer-plano.webp",["Primer plano","Close-up"]]]}],
G:[["anillo-oro-volutas.webp",["Anillo de volutas","Scroll ring"]],
["anillo-oro-otono.webp",["Anillo de otoño","Autumn ring"]],
["anillo-oro-hebras.webp",["Anillo de hebras","Strand ring"]],
["anillo-oro-trenza-calada.webp",["Anillo de trenza calada","Openwork braid ring"]],
["anillo-oro-amor.webp",["Anillo del amor","Love ring"]],
["anillo-plata-floral.webp",["Anillo floral ondulado","Floral wavy ring"]],
["anillo-plata-amor.webp",["Anillo del amor grabado","Engraved love ring"]],
["anillo-plata-ondas.webp",["Anillo ondulado","Wavy ring"]]],
R:[["anillo-oro-lobo.webp",["Anillo de lobo","Wolf ring"]],
["anillo-plata-paz.webp",["Anillo de la paz","Peace ring"]],
["anillo-oro-corazon.webp",["Anillo corazón","Heart ring"]],
["anillo-oro-lujo.webp",["Anillo de lujo","Luxury ring"]],
["anillo-oro-floral.webp",["Anillo floral","Floral ring"]],
["anillo-oro-lazos.webp",["Anillo de lazos","Interlaced ring"]]],
back:["Otros proyectos","Other projects"],home:["Inicio","Home"]};
const AST={sz:20,mat:"o",tm:"s",rx:-1,ry:.5,drag:0,gi:0,pk:[0,0,0]};let asRaf=0;
function asPol(r,rot,col,cls){return`<figure class="as-pol${cls?" "+cls:""}" style="--r:${rot}deg;--c:${col}"><img src="${AX.ASI+r[0]}" alt="${t(r[1])}" width="1080" height="1080" loading="lazy" decoding="async"><figcaption>${t(r[1])}</figcaption></figure>`}
function galList(){return AX.G}
function galThumbs(){const c=$("#gal-th");if(!c)return;c.innerHTML=galList().map((x,i)=>`<button class="as-th" data-gi="${i}" aria-label="${t(x[1])}"><img src="${AX.ASI+x[0]}" alt="" width="1080" height="1080" loading="lazy" decoding="async" draggable="false"></button>`).join("")}
function galShow(){const l=galList(),im=$("#gal-img");if(!im)return;if(AST.gi>=l.length||AST.gi<0)AST.gi=0;
 const r=l[AST.gi];im.src=AX.ASI+r[0];im.alt=t(r[1]);
 $("#gal-n").textContent=(AST.gi+1)+" / "+l.length;$("#gal-t").textContent=t(r[1]);
 const c=$("#gal-th");[...c.children].forEach((b,i)=>{b.classList.toggle("on",i===AST.gi);b.setAttribute("aria-pressed",i===AST.gi)});
 const a=c.children[AST.gi];if(a&&c.scrollWidth>c.clientWidth+2)c.scrollTo({left:a.offsetLeft-(c.clientWidth-a.clientWidth)/2,behavior:"smooth"})}
function renderAS(){
 const q=a=>t(a),tv=AX.TV[AST.tm],cl=["#ffe27a","#9ff0d4","#a9c7ff","#ffb3d1","#ffc79a"];
 $("#as-back").textContent=q(AX.back);
 $("#as-body").innerHTML=`<div class="as-hero"><div><h1 id="as-h">${q(AX.title)}</h1><p class="as-lead">${q(AX.lead)}</p><ul class="as-chips">${AX.chips.map(c=>`<li>${q(c)}</li>`).join("")}</ul></div>
<div class="as-view"><span class="as-tag">Ø ${AST.sz} mm</span><canvas id="as-cv" width="520" height="520" role="img" aria-label="${q(AX.alt)}"></canvas>
<div class="as-ctl"><div>${[18,20,22].map(z=>`<button class="as-btn${z===AST.sz?" on":""}" data-z="${z}">${z} mm</button>`).join("")}</div><div>${["o","p"].map((m,i)=>`<button class="as-btn${m===AST.mat?" on":""}" data-m="${m}">${q(AX.mat[i])}</button>`).join("")}</div></div><p class="as-hint">${q(AX.hint)}</p></div>
<div class="as-fl" style="left:44%;top:-34px"><div class="as-cube"><i></i><i></i><i></i><i></i><i></i><i></i></div></div><div class="as-fl" style="right:-14px;bottom:-26px"><div class="as-ball" style="--c:#ff5fa2"></div></div><div class="as-fl" style="left:-18px;bottom:-34px"><div class="as-tor"></div></div></div>
<section class="as-s"><h2>${q(AX.p_t)}</h2><p>${q(AX.p_p)}</p><div class="as-gr">${AX.PS.map((p,i)=>`<div class="as-stp" style="--c:${cl[i]}"><b>${i+1}</b><h3>${q(p[0])}</h3><p>${q(p[1])}</p></div>`).join("")}</div>
<p class="as-cap">${q(AX.rs)}</p><div class="as-strip">${AX.R.slice(0,3).map((r,i)=>asPol(r,[-4,2,-2][i],["var(--pk)","var(--mt)","var(--yl)"][i])).join("")}</div></section>
<section class="as-s"><h2>${q(AX.t_t)}</h2><div class="as-card as-tcard"><div><div class="as-ctl" style="justify-content:flex-start">${["m","s"].map(k=>`<button class="as-btn${k===AST.tm?" on":""}" data-t="${k}">${q(AX.T[k])}</button>`).join("")}</div>
<div class="as-time"><div><div class="as-big">${q(tv[0])}</div><p>${q(AX.tl[0])}</p></div><div><div class="as-big">${q(tv[1])}</div><p>${q(AX.tl[1])}</p></div></div>
<div class="as-tb"><i style="width:${tv[2]}%"></i></div><p>${q(AX.tn)}</p></div>${asPol(AX.R[3],3,"var(--mt)")}</div></section>
<section class="as-s"><h2>${q(AX.s_t)}</h2><div class="as-gr" style="grid-template-columns:repeat(auto-fit,minmax(300px,1fr))">${AX.SC.map(c=>`<div class="as-card"><h3>${q(c[0])}</h3><ul>${c[1].map(x=>`<li>${q(x)}</li>`).join("")}</ul></div>`).join("")}</div></section>
<section class="as-s"><h2>${q(AX.b_t)}</h2><div class="as-card as-sales"><h3>${q(AX.b_h)}</h3><div class="as-num">${q(AX.b_n)} <span style="font-size:1.2rem">${q(AX.b_u)}</span></div><p class="as-sub">${q(AX.b_s)}</p><p>${q(AX.b_r)}</p></div>
<div class="as-note"><h3>${q(AX.b_o)}</h3><p>${q(AX.b_op)}</p></div><p style="margin-top:1.4rem">${q(AX.bn)}</p></section>
<section class="as-s"><h2>${q(AX.pk_t)}</h2><p>${q(AX.pk_p)}</p><div class="as-pks">${AX.PK.map((p,i)=>{const s=AST.pk[i],h=p.ph[s];return`<figure class="as-pk" style="--c:${["var(--pk)","var(--mt)","var(--bl)"][i]}"><div class="as-ph"><img id="pk-${i}" src="${AX.ASI+h[0]}" alt="${q(p.n)} · ${q(h[1])}" width="1920" height="1080" loading="lazy" decoding="async"></div><figcaption><h3>${q(p.n)}</h3><div class="as-sw" role="group" aria-label="${q(AX.pkl)}">${p.ph.map((x,j)=>`<button class="as-btn o${j===s?" on":""}" data-pk="${i}:${j}" aria-pressed="${j===s}">${q(x[1])}</button>`).join("")}</div></figcaption></figure>`}).join("")}</div></section>
<section class="as-s"><h2>${q(AX.g_t)}</h2><p>${q(AX.g_p)}</p>
<div class="as-gal" id="as-gal"><div class="as-gst"><div class="as-gfr"><img id="gal-img" alt="" width="1080" height="1080" loading="lazy" decoding="async" draggable="false"></div><span class="as-tag as-gn" id="gal-n" aria-live="polite"></span><button class="as-btn as-ga p" data-g="-1" aria-label="${q(AX.prev)}">‹</button><button class="as-btn as-ga n" data-g="1" aria-label="${q(AX.next)}">›</button></div>
<div class="as-gs"><h3 id="gal-t"></h3><div class="as-gth" id="gal-th"></div><p class="as-hint">${q(AX.g_h)}</p></div></div>
<a class="as-cgt" href="${AX.cg.u}" target="_blank" rel="noopener noreferrer"><span class="as-cgc" aria-hidden="true"><span class="as-cgq"><i>CG</i><i>3D</i><i>Tr</i><i>↗</i><i></i><i></i></span></span><span class="as-cgx"><b>${AX.cg.n}</b><span>${q(AX.cg.s)}</span><em>${q(AX.cg.b)} ↗</em></span></a></section>
<section class="as-s"><h2>${q(AX.c_t)}</h2><div class="as-gr">${AX.H.map(h=>`<div class="as-card"><h3>${q(h[0])}</h3><p>${q(h[1])}</p></div>`).join("")}</div></section>
<section class="as-s"><div class="as-gr" style="grid-template-columns:repeat(auto-fit,minmax(300px,1fr))"><div><h2>${q(AX.l_t)}</h2><ul class="as-ul">${AX.L.map(x=>`<li>${q(x)}</li>`).join("")}</ul>${asPol(AX.R[4],-3,"var(--bl)","as-side")}</div><div><h2>${q(AX.n_t)}</h2><ul class="as-ul">${AX.N.map(x=>`<li>${q(x)}</li>`).join("")}</ul>${asPol(AX.R[5],2.5,"var(--or)","as-side")}</div></div>
<ul class="as-chips" style="margin-top:2rem">${AX.stack.map(x=>`<li>${x}</li>`).join("")}</ul></section>
<div class="as-foot"><a class="as-btn o" href="#work">${q(AX.back)}</a><a class="as-btn" href="#home">${q(AX.home)}</a></div>`;
 galThumbs();galShow();asDraw();
}
function asDraw(){
 const cv=$("#as-cv");if(!cv)return;const g=cv.getContext("2d"),W=cv.width,C=W/2,U=44,V=14,R=AST.sz/20*118,r=R*.3,cx=Math.cos(AST.rx),sx=Math.sin(AST.rx),cy=Math.cos(AST.ry),sy=Math.sin(AST.ry);
 const rot=(x,y,z)=>{let y1=y*cx-z*sx,z1=y*sx+z*cx;return[x*cy+z1*sy,y1,-x*sy+z1*cy]};
 const P=(u,v)=>{const a=u/U*6.2832,b=v/V*6.2832,k=R+r*Math.cos(b);return rot(k*Math.cos(a),k*Math.sin(a),r*Math.sin(b))};
 const base=AST.mat==="o"?[255,190,40]:[200,212,230],L=[-.4,-.6,.7],H=[-.2,-.3,.93],F=[];
 for(let u=0;u<U;u++)for(let v=0;v<V;v++){const p=[P(u,v),P(u+1,v),P(u+1,v+1),P(u,v+1)],a=(u+.5)/U*6.2832,b=(v+.5)/V*6.2832,n=rot(Math.cos(b)*Math.cos(a),Math.cos(b)*Math.sin(a),Math.sin(b)),d=Math.max(0,n[0]*L[0]+n[1]*L[1]+n[2]*L[2]),sp=Math.pow(Math.max(0,n[0]*H[0]+n[1]*H[1]+n[2]*H[2]),24);F.push([p,(p[0][2]+p[2][2])/2,.32+.68*d,sp])}
 F.sort((a,b)=>a[1]-b[1]);g.clearRect(0,0,W,W);
 for(const[p,,d,sp]of F){const c=base.map(x=>Math.min(255,Math.round(x*d+255*sp*.8))),f=`rgb(${c})`;g.fillStyle=f;g.strokeStyle=f;g.lineWidth=1;g.beginPath();g.moveTo(C+p[0][0],C-p[0][1]);for(let i=1;i<4;i++)g.lineTo(C+p[i][0],C-p[i][1]);g.closePath();g.fill();g.stroke()}
}
(function(){const rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
 function loop(){if(cur!=="assets"){asRaf=0;return}if(!AST.drag)AST.ry+=.008;asDraw();asRaf=requestAnimationFrame(loop)}
 window.asStart=()=>{if(!asRaf&&!rm)asRaf=requestAnimationFrame(loop)};
 const B=$("#as-body");
 B.addEventListener("pointerdown",e=>{if(e.target.id==="as-cv"){AST.drag=1;AST.lx=e.clientX;AST.ly=e.clientY;e.target.setPointerCapture(e.pointerId)}});
 B.addEventListener("pointermove",e=>{if(!AST.drag)return;AST.ry+=(e.clientX-AST.lx)*.012;AST.rx+=(e.clientY-AST.ly)*.012;AST.lx=e.clientX;AST.ly=e.clientY;asDraw()});
 B.addEventListener("pointerup",()=>{AST.drag=0});
 B.addEventListener("click",e=>{const b=e.target.closest("[data-z],[data-m],[data-t]");if(!b)return;
  if(b.dataset.z)AST.sz=+b.dataset.z;if(b.dataset.m)AST.mat=b.dataset.m;if(b.dataset.t)AST.tm=b.dataset.t;
  const k=b.dataset.z?`[data-z="${b.dataset.z}"]`:b.dataset.m?`[data-m="${b.dataset.m}"]`:`[data-t="${b.dataset.t}"]`;renderAS();const nb=$(k);if(nb)nb.focus({preventScroll:true})});
 B.addEventListener("click",e=>{
  const k=e.target.closest("[data-pk]");
  if(k){const[i,j]=k.dataset.pk.split(":").map(Number),p=AX.PK[i],h=p.ph[j],im=$("#pk-"+i);AST.pk[i]=j;im.src=AX.ASI+h[0];im.alt=t(p.n)+" · "+t(h[1]);[...k.parentNode.children].forEach((b,n)=>{b.classList.toggle("on",n===j);b.setAttribute("aria-pressed",n===j)});return}
  const g=e.target.closest("[data-g],[data-gi]");if(!g)return;
  if(g.dataset.gi)AST.gi=+g.dataset.gi;
  else{const n=galList().length;AST.gi=(AST.gi+ +g.dataset.g+n)%n}
  galShow()});
 B.addEventListener("keydown",e=>{if((e.key!=="ArrowLeft"&&e.key!=="ArrowRight")||!e.target.closest("#as-gal"))return;e.preventDefault();const n=galList().length;AST.gi=(AST.gi+(e.key==="ArrowRight"?1:-1)+n)%n;galShow()});
 let sx=null;
 B.addEventListener("pointerdown",e=>{sx=e.target.closest(".as-gfr")?e.clientX:null});
 B.addEventListener("pointerup",e=>{if(sx===null)return;const d=e.clientX-sx;sx=null;if(Math.abs(d)>45){const n=galList().length;AST.gi=(AST.gi+(d<0?1:-1)+n)%n;galShow()}});
 B.addEventListener("pointercancel",()=>{sx=null});
 B.addEventListener("pointermove",e=>{if(rm||e.pointerType!=="mouse")return;const f=e.target.closest(".as-gfr");if(!f)return;const r=f.getBoundingClientRect();f.style.setProperty("--ty",((e.clientX-r.left)/r.width-.5)*10+"deg");f.style.setProperty("--tx",(.5-(e.clientY-r.top)/r.height)*10+"deg")});
 B.addEventListener("pointerout",e=>{const f=e.target.closest(".as-gfr");if(f&&!f.contains(e.relatedTarget)){f.style.setProperty("--tx","0deg");f.style.setProperty("--ty","0deg")}});
 $("#slang").onclick=()=>setLang(L==="es"?"en":"es")})();
