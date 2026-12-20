const $=s=>document.querySelector(s);
const NS='http://www.w3.org/2000/svg';
// build spikes + droplets
const spikes=$('#spikes'), drops=$('#droplets');
for(let i=0;i<46;i++){
  const x=300+i*13.5, h=90+Math.sin(i*1.7)*55+((i*37)%70), w=9+((i*13)%8);
  const p=document.createElementNS(NS,'path');
  p.setAttribute('d',`M${x-w} 565 L${x} ${565-h} L${x+w} 565 Z`);
  p.setAttribute('opacity',.92); spikes.appendChild(p);
}
for(let i=0;i<60;i++){
  const c=document.createElementNS(NS,'circle');
  c.setAttribute('cx',300+((i*53)%620)); c.setAttribute('cy',330+((i*71)%210));
  c.setAttribute('r',2+((i*7)%5)); drops.appendChild(c);
}
const stages=['LIQUID BLACK','THE HAND RISES','THE EMBLEM','THE BURST','THE CHASSIS','THE BODY FORMS','ARRIVE'];
const dots=$('#dots'); stages.forEach(()=>{const i=document.createElement('i');dots.appendChild(i)});
const label=$('#stageLabel');
let timers=[], anims=[];
function setStage(n){label.textContent=stages[n];[...dots.children].forEach((d,i)=>d.classList.toggle('on',i<=n));}
function A(el,frames,opts){const a=el.animate(frames,{fill:'both',easing:'cubic-bezier(.22,.8,.24,1)',...opts});anims.push(a);return a;}
function T(fn,ms){timers.push(setTimeout(fn,ms));}
function reset(){
  timers.forEach(clearTimeout);timers=[];anims.forEach(a=>{try{a.cancel()}catch(e){}});anims=[];
  const init={puddle:'',hand:'',emblem:'',spikes:'',droplets:'',chassis:'',suv:'',shine:''};
  Object.keys(init).forEach(id=>{const el=document.getElementById(id);el.removeAttribute('style');});
  $('#hand').setAttribute('opacity',0);$('#chassis').setAttribute('opacity',0);$('#suv').setAttribute('opacity',0);
  $('#spikes').style.opacity=0;$('#droplets').style.opacity=0;
  $('#emblem').style.transform='translate(845px,548px) scale(1,.34)';
  $('#emblem').style.transformOrigin='0 0';
  $('#puddle').style.transformOrigin='600px 565px';
  $('#hand').style.transformOrigin='520px 575px';
  $('#spikes').style.transformOrigin='600px 565px';
  $('#suv').style.transformOrigin='600px 420px';
  $('#chassis').style.transformOrigin='600px 430px';
  setStage(0);
}
function finalFrame(){
  reset();
  $('#puddle').style.opacity=0;$('#emblem').style.opacity=0;$('#hand').style.opacity=0;
  $('#suv').setAttribute('opacity',1);setStage(6);
}
function play(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){finalFrame();return;}
  reset();
  const puddle=$('#puddle'),hand=$('#hand'),emblem=$('#emblem'),sp=$('#spikes'),dr=$('#droplets'),ch=$('#chassis'),suv=$('#suv');
  // 0 puddle spreads
  A(puddle,[{transform:'scale(.55,.4)',opacity:0},{transform:'scale(1.04,1.05)',opacity:1,offset:.7},{transform:'scale(1,1)',opacity:1}],{duration:1100});
  A(emblem,[{opacity:0},{opacity:1}],{duration:500,delay:500});
  // 1 hand rises
  T(()=>setStage(1),1100);
  hand.setAttribute('opacity',1);
  A(hand,[{transform:'translate(-40px,190px) scale(.82) rotate(-7deg)',opacity:0},{transform:'translate(0,18px) scale(1) rotate(0deg)',opacity:1,offset:.75},{transform:'translate(28px,6px) rotate(3deg)',opacity:1}],{duration:1600,delay:1000});
  // 2 grab + lift emblem upright
  T(()=>setStage(2),2700);
  A(hand,[{transform:'translate(28px,6px) rotate(3deg)'},{transform:'translate(165px,72px) rotate(10deg)',offset:.45},{transform:'translate(72px,-118px) rotate(2deg)'}],{duration:1700,delay:2600});
  A(emblem,[{transform:'translate(845px,548px) scale(1,.34)'},{transform:'translate(845px,520px) scale(1,.55)',offset:.35},{transform:'translate(700px,330px) scale(1,1)'}],{duration:1700,delay:2750});
  // hand melts, emblem hovers, ripples
  A(hand,[{transform:'translate(72px,-118px)',opacity:1},{transform:'translate(30px,90px) scale(1,.55)',opacity:0}],{duration:1100,delay:4300});
  A(emblem,[{transform:'translate(700px,330px)'},{transform:'translate(612px,300px)'}],{duration:1000,delay:4300});
  [1,2].forEach((n,i)=>{const r=$('#ripple'+n);A(r,[{opacity:.55,transform:'scale(.55)'},{opacity:0,transform:'scale(1.25)'}],{duration:1400,delay:4300+i*260});r.style.transformOrigin='600px 562px';});
  // 3 spikes burst
  T(()=>setStage(3),5300);
  A(sp,[{opacity:0,transform:'scale(1,.05)'},{opacity:1,transform:'scale(1,1.12)',offset:.55},{opacity:1,transform:'scale(1,.92)'}],{duration:900,delay:5300});
  A(dr,[{opacity:0,transform:'translateY(70px)'},{opacity:1,transform:'translateY(-30px)',offset:.6},{opacity:0,transform:'translateY(10px)'}],{duration:1300,delay:5350});
  A(puddle,[{opacity:1},{opacity:.25}],{duration:700,delay:5600});
  // 4 chassis assembles, spikes sink
  T(()=>setStage(4),6300);
  A(sp,[{opacity:1,transform:'scale(1,.92)'},{opacity:0,transform:'scale(1,.08)'}],{duration:900,delay:6250});
  ch.setAttribute('opacity',1);
  A(ch,[{opacity:0,transform:'translateY(46px) scale(.94)'},{opacity:1,transform:'translateY(0) scale(1)'}],{duration:1300,delay:6350});
  A(emblem,[{transform:'translate(612px,300px) scale(1)',opacity:1},{transform:'translate(542px,395px) scale(.78)',opacity:0}],{duration:900,delay:6400});
  // 5 body forms over chassis
  T(()=>setStage(5),7700);
  suv.setAttribute('opacity',1);
  A(suv,[{opacity:0,transform:'translateY(-34px) scale(.985)'},{opacity:1,transform:'translateY(0) scale(1)'}],{duration:1500,delay:7700});
  A(ch,[{opacity:1},{opacity:0}],{duration:900,delay:7900});
  A(puddle,[{opacity:.25},{opacity:0}],{duration:900,delay:8000});
  // 6 shine + settle
  T(()=>setStage(6),9200);
  A($('#shine'),[{transform:'translateX(0) skewX(-18deg)'},{transform:'translateX(1500px) skewX(-18deg)'}],{duration:1300,delay:9200,easing:'ease-in-out'});
  A(suv,[{transform:'scale(1)'},{transform:'scale(1.012)'},{transform:'scale(1)'}],{duration:1600,delay:9200});
}
$('#replay').addEventListener('click',play);
play();
// configurator
const paints=[['Liquid Black','#050506'],['Graphite','#34383d'],['Pearl White','#e9e7e1'],['British Green','#123c2e'],['Deep Blue','#12294d'],['Crimson','#6d0f16'],['Sand','#b49b72'],['Silver','#aeb6bc']];
const sw=$('#swatches');
paints.forEach(([name,color])=>{
  const b=document.createElement('button');b.type='button';b.title=name;b.setAttribute('aria-label',name);b.style.background=color;
  b.onclick=()=>{$('#configCar').style.background=`linear-gradient(160deg, ${color}, #050506 130%)`;$('#configNote').textContent=`${name} · Red interior · Chrome emblem`;};
  sw.appendChild(b);
});
$('#driveForm').addEventListener('submit',e=>{e.preventDefault();$('#formNote').textContent='Thank you — this concept demo does not send or store your details.';e.target.reset();});
