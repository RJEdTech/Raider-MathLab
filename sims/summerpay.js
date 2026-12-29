(function(){
'use strict';
const {clamp,txt,PAL,FONT,atLeast}=BioLab.h;
const rr=(ctx,x,y,w,h,r)=>BioLab.h.rr(ctx,x,y,Math.max(2,w),Math.max(2,h),Math.min(r,Math.max(1,w)/2,Math.max(1,h)/2));
/* Three summers of paychecks: a savings total is a polynomial in the growth factor x = 1 + rate (Algebra 1, Unit 6: Polynomials).
   A deposit made at the end of summer 1 grows for 3 years before graduation, summer 2 for 2 years, summer 3 for 1 year:
   total = d1·x^3 + d2·x^2 + d3·x. The deposits and the rate are an example the student sets, not a forecast.
   Simplified: one deposit a year, interest added once a year, no taxes or fees. */
const COL=['#2b5fb3','#2f9e44','#e0a10b'];
const pend=sim=>!!(BioLab.calcPending&&BioLab.calcPending(sim));
const stg=sim=>(sim.tour&&sim.tour.on)?(sim.tst||1):99;
function shown(sim){if(sim.tour&&sim.tour.on)return true;if(sim.p.reveal)return true;const S=sim.gutS;return !!(S&&S.g&&!pend(sim));}
const $=v=>'$'+Math.round(v).toLocaleString('en-US'),$c=v=>'$'+(Math.round(v*100)/100).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const fxr=x=>(Math.round(x*1000)/1000).toString();
function M(sim){const p=sim.p,d=[p.d1,p.d2,p.d3],x=1+p.rate/100,t=[d[0]*x*x*x,d[1]*x*x,d[2]*x],T=t[0]+t[1]+t[2],S=d[0]+d[1]+d[2];return {d,x,t,T,S,int:T-S};}
function ring(ctx,x,y,w,h){ctx.strokeStyle=PAL['s1'];ctx.lineWidth=3;rr(ctx,x,y,w,h,8);ctx.stroke();}

const SIM={
 id:'summerpay',hash:'summerpay',apUnit:3,order:2,tab:'Three summers of paychecks',kind:'Simulation',prereq:['areamodel'],next:['startearly','yearlygrowth'],
 skills:{bio:'Evaluating a polynomial: powers first, then multiply, then add · Algebra 1 (Unit 6)',
  honors:'Degree, coefficients and like terms: adding two polynomials · Algebra 1 (Unit 6), Honors Algebra 1 (Chapter 7)',
  ap:'Writing a polynomial in nested form and seeing which term reacts most to x · Algebra 2 (Unit 3)'},
 card:'Save part of three summer paychecks. Guess what you will have at graduation, then see that the total is a polynomial and work it out.',
 title:'Three summers of paychecks',
 lede:{bio:'You save part of your pay each summer and leave it in an account that earns interest. Each deposit has a different number of years to grow, and that is exactly what the powers in a polynomial keep track of.',
  honors:'Call the yearly growth factor x. The first deposit is multiplied by x three times, the second twice, the third once. The total is a third-degree polynomial in x.',
  ap:'The same polynomial can be written in nested form, which is how a calculator or a spreadsheet computes it: multiply, add the next deposit, repeat.'},
 scale:'Three deposits, one at the end of each summer, and the balance at graduation one year after the last. An example, not a forecast.',
 aspect:16/9,timeless:true,trials:false,graph:false,
 controlsTitle:'Your deposits and the rate',
 controls:[
  {id:'guess',label:'Your gut: the balance at graduation',type:'range',min:1500,max:12000,step:50,def:4700,unit:'$'},
  {id:'d1',label:'Saved from summer 1 (grows 3 years)',type:'range',min:500,max:3000,step:100,def:1200,unit:'$',noGut:true},
  {id:'d2',label:'Saved from summer 2 (grows 2 years)',type:'range',min:500,max:3000,step:100,def:1500,unit:'$',noGut:true},
  {id:'d3',label:'Saved from summer 3 (grows 1 year)',type:'range',min:500,max:3000,step:100,def:2000,unit:'$',noGut:true},
  {id:'rate',label:'Interest the account pays each year',type:'range',min:0,max:10,step:0.5,def:4,unit:'%',noGut:true},
  {id:'reveal',label:'Show the balance now',type:'toggle',def:false,noGut:true}
 ],
 init(){return {};},step(){},
 metrics:[
  {id:'x',label:'Growth factor each year, x',unit:'',d:3,min:1,max:1.1,get:s=>M(s).x},
  {id:'dep',label:'Total you put in',unit:'$',d:0,min:0,max:9000,get:s=>M(s).S},
  {id:'tot',label:'Balance at graduation',unit:'$',d:2,min:0,max:12000,get:s=>shown(s)?M(s).T:null},
  {id:'int',label:'Interest earned',unit:'$',d:2,min:0,max:3000,get:s=>shown(s)?M(s).int:null},
  {id:'t1',label:'What the first deposit became',unit:'$',d:2,min:0,max:5000,lvl:'honors',get:s=>shown(s)?M(s).t[0]:null}
 ],
 draw(sim,ctx,vdt,k){const ONT=!!(sim.tour&&sim.tour.on);k=Math.min(k,1.4);const W=800,H=450,s=stg(sim),sh=shown(sim),m=M(sim),big=k>1.25;
  ctx.fillStyle=PAL['cv-bg'];ctx.fillRect(0,0,W,H);
  txt(ctx,big?'Each deposit, growing until graduation':'Each summer’s deposit, growing until graduation',20,18,{s:14*k,w:700,b:'middle'});
  const cols=['Summer 1','Summer 2','Summer 3','Graduation'],x0=40,cw=(big?520:470)/4,base=H-70,top=60,maxV=Math.max(m.T,sim.p.guess||0,m.S)*1.08,sy=v=>(base-top)*v/maxV;
  ctx.strokeStyle=PAL['line'];ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(x0-10,base);ctx.lineTo(x0+cw*4,base);ctx.stroke();
  cols.forEach((c,j)=>{const cx=x0+cw*j+cw/2;txt(ctx,big&&j<3?'S'+(j+1):c,cx,base+16*k,{s:12*k,w:700,a:'center',b:'middle'});
   let y=base;const hideGrad=j===3&&!sh;
   for(let i=0;i<3;i++){if(i>j&&j<3)continue;if(ONT&&s===1&&i>0)continue;if(ONT&&s===2&&i>1)continue;
    const yrs=j-i,v=m.d[i]*Math.pow(m.x,yrs),h=sy(v);if(hideGrad)continue;
    ctx.fillStyle=COL[i];rr(ctx,cx-cw*0.32,y-h,cw*0.64,h,3);ctx.fill();
    if(h>15*k)txt(ctx,$(v),cx,y-h/2,{s:11*k,w:700,a:'center',b:'middle',c:'#fff'});y-=h+1;}
   if(hideGrad){const gv=sim.gutS&&sim.gutS.g?sim.gutS.g.guess:sim.p.guess,h=sy(gv);ctx.fillStyle=PAL['cv-bg2'];rr(ctx,cx-cw*0.32,base-h,cw*0.64,h,3);ctx.fill();ctx.strokeStyle=PAL['s4'];ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(cx-cw*0.4,base-h);ctx.lineTo(cx+cw*0.4,base-h);ctx.stroke();
    txt(ctx,'?',cx,base-h/2,{s:16*k,w:700,a:'center',b:'middle',c:PAL['cv-soft']});txt(ctx,'your gut '+$(gv),cx,base-h-12*k,{s:11*k,w:700,a:'center',c:PAL['s4'],b:'middle'});}
   else if(j===3&&(s>=4))txt(ctx,$c(m.T),cx,y-12*k,{s:13*k,w:700,a:'center',b:'middle'});});
  if(ONT&&s>=1&&s<=3)ring(ctx,x0-14,top-14,cw*4+20,base-top+40);
  /* right: the polynomial */
  const RX=big?580:540,RW=W-RX-16;let ry=52;
  if(s>=3){txt(ctx,'The total as a polynomial',RX,ry,{s:13*k,w:700,b:'middle'});ry+=24*k;
   const line=(c,coef,pw,val)=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc(RX+6,ry,5,0,7);ctx.fill();txt(ctx,`${coef.toLocaleString('en-US')}x`+(pw>1?'^'+pw:''),RX+18,ry,{s:13*k,w:700,b:'middle'});if(sh&&s>=4)txt(ctx,'= '+$c(val),RX+RW,ry,{s:12*k,a:'right',b:'middle'});ry+=22*k;};
   line(COL[0],m.d[0],3,m.t[0]);line(COL[1],m.d[1],2,m.t[1]);line(COL[2],m.d[2],1,m.t[2]);
   txt(ctx,`x = 1 + ${fxr(m.x-1)} = ${fxr(m.x)}`,RX,ry+2,{s:12*k,c:PAL['cv-soft'],b:'middle'});ry+=26*k;
   if(sh&&s>=4){ctx.strokeStyle=PAL['line'];ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(RX,ry-10*k);ctx.lineTo(RX+RW,ry-10*k);ctx.stroke();
    txt(ctx,'Balance',RX,ry+4,{s:13*k,w:700,b:'middle'});txt(ctx,$c(m.T),RX+RW,ry+4,{s:14*k,w:700,a:'right',c:PAL['s3'],b:'middle'});ry+=24*k;
    txt(ctx,`You put in ${$(m.S)}`,RX,ry,{s:12*k,c:PAL['cv-soft'],b:'middle'});ry+=18*k;txt(ctx,`Interest: ${$c(m.int)}`,RX,ry,{s:12*k,w:700,c:PAL['s3'],b:'middle'});ry+=22*k;}
   if(ONT&&(s===3||s===4))ring(ctx,RX-10,34,RW+20,ry-30);
   if(atLeast('ap')&&(s===6||(s===99&&sh))){ry+=6;txt(ctx,'Nested form',RX,ry,{s:12.5*k,w:700,b:'middle'});ry+=20*k;txt(ctx,big?'((d₁x + d₂)x + d₃)x':`((${m.d[0]}x + ${m.d[1]})x + ${m.d[2]})x`,RX,ry,{s:12*k,b:'middle'});if(ONT&&s===6)ring(ctx,RX-10,ry-34*k,RW+20,50*k);}
   else if(atLeast('honors')&&s===5){ry+=6;txt(ctx,'Degree 3: the highest power.',RX,ry,{s:12*k,b:'middle'});ry+=18*k;txt(ctx,'Like terms share a power.',RX,ry,{s:12*k,b:'middle'});ring(ctx,RX-10,ry-34*k,RW+20,50*k);}
  }
 },
 narrate(sim){const m=M(sim);
  if(!shown(sim))return `You put in ${$(m.d[0])}, ${$(m.d[1])} and ${$(m.d[2])}: <b>${$(m.S)}</b> in all. Each year the account multiplies what is in it by <b>${fxr(m.x)}</b>. Your gut for graduation day: ${$(sim.p.guess)}.`;
  return `The first deposit was multiplied by ${fxr(m.x)} three times and became ${$c(m.t[0])}. The second, twice: ${$c(m.t[1])}. The third, once: ${$c(m.t[2])}. Together: <b>${$c(m.T)}</b>, which is ${$c(m.int)} more than you put in.`;},
 gut:{better:'lower',controls:['guess'],
  ask:{bio:'You save the amounts shown at the end of three summers. The account adds interest once a year. On graduation day, one year after the last deposit, how much is in the account? Drag to your gut guess, then lock it in.',
   honors:'Three deposits, each with a different number of years to grow at the rate shown. Drag to your gut for the balance at graduation, then lock it in.'},
  hint:{bio:'Lock in your gut. Then you will work out the balance yourself.'},
  lock(sim){const m=M(sim);return {v:Math.abs(sim.p.guess-m.T),guess:sim.p.guess,label:$(sim.p.guess)};},
  solve(sim){const m=M(sim);sim.p.guess=clamp(Math.round(m.T/50)*50,1500,12000);return {v:0,guess:m.T,label:`${$c(m.T)} (${$c(m.int)} of it interest)`};},
  calc:{unit:'$',d:2,tol:a=>Math.max(0.5,a*0.001),
   prompt:sim=>{const m=M(sim);return `Deposits: <b>${$(m.d[0])}</b> grows 3 years, <b>${$(m.d[1])}</b> grows 2 years, <b>${$(m.d[2])}</b> grows 1 year. Each year the balance is multiplied by <b>${fxr(m.x)}</b>. Work out ${m.d[0]}·x³ + ${m.d[1]}·x² + ${m.d[2]}·x with x = ${fxr(m.x)}. Round to the nearest cent.`;},
   answer:sim=>Math.round(M(sim).T*100)/100,hint:'Do the powers first: x·x·x and x·x. Then multiply each by its deposit, then add.',
   steps:sim=>{const m=M(sim),x=m.x;return [`Powers first: x² = ${fxr(x)} × ${fxr(x)} = ${(x*x).toFixed(4)} and x³ = ${(x*x*x).toFixed(6)}.`,`Multiply: ${m.d[0]} × ${(x*x*x).toFixed(6)} = ${$c(m.t[0])}; ${m.d[1]} × ${(x*x).toFixed(4)} = ${$c(m.t[1])}; ${m.d[2]} × ${fxr(x)} = ${$c(m.t[2])}.`,`Add: <b>${$c(m.T)}</b>.`];}},
  formula:sim=>{const m=M(sim);return `balance = ${m.d[0]}x³ + ${m.d[1]}x² + ${m.d[2]}x, with x = ${fxr(m.x)}: ${$c(m.T)}`+(atLeast('ap')?`<br>nested: ((${m.d[0]}x + ${m.d[1]})x + ${m.d[2]})x`:'');},
  how:{bio:'Each deposit is multiplied by the growth factor once for every year it waits. Powers first, then multiply, then add.',honors:'The balance is a third-degree polynomial in the growth factor x. The exponent on each term is the number of years that deposit grows.'},
  compare(sim,g){const m=M(sim),off=Math.abs(g.guess-m.T);const K=sim.ui&&sim.ui.calc,self=K&&K.done&&K.correct?' You evaluated the polynomial yourself.':'';
   return (off<=m.T*0.02?`Close: within ${$(off)}.`:`You guessed ${$(g.guess)}. The balance is <b>${$c(m.T)}</b>.`)+` You put in ${$(m.S)}, and the powers added ${$c(m.int)}. The earliest deposit grew the most per dollar because its term has the highest power.`+self;},
  again(sim){const pick=a=>a[Math.floor(Math.random()*a.length)];sim.p.d1=pick([800,1000,1200,1500]);sim.p.d2=pick([1000,1500,1800,2000]);sim.p.d3=pick([1500,2000,2500]);sim.p.rate=pick([3,4,5,6]);sim.p.guess=sim.p.d1+sim.p.d2+sim.p.d3;sim.p.reveal=false;}
 },
 challenges:[
  {lvl:'bio',kind:'num',q:'Evaluate 500x² + 300x when x = 1.1.',answer:500*1.21+300*1.1,tol:0.01,unit:'',d:0,hint:'x² = 1.1 × 1.1 = 1.21. Multiply, then add.',explain:'500 × 1.21 = 605 and 300 × 1.1 = 330. Total 935.'},
  {lvl:'bio',instant:true,q:'In 1200x³ + 1500x² + 2000x, why does the first deposit get x³?',choices:['It is the largest deposit','It sits in the account for three years, so it is multiplied by x three times','Polynomials always start with a cube'],correct:1,explain:'The exponent counts the years that deposit grows.'},
  {lvl:'honors',kind:'num',q:'You have 1200x³ + 1500x² + 2000x. A grandparent adds 300x³ + 500x. What is the coefficient of x³ in the sum?',answer:1500,tol:0.01,unit:'',d:0,hint:'Add only the terms with the same power.',explain:'1200x³ + 300x³ = 1500x³. The sum is 1500x³ + 1500x² + 2500x.'},
  {lvl:'honors',instant:true,q:'What is the degree of 1200x³ + 1500x² + 2000x?',choices:['1','3','6'],correct:1,explain:'The degree is the highest power of x, not the sum of the powers.'},
  {lvl:'ap',kind:'num',q:'Use nested form ((1000x + 1000)x + 1000)x with x = 1.05. What is the value, to the nearest cent?',answer:((1000*1.05+1000)*1.05+1000)*1.05,tol:0.01,unit:'$',d:2,hint:'Work from the inside out: 1000 × 1.05 + 1000, then × 1.05 + 1000, then × 1.05.',explain:'2,050 → 3,152.50 → 3,310.125, so $3,310.13.'},
  {lvl:'ap',instant:true,q:'The rate rises a little. Which term’s value rises by the largest percent?',choices:['The x term','The x² term','The x³ term'],correct:2,explain:'A small change in x changes x³ by about three times the percent, x² by twice, x by once.'}
 ],
 tour:[
  {title:'The first summer',text:'You deposit $1,200 at the end of summer 1. Every year the bank multiplies the balance by 1.04. That deposit waits three years, so it becomes 1,200 × 1.04 × 1.04 × 1.04.',pause:true,setup:sim=>{sim.tst=1;BioLab.setValues(sim,{d1:1200,d2:1500,d3:2000,rate:4});}},
  {title:'The second summer',text:'The $1,500 from summer 2 waits two years: 1,500 × 1.04 × 1.04. Less time, so fewer multiplications.',pause:true,setup:sim=>{sim.tst=2;}},
  {title:'Call the multiplier x',text:'The $2,000 from summer 3 is multiplied once. Write x for 1.04 and the balance is 1200x³ + 1500x² + 2000x. Each exponent is the number of years that deposit grew.',pause:true,setup:sim=>{sim.tst=3;}},
  {title:'Evaluate it',text:'Powers first: x³ = 1.124864 and x² = 1.0816. Then multiply and add: $1,349.84 + $1,622.40 + $2,080.00 = $5,052.24. You put in $4,700, so $352.24 is interest.',pause:true,setup:sim=>{sim.tst=4;}},
  {lvl:'honors',title:'Degree and like terms',text:'The highest power is 3, so this is a third-degree polynomial. If someone adds to your account, you add their polynomial to yours by combining terms with the same power: same years, same exponent.',pause:true,setup:sim=>{sim.tst=5;}},
  {lvl:'ap',title:'How a computer does it',text:'Factor out x step by step: ((1200x + 1500)x + 2000)x. Start with the first deposit, grow it a year, add the next deposit, grow again. Three multiplications, no powers.',pause:true,setup:sim=>{sim.tst=6;}}
 ],
 onTourExit(sim){sim.tst=0;},
 lab:{bio:'<p><b>Question:</b> Which deposit does the most work?</p><ol><li>Lock in your gut, then evaluate the polynomial.</li><li>Move $500 from summer 3 to summer 1 and record the new balance.</li></ol><p>Write one sentence: why does the same $500 end up worth more?</p>',
  honors:'<p><b>Question:</b> What does the rate change?</p><ol><li>Record the balance at 0%, 2%, 4%, 6% and 8%.</li><li>At 0%, what does the polynomial reduce to?</li></ol><p>Explain your answer using x = 1.</p>',
  ap:'<p><b>Question:</b> Is nested form the same polynomial?</p><ol><li>Expand ((d₁x + d₂)x + d₃)x and compare with d₁x³ + d₂x² + d₃x.</li><li>Count the multiplications in each form.</li></ol><p><b>CER:</b> Claim, evidence and reasoning.</p>'},
 terms:[
  {t:'Polynomial',d:'A sum of terms, each a number times a whole-number power of x.'},
  {t:'Evaluate',d:'Replace x with a number and compute the result.'},
  {t:'Growth factor',d:'The number a balance is multiplied by each year: 1 + the rate as a decimal.'},
  {t:'Coefficient',d:'The number in front of a power of x. Here it is a deposit.',lvl:'honors'},
  {t:'Degree',d:'The highest power of x in the polynomial.',lvl:'honors'},
  {t:'Like terms',d:'Terms with the same power of x. Only like terms can be added.',lvl:'honors'},
  {t:'Nested form',d:'A polynomial rewritten as repeated multiply-then-add steps.',lvl:'ap'}
 ],
 about:'<p><b>The model.</b> Balance at graduation = d₁x³ + d₂x² + d₃x, where each d is a deposit made at the end of a summer and x = 1 + the yearly interest rate. Graduation is one year after the third deposit.</p><p><b>What this model leaves out.</b></p><ul><li>The deposits and the rate are an example. Real savings rates change from year to year.</li><li>Interest here is added once a year. Most accounts add it monthly or daily, which gives slightly more.</li><li>Interest can be taxed, and prices rise over the same years. This is a simplified model, not financial advice.</li></ul>'
};
BioLab.register(SIM);
})();
