(function(){
'use strict';
const {clamp,txt,PAL,FONT,atLeast}=BioLab.h;
const rr=(ctx,x,y,w,h,r)=>BioLab.h.rr(ctx,x,y,Math.max(2,w),Math.max(2,h),Math.min(r,Math.max(1,w)/2,Math.max(1,h)/2));
/* Which way is steepest? Partial derivatives, the gradient and directional derivatives (Calculus 3).
   A hill: h(x, y) = 300 − 8x² − 3y², with x (east) and y (north) in hundreds of meters and h in meters.
   ∂h/∂x = −16x and ∂h/∂y = −6y, in meters of climb per hundred meters walked. The gradient ⟨h_x, h_y⟩ points straight uphill;
   its length is the steepest slope. Walking at heading θ (counterclockwise from east), the slope is h_x cos θ + h_y sin θ.
   The hill is an invented surface chosen so the numbers are easy to check by hand. */
const A=8,B=3,H0=300;
const pend=sim=>!!(BioLab.calcPending&&BioLab.calcPending(sim));
const stg=sim=>(sim.tour&&sim.tour.on)?(sim.tst||1):99;
function shown(sim){if(sim.tour&&sim.tour.on)return true;if(sim.p.reveal)return true;const S=sim.gutS;return !!(S&&S.g&&!pend(sim));}
const f1=v=>(Math.round(v*10)/10).toFixed(1),f0=v=>String(Math.round(v));
const adiff=(a,b)=>{let d=Math.abs(a-b)%360;return d>180?360-d:d;};
function M(sim){const p=sim.p,x=p.px,y=p.py,hx=-2*A*x,hy=-2*B*y,mag=Math.hypot(hx,hy),flat=mag<1e-9,ang=flat?0:((Math.atan2(hy,hx)*180/Math.PI)+360)%360,t=p.head*Math.PI/180,du=hx*Math.cos(t)+hy*Math.sin(t);
 return {x,y,h:H0-A*x*x-B*y*y,hx,hy,mag,flat,ang,head:p.head,du,err:flat?0:adiff(p.head,ang)};}
function ring(ctx,x,y,w,h){ctx.strokeStyle=PAL['s1'];ctx.lineWidth=3;rr(ctx,x,y,w,h,8);ctx.stroke();}
function arrow(ctx,x,y,dx,dy,col,lw){const L=Math.hypot(dx,dy);if(L<1)return;const ux=dx/L,uy=dy/L;ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=lw;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+dx,y+dy);ctx.stroke();ctx.beginPath();ctx.moveTo(x+dx,y+dy);ctx.lineTo(x+dx-ux*11-uy*6,y+dy-uy*11+ux*6);ctx.lineTo(x+dx-ux*11+uy*6,y+dy-uy*11-ux*6);ctx.closePath();ctx.fill();}

const SIM={
 id:'gradient',hash:'gradient',apUnit:11,order:6,tab:'Which way is steepest?',kind:'Simulation',prereq:['windvectors'],next:['crowddensity'],
 skills:{bio:'Partial derivatives and the gradient vector · Calculus 3 (partial derivatives)',
  honors:'Directional derivative: the slope in any heading is ∇h · u · Calculus 3 (partial derivatives)',
  ap:'The gradient is perpendicular to level curves, and its length is the largest directional derivative · Calculus 3 (partial derivatives)'},
 card:'You are standing on a hillside on a trail map. Point the way you think is straight uphill, then let two partial derivatives find the exact direction and how steep it is.',
 title:'Which way is steepest?',
 lede:{bio:'On a hillside, how steep it is depends on which way you face. Calculus 3 handles that with two slopes at once: one going east, one going north. Together they make a vector that points straight uphill.',
  honors:'Once you have the gradient, the slope in any heading is a dot product: the gradient with a unit vector in that direction.',
  ap:'The gradient always crosses the contour lines at a right angle. Walk along a contour and the slope is zero; walk along the gradient and it is as steep as it gets.'},
 scale:'A contour map of one hill. x is east and y is north, in hundreds of meters. Height is in meters. The hill is invented.',
 aspect:16/9,timeless:true,trials:false,graph:false,
 controlsTitle:'Where you stand and which way you face',
 controls:[
  {id:'head',label:'Your gut: the heading that goes straight uphill (0° = east, 90° = north)',type:'range',min:0,max:355,step:5,def:90,unit:'°'},
  {id:'px',label:'Your position: east–west, x',type:'range',min:-4,max:4,step:0.5,def:2,unit:'',noGut:true},
  {id:'py',label:'Your position: north–south, y',type:'range',min:-6,max:6,step:0.5,def:3,unit:'',noGut:true},
  {id:'reveal',label:'Show the gradient now',type:'toggle',def:false,noGut:true}
 ],
 init(){return {};},step(){},
 metrics:[
  {id:'h',label:'Height where you stand',unit:'m',d:1,min:0,max:300,get:s=>M(s).h},
  {id:'hx',label:'Slope going east, ∂h/∂x',unit:'m per 100 m',d:1,min:-70,max:70,get:s=>shown(s)?M(s).hx:null},
  {id:'hy',label:'Slope going north, ∂h/∂y',unit:'m per 100 m',d:1,min:-40,max:40,get:s=>shown(s)?M(s).hy:null},
  {id:'mag',label:'Steepest slope, |∇h|',unit:'m per 100 m',d:1,min:0,max:80,get:s=>shown(s)?M(s).mag:null},
  {id:'ang',label:'Heading of straight uphill',unit:'°',d:1,min:0,max:360,get:s=>shown(s)?M(s).ang:null},
  {id:'du',label:'Slope in the heading you chose',unit:'m per 100 m',d:1,min:-80,max:80,lvl:'honors',get:s=>shown(s)?M(s).du:null}
 ],
 draw(sim,ctx,vdt,k){const ONT=!!(sim.tour&&sim.tour.on);k=Math.min(k,1.4);const W=800,H=450,s=stg(sim),sh=shown(sim),m=M(sim),big=k>1.25;
  ctx.fillStyle=PAL['cv-bg'];ctx.fillRect(0,0,W,H);
  txt(ctx,big?'Contour map of the hill':'Contour map of the hill (each line is 25 m of height)',20,18,{s:14*k,w:700,b:'middle'});
  const cx=big?170:190,cy=H/2+14,sc=big?17:18.5,X=v=>cx+v*sc,Y=v=>cy-v*sc;
  ctx.save();ctx.beginPath();ctx.rect(X(-7.5),Y(10.6),15*sc,21.2*sc);ctx.clip();
  for(let lv=275;lv>=0;lv-=25){const d=H0-lv,rx=Math.sqrt(d/A),ry=Math.sqrt(d/B);ctx.strokeStyle=PAL['cv-soft'];ctx.globalAlpha=lv%100===0?0.9:0.45;ctx.lineWidth=lv%100===0?2:1.2;ctx.beginPath();ctx.ellipse(cx,cy,rx*sc,ry*sc,0,0,7);ctx.stroke();}
  ctx.globalAlpha=1;ctx.restore();
  [[200,0],[100,0]].forEach(([lv])=>{const ry=Math.sqrt((H0-lv)/B);txt(ctx,lv+' m',cx+4,Y(-ry)+10*k,{s:10*k,c:PAL['cv-soft'],b:'middle'});});
  ctx.fillStyle=PAL['cv-ink'];ctx.beginPath();ctx.moveTo(cx,cy-6);ctx.lineTo(cx+6,cy+5);ctx.lineTo(cx-6,cy+5);ctx.closePath();ctx.fill();txt(ctx,'summit 300 m',cx+10,cy-10*k,{s:10.5*k,w:700,b:'middle'});
  txt(ctx,'N ↑',X(7.9),Y(9.6),{s:11*k,w:700,c:PAL['cv-soft'],b:'middle'});txt(ctx,'E →',X(7.9),Y(-9.8),{s:11*k,c:PAL['cv-soft'],b:'middle'});
  const px=X(m.x),py=Y(m.y),AL=56;
  if(s>=2&&s<=3&&ONT){if(s===2)arrow(ctx,px,py,m.hx>=0?46:-46,0,PAL['s2'],3);if(s===3)arrow(ctx,px,py,0,m.hy>=0?-46:46,PAL['s2'],3);}
  if(!ONT||s>=5){const t=m.head*Math.PI/180;arrow(ctx,px,py,AL*Math.cos(t),-AL*Math.sin(t),PAL['s4'],3);}
  if(sh&&(s>=4)&&!m.flat){const t=m.ang*Math.PI/180;arrow(ctx,px,py,(AL+14)*Math.cos(t),-(AL+14)*Math.sin(t),PAL['s3'],4);
   if(atLeast('ap')&&(s===6||s===99)){const tx=-Math.sin(t),ty=Math.cos(t);ctx.strokeStyle=PAL['s1'];ctx.lineWidth=2.5;ctx.setLineDash([5,4]);ctx.beginPath();ctx.moveTo(px-40*tx,py+40*ty);ctx.lineTo(px+40*tx,py-40*ty);ctx.stroke();ctx.setLineDash([]);}}
  ctx.fillStyle=PAL['s1'];ctx.beginPath();ctx.arc(px,py,7,0,7);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.stroke();
  if(ONT&&s===1)ring(ctx,X(-7.5)-6,Y(10.6)-6,15*sc+12,21.2*sc+12);
  const RX=big?440:470,RW=W-RX-16;let ry=56;
  txt(ctx,`You: (${m.x}, ${m.y}), height ${f1(m.h)} m`,RX,ry,{s:12.5*k,w:700,b:'middle'});ry+=26*k;
  if(!sh){txt(ctx,`Your heading: ${m.head}°`,RX,ry,{s:13*k,w:700,c:PAL['s4'],b:'middle'});ry+=22*k;txt(ctx,'Straight uphill: ?',RX,ry,{s:13*k,w:700,c:PAL['cv-soft'],b:'middle'});}
  else{if(s>=2){const y0=ry-10;txt(ctx,`East: ∂h/∂x = −16x = ${f1(m.hx)}`,RX,ry,{s:12.5*k,b:'middle'});ry+=22*k;if(s>=3){txt(ctx,`North: ∂h/∂y = −6y = ${f1(m.hy)}`,RX,ry,{s:12.5*k,b:'middle'});ry+=24*k;}if(ONT&&(s===2||s===3))ring(ctx,RX-10,y0-6,RW+20,ry-y0);}
   if(s>=4){const y0=ry-10;txt(ctx,`∇h = ⟨${f1(m.hx)}, ${f1(m.hy)}⟩`,RX,ry,{s:13*k,w:700,c:PAL['s3'],b:'middle'});ry+=22*k;
    txt(ctx,m.flat?'Flat here: you are on the summit.':`Steepest: ${f1(m.mag)} m per 100 m`,RX,ry,{s:12.5*k,b:'middle'});ry+=20*k;if(!m.flat){txt(ctx,`Heading: ${f1(m.ang)}°`,RX,ry,{s:12.5*k,b:'middle'});ry+=24*k;}if(ONT&&s===4)ring(ctx,RX-10,y0-6,RW+20,ry-y0);}
   if(atLeast('honors')&&(s>=5)){const y0=ry-10;txt(ctx,`Your heading ${m.head}°:`,RX,ry,{s:12.5*k,w:700,c:PAL['s4'],b:'middle'});ry+=20*k;txt(ctx,`slope ${f1(m.du)} m per 100 m`,RX,ry,{s:12.5*k,b:'middle'});ry+=24*k;if(ONT&&s===5)ring(ctx,RX-10,y0-6,RW+20,ry-y0);}
   if(atLeast('ap')&&(s===6||s===99)&&!m.flat){txt(ctx,'Dashed: along the contour, slope 0',RX,ry,{s:11.5*k,c:PAL['s1'],b:'middle'});}}
 },
 narrate(sim){const m=M(sim);
  if(m.flat)return 'You are on the summit. Both partial derivatives are zero, so the gradient is the zero vector: every direction is level for the first step.';
  if(!shown(sim))return `You stand at (${m.x}, ${m.y}), ${f1(m.h)} m up. The amber arrow is the heading you chose, <b>${m.head}°</b>. Which heading climbs fastest?`;
  return `Going east the ground ${m.hx>=0?'rises':'falls'} ${f1(Math.abs(m.hx))} m per 100 m; going north it ${m.hy>=0?'rises':'falls'} ${f1(Math.abs(m.hy))}. Together: straight uphill is at <b>${f1(m.ang)}°</b> with slope <b>${f1(m.mag)}</b> m per 100 m.`+(atLeast('honors')?` Your heading of ${m.head}° has slope ${f1(m.du)}.`:'');},
 gut:{better:'lower',controls:['head'],
  ask:{bio:'The red dot is you on a contour map. The triangle is the summit. Drag the heading until the amber arrow points the way you think is straight uphill, the steepest climb from where you stand. Then lock it in.'},
  hint:{bio:'Lock in your heading. Then you will work out how steep the steepest way is.'},
  lock(sim){const m=M(sim);return {v:m.err,head:m.head,label:m.head+'°'};},
  solve(sim){const m=M(sim);if(!m.flat)sim.p.head=(Math.round(m.ang/5)*5)%360;return {v:0,head:m.ang,label:m.flat?'no direction: the summit is flat':`${f1(m.ang)}°, slope ${f1(m.mag)} m per 100 m`};},
  calc:{unit:'m per 100 m',d:1,tol:0.15,
   prompt:sim=>{const m=M(sim);return `The hill is h = 300 − 8x² − 3y². Its partial derivatives are ∂h/∂x = −16x and ∂h/∂y = −6y. You are at (<b>${m.x}</b>, <b>${m.y}</b>). Find both slopes, then the length of the gradient, √(h<sub>x</sub>² + h<sub>y</sub>²). Round to one decimal place.`;},
   answer:sim=>Math.round(M(sim).mag*10)/10,hint:'Put x into −16x and y into −6y, square each, add, and take the square root.',
   steps:sim=>{const m=M(sim);return [`∂h/∂x = −16 × ${m.x} = ${f1(m.hx)}.`,`∂h/∂y = −6 × ${m.y} = ${f1(m.hy)}.`,`|∇h| = √(${f1(m.hx)}² + ${f1(m.hy)}²) = √${f1(m.hx*m.hx+m.hy*m.hy)} = <b>${f1(m.mag)}</b> m per 100 m.`];}},
  formula:sim=>{const m=M(sim);return `∇h = ⟨−16x, −6y⟩ = ⟨${f1(m.hx)}, ${f1(m.hy)}⟩; |∇h| = ${f1(m.mag)}`+(atLeast('honors')?`<br>slope at heading θ: h<sub>x</sub> cos θ + h<sub>y</sub> sin θ`:'');},
  how:{bio:'Find the slope going east and the slope going north. Put them together as a vector: it points straight uphill.',honors:'The gradient gives the steepest direction and rate. For any other heading, take the dot product with a unit vector.'},
  compare(sim,g){const m=M(sim);if(m.flat)return 'You are on the summit, where every heading is level. Move off it and try again.';const off=adiff(g.head,m.ang),t=g.head*Math.PI/180,du=m.hx*Math.cos(t)+m.hy*Math.sin(t);const K=sim.ui&&sim.ui.calc,self=K&&K.done&&K.correct?' You computed the gradient’s length yourself.':'';
   return (off<=7?`Close: within ${f0(off)}° of straight uphill.`:`You pointed at ${g.head}°. Straight uphill is <b>${f1(m.ang)}°</b>, ${f0(off)}° away.`)+` Your heading climbs ${f1(du)} m per 100 m; the gradient’s heading climbs ${f1(m.mag)}. Straight uphill is not always toward the summit: it crosses the contour lines at a right angle.`+self;},
  again(sim){const pick=a=>a[Math.floor(Math.random()*a.length)];sim.p.px=pick([-3,-2,-1,1,2,3]);sim.p.py=pick([-4,-3,-2,2,3,4]);sim.p.head=90;sim.p.reveal=false;}
 },
 challenges:[
  {lvl:'bio',kind:'num',q:'For h = 300 − 8x² − 3y², what is ∂h/∂x at the point (1, 5)?',answer:-16,tol:0.01,unit:'',d:0,hint:'Treat y as a constant and differentiate with respect to x: −16x.',explain:'∂h/∂x = −16x = −16 at x = 1. The y-value does not matter for this partial.'},
  {lvl:'bio',instant:true,q:'At a point on a hill, ∂h/∂x = 0 and ∂h/∂y = 12. Which way is straight uphill?',choices:['East','North','Northeast'],correct:1,explain:'The gradient is ⟨0, 12⟩: no change going east, a climb going north.'},
  {lvl:'honors',kind:'num',q:'At a point, ∇h = ⟨−32, −18⟩. What is the slope if you walk due west (heading 180°)?',answer:32,tol:0.05,unit:'',d:0,hint:'Dot the gradient with the unit vector ⟨−1, 0⟩.',explain:'⟨−32, −18⟩ · ⟨−1, 0⟩ = 32. Walking west climbs 32 m per 100 m.'},
  {lvl:'honors',instant:true,q:'∇h = ⟨3, 4⟩ at a point. What is the largest possible directional derivative there?',choices:['4','5','7'],correct:1,explain:'The maximum is the length of the gradient: √(3² + 4²) = 5.'},
  {lvl:'ap',kind:'num',q:'∇h = ⟨6, 8⟩ at a point. What is the directional derivative in the direction of ⟨−4, 3⟩?',answer:0,tol:0.01,unit:'',d:0,hint:'Make ⟨−4, 3⟩ a unit vector, then take the dot product.',explain:'⟨6, 8⟩ · ⟨−0.8, 0.6⟩ = −4.8 + 4.8 = 0. That direction runs along the contour line.'},
  {lvl:'ap',instant:true,q:'Rain lands on a hillside and runs downhill. Which way does it flow at first?',choices:['Along the contour line','In the direction of −∇h','In the direction of ∇h'],correct:1,explain:'The gradient points to the steepest climb, so its opposite is the steepest descent.'}
 ],
 tour:[
  {title:'Reading the map',text:'Each curve joins points at the same height, 25 m apart. Where the curves crowd together the ground is steep. You are the red dot at (2, 3), on the hill’s northeast side.',pause:true,setup:sim=>{sim.tst=1;BioLab.setValues(sim,{px:2,py:3,head:90});}},
  {title:'The slope going east',text:'Hold y still and step east. The height formula is 300 − 8x² − 3y², so its rate of change in x is −16x. At x = 2 that is −32: going east you drop 32 m for every 100 m.',pause:true,setup:sim=>{sim.tst=2;}},
  {title:'The slope going north',text:'Now hold x still and step north. The rate of change in y is −6y. At y = 3 that is −18: going north you drop 18 m per 100 m. These two numbers are the partial derivatives.',pause:true,setup:sim=>{sim.tst=3;}},
  {title:'The gradient',text:'Put them in a vector: ∇h = ⟨−32, −18⟩. It points southwest at about 209°, straight uphill. Its length, √(32² + 18²) ≈ 36.7, is the slope in that direction: the steepest there is.',pause:true,setup:sim=>{sim.tst=4;}},
  {lvl:'honors',title:'Any other heading',text:'Walk due south, heading 270°, and the slope is the dot product of ∇h with ⟨0, −1⟩: 18 m per 100 m. Positive, so you climb, but only about half as fast as on the gradient’s heading.',pause:true,setup:sim=>{sim.tst=5;BioLab.setValues(sim,{head:270});}},
  {lvl:'ap',title:'Across the contours',text:'The dashed line is tangent to the contour through you. Along it the slope is zero. The gradient is perpendicular to it. That is always true, and it is why straight uphill here does not aim at the summit.',pause:true,setup:sim=>{sim.tst=6;}}
 ],
 onTourExit(sim){sim.tst=0;},
 lab:{bio:'<p><b>Question:</b> Does straight uphill point at the summit?</p><ol><li>Lock in a heading at (2, 3), then find the gradient.</li><li>Repeat at (2, 0) and at (0, 3).</li></ol><p>Where does the gradient aim at the summit, and where does it not?</p>',
  honors:'<p><b>Question:</b> How does slope change as you turn?</p><ol><li>At (2, 3), record the slope for headings every 45°.</li><li>Find the two headings where it is zero.</li></ol>',
  ap:'<p><b>Question:</b> Is the gradient perpendicular to the contour?</p><ol><li>At (2, 3), write a vector along the contour by solving ∇h · v = 0.</li><li>Check it against the dashed line.</li></ol><p><b>CER:</b> Claim, evidence and reasoning.</p>'},
 terms:[
  {t:'Partial derivative',d:'The rate of change of a function in one variable, holding the others fixed.'},
  {t:'Gradient (∇h)',d:'The vector of partial derivatives. It points in the direction of steepest increase.'},
  {t:'Contour line (level curve)',d:'A curve joining points where the function has the same value.'},
  {t:'Directional derivative',d:'The slope in a chosen direction: the gradient dotted with a unit vector.',lvl:'honors'},
  {t:'Unit vector',d:'A vector of length 1, used to name a direction.',lvl:'honors'}
 ],
 about:'<p><b>The model.</b> h(x, y) = 300 − 8x² − 3y², with x and y in hundreds of meters and h in meters. ∇h = ⟨−16x, −6y⟩. The slope at heading θ is h<sub>x</sub> cos θ + h<sub>y</sub> sin θ, in meters of climb per hundred meters walked. Headings are measured counterclockwise from east.</p><p><b>What this model leaves out.</b></p><ul><li>The hill is an invented surface, chosen so the derivatives are easy to check by hand.</li><li>Real terrain comes as a grid of measured heights, and mapping software estimates the two partial derivatives from neighboring grid points.</li></ul>'
};
BioLab.register(SIM);
})();
