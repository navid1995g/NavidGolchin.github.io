const $=selector=>document.querySelector(selector);
const select=(selector,fn)=>document.querySelectorAll(selector).forEach(button=>{
  button.addEventListener('click',()=>{
    document.querySelectorAll(selector).forEach(x=>x.setAttribute('aria-pressed',String(x===button)));
    fn(button);
  });
});
const control=$('#angle');
if(control){
  // Points are the native page locations of individual panels in the two source figures.
  const panels=[
    {el:$('.air'),xs:[13,366,716,1070],ys:[11,325,635],w:325,h:179,source:[1412,932],name:'Air only'},
    {el:$('.alloy'),xs:[15,358,701,1043],ys:[11,322,637],w:313,h:172,source:[1372,925],name:'Air and shape memory alloy wire'}
  ];
  const show=()=>{
    const value=Number(control.value),index=(value-10)/5;
    $('#angleValue').textContent=value+'°';
    control.setAttribute('aria-valuetext',value+' degrees');
    control.style.setProperty('--pc',100*index/11+'%');
    for(const {el,xs,ys,w,h,source,name} of panels){
      const x=xs[index%4], y=ys[Math.floor(index/4)];
      el.style.backgroundSize=(100*source[0]/w)+'% '+(100*source[1]/h)+'%';
      el.style.backgroundPosition=(x*100/(source[0]-w))+'% '+(y*100/(source[1]-h))+'%';
      el.setAttribute('aria-label',name+' at '+value+' degrees');
    }
  };
  control.addEventListener('input',show);show();
}
select('[data-trial]',b=>{
  const n=Number(b.dataset.trial),el=$('#trace');
  el.src='assets/traces-'+(n<60?'low':'high')+'.png';
  el.style.top=([55,65].includes(n)?'-110.5%':'0');
  el.alt=n+' degree target angle, compressed air versus wire-assisted actuation.';
  document.querySelectorAll('.single-crop img').forEach((image,i)=>{
    image.src=el.src;
    image.style.top=el.style.top;
    image.alt=(i?'Air with alloy wire':'Air only')+', '+n+' degree trial';
  });
  $('#tracecaption').textContent=n+'° target over 70 seconds. The red line is the target. The green trace is the measured bend angle.';
});
const experiments={
  delay:['Total delay in vehicle-hours',[417.71,399.62,124.58],'reduced total delay'],
  time:['Travel time in vehicle-hours',[797.44,781.34,518.61],'reduced total travel time'],
  avg:['Average delay in seconds per vehicle',[116.36,110.32,33.37],'reduced average delay'],
  through:['Vehicles served',[12923,13040,13437],'increased throughput']
};
select('[data-metric]',b=>{
  const key=b.dataset.metric,[units,n,verb]=experiments[key];
  $('#units').textContent=units;
  const decimals=key==='through'?0:2;
  document.querySelectorAll('.bars .bar').forEach((row,i)=>{
    row.querySelector('i').style.width=100*n[i]/Math.max(...n)+'%';
    row.querySelector('b').textContent=n[i].toLocaleString('en-US',{minimumFractionDigits:decimals,maximumFractionDigits:decimals});
  });
  $('#result').textContent='Learning-based MPC '+verb+' by '+Math.abs((n[2]/n[0]-1)*100).toFixed(1)+'% compared with no control.';
});
select('[data-map]',b=>{
  const isEvents=b.dataset.map==='route';
  $('#map').src='assets/'+b.dataset.map+'.png';
  $('#map').alt=isEvents?'Map of disengagements and the 50-foot buffer':'Pilot route with stops, traffic lights and stop signs';
  $('#maplabel').textContent=isEvents?'The blue band marks the 50-foot buffer along the pilot route.':'The blue line shows the campus route and the green line leads to the overnight parking area.';
});

// Study photographs keep the same space as visitors change views.
select('[data-robot]',button=>{
  const detail=button.dataset.robot==='detail';
  $('#robot-detail').hidden=!detail;
  $('#robot-full').hidden=detail;
  $('#robot-note').textContent=detail?'The center opening exposes the gear teeth. The black pads at the fingertips make contact with the object.':'The gripper mounts to the end of a slide above the chassis. Four Mecanum wheels support the robot.';
});
const rigParts=[
  ['1   Linear actuator','The actuator body rests in the center support. Its rod extends to the right, toward the spring.'],
  ['2   Load cell','The load cell sits between the actuator rod and the spring seat. Force passes through the sensor as the rod advances.'],
  ['3   Compression spring','The moving seat compresses the spring against the fixed end plate. The spring pushes back through the load cell.']
];
select('[data-part]',button=>{
  const [name,detail]=rigParts[Number(button.dataset.part)];
  $('#part-name').textContent=name;
  $('#part-note').textContent=detail;
});
select('[data-rail]',button=>{
  const wide=button.dataset.rail==='wide';
  $('#rail-wide').hidden=!wide;
  $('#rail-detail').hidden=wide;
  $('#rail-note').textContent=wide?'The motor at left turns the screw. The orange carriage moves the microphone along the rail.':'The microphone sits on top of the carriage. Its capsule faces the speaker on the right.';
});
select('[data-khz]',button=>{
  const f=Number(button.dataset.khz);
  $('#lambda').textContent=(343/f)+' mm';
  $('.scale i').style.width=(100/f)+'%';
});
const assemblies={
  lifter:['Pneumatic lift','The tray, cylinder, electronics and two parallel links on an aluminum extrusion frame.'],
  arm:['Hinged arm','Clamped arm with its pivot, cylinder mount and two blue air lines.']
};
document.querySelectorAll('[data-photo]').forEach(btn=>btn.addEventListener('click',()=>{
  const k=btn.dataset.photo;
  const [title,alt]=assemblies[k];
  $('#assembly-name').textContent=title;
  $('#assembly-photo').alt=alt;
  $('#assembly-photo').src='assets/'+k+'.jpg';
  $('#assembly').showModal();
}));
if($('#assembly')) $('#assembly').addEventListener('click',e=>{
  if(e.target===$('#assembly')) e.target.close();
});
document.querySelectorAll('.workshop video').forEach(v=>v.addEventListener('play',()=>{
  document.querySelectorAll('video').forEach(other=>{ if(other!==v) other.pause(); });
}));
