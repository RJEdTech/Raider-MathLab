(function(){
'use strict';
const {clamp,txt,PAL,FONT,atLeast}=BioLab.h;
const rr=(ctx,x,y,w,h,r)=>BioLab.h.rr(ctx,x,y,Math.max(2,w),Math.max(2,h),Math.min(r,Math.max(1,w)/2,Math.max(1,h)/2));
/* How many people are in this crowd? Double integrals of a density (Calculus 3: multiple integrals).
   A festival field L by W meters. The crowd is thin at the back corner and packed at the front corner by the stage:
   density ρ(x, y) = b + g·(x/L)·(y/W) people per square meter.
   People = ∬ ρ dA = L·W·(b + g/4). A Riemann sum with n × n boxes sampled at each box's low corner
   gives L·W·(b + g·((n − 1)/(2n))²) and closes in on the exact value from below.
   The density pattern is a smooth invented one. Crowd-safety researchers treat about 5 people per square meter as the level where a crowd stops being safe. */
const pend=sim=>!!(BioLab.calcPending&&BioLab.calcPending(sim));
const stg=sim=>(sim.tour&&sim.tour.on)?(sim.tst||1):99;
function shown(sim){if(sim.tour&&sim.tour.on)return true;if(sim.p.reveal)return true;const S=sim.gutS;return !!(S&&S.g&&!pend(sim));}
const f0=v=>Math.round(v).toLocaleString('en-US'),f1=v=>(Math.round(v*10)/10).toFixed(1),f2=v=>(Math.round(v*100)/100).toFixed(2);
function M(sim){const p=sim.p,L=p.L,Wd=p.Wd,b=p.b,g=p.g,n=atLeast('honors')?Math.round(p.n):4,A=L*Wd,avg=b+g/4,V=A*avg,q=(n-1)/(2*n),Vn=A*(b+g*q*q);
 return {L,Wd,b,g,n,A,avg,V,Vn,peak:b+g,naive:A*(b+g/2),d:(x,y)=>b+g*(x/L)*(y/Wd)};}
function ring(ctx,x,y,w,h){ctx.strokeStyle=PAL['s1'];ctx.lineWidth=3;rr(ctx,x,y,w,h,8);ctx.stroke();}

const SIM={
 id:'crowddensity',hash:'crowddensity',apUnit:22,order:2,tab:'How many people are in this crowd?',kind:'Simulation',prereq:['gradient','crowdsize'],next:[],
 skills:{bio:'A double integral of a density gives a total; average value of a function of two variables · Calculus 3 (multiple integrals)',
  honors:'Riemann sums over a grid and their limit · Calculus 3 (multiple integrals)',
  ap:'Iterated integrals: integrate in x, then in y · Calculus 3 (multiple integrals)'},
 card:'A festival crowd is thin at the back and crushed at the front. Guess how many people are on the field, then add it up box by box and with a double integral.',
 title:'How many people are in this crowd?',
 lede:{bio:'A festival crowd is never even. People spread out at the back and press together near the stage. To count them you cannot multiply area by one number: the density is different at every point. Adding up a quantity that changes across a region is what a double integral does.',
  honors:'Lay a grid over the field, multiply each box’s area by the density there, and add. That is how crowds are counted from drone photos. Finer grids give better answers, and the limit is the integral.',
  ap:'Integrate across the field in x first, treating y as fixed, then integrate that result in y. The order does not matter here.'},
 scale:'One festival field seen from above, in meters. Darker blue means people are packed more tightly. The stage is along the top edge.',
 aspect:16/9,timeless:true,trials:false,graph:false,
 controlsTitle:'The field and the crowd',
 controls:[
  {id:'guess',label:'Your gut: people on the field',type:'range',min:500,max:40000,step:100,def:10000,unit:'people'},
  {id:'L',label:'Field length',type:'range',min:40,max:120,step:10,def:80,unit:'m',noGut:true},
  {id:'Wd',label:'Field width',type:'range',min:30,max:80,step:10,def:50,unit:'m',noGut:true},
  {id:'b',label:'People per square meter at the back corner',type:'range',min:0.5,max:2,step:0.5,def:0.5,unit:'per m²',noGut:true},
  {id:'g',label:'Extra people per square meter at the front corner',type:'range',min:0,max:5,step:0.5,def:4,unit:'per m²',noGut:true},
  {id:'n',label:'Boxes along each side',type:'range',min:1,max:12,step:1,def:4,unit:'',lvl:'honors',noGut:true},
  {id:'reveal',label:'Show the total now',type:'toggle',def:false,noGut:true}
 ],
 init(){return {};},step(){},
 metrics:[
  {id:'area',label:'Field area',unit:'m²',d:0,min:0,max:9600,get:s=>M(s).A},
  {id:'peak',label:'Density at the front corner',unit:'per m²',d:1,min:0,max:7,get:s=>M(s).peak},
  {id:'avg',label:'Average density',unit:'per m²',d:2,min:0,max:4,get:s=>shown(s)?M(s).avg:null},
  {id:'vol',label:'People on the field',unit:'people',d:0,min:0,max:32000,get:s=>shown(s)?M(s).V:null},
  {id:'vn',label:'Box-by-box count',unit:'people',d:0,min:0,max:32000,lvl:'honors',get:s=>shown(s)?M(s).Vn:null}
 ],
 draw(sim,ctx,vdt,k){const ONT=!!(sim.tour&&sim.tour.on);k=Math.min(k,1.4);const W=800,H=450,s=stg(sim),sh=shown(sim),m=M(sim),big=k>1.25;
  ctx.fillStyle=PAL['cv-bg'];ctx.fillRect(0,0,W,H);
  txt(ctx,'The field from above',20,18,{s:14*k,w:700,b:'middle'});
  const ox=56,oy=64,aw=big?380:420,ah=H-oy-70,sc=Math.min(aw/m.L,ah/m.Wd),rw=m.L*sc,rh=m.Wd*sc,X=v=>ox+v*sc,Y=v=>oy+rh-v*sc,dmax=Math.max(m.peak,5);
  ctx.fillStyle=PAL['cv-ink'];rr(ctx,ox,oy-20*k,rw,15*k,4);ctx.fill();txt(ctx,'STAGE',ox+rw/2,oy-20*k+7.5*k,{s:10.5*k,w:700,a:'center',b:'middle',c:PAL['cv-bg']});
  const N=24;for(let i=0;i<N;i++)for(let j=0;j<N;j++){const x=(i+0.5)*m.L/N,y=(j+0.5)*m.Wd/N,d=m.d(x,y),t=d/dmax;ctx.fillStyle=d>=5?`rgba(200,16,46,${0.55+0.3*Math.min(1,(d-5)/2)})`:`rgba(43,95,179,${0.1+0.8*t})`;ctx.fillRect(X(i*m.L/N),Y((j+1)*m.Wd/N),rw/N+0.6,rh/N+0.6);}
  ctx.strokeStyle=PAL['cv-ink'];ctx.lineWidth=2;ctx.strokeRect(ox,oy,rw,rh);
  const grid=atLeast('honors')&&(s===4||s===5||s===99)?m.n:(ONT&&s===2?2:0);
  if(grid>0){ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=1.5;for(let i=1;i<grid;i++){ctx.beginPath();ctx.moveTo(X(i*m.L/grid),oy);ctx.lineTo(X(i*m.L/grid),oy+rh);ctx.moveTo(ox,Y(i*m.Wd/grid));ctx.lineTo(ox+rw,Y(i*m.Wd/grid));ctx.stroke();}
   if(grid<=6)for(let i=0;i<grid;i++)for(let j=0;j<grid;j++){const x=i*m.L/grid,y=j*m.Wd/grid;txt(ctx,f1(m.d(x,y)),X(x+m.L/grid/2),Y(y+m.Wd/grid/2),{s:(grid>4?10:11.5)*k,w:700,a:'center',b:'middle',c:'#fff'});}}
  txt(ctx,`${f1(m.b)}`,ox-6,oy+rh-4,{s:11.5*k,w:700,a:'right',b:'middle'});txt(ctx,big?f1(m.peak):`${f1(m.peak)} per m²`,ox+rw+6,oy+4,{s:11.5*k,w:700,b:'middle',c:m.peak>=5?PAL['s1']:PAL['cv-ink']});
  txt(ctx,big?'back':'back corner',ox,oy+rh+16*k,{s:10.5*k,c:PAL['cv-soft'],b:'middle'});
  txt(ctx,`${m.L} m`,ox+rw/2,oy+rh+34*k,{s:12*k,w:700,a:'center',b:'middle'});txt(ctx,`${m.Wd} m`,ox-30,oy+rh/2,{s:12*k,w:700,a:'center',b:'middle'});
  if(ONT&&s<=2)ring(ctx,ox-46,oy-30*k,rw+120,rh+72*k);
  const RX=big?510:560,RW=W-RX-14;let ry=58;
  if(!sh){const gv=sim.gutS&&sim.gutS.g?sim.gutS.g.guess:sim.p.guess;txt(ctx,'People on the field',RX,ry,{s:13*k,w:700,b:'middle'});ry+=26*k;txt(ctx,'?',RX,ry,{s:18*k,w:700,c:PAL['cv-soft'],b:'middle'});ry+=26*k;txt(ctx,'your gut '+f0(gv),RX,ry,{s:12*k,w:700,c:PAL['s4'],b:'middle'});}
  else if(s>=3){txt(ctx,'Average density',RX,ry,{s:13*k,w:700,b:'middle'});ry+=22*k;txt(ctx,`${f1(m.b)} + ${f1(m.g)} ÷ 4 = ${f2(m.avg)} per m²`,RX,ry,{s:12*k,b:'middle'});ry+=24*k;
   txt(ctx,`${f0(m.A)} m² × ${f2(m.avg)}`,RX,ry,{s:12.5*k,b:'middle'});ry+=24*k;txt(ctx,f0(m.V)+' people',RX,ry,{s:18*k,w:700,c:PAL['s3'],b:'middle'});ry+=28*k;if(ONT&&s===3)ring(ctx,RX-10,36,RW+18,ry-40);
   if(m.peak>=5){txt(ctx,'Red: 5 or more per m²,',RX,ry,{s:11.5*k,w:700,c:PAL['s1'],b:'middle'});ry+=18*k;txt(ctx,'a dangerous crush.',RX,ry,{s:11.5*k,w:700,c:PAL['s1'],b:'middle'});ry+=22*k;}
   if(atLeast('honors')&&(s===4||s===5||s===99)){const y0=ry-8;txt(ctx,`${m.n} × ${m.n} boxes: ${f0(m.Vn)}`,RX,ry,{s:12*k,w:700,b:'middle'});ry+=20*k;txt(ctx,`${f1(100*m.Vn/m.V)}% of the exact count`,RX,ry,{s:12*k,c:PAL['cv-soft'],b:'middle'});ry+=22*k;if(ONT)ring(ctx,RX-10,y0-8,RW+18,ry-y0);}
   if(atLeast('ap')&&(s===6||s===99)){txt(ctx,'∫₀ᵂ ∫₀ᴸ ρ(x, y) dx dy',RX,ry+2,{s:12.5*k,w:700,b:'middle'});if(ONT)ring(ctx,RX-10,ry-12,RW+18,30*k);}}
 },
 narrate(sim){const m=M(sim);
  if(!shown(sim))return `The field is ${m.L} m by ${m.Wd} m. At the back corner there are <b>${f1(m.b)}</b> people per square meter, and at the front corner by the stage <b>${f1(m.peak)}</b>. Your gut: ${f0(sim.p.guess)} people.`;
  return `Added up over the whole field, the crowd averages <b>${f2(m.avg)}</b> people per square meter, not the ${f2(m.b+m.g/2)} halfway between the corners. Total: <b>${f0(m.V)} people</b>.`+(m.peak>=5?' The red area is at or above 5 per square meter, where people can no longer move on their own.':'');},
 gut:{better:'lower',controls:['guess'],
  ask:{bio:'The picture shows a festival field from above. Darker means more tightly packed, and the two labels give the density at the back corner and at the front corner by the stage. How many people are on the field? Drag to your gut guess, then lock it in.'},
  hint:{bio:'Lock in your gut. Then you will set up the count yourself.'},
  lock(sim){const m=M(sim);return {v:Math.abs(sim.p.guess-m.V),guess:sim.p.guess,label:f0(sim.p.guess)+' people'};},
  solve(sim){const m=M(sim);sim.p.guess=clamp(Math.round(m.V/100)*100,500,40000);return {v:0,guess:m.V,label:`${f0(m.V)} people (average ${f2(m.avg)} per m²)`};},
  calc:{unit:'people',d:0,tol:a=>Math.max(1,a*0.002),
   prompt:{bio:sim=>{const m=M(sim);return `Density in people per square meter at the point (x, y) is ρ = <b>${f1(m.b)}</b> + <b>${f1(m.g)}</b>·(x/${m.L})·(y/${m.Wd}), on a field <b>${m.L} m</b> by <b>${m.Wd} m</b>. Averaged over the field, x/${m.L} is ½ and y/${m.Wd} is ½. Find the average density, then multiply by the field’s area. How many people are there?`;},
    ap:sim=>{const m=M(sim);return `Evaluate ∫₀^${m.Wd} ∫₀^${m.L} (${f1(m.b)} + ${f1(m.g)}·xy ÷ ${m.L*m.Wd}) dx dy. Give the number of people.`;}},
   answer:sim=>Math.round(M(sim).V*100)/100,hint:'Average density = b + g × ½ × ½. People = area × average density.',
   steps:sim=>{const m=M(sim);return [`Average density: ${f1(m.b)} + ${f1(m.g)} × ½ × ½ = ${f2(m.avg)} per m².`,`Area: ${m.L} × ${m.Wd} = ${f0(m.A)} m².`,`People: ${f0(m.A)} × ${f2(m.avg)} = <b>${f0(m.V)}</b>.`];}},
  formula:sim=>{const m=M(sim);return `people = ∬ ρ(x, y) dA = L·W·(b + g/4) = ${f0(m.A)} × ${f2(m.avg)} = ${f0(m.V)}`;},
  how:{bio:'A total is area times average density, and the average of x·y over the field is the product of the two averages.',honors:'Add up density × area over a grid of boxes. As the boxes shrink, the sum approaches the double integral.',ap:'Integrate in x from 0 to L with y held fixed, then integrate the result in y from 0 to W.'},
  compare(sim,g){const m=M(sim),off=Math.abs(g.guess-m.V);const K=sim.ui&&sim.ui.calc,self=K&&K.done&&K.correct?' You set up the count yourself.':'';
   return (off<=m.V*0.1?`Close: within ${f0(off)} people.`:`You guessed ${f0(g.guess)}. The field holds <b>${f0(m.V)} people</b>.`)+` Averaging just the two corner densities would give ${f0(m.naive)}, too many by ${f0(m.naive-m.V)}: only one corner is packed, and most of the field is closer to the thin end.`+self;},
  again(sim){const pick=a=>a[Math.floor(Math.random()*a.length)];sim.p.L=pick([60,80,100,120]);sim.p.Wd=pick([40,50,60]);sim.p.b=pick([0.5,1,1.5]);sim.p.g=pick([2,3,4,5]);sim.p.guess=10000;sim.p.reveal=false;}
 },
 challenges:[
  {lvl:'bio',kind:'num',q:'A crowd stands at exactly 2 people per square meter everywhere on a field 30 m by 20 m. What is the double integral of the density over the field?',answer:1200,tol:0.5,unit:'people',d:0,hint:'A constant density: area × density.',explain:'∬ 2 dA = 2 × 600 = 1,200 people.'},
  {lvl:'bio',instant:true,q:'Density is 0.5 per m² at one corner and rises to 4.5 only at the opposite corner, following 0.5 + 4·(x/L)·(y/W). What is the average density?',choices:['2.5 per m², halfway between','1.5 per m²','3.5 per m²'],correct:1,explain:'The average of (x/L)(y/W) over the field is ½ × ½ = ¼, so the average is 0.5 + 4 × ¼ = 1.5.'},
  {lvl:'honors',kind:'num',q:'A 2 × 2 grid covers an 80 m by 50 m field. Each box is sampled at its low corner, where the densities are 0.5, 0.5, 0.5 and 1.5 per m². What is the Riemann sum?',answer:3000,tol:0.5,unit:'people',d:0,hint:'Each box has area 40 × 25 = 1,000 m².',explain:'1,000 × (0.5 + 0.5 + 0.5 + 1.5) = 3,000. The exact count is 6,000, so a coarse grid sampled at the thin corners is far too low.'},
  {lvl:'honors',instant:true,q:'A drone photo is split into boxes and each box is counted at its emptiest corner. Density rises toward the stage. How does the total compare with the real crowd?',choices:['Too low','Too high','Exact'],correct:0,explain:'Every box is given its smallest density, so every term is an underestimate.'},
  {lvl:'ap',kind:'num',q:'Evaluate ∫₀² ∫₀³ x·y dx dy.',answer:9,tol:0.01,unit:'',d:0,hint:'Inner integral: ∫₀³ x dx = 4.5. Then ∫₀² 4.5y dy.',explain:'4.5 × (2² ÷ 2) = 4.5 × 2 = 9.'},
  {lvl:'ap',instant:true,q:'For a continuous density on a rectangle, what happens if you integrate in y first and then in x?',choices:['You get a different total','You get the same total','The integral is undefined'],correct:1,explain:'Fubini’s theorem: on a rectangle, a continuous function can be integrated in either order.'}
 ],
 tour:[
  {title:'An uneven crowd',text:'This festival field is 80 m by 50 m, with the stage along the top. At the back corner there is one person for every two square meters. At the front corner there are 4.5 in every square meter. Darker blue is tighter.',pause:true,setup:sim=>{sim.tst=1;BioLab.setValues(sim,{L:80,Wd:50,b:0.5,g:4,n:4});}},
  {title:'Density changes in two directions',text:'Density depends on both x and y: ρ = 0.5 + 4·(x/80)·(y/50). Cut the field in four and read the density at each piece’s low corner: three pieces start at 0.5 and only one starts at 1.5. Most of the field is thin.',pause:true,setup:sim=>{sim.tst=2;}},
  {title:'The total',text:'Averaged over the field, x/80 is ½ and y/50 is ½, so the average density is 0.5 + 4 × ¼ = 1.5 people per square meter. The field is 4,000 m², so the crowd is 4,000 × 1.5 = 6,000 people. Averaging the two corners would have said 10,000.',pause:true,setup:sim=>{sim.tst=3;}},
  {lvl:'honors',title:'Box by box',text:'A 4 × 4 grid sampled at low corners counts 4,250: 71% of the truth, because each box uses its thinnest density.',pause:true,setup:sim=>{sim.tst=4;BioLab.setValues(sim,{n:4});}},
  {lvl:'honors',title:'More boxes',text:'With a 12 × 12 grid the count is about 5,361, 89% of the truth. Keep shrinking the boxes and the sum approaches 6,000. That limit is the double integral.',pause:true,setup:sim=>{sim.tst=5;BioLab.setValues(sim,{n:12});}},
  {lvl:'ap',title:'One variable at a time',text:'Integrate across in x with y held fixed: ∫₀⁸⁰ (0.5 + xy/1,000) dx = 40 + 3.2y. Then integrate that in y from 0 to 50: 2,000 + 4,000 = 6,000.',pause:true,setup:sim=>{sim.tst=6;}}
 ],
 onTourExit(sim){sim.tst=0;},
 lab:{bio:'<p><b>Question:</b> How much does the packed corner add?</p><ol><li>Lock in your gut, then find the total.</li><li>Set the extra density to 0 and record the crowd. Then to 5.</li></ol><p>What fraction of the extra corner density shows up in the average?</p>',
  honors:'<p><b>Question:</b> How fast does the box-by-box count close in?</p><ol><li>Record the count for 1, 2, 4, 8 and 12 boxes per side.</li><li>Compute each as a percent of the exact total.</li></ol>',
  ap:'<p><b>Question:</b> How much of the field is dangerously packed?</p><ol><li>Set the front corner to 5.5 per m². Write the inequality for the region where ρ ≥ 5.</li><li>Describe its boundary curve.</li></ol><p><b>CER:</b> Claim, evidence and reasoning.</p>'},
 terms:[
  {t:'Density',d:'How much of something there is per unit of area. Here: people per square meter.'},
  {t:'Double integral',d:'The total of a function over a region of the plane. For a density, it is a count.'},
  {t:'Average value',d:'The double integral divided by the area of the region.'},
  {t:'Riemann sum',d:'An estimate of an integral: split the region into boxes and add value × area for each.',lvl:'honors'},
  {t:'Iterated integral',d:'A double integral computed one variable at a time.',lvl:'ap'}
 ],
 about:'<p><b>The model.</b> ρ(x, y) = b + g·(x/L)·(y/W) people per square meter on a rectangle L by W. ∬ ρ dA = L·W·(b + g/4). The box-by-box count samples each box at its low corner. Cells at or above 5 people per square meter are drawn in red.</p><p><b>What this model leaves out.</b></p><ul><li>The density pattern is a smooth invented one. Real crowds clump around stages, exits and barriers.</li><li>The 5 per square meter line is a round figure used in crowd-safety research for when people can no longer move freely. Real limits depend on whether the crowd is standing or moving.</li><li>Real counts from aerial photos estimate the density in each grid box by eye or by software, which adds its own error.</li></ul>'
};
BioLab.register(SIM);
})();
