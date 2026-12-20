const $=s=>document.querySelector(s);

// Configurator (normal interactive control, no animation sequence)
const paints=[['Liquid Black','#050506'],['Graphite','#34383d'],['Pearl White','#e9e7e1'],['British Green','#123c2e'],['Deep Blue','#12294d'],['Crimson','#6d0f16'],['Sand','#b49b72'],['Silver','#aeb6bc']];
const sw=$('#swatches');
paints.forEach(([name,color])=>{
  const b=document.createElement('button');
  b.type='button'; b.title=name; b.setAttribute('aria-label',name); b.style.background=color;
  b.onclick=()=>{$('#configCar').style.background=`linear-gradient(160deg, ${color}, #050506 130%)`;$('#configNote').textContent=`${name} \u00b7 Red interior \u00b7 Chrome emblem`;};
  sw.appendChild(b);
});

// Test-drive form (front-end only)
$('#driveForm').addEventListener('submit',e=>{
  e.preventDefault();
  $('#formNote').textContent='Thank you. This is a concept demo, so nothing was sent.';
  e.target.reset();
});
