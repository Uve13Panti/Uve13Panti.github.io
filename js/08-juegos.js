/* ===== Desarrollo de videojuegos ===== */
const AR={
mid:{c:"#e7d64a",art:"art-mid",name:"Midrooms",
 img:"images/midrooms/midrooms-",
 gal:[["01-pasillo","Pasillo amarillo de las Backrooms con el personaje en traje NBQ","Yellow Backrooms hallway with the character in a hazmat suit",0,"",""],
  ["04-traje","Personaje en primera persona con el traje NBQ y sus texturas PBR","First-person character in the hazmat suit with PBR textures",4,"El traje NBQ: modelado, texturas PBR, esqueleto y animaciones propios.","The hazmat suit: custom model, PBR textures, skeleton and animations."],
  ["03-camara","El personaje sacando una foto con la cámara VHS","The character taking a photo with the VHS camera",-1,"La cámara de fotos con el filtro VHS y su captura a Render Target.","The photo camera with the VHS filter and its Render Target capture."],
  ["02-relojes","Puzle de los relojes con Relojhead al fondo","Clock puzzle with Relojhead in the background",-2,"El puzle de los relojes: las luces se apagan y Relojhead se acerca.","The clock puzzle: the lights go out and Relojhead closes in."],
  ["05-tunel","Túnel inundado","Flooded tunnel",9,"Túneles inundados.","Flooded tunnels."],
  ["06-sala-industrial","Sala industrial en penumbra","Dimly lit industrial room",9,"Salas industriales en penumbra.","Dimly lit industrial rooms."]],
 sub:["Cooperativo de terror y humor","Co-op horror-comedy"],
 alt:["Ilustración pixelada de un pasillo amarillo con una criatura de cabeza de reloj","Pixel illustration of a yellow corridor with a clock-headed creature"],
 st:["Prototipo en pausa","Prototype on hold"],
 tag:["Cooperativo 3D de terror y humor en un universo paralelo a las Backrooms.","3D co-op horror-comedy set in a parallel universe to the Backrooms."],
 pitch:["Un grupo de jugadores avanza por niveles superando pruebas y puzles mientras monstruos de diseño propio, como Relojhead, intentan acabar con ellos. El tono mezcla terror y sátira, en la línea de Lethal Company o R.E.P.O., y el lore es propio: no sigue el canon de las Backrooms.","A group of players moves through levels solving trials and puzzles while original monsters, like Relojhead, try to take them out. The tone mixes horror and satire, in the vein of Lethal Company or R.E.P.O., with its own lore that doesn’t follow Backrooms canon."],
 meta:[[["Tipo","Type"],["Proyecto personal, en solitario","Personal project, solo"]],
  [["Rol","Role"],["Desarrollador único: diseño, arte 3D, animación, programación, niveles e interfaz","Sole developer: design, 3D art, animation, programming, levels and UI"]],
  [["Cuándo","When"],["Desde principios de 2025 hasta junio de 2026, a ratos junto a la carrera","Early 2025 to June 2026, in spare time alongside my degree"]],
  [["Herramientas","Tools"],["Unreal Engine 5, Blueprints, Blender y el plugin de Steam","Unreal Engine 5, Blueprints, Blender and the Steam plugin"]]],
 stats:[[["Completado","Complete"],["35 %","35%"],35],[["Subniveles","Sublevels"],["5 de 16","5 of 16"],31]],
 build:[
  [["Personaje en primera persona","First-person character"],["Movimiento con Enhanced Input. La inclinación de la cabeza se limita a ±36° y se replica a los demás jugadores para animar el personaje.","Movement with Enhanced Input. Head pitch is capped at ±36° and replicated to other players to animate the character."]],
  [["Red y replicación","Networking and replication"],["Patrón cliente → servidor → multicast con eventos RPC, y sesiones online con el plugin de Steam.","Client → server → multicast pattern with RPC events, and online sessions through the Steam plugin."]],
  [["Sprint con estamina","Stamina sprint"],["Camina a 300 y corre a 600, solo hacia delante (producto escalar superior a 0,7). Al agotarse, no vuelve a correr hasta recuperar más de 10 de 20 puntos.","Walks at 300 and runs at 600, forward only (dot product above 0.7). Once exhausted, no running again until stamina is back above 10 out of 20."]],
  [["Interacción por interfaces","Interface-driven interaction"],["Un único sistema para puertas y objetos mediante una Blueprint Interface, sin acoplarlo al personaje.","A single system for doors and objects through a Blueprint Interface, decoupled from the character."]],
  [["Cámara VHS y fotos","VHS camera and photos"],["Cambia el FOV (60° o 90°), la relación de aspecto (4:3 o 16:9) y el post-proceso VHS. La foto se captura con SceneCapture2D a un Render Target.","Switches FOV (60° or 90°), aspect ratio (4:3 or 16:9) and the VHS post-process. Photos are captured with SceneCapture2D into a Render Target."]],
  [["Sentarse, tobogán y muerte","Sitting, slide and death"],["Sentarse bloquea el movimiento; el tobogán sigue una spline con un Timeline; y el monstruo agarra al jugador a un socket de su esqueleto durante 5 s.","Sitting locks movement; the slide follows a spline with a Timeline; and the monster grabs the player to a skeleton socket for 5 s."]],
  [["Puzle de los relojes y Relojhead","Clock puzzle and Relojhead"],["Cuando todos están sentados se apagan las luces y Relojhead revisa reloj por reloj: mata a quien no lo ha completado.","Once everyone is seated the lights go out and Relojhead checks clock by clock: he kills whoever hasn’t finished theirs."]],
  [["Lobby, menús y color","Lobby, menus and colour"],["Un lobby que genera a cada jugador, buscador de servidores y color del traje guardado en el Game Instance y replicado.","A lobby that spawns each player, a server browser, and suit colour stored in the Game Instance and replicated."]],
  [["Arte 3D y animación en Blender","3D art and animation in Blender"],["Traje con texturas PBR, esqueleto y physics asset propios, animaciones, monstruos y escenarios: pasillos amarillos, túneles inundados y salas industriales.","Suit with PBR textures, custom skeleton and physics asset, animations, monsters and environments: yellow hallways, flooded tunnels and industrial rooms."]]],
 chal:[
  [["Sincronizar el estado entre jugadores (sentado, vivo, con cámara, color, dirección de la cabeza) obliga a decidir qué ocurre en el servidor y qué se replica.","Syncing state between players (seated, alive, camera on, colour, head direction) means deciding what runs on the server and what gets replicated."]],
  [["El alcance: 16 pruebas distintas, cada una con mecánicas, arte y enemigos propios, eran demasiadas en solitario y junto a las clases.","Scope: 16 different challenges, each with its own mechanics, art and enemies, were too many to do solo alongside classes."]],
  [["Lección: acotar a un vertical slice, un nivel pulido y jugable de principio a fin, antes de ampliar.","Lesson: narrow to a vertical slice, one polished level playable from start to finish, before expanding."]]],
 nxt:[
  [["Sustituir las llamadas repetidas a Get All Actors Of Class por referencias guardadas o por el Game State.","Replace repeated Get All Actors Of Class calls with stored references or the Game State."]],
  [["Cambiar el sondeo cada 0,01 s de los botones de los relojes por un evento.","Swap the 0.01 s polling of the clock buttons for an event."]],
  [["Pasar la estamina de Delays a temporizadores y variables replicadas.","Move stamina from Delays to timers and replicated variables."]],
  [["Mover valores fijos a variables o Data Assets, y llevar los sistemas críticos de red a C++.","Move hard-coded values into variables or Data Assets, and bring the critical networking systems to C++."]]]},
arm:{c:"#5ef2ff",art:"art-arm",name:"ARMTRAPPED",
 pdf:"docs/Desenvolupament_de_videojocs.pdf",
 img:"images/armtrapped/armtrapped-",
 gal:[["menu","Menú principal de ARMTRAPPED con la nave y el robot","ARMTRAPPED main menu with the ship and the robot",0,"",""],
  ["tutorial","Tutorial con el texto de ayuda para usar la habilidad del brazo izquierdo","Tutorial with the help text for using the left arm ability",-1,"",""],
  ["editor-unreal","El robot en el editor de Unreal Engine 5","The robot in the Unreal Engine 5 editor",1,"El robot en el editor de Unreal Engine 5, dentro de una sala.","The robot in the Unreal Engine 5 editor, inside a room."],
  ["blueprint-animacion","Blueprint de animación que calcula la velocidad hacia delante con un producto escalar","Animation Blueprint computing forward speed with a dot product",2,"Blueprint de animación: la velocidad hacia delante sale de un producto escalar.","Animation Blueprint: forward speed comes from a dot product."],
  ["blendspace","Blend Space BS_Robot en el editor","BS_Robot Blend Space in the editor",2,"El Blend Space que mezcla las animaciones del robot.","The Blend Space that mixes the robot’s animations."],
  ["puerta-editor","La puerta en el editor, con su zona de activación","The door in the editor, with its trigger volume",4,"La puerta en el editor, con su zona de activación.","The door in the editor, with its trigger volume."],
  ["puerta-modelado","La puerta modelada en Blender, dividida en piezas","The door modelled in Blender, split into pieces",4,"La puerta modelada en Blender, dividida en piezas.","The door modelled in Blender, split into pieces."],
  ["sala-puerta-cofre","Sala con una puerta y un cofre","Room with a door and a chest",6,"Una sala con su puerta y un cofre.","A room with its door and a chest."],
  ["pasillo","Pasillo de uno de los niveles","Corridor from one of the levels",6,"Un pasillo de uno de los niveles.","A corridor from one of the levels."],
  ["robot-gancho","El robot con el brazo del gancho","The robot with the hook arm",8,"El robot y su brazo de gancho.","The robot and its hook arm."],
  ["brazo-arma","El brazo de arma con pinchos, modelado en Blender","The spiked weapon arm, modelled in Blender",8,"El brazo de arma, modelado en Blender.","The weapon arm, modelled in Blender."],
  ["escorpion","Enemigo escorpión con su esqueleto en Blender","Scorpion enemy with its skeleton in Blender",8,"El escorpión enemigo con su esqueleto.","The scorpion enemy with its skeleton."]],
 sub:["Puzles 3D en tercera persona","Third-person 3D puzzler"],
 alt:["Ilustración pixelada de un robot con un gancho que sostiene un cubo, frente a una puerta","Pixel illustration of a robot with a hook holding a cube, in front of a door"],
 st:["Terminado y jugable","Finished and playable"],
 tag:["Un robot atrapado en una mazmorra y cuatro brazos intercambiables para salir.","A robot trapped in a dungeon and four swappable arms to get out."],
 pitch:["El robot resuelve puzles sala a sala con cuatro brazos (gancho, enchufe, arma y linterna), pero solo puede llevar dos a la vez. Parte de los santuarios de Zelda: Breath of the Wild: salas pequeñas con puzles, donde cada nivel da una habilidad nueva y obliga a combinarla con las anteriores.","The robot solves puzzles room by room with four arms (hook, plug, weapon and flashlight), but can only carry two at a time. It starts from the shrines in Zelda: Breath of the Wild: small puzzle rooms where each level grants a new ability and forces you to combine it with the previous ones."],
 meta:[[["Tipo","Type"],["Treball de Recerca de Bachillerato en el IES Terrassa, con Matrícula de Honor","Baccalaureate research project at IES Terrassa, graded with top honours"]],
  [["Rol","Role"],["Individual: producción, diseño, arte 3D, animación, programación, interfaz y empaquetado","Solo: production, design, 3D art, animation, programming, UI and packaging"]],
  [["Cuándo","When"],["2023","2023"]],
  [["Herramientas","Tools"],["Unreal Engine 5, Blueprints y Blender; ejecutable para Windows","Unreal Engine 5, Blueprints and Blender; Windows executable"]]],
 stats:[[["Completado","Complete"],["100 %","100%"],100],[["Niveles (tutorial + 4)","Levels (tutorial + 4)"],["5","5"],null],[["Brazos intercambiables","Swappable arms"],["4","4"],null],[["Memoria","Report"],["61 páginas","61 pages"],null]],
 build:[
  [["Cuatro brazos intercambiables","Four swappable arms"],["Gancho, enchufe, arma y linterna. Lleva dos a la vez y los cambia con las teclas 1 a 4; cada brazo tiene su propio rig y Animation Blueprint.","Hook, plug, weapon and flashlight. Carries two at a time and swaps them with keys 1 to 4; each arm has its own rig and Animation Blueprint."]],
  [["Personaje y cámara","Character and camera"],["WASD y cámara orbital con Enhanced Input, y un Blend Space que mezcla reposo y caminar según la velocidad.","WASD and an orbital camera with Enhanced Input, plus a Blend Space that blends idle and walking by speed."]],
  [["Agarrar sin físicas","Grabbing without physics"],["Un truco de dos cubos, uno en el suelo y otro pegado al gancho, que intercambian visibilidad. Al soltarlo se coloca delante del robot con Teleport.","A two-cube trick: one on the floor and one attached to the hook, swapping visibility. When dropped, it is placed in front of the robot with Teleport."]],
  [["Máquinas, puertas y electricidad","Machines, doors and electricity"],["Una puerta que se divide en 4 piezas, puerta eléctrica, plataforma elevadora y puente activado con el enchufe, todo con TriggerBox y variables de estado.","A door that splits into 4 pieces, an electric door, a lift platform and a bridge activated with the plug, all built with TriggerBoxes and state variables."]],
  [["Enemigos con IA","Enemy AI"],["Persiguen con AI Move To al entrar en su zona y atacan; si te alcanzan, se reinicia el nivel. Se eliminan con el arma a distancia.","They chase with AI Move To once you enter their zone, then attack; if they connect, the level restarts. They can be removed with the ranged weapon."]],
  [["Cinco niveles","Five levels"],["Un tutorial y cuatro niveles. El último es un laberinto sin luz donde la linterna es imprescindible y se usan las cuatro habilidades.","A tutorial and four levels. The last is an unlit maze where the flashlight is essential and all four abilities are used."]],
  [["Interfaz y sonido","UI and sound"],["Menú principal, HUD con iconos de cada brazo y textos de ayuda contextuales, más música y efectos para pasos, puertas, habilidades y enemigos.","Main menu, a HUD with an icon for each arm and contextual help text, plus music and effects for footsteps, doors, abilities and enemies."]],
  [["Arte, animación y cinemáticas","Art, animation and cinematics"],["Robot, enemigos, brazos y escenarios modelados en Blender, con esqueletos propios, y dos cinemáticas renderizadas: intro y final.","Robot, enemies, arms and environments modelled in Blender with custom skeletons, plus two rendered cinematics: intro and ending."]],
  [["Empaquetado para Windows","Windows packaging"],["Ejecutable independiente, sin instalar el editor, en tres formatos: juego completo, versión sin cinemáticas y vídeo de la partida.","Standalone executable, no editor install needed, in three formats: full game, version without cinematics and a gameplay video."]]],
 chal:[
  [["Empezar Unreal desde cero: el nivel 0 fue el más difícil. Aprendí con unos 25 tutoriales y construyendo cada pieza una a una.","Starting Unreal from zero: level 0 was the hardest. I learned from about 25 tutorials, building each piece one at a time."]],
  [["Sincronizar animaciones con objetos: teletransporte a posiciones exactas y bloqueo temporal de los controles.","Syncing animations with objects: teleporting to exact positions and temporarily locking controls."]],
  [["Comunicar Blueprints entre sí: usé el Game Instance para el estado global.","Making Blueprints talk to each other: I used the Game Instance for global state."]],
  [["Un bug sin resolver: en algunos ordenadores las cinemáticas se ven en blanco tras exportar. Lo mitigué con una versión sin cinemáticas y un vídeo de la partida.","One unresolved bug: on some computers the cinematics show as a blank screen after export. I worked around it with a version without cinematics and a gameplay video."]]],
 nxt:[
  [["Un Blueprint padre con clases hijas para puertas, máquinas y brazos, en vez de repetir lógica casi idéntica.","A parent Blueprint with child classes for doors, machines and arms, instead of repeating near-identical logic."]],
  [["Eventos de solapamiento, Blueprint Interfaces y Event Dispatchers en lugar de eventos que se reevalúan solos.","Overlap events, Blueprint Interfaces and Event Dispatchers instead of events that keep re-evaluating themselves."]],
  [["Sockets para agarrar objetos, y AI Perception con Behavior Trees para los enemigos.","Sockets for grabbing objects, and AI Perception with Behavior Trees for enemies."]],
  [["Checkpoints con Save Game, playtests desde el principio, y un repositorio en GitHub con página en itch.io.","Checkpoints with Save Game, playtests from the start, and a GitHub repository with an itch.io page."]]]}
};
const VS=[
 [["Año","Year"],["2025–2026","2025–2026"],["2023","2023"]],
 [["Contexto","Context"],["Proyecto personal","Personal project"],["Treball de Recerca de Bachillerato, Matrícula de Honor","Baccalaureate research project, top honours"]],
 [["Jugadores","Players"],["Cooperativo en red con Steam","Online co-op through Steam"],["Un jugador, sin conexión","Single-player, offline"]],
 [["Estado","Status"],["Prototipo en pausa (35 %)","Prototype on hold (35%)"],["Terminado y jugable","Finished and playable"]],
 [["Lo que más aprendí","Biggest takeaway"],["Replicación, RPC y sesiones online","Replication, RPCs and online sessions"],["Unreal Engine desde cero y el ciclo completo de un juego","Unreal Engine from zero and a game’s full cycle"]]];
const GK=["mid","arm"];let gi=0;
function buildHTML(g){
 const f=(g.gal||[]).slice(1).filter(x=>x[3]>=0),n=g.build.length,cuts=[...new Set(f.map(x=>x[3]))].sort((a,b)=>a-b);
 if(!cuts.includes(n))cuts.push(n);let h="",prev=0;
 cuts.forEach(c=>{const it=g.build.slice(prev,c);
  if(it.length)h+=`<div class="ar-inv">${it.map(b=>`<div class="ar-it"><b>${t(b[0])}</b><p>${t(b[1])}</p></div>`).join("")}</div>`;
  const fs=f.filter(x=>x[3]===c);
  if(fs.length)h+=`<div class="ar-figs${fs.length>2?" three":fs.length>1?" two":""}">${fs.map(x=>`<figure><img src="${g.img}${x[0]}.webp" alt="${t([x[1],x[2]])}" loading="lazy" decoding="async"><figcaption>${t([x[4],x[5]])}</figcaption></figure>`).join("")}</div>`;
  prev=c});
 return h}
function renderGames(){
 $("#carts").innerHTML=GK.map((k,i)=>{const g=AR[k],on=i===gi;return `<div class="ar-cw${on?" on":""}"><button class="ar-cart" data-g="${k}" aria-pressed="${on}" style="--gc:${g.c}"><span class="ar-grip"></span><span class="ar-lab"><svg viewBox="0 0 160 120" role="img" aria-label="${t(g.alt)}"><use href="#${g.art}"/></svg><b>${g.name}</b><small>${t(g.sub)}</small></span><span class="ar-ft"><i class="ar-led"></i>${X(on?"g_loaded":"g_load")}</span><span class="ar-pins"></span></button></div>`}).join("");
 $$(".ar-cart").forEach(b=>b.onclick=()=>pick(GK.indexOf(b.dataset.g),true));
 const g=AR[GK[gi]],s=$("#gscr");s.style.setProperty("--gc",g.c);
 s.innerHTML=`<div class="ar-bar"><h2 class="ar-gt">${g.name}</h2><span class="ar-st">${t(g.st)}</span></div>
<div class="ar-two"><div class="ar-left"><figure class="ar-art">${g.gal?`<img src="${g.img}${g.gal[0][0]}.webp" alt="${t([g.gal[0][1],g.gal[0][2]])}" width="1600" height="720" decoding="async">`:`<svg viewBox="0 0 160 120" role="img" aria-label="${t(g.alt)}"><use href="#${g.art}"/></svg>`}</figure>${g.gal?g.gal.filter(x=>x[3]===-1).map(x=>`<figure class="ar-art ar-art2"><img src="${g.img}${x[0]}.webp" alt="${t([x[1],x[2]])}" loading="lazy" decoding="async"></figure>`).join(""):""}</div>
<div><p class="ar-tag">${t(g.tag)}</p><p>${t(g.pitch)}</p><dl class="ar-meta">${g.meta.map(m=>`<dt>${t(m[0])}</dt><dd>${t(m[1])}</dd>`).join("")}</dl></div></div>
<div class="ar-hud">${g.stats.map(x=>`<div class="ar-stat"><span>${t(x[0])}</span><b>${t(x[1])}</b>${x[2]!=null?`<div class="ar-seg" role="img" aria-label="${t(x[1])}">${Array.from({length:20},(_,i)=>`<i${i<Math.round(x[2]/5)?' class="f"':""}></i>`).join("")}</div>`:""}</div>`).join("")}</div>
<h3 class="ar-h">${X("g_h_build")}</h3>${buildHTML(g)}
<div class="ar-cols"><div><h3 class="ar-h">${X("g_h_chal")}</h3><ul class="ar-ul">${g.chal.map(c=>`<li>${t(c[0])}</li>`).join("")}</ul></div><div><h3 class="ar-h">${X("g_h_next")}</h3><ul class="ar-ul">${g.nxt.map(c=>`<li>${t(c[0])}</li>`).join("")}</ul></div></div>
${g.pdf?`<div class="ar-pdf"><h3 class="ar-h">${t(["Memoria del Treball de Recerca","Research project report"])}</h3><p>${t(["Lee aquí la memoria completa del proyecto ARMTRAPPED.","Read the full written report of the ARMTRAPPED project here."])}</p><div class="ar-pdfb"><a class="ar-key" href="${g.pdf}" target="_blank" rel="noopener">${t(["Ver PDF","View PDF"])}</a><a class="ar-key" href="${g.pdf}" download>${t(["Descargar","Download"])}</a></div></div>`:""}
<p class="ar-soon">${X("g_soon")}</p>`;
 $("#vs").innerHTML=`<thead><tr><th scope="col"><span class="sr" style="position:absolute;left:-9999px">${X("g_vs_t")}</span></th><th scope="col">Midrooms</th><th scope="col">ARMTRAPPED</th></tr></thead><tbody>${VS.map(r=>`<tr><th scope="row">${t(r[0])}</th><td>${t(r[1])}</td><td>${t(r[2])}</td></tr>`).join("")}</tbody>`;
 const thr=$(".ar-thr");if(thr){const o=thr.querySelector(".ar-side");if(o)o.remove();const sd=AR.mid.gal.find(x=>x[3]===-2),h2=thr.querySelector(".ar-h2");
  if(sd&&h2){const fg=document.createElement("figure");fg.className="ar-side";fg.innerHTML=`<img src="${AR.mid.img}${sd[0]}.webp" alt="${t([sd[1],sd[2]])}" loading="lazy" decoding="async">`;h2.after(fg)}}
 const w=$(".ar-vsw");if(w)w.setAttribute("aria-label",X("g_vs_h"));
}
function pick(i,focus){
 if(i===gi||i<0||i>=GK.length)return;gi=i;renderGames();
 const s=$("#gscr");s.classList.remove("boot");void s.offsetWidth;s.classList.add("boot");
 if(focus)$$(".ar-cart")[i].focus({preventScroll:true});
}
$("#rlang").onclick=()=>setLang(L==="es"?"en":"es");
addEventListener("keydown",e=>{if(cur==="games"&&(e.key==="ArrowLeft"||e.key==="ArrowRight")&&!e.target.closest(".ar-vsw"))pick(gi+(e.key==="ArrowRight"?1:-1),true)});
