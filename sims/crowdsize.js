(function(){
'use strict';
const {clamp,txt,PAL,FONT,atLeast}=BioLab.h;
const rr=(ctx,x,y,w,h,r)=>BioLab.h.rr(ctx,x,y,Math.max(2,w),Math.max(2,h),Math.min(r,Math.max(1,w)/2,Math.max(1,h)/2));
/* Were there really that many people? Area of a trapezoid and of any polygon, used to estimate a crowd (Geometry: Polygons and quadrilaterals).
   The lawn in front of a stage is a trapezoid: stage edge b and back edge a are parallel, depth h apart. Area = (a + b)/2 × h.
   People = area ÷ (square feet per person). The spacing figures are the rule of thumb credited to journalism professor Herbert Jacobs (1960s):
   about 10 sq ft per person in a loose crowd, 4.5 in a dense one, 2.5 packed shoulder to shoulder.
   Closer look: a packed zone at the stage and a looser crowd behind it. Deep dive: area from corner coordinates (shoelace formula). */
const DEN={loose:[10,'Loose: room to walk'],dense:[4.5,'Dense: packed, can still move'],tight:[2.5,'Shoulder to shoulder']};
const pend=sim=>!!(BioLab.calcPending&&BioLab.calcPending(sim));
const stg=sim=>(sim.tour&&sim.tour.on)?(sim.tst||1):99;
function shown(sim){if(sim.tour&&sim.tour.on)return true;if(sim.p.reveal)return true;const S=sim.gutS;return !!(S&&S.g&&!pend(sim));}
const f0=v=>Math.round(v).toLocaleString('en-US'),f1=v=>{const r=Math.round(v*10)/10;return Number.isInteger(r)?f0(r):r.toLocaleString('en-US');};
function M(sim){const p=sim.p,a=p.a,b=p.b,h=p.h,A=(a+b)/2*h,sp=(DEN[p.den]||DEN.dense)[0],z=atLeast('honors')?Math.min(p.front,h):0,wz=b+(a-b)*z/h,Af=(b+wz)/2*z,pf=Af/2.5,pr=(A-Af)/sp,people=pf+pr;
 const off=(a-b)/2,pts=[[off,0],[off+b,0],[a,h],[0,h]];let s2=0;for(let i=0;i<4;i++){const q=pts[i],r=pts[(i+1)%4];s2+=q[0]*r[1]-r[0]*q[1];}
 return {a,b,h,A,sp,z,wz,Af,pf,pr,people,pts,off,shoe:Math.abs(s2)/2,claim:p.claim,need:A/p.claim,name:(DEN[p.den]||DEN.dense)[1]};}
function ring(ctx,x,y,w,h){ctx.strokeStyle=PAL['s1'];ctx.lineWidth=3;rr(ctx,x,y,w,h,8);ctx.stroke();}
function rnd(i){const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);}

const SIM={
 id:'crowdsize',hash:'crowdsize',apUnit:12,order:2,tab:'Were there really that many people?',kind:'Simulation',prereq:['tiling'],next:['packaging'],
 skills:{bio:'Area of a trapezoid, then a rate: people = area ÷ square feet per person · Geometry (Polygons and quadrilaterals)',
  honors:'Splitting a polygon into two trapezoids with different densities · Geometry (Polygons), Honors Geometry (Unit 9)',
  ap:'Area from corner coordinates: the shoelace formula · Honors Geometry (Unit 13: coordinate geometry)'},
 card:'A post says 10,000 people packed the lawn at a show. Guess the real crowd, then measure the lawn and check the claim yourself.',
 title:'Were there really that many people?',
 lede:{bio:'After a concert, a game or a protest, someone always posts a crowd number, and someone else says it is made up. Nobody counted heads. But anyone can check: measure the space, decide how tightly people stood, and divide.',
  honors:'Crowds are not even. People press against the stage and spread out at the back. Split the space into zones, find each area, and use a different spacing for each.',
  ap:'Trace the crowd’s outline on a map and the corner coordinates give the area directly. Reporters and researchers check crowd claims from aerial photos this way.'},
 scale:'The lawn in front of a stage, seen from above, in feet. Each dot stands for several people.',
 aspect:16/9,timeless:true,trials:false,graph:false,
 controlsTitle:'The lawn and the crowd',
 controls:[
  {id:'guess',label:'Your gut: how many people are on the lawn',type:'range',min:200,max:20000,step:100,def:6000,unit:'people'},
  {id:'a',label:'Back edge of the lawn',type:'range',min:60,max:200,step:10,def:160,unit:'ft',noGut:true},
  {id:'b',label:'Front edge, at the stage',type:'range',min:40,max:160,step:10,def:100,unit:'ft',noGut:true},
  {id:'h',label:'Depth, stage to back',type:'range',min:40,max:150,step:10,def:90,unit:'ft',noGut:true},
  {id:'den',label:'How tightly people are standing',type:'seg',def:'dense',noGut:true,options:[{v:'loose',l:'Loose (10 sq ft each)'},{v:'dense',l:'Dense (4.5 sq ft each)'},{v:'tight',l:'Shoulder to shoulder (2.5)'}]},
  {id:'front',label:'Feet from the stage that are packed shoulder to shoulder',type:'range',min:0,max:60,step:5,def:0,unit:'ft',lvl:'honors',noGut:true},
  {id:'claim',label:'The number in the post',type:'range',min:1000,max:20000,step:500,def:10000,unit:'people',noGut:true},
  {id:'reveal',label:'Show the estimate now',type:'toggle',def:false,noGut:true}
 ],
 init(){return {};},step(){},
 metrics:[
  {id:'area',label:'Area of the lawn',unit:'sq ft',d:0,min:0,max:27000,get:s=>shown(s)?M(s).A:null},
  {id:'people',label:'People that fit at this spacing',unit:'people',d:0,min:0,max:11000,get:s=>shown(s)?M(s).people:null},
  {id:'need',label:'Space per person the post’s number would need',unit:'sq ft',d:2,min:0,max:30,get:s=>shown(s)?M(s).need:null},
  {id:'af',label:'Area of the packed zone',unit:'sq ft',d:0,min:0,max:10000,lvl:'honors',get:s=>shown(s)?M(s).Af:null},
  {id:'shoe',label:'Area from the corner coordinates',unit:'sq ft',d:0,min:0,max:27000,lvl:'ap',get:s=>shown(s)?M(s).shoe:null}
 ],
 draw(sim,ctx,vdt,k){const ONT=!!(sim.tour&&sim.tour.on);k=Math.min(k,1.4);const W=800,H=450,s=stg(sim),sh=shown(sim),m=M(sim),big=k>1.25;
  ctx.fillStyle=PAL['cv-bg'];ctx.fillRect(0,0,W,H);
  txt(ctx,'The lawn from above',20,18,{s:14*k,w:700,b:'middle'});
  const ox=36,oy=58,aw=big?400:440,ah=H-oy-78,sc=Math.min(aw/m.a,ah/m.h),X=v=>ox+v*sc,Y=v=>oy+(m.h-v)*sc,P=m.pts.map(q=>[X(q[0]),Y(q[1])]);
  ctx.fillStyle=PAL['cv-ink'];rr(ctx,X(m.off),Y(0)+6,m.b*sc,16*k,4);ctx.fill();txt(ctx,'STAGE',X(m.off)+m.b*sc/2,Y(0)+6+8*k,{s:10.5*k,w:700,a:'center',b:'middle',c:PAL['cv-bg']});
  const path=()=>{ctx.beginPath();P.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.closePath();};
  ctx.fillStyle='#3d8b4a';ctx.globalAlpha=.55;path();ctx.fill();ctx.globalAlpha=1;
  if(s>=3||!ONT){ctx.save();path();ctx.clip();const N=Math.min(1400,Math.round(m.people/4));let i=0,placed=0;
   while(placed<N&&i<N*12){const u=rnd(i*2+1),v=rnd(i*2+2);i++;const y=v*m.h,x=u*m.a,lw=m.b+(m.a-m.b)*y/m.h,l0=(m.a-lw)/2;if(x<l0||x>l0+lw)continue;
    const inF=y<m.z,dens=inF?1/2.5:1/m.sp,keep=dens/(1/2.5);if(rnd(i*7+3)>keep)continue;ctx.fillStyle=inF?'#fff':'rgba(255,255,255,.85)';ctx.beginPath();ctx.arc(X(x),Y(y),1.6,0,7);ctx.fill();placed++;}
   ctx.restore();}
  ctx.strokeStyle=PAL['cv-ink'];ctx.lineWidth=2;path();ctx.stroke();
  if(m.z>0&&(s>=5||!ONT)){ctx.strokeStyle=PAL['s4'];ctx.lineWidth=2;ctx.setLineDash([6,4]);const l0=(m.a-m.wz)/2;ctx.beginPath();ctx.moveTo(X(l0),Y(m.z));ctx.lineTo(X(l0+m.wz),Y(m.z));ctx.stroke();ctx.setLineDash([]);}
  txt(ctx,`back ${m.a} ft`,(P[2][0]+P[3][0])/2,Y(m.h)-11*k,{s:12*k,w:700,a:'center',b:'middle'});
  txt(ctx,`front ${m.b} ft`,X(m.off)+m.b*sc/2,Y(0)+34*k,{s:12*k,w:700,a:'center',b:'middle'});
  const dx=X(m.a)+14;ctx.strokeStyle=PAL['cv-ink'];ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(dx,Y(0));ctx.lineTo(dx,Y(m.h));ctx.moveTo(dx-5,Y(0));ctx.lineTo(dx+5,Y(0));ctx.moveTo(dx-5,Y(m.h));ctx.lineTo(dx+5,Y(m.h));ctx.stroke();txt(ctx,`${m.h} ft`,dx+8,(Y(0)+Y(m.h))/2,{s:12*k,w:700,b:'middle'});
  if(atLeast('ap')&&(s===6||s===99))m.pts.forEach((q,i)=>{const L=`(${q[0]}, ${q[1]})`,lx=P[i][0]+(i===0||i===3?6:-6),ly=P[i][1]+(i<2?-12*k:14*k),al=(i===0||i===3)?'left':'right';ctx.font='700 '+(10.5*k)+'px '+FONT;const tw=ctx.measureText(L).width+8;ctx.fillStyle='rgba(0,0,0,.6)';rr(ctx,al==='left'?lx-4:lx-tw+4,ly-9*k,tw,18*k,4);ctx.fill();txt(ctx,L,lx,ly,{s:10.5*k,w:700,a:al,b:'middle',c:'#fff'});});
  if(ONT&&s<=2)ring(ctx,ox-12,oy-28*k,m.a*sc+70,m.h*sc+70*k);
  const RX=big?540:560,RW=W-RX-14;let ry=56;
  if(!sh){const gv=sim.gutS&&sim.gutS.g?sim.gutS.g.guess:sim.p.guess;txt(ctx,'People on the lawn',RX,ry,{s:13*k,w:700,b:'middle'});ry+=26*k;txt(ctx,'?',RX,ry,{s:18*k,w:700,c:PAL['cv-soft'],b:'middle'});ry+=26*k;txt(ctx,'your gut '+f0(gv),RX,ry,{s:12*k,w:700,c:PAL['s4'],b:'middle'});ry+=22*k;txt(ctx,'the post says '+f0(m.claim),RX,ry,{s:12*k,c:PAL['cv-soft'],b:'middle'});}
  else if(s>=2){txt(ctx,'Area',RX,ry,{s:13*k,w:700,b:'middle'});ry+=22*k;txt(ctx,`(${m.a} + ${m.b}) ÷ 2 × ${m.h}`,RX,ry,{s:12*k,b:'middle'});ry+=20*k;txt(ctx,`= ${f0(m.A)} sq ft`,RX,ry,{s:13*k,w:700,b:'middle'});ry+=26*k;if(ONT&&s===2)ring(ctx,RX-10,36,RW+18,ry-40);
   if(s>=3){const y0=ry-10;if(m.z>0){txt(ctx,`Packed: ${f0(m.Af)} ÷ 2.5 = ${f0(m.pf)}`,RX,ry,{s:11.5*k,b:'middle'});ry+=19*k;txt(ctx,`Rest: ${f0(m.A-m.Af)} ÷ ${m.sp} = ${f0(m.pr)}`,RX,ry,{s:11.5*k,b:'middle'});ry+=22*k;}else{txt(ctx,`${f0(m.A)} ÷ ${m.sp} sq ft each`,RX,ry,{s:12*k,b:'middle'});ry+=22*k;}
    txt(ctx,f0(m.people)+' people',RX,ry,{s:17*k,w:700,c:PAL['s3'],b:'middle'});ry+=28*k;if(ONT&&(s===3||s===5))ring(ctx,RX-10,y0-6,RW+18,ry-y0);}
   if(s>=4){const y0=ry-10,ok=m.need>=2.5;txt(ctx,`The post: ${f0(m.claim)}`,RX,ry,{s:12.5*k,w:700,b:'middle'});ry+=20*k;txt(ctx,`needs ${(Math.round(m.need*100)/100).toFixed(2)} sq ft each`,RX,ry,{s:12*k,b:'middle'});ry+=20*k;txt(ctx,ok?(m.need>=4.5?'Possible.':'Only if packed tight.'):'Not possible here.',RX,ry,{s:12.5*k,w:700,c:ok?PAL['s4']:PAL['s1'],b:'middle'});ry+=24*k;if(ONT&&s===4)ring(ctx,RX-10,y0-6,RW+18,ry-y0);}
   if(atLeast('ap')&&(s===6||s===99)){txt(ctx,`Corners give ${f0(m.shoe)} sq ft`,RX,ry+2,{s:11.5*k,w:700,b:'middle'});if(ONT)ring(ctx,RX-10,ry-12,RW+18,28*k);}}
 },
 narrate(sim){const m=M(sim);
  if(!shown(sim))return `The lawn is <b>${m.a} ft</b> wide at the back, <b>${m.b} ft</b> at the stage and <b>${m.h} ft</b> deep. A post says ${f0(m.claim)} people were there. Your gut: ${f0(sim.p.guess)}.`;
  return `The lawn is <b>${f0(m.A)} square feet</b>. `+(m.z>0?`With the first ${m.z} ft packed shoulder to shoulder and the rest at ${m.sp} square feet each, `:`At ${m.sp} square feet per person, `)+`it holds about <b>${f0(m.people)} people</b>. The post’s ${f0(m.claim)} would give each person ${(Math.round(m.need*100)/100).toFixed(2)} square feet`+(m.need<2.5?', less than a person standing shoulder to shoulder takes up.':'.');},
 gut:{better:'lower',controls:['guess'],
  ask:{bio:'The picture shows the lawn in front of the stage with its measurements, and how tightly people are standing. How many people are on it? Drag to your gut guess, then lock it in.'},
  hint:{bio:'Lock in your gut. Then you will measure the lawn and work it out.'},
  lock(sim){const m=M(sim);return {v:Math.abs(sim.p.guess-m.people),guess:sim.p.guess,label:f0(sim.p.guess)+' people'};},
  solve(sim){const m=M(sim);sim.p.guess=clamp(Math.round(m.people/100)*100,200,20000);return {v:0,guess:m.people,label:`about ${f0(m.people)} people on ${f0(m.A)} sq ft`};},
  calc:{unit:'people',d:0,tol:a=>Math.max(2,a*0.01),
   prompt:{bio:sim=>{const m=M(sim);return `The lawn is a trapezoid: <b>${m.a} ft</b> at the back, <b>${m.b} ft</b> at the stage, <b>${m.h} ft</b> deep. Average the two parallel sides and multiply by the depth to get its area. `+(m.z>0?`The first <b>${m.z} ft</b> from the stage (${f0(m.Af)} sq ft) is packed at 2.5 sq ft per person; the rest is at <b>${m.sp}</b>. `:`Each person takes about <b>${m.sp} sq ft</b>. `)+`About how many people fit?`;},
    ap:sim=>{const m=M(sim);return `Corners, in feet: ${m.pts.map(q=>'('+q[0]+', '+q[1]+')').join(', ')}. Find the area, `+(m.z>0?`subtract the packed zone of ${f0(m.Af)} sq ft at 2.5 sq ft per person, use ${m.sp} for the rest, `:`divide by ${m.sp} sq ft per person, `)+`and give the number of people.`;}},
   answer:sim=>Math.round(M(sim).people),hint:'Area = (back + front) ÷ 2 × depth. People = area ÷ square feet per person.',
   steps:sim=>{const m=M(sim);return [`Area: (${m.a} + ${m.b}) ÷ 2 × ${m.h} = ${f1((m.a+m.b)/2)} × ${m.h} = ${f0(m.A)} sq ft.`,m.z>0?`Packed zone: ${f0(m.Af)} ÷ 2.5 = ${f0(m.pf)}. Rest: ${f0(m.A-m.Af)} ÷ ${m.sp} = ${f0(m.pr)}.`:`People: ${f0(m.A)} ÷ ${m.sp} = ${f0(m.people)}.`,`About <b>${f0(m.people)} people</b>.`];}},
  formula:sim=>{const m=M(sim);return `A = (a + b) ÷ 2 × h = ${f0(m.A)} sq ft; people = A ÷ (sq ft per person) ≈ ${f0(m.people)}`;},
  how:{bio:'Find the area of the space, then divide by the space each person takes.',honors:'Split the space where the crowd changes, find each area, and divide each by its own spacing.'},
  compare(sim,g){const m=M(sim),off=Math.abs(g.guess-m.people);const K=sim.ui&&sim.ui.calc,self=K&&K.done&&K.correct?' You worked it out yourself.':'';
   return (off<=m.people*0.1?`Close: within ${f0(off)} people.`:`You guessed ${f0(g.guess)}. The lawn holds about <b>${f0(m.people)}</b> at this spacing.`)+` The post said ${f0(m.claim)}. That would leave ${(Math.round(m.need*100)/100).toFixed(2)} square feet per person`+(m.need<2.5?', which is tighter than shoulder to shoulder across the whole lawn. The number cannot be right.':m.need<4.5?', which means packed tight from the stage to the back edge. Possible, but check a photo.':', which is believable.')+self;},
  again(sim){const pick=a=>a[Math.floor(Math.random()*a.length)];sim.p.a=pick([120,160,200]);sim.p.b=pick([60,80,100]);sim.p.h=pick([60,90,120]);sim.p.den=pick(['loose','dense','tight']);sim.p.claim=pick([5000,10000,15000]);sim.p.guess=6000;sim.p.reveal=false;}
 },
 challenges:[
  {lvl:'bio',kind:'num',q:'A fan zone is a trapezoid 80 ft wide at one end, 40 ft at the other and 50 ft deep. What is its area in square feet?',answer:3000,tol:1,unit:'sq ft',d:0,hint:'Average 80 and 40, then multiply by 50.',explain:'(80 + 40) ÷ 2 = 60, and 60 × 50 = 3,000 square feet.'},
  {lvl:'bio',instant:true,q:'A plaza is 9,000 square feet. An account posts that 20,000 people filled it. What should you conclude?',choices:['It could be true if they stood close','It cannot be true: that is under half a square foot each','There is no way to check'],correct:1,explain:'9,000 ÷ 20,000 = 0.45 square feet per person. Shoulder to shoulder takes about 2.5.'},
  {lvl:'honors',kind:'num',q:'A lawn is 100 ft wide at the stage and 160 ft wide 90 ft back. How wide is it 30 ft from the stage?',answer:120,tol:0.5,unit:'ft',d:0,hint:'The width grows by 60 ft over 90 ft of depth.',explain:'60 ÷ 90 = ⅔ ft of width per foot of depth. 100 + ⅔ × 30 = 120 ft.'},
  {lvl:'honors',instant:true,q:'The same crowd stands on two lawns of equal area. On one, everyone is evenly spread. On the other, half the lawn is packed and half is nearly empty. Which estimate needs two zones?',choices:['The even crowd','The uneven crowd','Neither'],correct:1,explain:'One spacing figure describes an even crowd. An uneven one needs an area and a spacing for each part.'},
  {lvl:'ap',kind:'num',q:'A crowd’s outline has corners at (0, 0), (50, 0), (70, 40) and (0, 40), in feet. What is the area in square feet?',answer:2400,tol:1,unit:'sq ft',d:0,hint:'A trapezoid with parallel sides 50 and 70, 40 apart, or use the shoelace formula.',explain:'(50 + 70) ÷ 2 × 40 = 2,400. Shoelace: ½|0 + 2,000 + 2,800 + 0| = 2,400.'},
  {lvl:'ap',instant:true,q:'You trace a crowd on an aerial photo by tapping its corners. Why must you tap them in order around the edge?',choices:['The shoelace formula pairs each corner with the next one','Larger coordinates must come first','Order does not matter'],correct:0,explain:'Out of order, the outline crosses itself and the formula returns the wrong area.'}
 ],
 tour:[
  {title:'The claim',text:'A show just ended and a post says 10,000 people packed the lawn. Nobody counted. But the lawn can be measured: 160 ft across the back, 100 ft at the stage, 90 ft deep.',pause:true,setup:sim=>{sim.tst=1;BioLab.setValues(sim,{a:160,b:100,h:90,den:'dense',front:0,claim:10000});}},
  {title:'How big is the lawn?',text:'It is a trapezoid: two parallel edges of different lengths. Average them, (160 + 100) ÷ 2 = 130 ft, and multiply by the 90 ft between them: 11,700 square feet.',pause:true,setup:sim=>{sim.tst=2;}},
  {title:'How much room does a person take?',text:'A rule of thumb from crowd counting: about 10 square feet each in a loose crowd, 4.5 in a dense one, 2.5 shoulder to shoulder. At 4.5, this lawn holds 11,700 ÷ 4.5 = 2,600 people.',pause:true,setup:sim=>{sim.tst=3;}},
  {title:'Check the post',text:'For 10,000 people to fit, each would get 11,700 ÷ 10,000 = 1.17 square feet, less than half of shoulder to shoulder. Even packed tight everywhere the lawn holds 4,680. The claim fails.',pause:true,setup:sim=>{sim.tst=4;}},
  {lvl:'honors',title:'Crowds are not even',text:'Say the first 30 ft from the stage is packed tight. The lawn is 120 ft wide there, so that zone is (100 + 120) ÷ 2 × 30 = 3,300 square feet: 1,320 people. The other 8,400 square feet at 4.5 holds 1,867. Total: about 3,187.',pause:true,setup:sim=>{sim.tst=5;BioLab.setValues(sim,{front:30});}},
  {lvl:'ap',title:'From a photo or a map',text:'Put coordinates on the four corners and the shoelace formula gives the same 11,700 square feet with no measuring tape. This is how crowd estimates are made from aerial photos.',pause:true,setup:sim=>{sim.tst=6;BioLab.setValues(sim,{front:0});}}
 ],
 onTourExit(sim){sim.tst=0;},
 lab:{bio:'<p><b>Question:</b> What is the most this lawn could hold?</p><ol><li>Lock in your gut, then find the area.</li><li>Record the crowd at all three spacings.</li></ol><p>Write one sentence a reporter could use: “The lawn holds between … and … people.”</p>',
  honors:'<p><b>Question:</b> How much does a packed front change the count?</p><ol><li>With the rest of the crowd loose, record the total for 0, 20, 40 and 60 ft of packed front.</li><li>Find the area of each packed zone by hand.</li></ol>',
  ap:'<p><b>Question:</b> Can you check a real claim?</p><ol><li>Find an aerial photo or map of a place you know. Estimate the corners of the crowd area in feet.</li><li>Use the shoelace formula, then two spacings.</li></ol><p><b>CER:</b> Claim, evidence and reasoning.</p>'},
 terms:[
  {t:'Trapezoid',d:'A four-sided shape with one pair of parallel sides.'},
  {t:'Area',d:'The amount of flat surface inside a shape, in square units.'},
  {t:'Density',d:'How much of something is in a given space. Here: people per area, or square feet per person.'},
  {t:'Bases and height',d:'The parallel sides of a trapezoid, and the distance straight across between them.',lvl:'honors'},
  {t:'Shoelace formula',d:'A way to get a polygon’s area from the coordinates of its corners, taken in order.',lvl:'ap'}
 ],
 about:'<p><b>The model.</b> Area = (a + b) ÷ 2 × h. People = area ÷ square feet per person. The spacing figures (about 10, 4.5 and 2.5 square feet per person) are the rule of thumb credited to Herbert Jacobs, a journalism professor who estimated crowds from a window above a plaza in the 1960s. Closer look: the packed zone is its own trapezoid, with width found from how fast the lawn widens. Deep dive: area = ½ |Σ (x<sub>i</sub>·y<sub>i+1</sub> − x<sub>i+1</sub>·y<sub>i</sub>)|.</p><p><b>What this model leaves out.</b></p><ul><li>The spacing figures are rough averages. Real crowds change from spot to spot and from minute to minute.</li><li>People come and go, so the most there at one time is fewer than everyone who attended.</li><li>An estimate gives a range, not a headcount. Its strength is ruling out numbers that cannot fit.</li></ul>'
};
BioLab.register(SIM);
})();
