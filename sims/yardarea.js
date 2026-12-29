(function(){
'use strict';
const {clamp,txt,PAL,FONT,atLeast}=BioLab.h;
const rr=(ctx,x,y,w,h,r)=>BioLab.h.rr(ctx,x,y,Math.max(2,w),Math.max(2,h),Math.min(r,Math.max(1,w)/2,Math.max(1,h)/2));
/* How much sod for this yard? Area of a trapezoid and of any polygon (Geometry: Polygons and quadrilaterals).
   The yard is a trapezoid: back fence a and front edge b are parallel, depth h apart. Area = (a + b)/2 × h.
   Sliding the front edge sideways (shift) changes the shape and not the area. Deep dive: the same area from corner coordinates (shoelace formula).
   Sod is commonly sold in rolls 2 ft by 5 ft, 10 square feet each; the price per roll is an example the student sets. */
const ROLL=10;
const pend=sim=>!!(BioLab.calcPending&&BioLab.calcPending(sim));
const stg=sim=>(sim.tour&&sim.tour.on)?(sim.tst||1):99;
function shown(sim){if(sim.tour&&sim.tour.on)return true;if(sim.p.reveal)return true;const S=sim.gutS;return !!(S&&S.g&&!pend(sim));}
const f0=v=>Math.round(v).toLocaleString('en-US'),f1=v=>{const r=Math.round(v*10)/10;return Number.isInteger(r)?f0(r):r.toLocaleString('en-US')};
function M(sim){const p=sim.p,a=p.a,b=p.b,h=p.h,sh=atLeast('honors')?p.shift:0,A=(a+b)/2*h;
 const pts=[[sh,0],[sh+b,0],[a,h],[0,h]];/* front-left, front-right, back-right, back-left; back fence from x=0..a at y=h */
 let s2=0;for(let i=0;i<4;i++){const q=pts[i],r=pts[(i+1)%4];s2+=q[0]*r[1]-r[0]*q[1];}
 const rolls=Math.ceil(A/ROLL-1e-9);return {a,b,h,sh,A,pts,shoe:Math.abs(s2)/2,rolls,cost:rolls*p.price,rect:a*h,wrong:a*h};}
function ring(ctx,x,y,w,h){ctx.strokeStyle=PAL['s1'];ctx.lineWidth=3;rr(ctx,x,y,w,h,8);ctx.stroke();}

const SIM={
 id:'yardarea',hash:'yardarea',apUnit:12,order:2,tab:'How much sod for this yard?',kind:'Simulation',prereq:['tiling'],next:['packaging'],
 skills:{bio:'Area of a trapezoid: average the two parallel sides, then multiply by the distance between them · Geometry (Polygons and quadrilaterals)',
  honors:'Splitting a polygon into a rectangle and triangles; why sliding a side does not change the area · Geometry (Polygons), Honors Geometry (Unit 9)',
  ap:'Area from corner coordinates: the shoelace formula · Honors Geometry (Unit 13: coordinate geometry)'},
 card:'A yard is wider at the back fence than at the street. Guess how many square feet of sod it needs, then work it out and count the rolls.',
 title:'How much sod for this yard?',
 lede:{bio:'Few yards are rectangles. This one is a trapezoid: the back fence and the front edge are parallel, but not the same length. Buy too little sod and the job stops. Buy too much and it dries out on the driveway.',
  honors:'Any polygon can be cut into rectangles and triangles. For a trapezoid the pieces add up to a short rule, and the rule explains why the yard can lean without changing its area.',
  ap:'Give each corner a coordinate and the area comes straight from the numbers. Phone map apps measure a lot this way when you tap its corners.'},
 scale:'One yard seen from above, measured in feet. Sod rolls cover 10 square feet each.',
 aspect:16/9,timeless:true,trials:false,graph:false,
 controlsTitle:'The yard',
 controls:[
  {id:'guess',label:'Your gut: square feet of sod',type:'range',min:200,max:4000,step:50,def:1500,unit:'sq ft'},
  {id:'a',label:'Back fence',type:'range',min:20,max:70,step:2,def:60,unit:'ft',noGut:true},
  {id:'b',label:'Front edge at the street',type:'range',min:20,max:70,step:2,def:36,unit:'ft',noGut:true},
  {id:'h',label:'Depth, fence to street',type:'range',min:20,max:60,step:2,def:40,unit:'ft',noGut:true},
  {id:'shift',label:'Slide the front edge sideways',type:'range',min:0,max:30,step:2,def:12,unit:'ft',lvl:'honors',noGut:true},
  {id:'price',label:'Price of one roll (example)',type:'range',min:3,max:10,step:0.5,def:6,unit:'$',noGut:true},
  {id:'reveal',label:'Show the area now',type:'toggle',def:false,noGut:true}
 ],
 init(){return {};},step(){},
 metrics:[
  {id:'area',label:'Area of the yard',unit:'sq ft',d:0,min:0,max:4200,get:s=>shown(s)?M(s).A:null},
  {id:'rolls',label:'Rolls of sod to buy',unit:'rolls',d:0,min:0,max:420,get:s=>shown(s)?M(s).rolls:null},
  {id:'cost',label:'Cost at this price',unit:'$',d:0,min:0,max:4200,get:s=>shown(s)?M(s).cost:null},
  {id:'rect',label:'Back fence × depth (too much)',unit:'sq ft',d:0,min:0,max:4200,lvl:'honors',get:s=>M(s).rect},
  {id:'shoe',label:'Area from the corner coordinates',unit:'sq ft',d:0,min:0,max:4200,lvl:'ap',get:s=>shown(s)?M(s).shoe:null}
 ],
 draw(sim,ctx,vdt,k){const ONT=!!(sim.tour&&sim.tour.on);k=Math.min(k,1.4);const W=800,H=450,s=stg(sim),sh=shown(sim),m=M(sim),big=k>1.25;
  ctx.fillStyle=PAL['cv-bg'];ctx.fillRect(0,0,W,H);
  txt(ctx,'The yard from above',20,18,{s:14*k,w:700,b:'middle'});
  const ox=40,oy=70,aw=big?520:440,ah=H-oy-60,ext=Math.max(m.a,m.sh+m.b),sc=Math.min(aw/ext,ah/m.h),X=v=>ox+v*sc,Y=v=>oy+(m.h-v)*sc;
  const P=m.pts.map(q=>[X(q[0]),Y(q[1])]);
  if(atLeast('honors')&&(s===4||s===99)){ctx.setLineDash([6,5]);ctx.strokeStyle=PAL['cv-soft'];ctx.lineWidth=1.5;ctx.strokeRect(X(0),Y(m.h),m.a*sc,m.h*sc);ctx.setLineDash([]);}
  ctx.fillStyle='#3d8b4a';ctx.globalAlpha=.85;ctx.beginPath();P.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.closePath();ctx.fill();ctx.globalAlpha=1;ctx.strokeStyle=PAL['cv-ink'];ctx.lineWidth=2;ctx.stroke();
  if(s>=3&&sh){/* rolls as stripes */ctx.save();ctx.beginPath();P.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.closePath();ctx.clip();ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=1;for(let y=0;y<m.h;y+=2){ctx.beginPath();ctx.moveTo(X(0)-5,Y(y));ctx.lineTo(X(ext)+5,Y(y));ctx.stroke();}ctx.restore();}
  txt(ctx,`back fence ${m.a} ft`,(P[2][0]+P[3][0])/2,Y(m.h)-11*k,{s:12*k,w:700,a:'center',b:'middle'});
  txt(ctx,`front ${m.b} ft`,(P[0][0]+P[1][0])/2,Y(0)+13*k,{s:12*k,w:700,a:'center',b:'middle'});
  const dx=X(ext)+16;ctx.strokeStyle=PAL['cv-ink'];ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(dx,Y(0));ctx.lineTo(dx,Y(m.h));ctx.moveTo(dx-5,Y(0));ctx.lineTo(dx+5,Y(0));ctx.moveTo(dx-5,Y(m.h));ctx.lineTo(dx+5,Y(m.h));ctx.stroke();
  txt(ctx,`${m.h} ft`,dx+8,(Y(0)+Y(m.h))/2,{s:12*k,w:700,b:'middle'});
  if(atLeast('ap')&&(s===6||s===99))m.pts.forEach((q,i)=>txt(ctx,`(${q[0]}, ${q[1]})`,P[i][0]+(i===0||i===3?4:-4),P[i][1]+(i<2?-10*k:12*k),{s:10.5*k,w:700,a:(i===0||i===3)?'left':'right',b:'middle',c:'#fff'}));
  if(ONT&&s<=2)ring(ctx,ox-14,oy-28*k,ext*sc+70,m.h*sc+56*k);
  /* right */
  const RX=big?600:540,RW=W-RX-16;let ry=58;
  if(!sh){const gv=sim.gutS&&sim.gutS.g?sim.gutS.g.guess:sim.p.guess;txt(ctx,'Area',RX,ry,{s:13*k,w:700,b:'middle'});ry+=26*k;txt(ctx,'? sq ft',RX,ry,{s:18*k,w:700,c:PAL['cv-soft'],b:'middle'});ry+=26*k;txt(ctx,'your gut '+f0(gv),RX,ry,{s:12*k,w:700,c:PAL['s4'],b:'middle'});}
  else if(s>=2){txt(ctx,'Area',RX,ry,{s:13*k,w:700,b:'middle'});ry+=22*k;txt(ctx,big?`(${m.a}+${m.b})÷2 × ${m.h}`:`(${m.a} + ${m.b}) ÷ 2 × ${m.h}`,RX,ry,{s:12.5*k,b:'middle'});ry+=22*k;
   txt(ctx,`= ${f1((m.a+m.b)/2)} × ${m.h}`,RX,ry,{s:12.5*k,b:'middle'});ry+=24*k;txt(ctx,f0(m.A)+' sq ft',RX,ry,{s:18*k,w:700,c:PAL['s3'],b:'middle'});ry+=28*k;
   if(ONT&&s===2)ring(ctx,RX-10,36,RW+20,ry-36);
   if(s>=3){const y0=ry-6;txt(ctx,`${f0(m.A)} ÷ 10 → ${f0(m.rolls)} rolls`,RX,ry,{s:12.5*k,w:700,b:'middle'});ry+=20*k;txt(ctx,`$${f0(m.cost)} at $${sim.p.price} a roll`,RX,ry,{s:12*k,c:PAL['cv-soft'],b:'middle'});ry+=24*k;if(ONT&&s===3)ring(ctx,RX-10,y0-10,RW+20,ry-y0+6);}
   if(atLeast('honors')&&(s===4||s===5||s===99)){const y0=ry;txt(ctx,'Fence × depth would be',RX,ry+4,{s:12*k,b:'middle'});ry+=22*k;txt(ctx,big?`${f0(m.rect)}: ${f0(m.rect-m.A)} too many`:`${f0(m.rect)} sq ft: ${f0(m.rect-m.A)} too many`,RX,ry,{s:12*k,w:700,c:PAL['s1'],b:'middle'});ry+=22*k;if(ONT&&(s===4||s===5))ring(ctx,RX-10,y0-10,RW+20,ry-y0+4);}
   if(atLeast('ap')&&(s===6||s===99)){txt(ctx,`Corners give ${f0(m.shoe)} sq ft`,RX,ry+4,{s:12*k,w:700,b:'middle'});if(ONT)ring(ctx,RX-10,ry-10,RW+20,30*k);}}
 },
 narrate(sim){const m=M(sim);
  if(!shown(sim))return `The back fence is <b>${m.a} ft</b>, the front edge is <b>${m.b} ft</b>, and they are <b>${m.h} ft</b> apart. Your gut: ${f0(sim.p.guess)} square feet.`;
  return `Average the two parallel sides, ${f1((m.a+m.b)/2)} ft, and multiply by the ${m.h} ft between them: <b>${f0(m.A)} square feet</b>. That is ${f0(m.rolls)} rolls of sod.`+(atLeast('honors')?` Sliding the front edge sideways leans the yard and leaves the area the same.`:'');},
 gut:{better:'lower',controls:['guess'],
  ask:{bio:'The picture shows the yard from above with its measurements. How many square feet of sod does it need? Drag to your gut guess, then lock it in.'},
  hint:{bio:'Lock in your gut. Then you will work out the area yourself.'},
  lock(sim){const m=M(sim);return {v:Math.abs(sim.p.guess-m.A),guess:sim.p.guess,label:f0(sim.p.guess)+' sq ft'};},
  solve(sim){const m=M(sim);sim.p.guess=clamp(Math.round(m.A/50)*50,200,4000);return {v:0,guess:m.A,label:`${f0(m.A)} sq ft (${f0(m.rolls)} rolls)`};},
  calc:{unit:'sq ft',d:0,tol:0.5,
   prompt:{bio:sim=>{const m=M(sim);return `The back fence is <b>${m.a} ft</b> and the front edge is <b>${m.b} ft</b>. They are parallel and <b>${m.h} ft</b> apart. Find the average of the two sides, then multiply by the distance between them. What is the area?`;},
    ap:sim=>{const m=M(sim);return `Parallel sides <b>${m.a} ft</b> and <b>${m.b} ft</b>, <b>${m.h} ft</b> apart. Find the area. Then check it with the corner coordinates (${m.pts.map(q=>'('+q[0]+', '+q[1]+')').join(', ')}).`;}},
   answer:sim=>M(sim).A,hint:'(back + front) ÷ 2, then × depth.',
   steps:sim=>{const m=M(sim);return [`Average the parallel sides: (${m.a} + ${m.b}) ÷ 2 = ${f1((m.a+m.b)/2)} ft.`,`Multiply by the depth: ${f1((m.a+m.b)/2)} × ${m.h} = <b>${f0(m.A)} sq ft</b>.`,`Rolls: ${f0(m.A)} ÷ 10 = ${f1(m.A/10)}, so buy ${f0(m.rolls)}.`];}},
  formula:sim=>{const m=M(sim);return `A = (a + b) ÷ 2 × h = (${m.a} + ${m.b}) ÷ 2 × ${m.h} = ${f0(m.A)} sq ft`;},
  how:{bio:'Average the two parallel sides, then multiply by the distance between them.',honors:'A trapezoid is a rectangle as wide as the average of its parallel sides. Leaning it moves area from one side to the other and changes nothing.'},
  compare(sim,g){const m=M(sim),off=Math.abs(g.guess-m.A),r=Math.round(off/ROLL);const K=sim.ui&&sim.ui.calc,self=K&&K.done&&K.correct?' You worked out the area yourself.':'';
   return (off<=m.A*0.04?`Close: within ${f0(off)} square feet.`:`You guessed ${f0(g.guess)}. The yard is <b>${f0(m.A)} square feet</b>.`)+(r>=1?` Ordering by gut would have left you ${f0(r)} roll${r===1?'':'s'} ${g.guess>m.A?'over':'short'}, about $${f0(r*sim.p.price)} at this price.`:' Your gut would have ordered the right amount.')+self;},
  again(sim){const pick=a=>a[Math.floor(Math.random()*a.length)];sim.p.a=pick([40,50,60,70]);sim.p.b=pick([20,24,30,36]);sim.p.h=pick([30,40,50]);sim.p.guess=1500;sim.p.reveal=false;}
 },
 challenges:[
  {lvl:'bio',kind:'num',q:'A garden bed is a trapezoid. Its parallel sides are 10 ft and 6 ft, and they are 5 ft apart. What is its area in square feet?',answer:40,tol:0.01,unit:'sq ft',d:0,hint:'Average 10 and 6, then multiply by 5.',explain:'(10 + 6) ÷ 2 = 8, and 8 × 5 = 40 square feet.'},
  {lvl:'bio',instant:true,q:'A yard is 60 ft wide at the back and 36 ft wide at the front. Someone multiplies 60 by the depth. What happens?',choices:['They buy too much sod','They buy too little sod','They get it exactly right'],correct:0,explain:'60 × depth is the area of a rectangle as wide as the widest side. The yard narrows, so it is smaller than that.'},
  {lvl:'honors',kind:'num',q:'A trapezoid has parallel sides 14 m and 8 m, 6 m apart. The shorter side is then slid 3 m sideways, still parallel. What is the area now, in square meters?',answer:66,tol:0.01,unit:'m²',d:0,hint:'Does sliding a parallel side change the two lengths or the distance between them?',explain:'Nothing in (14 + 8) ÷ 2 × 6 changed, so the area is still 66 m².'},
  {lvl:'honors',instant:true,q:'A trapezoid is cut into a rectangle and two triangles. The rectangle is 36 ft by 40 ft and the triangles together have base 24 ft and height 40 ft. What is the total area?',choices:['1,440 + 960 = 2,400 sq ft','1,440 + 480 = 1,920 sq ft','1,440 + 240 = 1,680 sq ft'],correct:1,explain:'Rectangle: 36 × 40 = 1,440. Triangles: ½ × 24 × 40 = 480. Total 1,920.'},
  {lvl:'ap',kind:'num',q:'A lot has corners at (0, 0), (30, 0), (40, 20) and (0, 20), in feet. What is its area in square feet?',answer:700,tol:0.01,unit:'sq ft',d:0,hint:'It is a trapezoid with parallel sides 30 and 40, 20 apart. Or use the shoelace formula.',explain:'(30 + 40) ÷ 2 × 20 = 700. Shoelace: ½|0·0−30·0 + 30·20−40·0 + 40·20−0·20 + 0·0−0·20| = ½(1,400) = 700.'},
  {lvl:'ap',instant:true,q:'A map app asks you to tap the corners of a field in order. Why does the order matter?',choices:['The shoelace formula pairs each corner with the next one around the edge','Bigger x values must come first','It does not matter'],correct:0,explain:'Tapping corners out of order describes a different, self-crossing shape, and the formula gives the wrong area.'}
 ],
 tour:[
  {title:'A yard that narrows',text:'The back fence is 60 ft. The front edge at the street is 36 ft. They are parallel and 40 ft apart. A shape with one pair of parallel sides is a trapezoid.',pause:true,setup:sim=>{sim.tst=1;BioLab.setValues(sim,{a:60,b:36,h:40,shift:12,price:6});}},
  {title:'Average, then multiply',text:'The yard is 60 ft wide at one end and 36 ft at the other, so on average it is (60 + 36) ÷ 2 = 48 ft wide. 48 × 40 = 1,920 square feet.',pause:true,setup:sim=>{sim.tst=2;}},
  {title:'Rolls and dollars',text:'Sod comes in rolls that cover 10 square feet. 1,920 ÷ 10 = 192 rolls. At $6 a roll that is $1,152. Every 10 square feet your estimate is off is one roll.',pause:true,setup:sim=>{sim.tst=3;}},
  {lvl:'honors',title:'The rectangle mistake',text:'Fence × depth is 60 × 40 = 2,400 square feet: the dashed rectangle. That is 480 too many, which is 48 rolls. The corners outside the yard are two triangles.',pause:true,setup:sim=>{sim.tst=4;}},
  {lvl:'honors',title:'Lean it',text:'Slide the front edge sideways. The yard leans, the two triangles trade size, and the area stays 1,920. Only the two parallel lengths and the distance between them matter.',pause:true,setup:sim=>{sim.tst=5;BioLab.setValues(sim,{shift:24});}},
  {lvl:'ap',title:'Area from corners',text:'Give each corner a coordinate and go around: multiply each x by the next y, subtract each y times the next x, add them up and halve. The same 1,920. This is how a map app measures a lot.',pause:true,setup:sim=>{sim.tst=6;BioLab.setValues(sim,{shift:12});}}
 ],
 onTourExit(sim){sim.tst=0;},
 lab:{bio:'<p><b>Question:</b> How far off is a gut estimate of an odd-shaped yard?</p><ol><li>Lock in your gut, then find the area.</li><li>Change the front edge to match the back fence. What shape is it now, and what does the rule become?</li></ol>',
  honors:'<p><b>Question:</b> What changes the area and what does not?</p><ol><li>Record the area for three positions of the front edge.</li><li>Then change the depth by 10 ft and record again.</li></ol><p>Explain both results with the rectangle and the two triangles.</p>',
  ap:'<p><b>Question:</b> Does the shoelace formula agree?</p><ol><li>Write the four corners in order and compute the area by hand.</li><li>Swap two corners and compute again.</li></ol><p><b>CER:</b> Claim, evidence and reasoning.</p>'},
 terms:[
  {t:'Trapezoid',d:'A four-sided shape with one pair of parallel sides.'},
  {t:'Area',d:'The amount of flat surface inside a shape, in square units.'},
  {t:'Bases',d:'The two parallel sides of a trapezoid.',lvl:'honors'},
  {t:'Height',d:'The distance between the bases, measured straight across (at a right angle).',lvl:'honors'},
  {t:'Shoelace formula',d:'A way to get a polygon’s area from the coordinates of its corners, taken in order.',lvl:'ap'}
 ],
 about:'<p><b>The model.</b> Area = (a + b) ÷ 2 × h, where a and b are the parallel sides and h is the distance between them. Rolls = area ÷ 10, rounded up. Deep dive: area = ½ |Σ (x<sub>i</sub>·y<sub>i+1</sub> − x<sub>i+1</sub>·y<sub>i</sub>)| over the corners in order.</p><p><b>What this model leaves out.</b></p><ul><li>The price per roll is an example. Sod is also sold by the pallet and by the square foot.</li><li>Installers usually order 5 to 10 percent extra for cutting around edges.</li><li>Real yards have curves, trees and beds. Split them into simple shapes and add or subtract.</li></ul>'
};
BioLab.register(SIM);
})();
