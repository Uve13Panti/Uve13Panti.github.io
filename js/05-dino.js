const cv=$("#game"),g=cv.getContext("2d"),SPR=new Image();SPR.src="data:image/png;base64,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";
const W=600,H=190,OY=40,WW=3600,GROUND=93,FEET=140,GW=150,GH=130;
const TY={S:{w:17,h:35,y:105,x:446},L:{w:25,h:50,y:90,x:652}};
const gates=[[700,"p0"],[1540,"p4"],[2320,"p5"],[3140,"p6"]];
const obs=[[260,"L",1],[480,"S",2],[1040,"L",2],[1290,"S",2],[1880,"L",1],[2090,"S",2],[2660,"L",2],[2930,"S",1]].map(([x,t,n])=>{const D=TY[t];return{x,t,n,w:D.w*n,h:D.h,y:D.y}});
const clouds=[[80,40],[260,62],[470,34],[650,58],[860,42],[1040,66],[1240,36],[1440,60],[1650,40]];
const d={x:60,y:GROUND,v:0,face:1,jump:false,kb:0,hit:0,t:0,dist:0};
const K={},pt={on:false,x:0,y:0,t:0,w:4000};
let vis=true,cam=0,last=0,hi=0,tm=0,gc,gdk=false,ga="#d6246e",hold=0,lock=-1,hz=0;
try{hi=+localStorage.getItem("hi")||0}catch(e){}
new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(cv);
const im=(sx,sy,sw,sh,dx,dy,dw,dh)=>g.drawImage(SPR,sx,sy,sw,sh,dx,dy,dw,dh);
const rn=(a,b)=>a+Math.random()*(b-a);
function buildGate(){
  const s=getComputedStyle(document.documentElement),dk=s.getPropertyValue("--ginv").trim()==="1";
  let a=s.getPropertyValue("--acc").trim();
  if(dk)a="#"+[1,3,5].map(i=>(255-parseInt(a.substr(i,2),16)).toString(16).padStart(2,"0")).join("");
  ga=a;gdk=dk;gc=document.createElement("canvas");gc.width=GW*2;gc.height=GH*2;
  const x=gc.getContext("2d"),R=(p,q,r,u)=>x.fillRect(p,q,r,u);x.scale(2,2);x.fillStyle="#535353";
  R(49,0,52,4);R(46,2,58,2);R(43,4,64,126);
  R(4,86,39,16);R(4,46,17,56);R(6,42,13,4);R(27,30,16,14);R(27,14,14,30);R(29,11,10,3);
  R(107,62,22,16);R(112,22,17,56);R(114,18,13,4);R(129,40,7,11);R(136,22,12,29);R(138,19,8,3);
  x.globalCompositeOperation="destination-out";
  R(62,10,2,62);R(74,10,2,62);R(86,10,2,62);R(12,48,2,46);R(120,26,2,46);R(141,26,2,22);R(33,16,2,24);R(51,79,48,51);
  x.globalCompositeOperation="source-over";x.fillStyle=a;R(55,80,40,1);R(53,81,44,49);
  x.globalCompositeOperation="destination-out";R(88,106,3,3);
}
const _col=col;col=()=>{_col();buildGate()};buildGate();
function lab2(s){if(s.length<=16)return[s];const m=s.length/2;let b=-1;for(let i=0;i<s.length;i++)if(s[i]===" "&&(b<0||Math.abs(i-m)<Math.abs(b-m)))b=i;return b<0?[s]:[s.slice(0,b),s.slice(b+1)]}
const km={ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r",ArrowUp:"j",KeyW:"j",Space:"j"};
addEventListener("keydown",e=>{const m=km[e.code];if(m&&vis){K[m]=1;e.preventDefault()}});
addEventListener("keyup",e=>{const m=km[e.code];if(m)K[m]=0});
document.querySelectorAll(".pad button").forEach(b=>{const k=b.dataset.k,on=v=>e=>{e.preventDefault();K[k]=v};b.addEventListener("pointerdown",on(1));["pointerup","pointerleave","pointercancel"].forEach(n=>b.addEventListener(n,on(0)))});
cv.addEventListener("pointerdown",()=>{K.j=1;setTimeout(()=>K.j=0,120)});

function update(f,ms){
  tm+=ms;const dir=(K.r?1:0)-(K.l?1:0);let dx;
  if(d.hit>0){d.hit-=ms;dx=d.kb*3*f}else{dx=dir*4.5*f;if(dir)d.face=dir}
  d.x=Math.max(30,Math.min(WW-90,d.x+dx));d.dist+=Math.abs(dx);d.t+=ms;
  if(K.j&&!d.jump){d.jump=true;d.v=-10.6}
  if(d.jump){d.y+=Math.round(d.v*f);d.v+=.6*f;if(d.y>=GROUND){d.y=GROUND;d.v=0;d.jump=false}}
  const b0=d.face<0?6:8,b1=d.face<0?36:38;
  obs.forEach(o=>{if(d.hit<=0&&d.x+b0<o.x+o.w-3&&d.x+b1>o.x+3&&d.y+4<o.y+o.h&&d.y+44>o.y+2){
    d.hit=350;d.kb=dir?-dir:-d.face;const sc=Math.floor(d.dist*.025);if(sc>hi){hi=sc;try{localStorage.setItem("hi",hi)}catch(e){}}}});
  let inz=-1;gates.forEach((o,i)=>{if(d.y>GROUND-20&&Math.abs(d.x+22-(o[0]+GW/2))<22)inz=i});
  if(inz<0){lock=-1;hold=0}
  else if(inz!==lock){hz=inz;hold+=ms;if(hold>=1000){go(gates[inz][1]);lock=inz;hold=0}}
  else hold=0;
  cam=Math.max(0,Math.min(WW-W,d.x-278));
  pt.w-=ms;if(!pt.on&&pt.w<=0){pt.on=true;pt.x=W+20;pt.y=rn(14,30);pt.t=0}
  if(pt.on){pt.x-=2.4*f;pt.t+=ms;if(pt.x<-50){pt.on=false;pt.w=rn(7000,14000)}}
}
function digits(s,x,a){g.globalAlpha=a;[...s].forEach((c,i)=>im(1294+c*20,2,20,26,x+i*11,5,11,13));g.globalAlpha=1}
function draw(){
  g.setTransform(2,0,0,2,0,0);g.clearRect(0,0,W,H);
  if(pt.on)im(260+92*(Math.floor(pt.t/167)%2),2,92,80,Math.round(pt.x),Math.round(pt.y),46,40);
  g.translate(0,OY);
  clouds.forEach(c=>im(166,2,92,28,Math.round(c[0]-cam*.3),c[1],46,14));
  const k0=Math.floor(cam/600);
  for(let j=0;j<3;j++){const k=k0+j;im(2+((k*5+3)%3===0?1200:0),104,1200,24,Math.round(k*600-cam),127,600,12)}
  obs.forEach(o=>{const D=TY[o.t],sw=D.w*2*o.n;im(D.x+sw*.5*(o.n-1),2,sw,D.h*2,Math.round(o.x-cam),o.y,o.w,o.h)});
  g.fillStyle="#535353";g.font='700 9px Silkscreen,"Courier New",monospace';g.textAlign="center";
  gates.forEach(o=>{const x=Math.round(o[0]-cam);g.drawImage(gc,0,0,GW*2,GH*2,x,FEET-GH,GW,GH);lab2(T[L][o[1]+"t"]).forEach((s,i,a)=>g.fillText(s,x+GW/2,FEET-GH-6-(a.length-1-i)*11))});
  const mv=(K.l||K.r)&&!d.jump&&d.hit<=0;
  const fx=d.jump||d.hit>0?0:mv?[88,132][Math.floor(d.t/83)%2]:[44,0][Math.floor(d.t/333)%2];
  const px=Math.round(d.x-cam);
  if(d.hit<=0||Math.floor(tm/70)%2){
    g.save();g.translate(d.face<0?px+44:px,dnInv?d.y+47:d.y);g.scale(d.face<0?-1:1,dnInv?-1:1);im(1678+fx*2,2,88,94,0,0,44,47);g.restore()}
  if(hold>0){const cx=gates[hz][0]-cam+GW/2,cy=FEET-24,n=Math.min(10,Math.ceil(hold/100)),sg=Math.PI/5,O=gdk?"#fff":"#000",F=gdk?"#000":"#fff";g.lineCap="butt";
    for(let i=0;i<10;i++){const a=-Math.PI/2+i*sg+.07,b=a+sg-.14,on=i<n;
      g.globalAlpha=on?1:.3;g.strokeStyle=O;g.lineWidth=9;g.beginPath();g.arc(cx,cy,36,a,b);g.stroke();
      if(on){g.strokeStyle=F;g.lineWidth=5;g.beginPath();g.arc(cx,cy,36,a,b);g.stroke()}}
    g.globalAlpha=1}
  g.setTransform(2,0,0,2,0,0);
  if(dnStill)return;
  digits(String(Math.floor(d.dist*.025)).padStart(5,"0"),534,1);
  if(hi){g.globalAlpha=.8;im(1494,2,20,26,434,5,11,13);im(1514,2,20,26,445,5,11,13);g.globalAlpha=1;digits(String(hi).padStart(5,"0"),467,.8)}
}
function loop(t){const ms=Math.min(t-last,50);last=t;if(vis&&SPR.complete&&!dnStill){update(ms/16.667,ms);draw()}requestAnimationFrame(loop)}
requestAnimationFrame(loop);
// Dino del revés: se activa/desactiva con el enlace "Ejecutar Diagnósticos de red de Windows"
let dnInv=0;
const dnDiag=document.querySelector('#off a[data-i18n="off_3"]');
if(dnDiag)dnDiag.addEventListener("click",e=>{e.preventDefault();dnInv^=1});
// Escena estática (sin juego) para la lista de proyectos: dinoStill(1) congela y dinoStill(0) reanuda donde se quedó
let dnStill=0,dnBak=null;
function dinoStill(on){
  if(on&&!dnStill){
    dnBak={d:{...d},pt:{...pt},cam,hold,lock};
    Object.assign(d,{x:60,y:GROUND,v:0,face:1,jump:false,hit:0,t:0,dist:0});
    cam=0;hold=0;lock=-1;K.l=K.r=K.j=0;
    Object.assign(pt,{on:true,x:150,y:80,t:0});
    dnStill=1;if(SPR.complete)draw();else SPR.addEventListener("load",()=>{if(dnStill)draw()});
  }else if(!on&&dnStill){
    Object.assign(d,dnBak.d);Object.assign(pt,dnBak.pt);cam=dnBak.cam;hold=dnBak.hold;lock=dnBak.lock;dnStill=0;
  }
}
