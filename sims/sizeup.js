(function(){
'use strict';
const {clamp,txt,PAL,FONT,atLeast}=BioLab.h;
const rr=(ctx,x,y,w,h,r)=>BioLab.h.rr(ctx,x,y,Math.max(2,w),Math.max(2,h),Math.min(r,Math.max(1,w)/2,Math.max(1,h)/2));
/* Is the large worth it? Volume of a cylinder and how volume scales (Geometry: Solids, surface area and volume).
   Small cup: a cylinder 3 in across and 5 in tall. The large cup is the small one scaled by a factor k:
   in every direction (volume × k^3), in width only (× k^2) or in height only (× k).
   1 cubic inch = 0.554 fluid ounces. Prices are an example the student sets. Real cups taper; a cylinder is the simplification. */
const D0=3,H0=5,OZ=0.5541;
const pend=sim=>!!(BioLab.calcPending&&BioLab.calcPending(sim));
const stg=sim=>(sim.tour&&sim.tour.on)?(sim.tst||1):99;
function shown(sim){if(sim.tour&&sim.tour.on)return true;if(sim.p.reveal)return true;const S=sim.gutS;return !!(S&&S.g&&!pend(sim));}
const f1=v=>(Math.round(v*10)/10).toFixed(1),f2=v=>(Math.round(v*100)/100).toFixed(2),fk=v=>String(Math.round(v*1000)/1000);
function M(sim){const p=sim.p,k=p.k,mode=atLeast('honors')?p.grow:'all',kd=mode==='tall'?1:k,kh=mode==='wide'?1:k;
 const V0=Math.PI*(D0/2)**2*H0,d=D0*kd,h=H0*kh,V=Math.PI*(d/2)**2*h,ratio=V/V0,oz0=V0*OZ,oz=V*OZ;
 const S0=2*Math.PI*(D0/2)*H0+Math.PI*(D0/2)**2,S=2*Math.PI*(d/2)*h+Math.PI*(d/2)**2;
 return {k,mode,kd,kh,V0,V,ratio,d,h,oz0,oz,ps:p.ps,pl:p.pl,u0:p.ps/oz0,u1:p.pl/oz,S0,S,sr:S/S0,pw:mode==='all'?3:mode==='wide'?2:1};}
function ring(ctx,x,y,w,h){ctx.strokeStyle=PAL['s1'];ctx.lineWidth=3;rr(ctx,x,y,w,h,8);ctx.stroke();}
function cup(ctx,cx,base,d,h,sc,fill,label,k){const w=d*sc,hh=h*sc,e=w*0.16;
 ctx.fillStyle=PAL['cv-glass']||PAL['cv-bg2'];ctx.strokeStyle=PAL['cv-ink'];ctx.lineWidth=2;
 ctx.beginPath();ctx.ellipse(cx,base,w/2,e,0,0,Math.PI);ctx.lineTo(cx-w/2,base-hh);ctx.ellipse(cx,base-hh,w/2,e,0,Math.PI,0,true);ctx.closePath();
 ctx.fillStyle=fill;ctx.globalAlpha=.8;ctx.fill();ctx.globalAlpha=1;ctx.stroke();ctx.beginPath();ctx.ellipse(cx,base-hh,w/2,e,0,0,7);ctx.fillStyle=PAL['cv-bg2'];ctx.fill();ctx.stroke();
 txt(ctx,label,cx,base+e+16*k,{s:12.5*k,w:700,a:'center',b:'middle'});}

const SIM={
 id:'sizeup',hash:'sizeup',apUnit:12,order:4,tab:'Is the large worth it?',kind:'Simulation',prereq:['packaging'],next:['scaleit'],
 skills:{bio:'Volume of a cylinder, and comparing price per ounce · Geometry (Solids: surface area and volume)',
  honors:'Similar solids: a scale factor k multiplies volume by k³, and stretching only one dimension does less · Geometry (Solids), Honors Geometry (Unit 11)',
  ap:'Surface area scales by k² while volume scales by k³ · Honors Geometry (Units 6 and 11)'},
 card:'The large cup is only a little wider and taller than the small. Guess how many times more it holds, then use volume to find out which one is the better deal.',
 title:'Is the large worth it?',
 lede:{bio:'A large drink never looks twice as big as a small. Your eye compares heights and widths, but what you are buying is volume, and volume grows much faster than either one.',
  honors:'Make a cup k times as big in every direction and it holds k × k × k times as much. Stretch only the height and it holds just k times as much. The label “large” does not tell you which one you got.',
  ap:'The cup itself grows more slowly than what it holds: surface area goes up by k² while volume goes up by k³. That gap explains a lot outside the snack bar.'},
 scale:'Two cylinder cups. The small is 3 inches across and 5 inches tall.',
 aspect:16/9,timeless:true,trials:false,graph:false,
 controlsTitle:'The large cup',
 controls:[
  {id:'guess',label:'Your gut: the large holds how many times as much?',type:'range',min:1,max:8,step:0.05,def:1.25,unit:'×'},
  {id:'k',label:'How many times as big the large is',type:'range',min:1.05,max:2,step:0.05,def:1.25,unit:'×',noGut:true},
  {id:'grow',label:'What gets bigger',type:'seg',def:'all',lvl:'honors',noGut:true,options:[{v:'all',l:'Width and height'},{v:'wide',l:'Width only'},{v:'tall',l:'Height only'}]},
  {id:'ps',label:'Price of the small (example)',type:'range',min:1,max:6,step:0.25,def:3,unit:'$',noGut:true},
  {id:'pl',label:'Price of the large (example)',type:'range',min:1,max:9,step:0.25,def:4,unit:'$',noGut:true},
  {id:'reveal',label:'Show the volumes now',type:'toggle',def:false,noGut:true}
 ],
 init(){return {};},step(){},
 metrics:[
  {id:'oz0',label:'Small holds',unit:'fl oz',d:1,min:0,max:160,get:s=>M(s).oz0},
  {id:'oz',label:'Large holds',unit:'fl oz',d:1,min:0,max:160,get:s=>shown(s)?M(s).oz:null},
  {id:'ratio',label:'Large ÷ small',unit:'×',d:2,min:0,max:8,get:s=>shown(s)?M(s).ratio:null},
  {id:'u0',label:'Small: price per ounce',unit:'$',d:3,min:0,max:0.5,get:s=>M(s).u0},
  {id:'u1',label:'Large: price per ounce',unit:'$',d:3,min:0,max:0.5,get:s=>shown(s)?M(s).u1:null},
  {id:'sr',label:'Cup material: large ÷ small',unit:'×',d:2,min:0,max:5,lvl:'ap',get:s=>shown(s)?M(s).sr:null}
 ],
 draw(sim,ctx,vdt,k){const ONT=!!(sim.tour&&sim.tour.on);k=Math.min(k,1.4);const W=800,H=450,s=stg(sim),sh=shown(sim),m=M(sim),big=k>1.25;
  ctx.fillStyle=PAL['cv-bg'];ctx.fillRect(0,0,W,H);
  txt(ctx,'Small and large, side by side',20,18,{s:14*k,w:700,b:'middle'});
  const base=H-70,sc=Math.min(30,(base-70)/(H0*2)),c1=110,c2=big?300:330;
  cup(ctx,c1,base,D0,H0,sc,'#2b8fb3',`Small: ${D0} in × ${H0} in`,k);
  if(s>=2)cup(ctx,c2,base,m.d,m.h,sc,'#c8102e',big?`Large: ${f2(m.d)} × ${f2(m.h)}`:`Large: ${f2(m.d)} in × ${f2(m.h)} in`,k);
  if(ONT&&s===1)ring(ctx,c1-90,base-H0*sc-30,180,H0*sc+70*k);if(ONT&&s===2)ring(ctx,c2-110,base-m.h*sc-30,220,m.h*sc+70*k);
  const RX=big?470:500,RW=W-RX-16;let ry=56;
  txt(ctx,'How much each holds',RX,ry,{s:13*k,w:700,b:'middle'});ry+=26*k;
  const top=Math.max(m.oz,m.oz0*(sim.p.guess||1))*1.1,bw=RW-(big?130:110),sx=v=>bw*clamp(v/top,0,1);
  txt(ctx,'Small',RX,ry,{s:12*k,w:700,b:'middle'});ctx.fillStyle='#2b8fb3';rr(ctx,RX+50,ry-9,sx(m.oz0),18,4);ctx.fill();txt(ctx,f1(m.oz0)+' oz',RX+56+sx(m.oz0),ry,{s:12*k,w:700,b:'middle'});ry+=30*k;
  txt(ctx,'Large',RX,ry,{s:12*k,w:700,b:'middle'});
  if(sh&&s>=3){ctx.fillStyle='#c8102e';rr(ctx,RX+50,ry-9,sx(m.oz),18,4);ctx.fill();txt(ctx,f1(m.oz)+' oz',RX+56+sx(m.oz),ry,{s:12*k,w:700,b:'middle'});}
  else{ctx.fillStyle=PAL['cv-bg2'];rr(ctx,RX+50,ry-9,bw,18,4);ctx.fill();txt(ctx,'?',RX+50+bw/2,ry,{s:13*k,w:700,a:'center',b:'middle',c:PAL['cv-soft']});
   if(!ONT){const gv=sim.gutS&&sim.gutS.g?sim.gutS.g.guess:sim.p.guess,gx=RX+50+sx(m.oz0*gv);ctx.strokeStyle=PAL['s4'];ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(gx,ry-14);ctx.lineTo(gx,ry+14);ctx.stroke();txt(ctx,`your gut ${f2(gv)}×`,clamp(gx,RX+90,RX+RW-40),ry+24*k,{s:11*k,w:700,a:'center',c:PAL['s4'],b:'middle'});}}
  ry+=34*k;
  if(sh&&s>=3){txt(ctx,`${f2(m.ratio)} times as much`,RX,ry,{s:15*k,w:700,c:PAL['s3'],b:'middle'});ry+=22*k;
   txt(ctx,m.pw===3?`${fk(m.k)} × ${fk(m.k)} × ${fk(m.k)} = ${f2(m.ratio)}`:m.pw===2?`${fk(m.k)} × ${fk(m.k)} = ${f2(m.ratio)} (width only)`:`${fk(m.k)} (height only)`,RX,ry,{s:12*k,c:PAL['cv-soft'],b:'middle'});ry+=26*k;
   if(ONT&&(s===3||s===5))ring(ctx,RX-10,36,RW+20,ry-40);
   if(s>=4){const y0=ry-8;txt(ctx,'Price per ounce',RX,ry,{s:13*k,w:700,b:'middle'});ry+=22*k;
    txt(ctx,`Small: $${f2(m.ps)} ÷ ${f1(m.oz0)} = ${(m.u0*100).toFixed(1)}¢`,RX,ry,{s:12*k,b:'middle'});ry+=20*k;txt(ctx,`Large: $${f2(m.pl)} ÷ ${f1(m.oz)} = ${(m.u1*100).toFixed(1)}¢`,RX,ry,{s:12*k,b:'middle'});ry+=22*k;
    const better=m.u1<m.u0-1e-9?'The large costs less per ounce.':m.u1>m.u0+1e-9?'The small costs less per ounce.':'Same price per ounce.';txt(ctx,better,RX,ry,{s:12*k,w:700,c:PAL['s3'],b:'middle'});ry+=24*k;if(ONT&&s===4)ring(ctx,RX-10,y0-8,RW+20,ry-y0);}
   if(atLeast('ap')&&(s===6||s===99)){txt(ctx,`Cup material: ${f2(m.sr)}× (k² = ${f2(m.k*m.k)})`,RX,ry+4,{s:12*k,w:700,b:'middle'});if(ONT)ring(ctx,RX-10,ry-10,RW+20,30*k);}}
 },
 narrate(sim){const m=M(sim);
  if(!shown(sim))return `The small cup holds <b>${f1(m.oz0)} ounces</b>. The large is ${fk(m.k)} times as ${m.mode==='all'?'wide and as tall':m.mode==='wide'?'wide':'tall'}. Your gut: it holds ${f2(sim.p.guess)} times as much.`;
  return `The large holds <b>${f1(m.oz)} ounces</b>, ${f2(m.ratio)} times the small. `+(m.mode==='all'?`Width counts twice (the circle grows in two directions) and height once, so the scale factor is multiplied three times.`:m.mode==='wide'?`Only the circle grew, in two directions, so the factor counts twice.`:`Only the height grew, so the factor counts once.`)+` Per ounce: ${(m.u0*100).toFixed(1)}¢ for the small, ${(m.u1*100).toFixed(1)}¢ for the large.`;},
 gut:{better:'lower',controls:['guess'],
  ask:{bio:'The large cup is the small cup made a little bigger, by the amount shown. How many times as much drink does it hold? Drag to your gut guess, then lock it in.'},
  hint:{bio:'Lock in your gut. Then you will work it out with the volume of each cup.'},
  lock(sim){const m=M(sim);return {v:Math.abs(sim.p.guess-m.ratio),guess:sim.p.guess,label:f2(sim.p.guess)+' times'};},
  solve(sim){const m=M(sim);sim.p.guess=clamp(Math.round(m.ratio*20)/20,1,8);return {v:0,guess:m.ratio,label:`${f2(m.ratio)} times (${f1(m.oz)} oz vs ${f1(m.oz0)} oz)`};},
  calc:{unit:'×',d:2,tol:0.02,
   prompt:{bio:sim=>{const m=M(sim);return `Volume of a cylinder = π × radius × radius × height. The small cup has radius <b>1.5 in</b> and height <b>5 in</b>. The large has radius <b>${fk(m.d/2)} in</b> and height <b>${fk(m.h)} in</b>. Find both volumes, then divide large by small. How many times as much does the large hold?`;},
    honors:sim=>{const m=M(sim);return `The large cup is the small one scaled by <b>${fk(m.k)}</b> in ${m.mode==='all'?'every direction':m.mode==='wide'?'width only':'height only'}. Without finding either volume, how many times as much does it hold?`;}},
   answer:sim=>Math.round(M(sim).ratio*1000)/1000,hint:sim=>M(sim).mode==='all'?'Multiply the scale factor by itself three times.':'Count how many of the three dimensions grew.',
   steps:sim=>{const m=M(sim);return [`Small: π × 1.5 × 1.5 × 5 = ${f2(m.V0)} cubic inches.`,`Large: π × ${fk(m.d/2)} × ${fk(m.d/2)} × ${fk(m.h)} = ${f2(m.V)} cubic inches.`,`${f2(m.V)} ÷ ${f2(m.V0)} = <b>${f2(m.ratio)}</b>. Shortcut: ${m.pw===3?`${fk(m.k)}³`:m.pw===2?`${fk(m.k)}²`:fk(m.k)}.`];}},
  formula:sim=>{const m=M(sim);return `V = πr²h. Scaling ${m.mode==='all'?'every dimension':m.mode==='wide'?'the width':'the height'} by ${fk(m.k)} multiplies V by ${fk(m.k)}${m.pw>1?'^'+m.pw:''} = ${f2(m.ratio)}`;},
  how:{bio:'Find each volume with π × radius × radius × height, then divide.',honors:'Volume has three dimensions, so a scale factor k in every direction multiplies it by k³.'},
  compare(sim,g){const m=M(sim),off=Math.abs(g.guess-m.ratio);const K=sim.ui&&sim.ui.calc,self=K&&K.done&&K.correct?' You worked it out yourself.':'';
   return (off<=0.08?'Close: your eye was right.':`You guessed ${f2(g.guess)} times. It holds <b>${f2(m.ratio)} times</b> as much: ${f1(m.oz-m.oz0)} more ounces.`)+` At these prices the ${m.u1<m.u0?'large':'small'} is the better deal per ounce, ${(Math.min(m.u0,m.u1)*100).toFixed(1)}¢ against ${(Math.max(m.u0,m.u1)*100).toFixed(1)}¢. It is only a deal if you will drink it.`+self;},
  again(sim){const pick=a=>a[Math.floor(Math.random()*a.length)];sim.p.k=pick([1.1,1.2,1.25,1.4,1.5]);sim.p.pl=pick([3.5,4,4.5,5]);sim.p.guess=sim.p.k;sim.p.reveal=false;}
 },
 challenges:[
  {lvl:'bio',kind:'num',q:'A can is a cylinder with radius 2 in and height 6 in. What is its volume in cubic inches, to one decimal place?',answer:Math.PI*4*6,tol:0.15,unit:'in³',d:1,hint:'π × 2 × 2 × 6.',explain:'π × 4 × 6 = 24π ≈ 75.4 cubic inches.'},
  {lvl:'bio',instant:true,q:'A popcorn tub is twice as wide and twice as tall as another. How much more does it hold?',choices:['2 times as much','4 times as much','8 times as much'],correct:2,explain:'Twice as wide doubles it in two directions, twice as tall in the third: 2 × 2 × 2 = 8.'},
  {lvl:'honors',kind:'num',q:'A large cup is 1.5 times as big as the small in every direction. The small holds 12 ounces. How many ounces does the large hold?',answer:40.5,tol:0.05,unit:'oz',d:1,hint:'1.5³ × 12.',explain:'1.5 × 1.5 × 1.5 = 3.375, and 3.375 × 12 = 40.5 ounces.'},
  {lvl:'honors',instant:true,q:'Two “large” cups are both 1.3 times a small. One is 1.3 times as tall only. The other is 1.3 times as wide only. Which holds more?',choices:['The taller one','The wider one','They hold the same'],correct:1,explain:'Width counts twice: 1.3² = 1.69 times the volume, against 1.3 times for height alone.'},
  {lvl:'ap',kind:'num',q:'A cup is scaled by 2 in every direction. Its volume is 8 times as large. How many times as much material does the cup itself need?',answer:4,tol:0.01,unit:'×',d:0,hint:'Surface area has two dimensions.',explain:'Area scales by k² = 4. The cup needs 4 times the material to hold 8 times the drink.'},
  {lvl:'ap',instant:true,q:'Why does a big block of ice melt more slowly than the same ice crushed?',choices:['Crushed ice is colder','The big block has less surface for its volume','The big block has more surface for its volume'],correct:1,explain:'Heat enters through the surface. Scale up and volume (k³) outruns surface (k²), so each bit of ice has less surface to melt through.'}
 ],
 tour:[
  {title:'The small',text:'The small cup is a cylinder 3 inches across and 5 inches tall. Volume = π × radius × radius × height = π × 1.5 × 1.5 × 5 ≈ 35.3 cubic inches, about 19.6 fluid ounces.',pause:true,setup:sim=>{sim.tst=1;BioLab.setValues(sim,{k:1.25,grow:'all',ps:3,pl:4});}},
  {title:'The large',text:'The large is 1.25 times as wide and 1.25 times as tall: 3.75 inches by 6.25 inches. Side by side it looks about a quarter bigger.',pause:true,setup:sim=>{sim.tst=2;}},
  {title:'What it holds',text:'π × 1.875 × 1.875 × 6.25 ≈ 69.0 cubic inches, about 38.2 ounces. That is 1.95 times the small: almost double, from a cup that is only 25% bigger each way.',pause:true,setup:sim=>{sim.tst=3;}},
  {title:'Price per ounce',text:'Divide price by ounces. The small is $3.00 ÷ 19.6 ≈ 15.3¢ an ounce. The large is $4.00 ÷ 38.2 ≈ 10.5¢. A dollar more buys almost twice the drink.',pause:true,setup:sim=>{sim.tst=4;}},
  {lvl:'honors',title:'Why 1.95?',text:'The circle on the bottom grows in two directions and the height in one, so the factor is used three times: 1.25 × 1.25 × 1.25 ≈ 1.95. Switch to height only and the same “1.25 times bigger” cup holds just 1.25 times as much.',pause:true,setup:sim=>{sim.tst=5;}},
  {lvl:'ap',title:'The cup grows more slowly than the drink',text:'The paper in the cup is an area, so it grows by about 1.25² ≈ 1.56 while the drink grows by 1.95. Bigger containers use less material per ounce, one reason larger sizes cost less per ounce to sell.',pause:true,setup:sim=>{sim.tst=6;}}
 ],
 onTourExit(sim){sim.tst=0;},
 lab:{bio:'<p><b>Question:</b> How much bigger does a cup have to look to hold twice as much?</p><ol><li>Lock in your gut, then find both volumes.</li><li>Change the size until the large holds 2 times the small. Record the size.</li></ol>',
  honors:'<p><b>Question:</b> Which dimension matters most?</p><ol><li>At 1.5 times, record large ÷ small for width and height, width only, and height only.</li><li>Write each as a power of 1.5.</li></ol>',
  ap:'<p><b>Question:</b> How do material and volume compare as a cup grows?</p><ol><li>Record volume ratio and material ratio at 1.2, 1.5 and 2.</li><li>Divide one by the other.</li></ol><p><b>CER:</b> Claim, evidence and reasoning.</p>'},
 terms:[
  {t:'Volume',d:'The space inside a solid, in cubic units.'},
  {t:'Cylinder',d:'A solid with two equal circles joined by a curved side. Volume = π × radius² × height.'},
  {t:'Unit price',d:'Price divided by amount, such as cents per ounce.'},
  {t:'Scale factor',d:'The number every length is multiplied by.',lvl:'honors'},
  {t:'Similar solids',d:'Solids with the same shape, where every length is scaled by the same factor.',lvl:'honors'},
  {t:'Surface area',d:'The total area of the outside of a solid. It scales by the square of the scale factor.',lvl:'ap'}
 ],
 about:'<p><b>The model.</b> V = πr²h for each cup. Scaling every length by k multiplies volume by k³; scaling only the width by k²; only the height by k. 1 cubic inch = 0.554 U.S. fluid ounces. Cup material is the side plus the bottom.</p><p><b>What this model leaves out.</b></p><ul><li>Real cups taper and are filled below the rim, and ice takes up room.</li><li>The prices are an example. A lower price per ounce is only a saving if you want that much.</li></ul>'
};
BioLab.register(SIM);
})();
