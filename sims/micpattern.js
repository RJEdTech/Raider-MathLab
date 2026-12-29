(function(){
'use strict';
const {clamp,txt,PAL,FONT,atLeast}=BioLab.h;
const rr=(ctx,x,y,w,h,r)=>BioLab.h.rr(ctx,x,y,Math.max(2,w),Math.max(2,h),Math.min(r,Math.max(1,w)/2,Math.max(1,h)/2));
/* Which way should the mic face? Polar coordinates and polar functions (AP Precalculus Unit 3B).
   A microphone's pickup pattern is a polar function r = f(θ): θ is the direction a sound comes from (0° = straight at the front of the mic),
   r is how strongly the mic picks it up compared with the front (1 = full).
   Cardioid: r = (1 + cos θ)/2. Omnidirectional: r = 1. Figure-8: r = |cos θ|. These are the ideal textbook patterns; real mics only approximate them. */
const PATS={card:{n:'Cardioid',f:t=>(1+Math.cos(t))/2,eq:'r = (1 + cos θ) ÷ 2'},omni:{n:'Omnidirectional',f:t=>1,eq:'r = 1'},fig8:{n:'Figure-8',f:t=>Math.abs(Math.cos(t)),eq:'r = |cos θ|'}};
const pend=sim=>!!(BioLab.calcPending&&BioLab.calcPending(sim));
const stg=sim=>(sim.tour&&sim.tour.on)?(sim.tst||1):99;
function shown(sim){if(sim.tour&&sim.tour.on)return true;if(sim.p.reveal)return true;const S=sim.gutS;return !!(S&&S.g&&!pend(sim));}
const f1=v=>(Math.round(v*10)/10).toFixed(1),f3=v=>String(Math.round(v*1000)/1000),pc=v=>Math.round(v*100)+'%';
function M(sim){const p=sim.p,key=atLeast('honors')?p.pat:'card',P=PATS[key]||PATS.card,th=p.ang*Math.PI/180,r=P.f(th);return {key,P,deg:p.ang,th,r,x:r*Math.cos(th),y:r*Math.sin(th),cos:Math.cos(th)};}
function ring(ctx,x,y,w,h){ctx.strokeStyle=PAL['s1'];ctx.lineWidth=3;rr(ctx,x,y,w,h,8);ctx.stroke();}

const SIM={
 id:'micpattern',hash:'micpattern',apUnit:9,order:6,tab:'Which way should the mic face?',kind:'Simulation',prereq:['unitcircle'],next:['sprinkler','noisecancel'],
 skills:{bio:'Reading a polar graph: a direction and a distance · AP Precalculus (Unit 3B)',
  honors:'Evaluating and comparing polar functions r = f(θ) · AP Precalculus (Unit 3B), Precalculus (Unit 4)',
  ap:'Converting polar to rectangular coordinates: x = r cos θ, y = r sin θ · AP Precalculus (Unit 3B), AP Calculus BC (polar curves)'},
 card:'A streaming mic hears best from the front. Guess how much of a sound it picks up from the side, then read the answer off a polar graph.',
 title:'Which way should the mic face?',
 lede:{bio:'A microphone does not hear every direction equally. Its pickup pattern is a graph with no x and y: each point is a direction and a distance from the center. That is a polar graph.',
  honors:'The pattern is a polar function: put in an angle θ, get out a distance r. Change the function and you change which directions the mic ignores.',
  ap:'Every polar point is also an (x, y) point. Cosine and sine translate between the two, the same way they do on the unit circle.'},
 scale:'Looking down on a microphone. 0° is straight in front of it. Distance from the center is how strongly it picks up sound from that direction.',
 aspect:16/9,timeless:true,trials:false,graph:false,
 controlsTitle:'The sound',
 controls:[
  {id:'guess',label:'Your gut: how much of the sound the mic picks up',type:'range',min:0,max:100,step:1,def:80,unit:'%'},
  {id:'ang',label:'Direction the sound comes from',type:'range',min:0,max:180,step:15,def:90,unit:'°',noGut:true},
  {id:'pat',label:'Pickup pattern',type:'seg',def:'card',lvl:'honors',noGut:true,options:[{v:'card',l:'Cardioid'},{v:'omni',l:'Omni'},{v:'fig8',l:'Figure-8'}]},
  {id:'reveal',label:'Show the pickup now',type:'toggle',def:false,noGut:true}
 ],
 init(){return {};},step(){},
 metrics:[
  {id:'cos',label:'cos θ',unit:'',d:3,min:-1,max:1,get:s=>M(s).cos},
  {id:'r',label:'Pickup compared with the front, r',unit:'',d:3,min:0,max:1,get:s=>shown(s)?M(s).r:null},
  {id:'pct',label:'Pickup as a percent',unit:'%',d:1,min:0,max:100,get:s=>shown(s)?M(s).r*100:null},
  {id:'x',label:'x = r cos θ',unit:'',d:3,min:-1,max:1,lvl:'ap',get:s=>shown(s)?M(s).x:null},
  {id:'y',label:'y = r sin θ',unit:'',d:3,min:-1,max:1,lvl:'ap',get:s=>shown(s)?M(s).y:null}
 ],
 draw(sim,ctx,vdt,k){const ONT=!!(sim.tour&&sim.tour.on);k=Math.min(k,1.4);const W=800,H=450,s=stg(sim),sh=shown(sim),m=M(sim),big=k>1.25;
  ctx.fillStyle=PAL['cv-bg'];ctx.fillRect(0,0,W,H);
  txt(ctx,'Looking down on the mic',20,18,{s:14*k,w:700,b:'middle'});
  const cx=big?236:262,cy=H/2+14,R=big?138:166;
  ctx.strokeStyle=PAL['line'];ctx.lineWidth=1;[0.25,0.5,0.75,1].forEach(q=>{ctx.beginPath();ctx.arc(cx,cy,R*q,0,7);ctx.stroke();});
  for(let a=0;a<360;a+=30){const t=a*Math.PI/180;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+R*Math.cos(t),cy-R*Math.sin(t));ctx.stroke();}
  [[0,'0° front'],[90,'90°'],[180,'180° back'],[270,'270°']].forEach(([a,l])=>{const t=a*Math.PI/180;txt(ctx,l,cx+(R+14)*Math.cos(t),cy-(R+(a===90||a===270?26:12))*Math.sin(t),{s:11*k,c:PAL['cv-soft'],a:a===0?'left':a===180?'right':'center',b:'middle'});});
  txt(ctx,'0.5',cx+R*0.5+3,cy+10,{s:10*k,c:PAL['cv-soft'],b:'middle'});txt(ctx,'1',cx+R+3,cy+10,{s:10*k,c:PAL['cv-soft'],b:'middle'});
  if(s>=2){ctx.beginPath();for(let a=0;a<=360;a+=2){const t=a*Math.PI/180,r=m.P.f(t),x=cx+R*r*Math.cos(t),y=cy-R*r*Math.sin(t);a?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.closePath();ctx.fillStyle=PAL['s2'];ctx.globalAlpha=.16;ctx.fill();ctx.globalAlpha=1;ctx.strokeStyle=PAL['s2'];ctx.lineWidth=3;ctx.stroke();}
  ctx.fillStyle=PAL['cv-ink'];rr(ctx,cx-7,cy-12,14,24,5);ctx.fill();ctx.beginPath();ctx.moveTo(cx+7,cy-6);ctx.lineTo(cx+17,cy);ctx.lineTo(cx+7,cy+6);ctx.closePath();ctx.fill();
  if(s>=3||!ONT){const ex=cx+(R+2)*Math.cos(m.th),ey=cy-(R+2)*Math.sin(m.th);ctx.strokeStyle=PAL['s4'];ctx.lineWidth=2.5;ctx.setLineDash([6,5]);ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(ex,ey);ctx.stroke();ctx.setLineDash([]);
   ctx.fillStyle=PAL['s4'];ctx.beginPath();ctx.arc(ex,ey,7,0,7);ctx.fill();txt(ctx,'sound',ex+(m.deg>90?-12:12),ey,{s:11*k,w:700,c:PAL['s4'],a:m.deg>90?'right':'left',b:'middle'});
   if(sh&&s>=3){const px=cx+R*m.r*Math.cos(m.th),py=cy-R*m.r*Math.sin(m.th);ctx.strokeStyle=PAL['s1'];ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(px,py);ctx.stroke();ctx.fillStyle=PAL['s1'];ctx.beginPath();ctx.arc(px,py,6,0,7);ctx.fill();
    if(atLeast('ap')&&(s===6||s===99)){ctx.strokeStyle=PAL['cv-soft'];ctx.lineWidth=1.5;ctx.setLineDash([3,3]);ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(px,cy);ctx.moveTo(px,py);ctx.lineTo(cx,py);ctx.stroke();ctx.setLineDash([]);}}}
  if(ONT&&s<=3)ring(ctx,cx-R-60,cy-R-26,2*R+130,2*R+52);
  const RX=big?490:520,RW=W-RX-16;let ry=58;
  txt(ctx,big?`From ${m.deg}°`:`Sound from ${m.deg}°`,RX,ry,{s:13*k,w:700,b:'middle'});ry+=26*k;
  ctx.fillStyle=PAL['cv-bg2'];rr(ctx,RX,ry-10,RW,20,5);ctx.fill();
  if(sh&&s>=3){ctx.fillStyle=PAL['s1'];rr(ctx,RX,ry-10,Math.max(3,RW*m.r),20,5);ctx.fill();ry+=28*k;txt(ctx,`${pc(m.r)} of full pickup`,RX,ry,{s:15*k,w:700,c:PAL['s1'],b:'middle'});ry+=26*k;
   if(s>=4){txt(ctx,m.P.eq,RX,ry,{s:13*k,w:700,b:'middle'});ry+=22*k;
    txt(ctx,m.key==='card'?`(1 + ${f3(m.cos)}) ÷ 2 = ${f3(m.r)}`:m.key==='omni'?'r = 1 in every direction':`|${f3(m.cos)}| = ${f3(m.r)}`,RX,ry,{s:12.5*k,b:'middle'});ry+=24*k;if(ONT&&(s===4||s===5))ring(ctx,RX-10,36,RW+20,ry-40);}
   if(atLeast('ap')&&(s===6||s===99)){const y0=ry;txt(ctx,`x = ${f3(m.r)} cos ${m.deg}° = ${f3(m.x)}`,RX,ry+4,{s:12*k,b:'middle'});ry+=20*k;txt(ctx,`y = ${f3(m.r)} sin ${m.deg}° = ${f3(m.y)}`,RX,ry+4,{s:12*k,b:'middle'});ry+=22*k;if(ONT)ring(ctx,RX-10,y0-10,RW+20,ry-y0+8);}}
  else{const gv=sim.gutS&&sim.gutS.g?sim.gutS.g.guess:sim.p.guess;if(!ONT){const gx=RX+RW*gv/100;ctx.strokeStyle=PAL['s4'];ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(gx,ry-15);ctx.lineTo(gx,ry+15);ctx.stroke();txt(ctx,'your gut '+gv+'%',clamp(gx,RX+40,RX+RW-40),ry+26*k,{s:11.5*k,w:700,a:'center',c:PAL['s4'],b:'middle'});}
   else txt(ctx,'?',RX+RW/2,ry,{s:13*k,w:700,a:'center',b:'middle',c:PAL['cv-soft']});}
 },
 narrate(sim){const m=M(sim);
  if(!shown(sim))return `A sound arrives from <b>${m.deg}°</b>, measured from the front of the mic. Straight ahead the mic picks up 100%. Your gut for this direction: ${sim.p.guess}%.`;
  return `At ${m.deg}° the ${m.P.n.toLowerCase()} pattern is <b>${f3(m.r)}</b> from the center, so the mic picks up <b>${pc(m.r)}</b> of what it would from the front.`+(m.key==='card'?(m.deg===180?' Straight behind, it picks up nothing: put the keyboard and the fan there.':' The pattern shrinks to nothing straight behind the mic.'):'');},
 gut:{better:'lower',controls:['guess'],
  ask:{bio:'A streaming mic hears best from the front, 0°. A sound comes from the direction shown by the dashed line. Compared with the front, how much of it does the mic pick up? Drag to your gut guess, then lock it in.'},
  hint:{bio:'Lock in your gut. Then you will work it out from the pattern’s rule.'},
  lock(sim){const m=M(sim);return {v:Math.abs(sim.p.guess-m.r*100),guess:sim.p.guess,label:sim.p.guess+'%'};},
  solve(sim){const m=M(sim);sim.p.guess=Math.round(m.r*100);return {v:0,guess:m.r*100,label:`${pc(m.r)} (r = ${f3(m.r)})`};},
  calc:{unit:'%',d:1,tol:0.6,
   prompt:sim=>{const m=M(sim);return m.key==='card'?`The cardioid pattern is r = (1 + cos θ) ÷ 2. The sound comes from θ = <b>${m.deg}°</b>, and cos ${m.deg}° = <b>${f3(m.cos)}</b>. Find r, then write it as a percent.`:m.key==='omni'?`The omnidirectional pattern is r = 1 for every angle. The sound comes from <b>${m.deg}°</b>. What percent does the mic pick up?`:`The figure-8 pattern is r = |cos θ|. The sound comes from θ = <b>${m.deg}°</b>, and cos ${m.deg}° = <b>${f3(m.cos)}</b>. Find r as a percent.`;},
   answer:sim=>Math.round(M(sim).r*1000)/10,hint:'Put the cosine into the rule, then multiply by 100.',
   steps:sim=>{const m=M(sim);return m.key==='card'?[`1 + cos ${m.deg}° = 1 + (${f3(m.cos)}) = ${f3(1+m.cos)}.`,`Divide by 2: r = ${f3(m.r)}.`,`As a percent: <b>${f1(m.r*100)}%</b>.`]:m.key==='omni'?['r = 1 at every angle.','As a percent: <b>100.0%</b>.']:[`|cos ${m.deg}°| = |${f3(m.cos)}| = ${f3(m.r)}.`,`As a percent: <b>${f1(m.r*100)}%</b>.`];}},
  formula:sim=>{const m=M(sim);return `${m.P.eq}; at θ = ${m.deg}°, r = ${f3(m.r)}`+(atLeast('ap')?`<br>(x, y) = (r cos θ, r sin θ) = (${f3(m.x)}, ${f3(m.y)})`:'');},
  how:{bio:'Find the direction on the graph, then read how far the pattern reaches from the center.',honors:'A polar function turns each angle θ into a distance r. Evaluate it like any function.'},
  compare(sim,g){const m=M(sim),off=Math.abs(g.guess-m.r*100);const K=sim.ui&&sim.ui.calc,self=K&&K.done&&K.correct?' You evaluated the polar function yourself.':'';
   return (off<=4?`Close: within ${Math.round(off)} points.`:`You guessed ${g.guess}%. The mic picks up <b>${pc(m.r)}</b> from ${m.deg}°.`)+(m.key==='card'?' A cardioid mic gives up half its pickup at the side and all of it straight behind. Point the front at your mouth and put the noise at 180°.':'')+self;},
  again(sim){const pick=a=>a[Math.floor(Math.random()*a.length)];sim.p.ang=pick([30,45,60,90,120,135,150,180]);sim.p.guess=80;sim.p.reveal=false;}
 },
 challenges:[
  {lvl:'bio',kind:'num',q:'A cardioid mic follows r = (1 + cos θ) ÷ 2. A sound comes from 60°, and cos 60° = 0.5. What percent does the mic pick up?',answer:75,tol:0.5,unit:'%',d:0,hint:'(1 + 0.5) ÷ 2, then × 100.',explain:'1.5 ÷ 2 = 0.75, so 75%.'},
  {lvl:'bio',instant:true,q:'You stream with a cardioid mic and a loud keyboard. Where should the keyboard be?',choices:['In front of the mic, at 0°','To the side, at 90°','Behind the mic, at 180°'],correct:2,explain:'At 180°, cos θ = −1, so r = (1 − 1) ÷ 2 = 0. The pattern has a dead spot straight behind.'},
  {lvl:'honors',kind:'num',q:'A figure-8 mic follows r = |cos θ|. What percent does it pick up from directly behind, at 180°?',answer:100,tol:0.5,unit:'%',d:0,hint:'cos 180° = −1. Take the absolute value.',explain:'|−1| = 1: full pickup from the back as well as the front. Its dead spots are at the sides.'},
  {lvl:'honors',instant:true,q:'Two people sit across a table sharing one mic between them. Which pattern picks up both and rejects the room at the sides?',choices:['Cardioid','Figure-8','None of these'],correct:1,explain:'r = |cos θ| is 1 at 0° and 180° and 0 at 90° and 270°.'},
  {lvl:'ap',kind:'num',q:'A polar point has r = 0.5 and θ = 90°. What is its y-coordinate?',answer:0.5,tol:0.005,unit:'',d:2,hint:'y = r sin θ.',explain:'y = 0.5 × sin 90° = 0.5 × 1 = 0.5, and x = 0.5 × cos 90° = 0.'},
  {lvl:'ap',instant:true,q:'For the cardioid r = (1 + cos θ) ÷ 2, between which angles does r decrease the fastest?',choices:['Near 0°','Near 90°','Near 180°'],correct:1,explain:'r changes like cos θ, and cosine is steepest where it crosses zero, at 90°.'}
 ],
 tour:[
  {title:'A graph with no x and y',text:'This is a polar grid. Each spoke is a direction, measured from 0° at the front of the mic and turning counterclockwise. Each ring is a distance from the center: 0.25, 0.5, 0.75 and 1.',pause:true,setup:sim=>{sim.tst=1;BioLab.setValues(sim,{ang:90,pat:'card'});}},
  {title:'The pickup pattern',text:'The blue curve is the mic’s pattern. Where it reaches the outer ring, the mic hears at full strength. Where it pulls in to the center, the mic hears nothing. This heart shape is called a cardioid.',pause:true,setup:sim=>{sim.tst=2;}},
  {title:'A sound from the side',text:'A sound arrives from 90°. Follow that spoke out from the center until it hits the curve: halfway to the outer ring. The mic picks up 50%.',pause:true,setup:sim=>{sim.tst=3;}},
  {title:'The rule behind the curve',text:'The curve is r = (1 + cos θ) ÷ 2. At 90°, cos θ = 0, so r = 0.5. At 0°, cos θ = 1 and r = 1. At 180°, cos θ = −1 and r = 0: a dead spot straight behind.',pause:true,setup:sim=>{sim.tst=4;}},
  {lvl:'honors',title:'Other rules, other shapes',text:'Change the function and the shape changes. r = 1 is a circle: equal pickup everywhere. r = |cos θ| is a figure-8: full pickup front and back, nothing from the sides.',pause:true,setup:sim=>{sim.tst=5;BioLab.setValues(sim,{pat:'fig8',ang:90});}},
  {lvl:'ap',title:'The same point in x and y',text:'The point at r = 0.75, θ = 60° is also an (x, y) point. x = r cos θ = 0.375 and y = r sin θ ≈ 0.650. Cosine gives the across part, sine gives the up part.',pause:true,setup:sim=>{sim.tst=6;BioLab.setValues(sim,{pat:'card',ang:60});}}
 ],
 onTourExit(sim){sim.tst=0;},
 lab:{bio:'<p><b>Question:</b> Where does a cardioid mic stop hearing?</p><ol><li>Lock in your gut for 90°, then work it out.</li><li>Record the pickup every 30° from 0° to 180°.</li></ol><p>Write where you would put a noisy fan, and why.</p>',
  honors:'<p><b>Question:</b> How do the three patterns differ?</p><ol><li>For each pattern, record r at 0°, 90° and 180°.</li><li>Match each pattern to a job: one voice, two voices face to face, a whole room.</li></ol>',
  ap:'<p><b>Question:</b> Where is the cardioid widest?</p><ol><li>Record (x, y) every 15° from 0° to 180°.</li><li>Find the angle with the largest y.</li></ol><p><b>CER:</b> Claim, evidence and reasoning.</p>'},
 terms:[
  {t:'Polar coordinates',d:'A way to locate a point with a direction (an angle θ) and a distance from the center (r).'},
  {t:'Pickup pattern',d:'How strongly a microphone hears sound from each direction.'},
  {t:'Polar function',d:'A rule r = f(θ) that gives a distance for every angle.',lvl:'honors'},
  {t:'Cardioid',d:'The heart-shaped curve r = (1 + cos θ) ÷ 2, or any multiple of it.',lvl:'honors'},
  {t:'Rectangular coordinates',d:'The usual (x, y). From polar: x = r cos θ, y = r sin θ.',lvl:'ap'}
 ],
 about:'<p><b>The model.</b> Ideal first-order microphone patterns: cardioid r = (1 + cos θ) ÷ 2, omnidirectional r = 1, figure-8 r = |cos θ|, where r is pickup compared with the front and θ is the direction of the sound. Conversion: x = r cos θ, y = r sin θ.</p><p><b>What this model leaves out.</b></p><ul><li>Real microphones only approximate these shapes, and the pattern changes with pitch.</li><li>r here is sound pressure. In decibels, half pressure is about 6 dB quieter.</li><li>Rooms reflect sound, so noise behind a mic still reaches it off the walls.</li></ul>'
};
BioLab.register(SIM);
})();
