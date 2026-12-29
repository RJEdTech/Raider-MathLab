(function(){
'use strict';
const {clamp,txt,rr,rng,PAL,atLeast}=BioLab.h;
/* Can 25 students speak for the whole school? A confidence interval for a mean (t-interval).
   A survey goes to n students picked at random. At home, each looks up the daily average on their phone's weekly screen-time report and enters it.
   The sample has mean x̄ and standard deviation s. Margin of error = t* × s ÷ √n, with n − 1 degrees of freedom.
   The gut sets the plus-or-minus in minutes; v = |gut − real|. The dots are a seeded sample rescaled to have exactly that mean and SD (drawn no lower than 0).
   The numbers are made up for practice; they are not a survey of any real school. */
const Zc={90:1.6449,95:1.96,99:2.5758};
function tstar(conf,df){const z=Zc[conf]||1.96,z3=z**3,z5=z**5,z7=z**7;return z+(z3+z)/(4*df)+(5*z5+16*z3+3*z)/(96*df*df)+(3*z7+19*z5+17*z3-15*z)/(384*df**3);}
const confOf=sim=>atLeast('ap')?sim.p.conf:95;
const xb=sim=>atLeast('honors')?sim.p.xbar:5.4;
const claimOf=sim=>atLeast('honors')?sim.p.claim:5;
function M(sim){const n=sim.p.n,s=sim.p.sd,x=xb(sim),c=confOf(sim),t=tstar(c,n-1),se=s/Math.sqrt(n),me=t*se,E=sim.p.target/60;
 return {n,s,x,c,t,se,me,mem:me*60,lo:x-me,hi:x+me,claim:claimOf(sim),need:Math.ceil((Zc[c]*s/E)**2)};}
const cache=new Map();
function sample(sim){const n=sim.p.n,key=n+'|'+(sim.p.seed||7);if(cache.has(key))return cache.get(key);
 const r=rng(((sim.p.seed||7)*977+n*13)|0),z=[];for(let i=0;i<n;i++){const u=Math.max(1e-9,r()),v=r();let g=Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v);g=g>0?g*1.25:g*0.8;z.push(g);}
 const m=z.reduce((a,b)=>a+b,0)/n,sd=Math.sqrt(z.reduce((a,b)=>a+(b-m)**2,0)/(n-1));const out=z.map(v=>(v-m)/sd);if(cache.size>40)cache.clear();cache.set(key,out);return out;}
const pend=sim=>!!(BioLab.calcPending&&BioLab.calcPending(sim));
const stg=sim=>(sim.tour&&sim.tour.on)?(sim.tst||1):99;
function shown(sim){if(sim.tour&&sim.tour.on)return true;if(sim.p.reveal)return true;const S=sim.gutS;return !!(S&&S.g&&!pend(sim));}
const f1=v=>(Math.round(v*10)/10).toFixed(1),f2=v=>(Math.round(v*100)/100).toFixed(2),f3=v=>(Math.round(v*1000)/1000).toFixed(3);
const hm=h=>{const t=Math.round(h*60),a=Math.floor(Math.abs(t)/60),b=Math.abs(t)%60;return (t<0?'−':'')+a+' h '+(b<10?'0':'')+b+' min';};
function verdict(m){return m.lo>m.claim?'above':m.hi<m.claim?'below':'unclear';}

const SIM={
 id:'screentime',hash:'screentime',apUnit:7,order:1,tab:'Can 25 students speak for the whole school?',kind:'Simulation',prereq:['pollmargin'],next:['fryshort','studymethod'],
 skills:{bio:'A confidence interval for a mean: estimate ± margin of error · Probability & Statistics (Chapter 8), AP Statistics (Unit 7)',
  honors:'Using an interval to judge a claim about a mean · Probability & Statistics (Chapter 8), AP Statistics (Unit 7)',
  ap:'Confidence level, t* and the sample size needed for a target margin · AP Statistics (Unit 7)'},
 card:'25 students report their daily screen time on a survey. The average is 5.4 hours. Guess how close that is to the average for the whole school, then work it out.',
 title:'Can 25 students speak for the whole school?',
 lede:{bio:'For a class project, you send a survey to 25 students picked at random. At home, each one looks up the daily average on their phone’s weekly screen-time report and types it in. That counts evenings and weekends, since phones are put away during the school day. The 25 answers average 5.4 hours. Is that the average for all 1,700 students, or could the real number be quite different?',
  honors:'An average from a sample comes with a plus-or-minus. Whether a claim like “students here average more than 5 hours” holds up depends on where the whole interval sits, not just its middle.',
  ap:'More confidence costs a wider interval. A tighter interval costs a bigger sample, and the price rises with the square.'},
 scale:'One random sample of students from one school. Screen time is the whole-day average from each phone’s own report, mostly evenings and weekends. The numbers are made up for practice.',
 aspect:16/9,timeless:true,trials:false,graph:false,
 controlsTitle:'The survey',
 controls:[
  {id:'guess',label:'Your gut: plus-or-minus on the school average',type:'range',min:0,max:120,step:1,def:15,unit:'min'},
  {id:'n',label:'Students in your sample',type:'range',min:10,max:200,step:5,def:25,unit:'',noGut:true},
  {id:'sd',label:'How spread out their times are (standard deviation)',type:'range',min:0.5,max:3,step:0.1,def:2,unit:'h',noGut:true},
  {id:'xbar',label:'Sample average',type:'range',min:3,max:8,step:0.1,def:5.4,unit:'h',lvl:'honors',noGut:true},
  {id:'claim',label:'The claim to check: “the school averages more than…”',type:'range',min:3,max:8,step:0.5,def:5,unit:'h',lvl:'honors',noGut:true},
  {id:'conf',label:'Confidence level',type:'select',options:[{v:90,l:'90%'},{v:95,l:'95%'},{v:99,l:'99%'}],def:95,lvl:'ap',noGut:true},
  {id:'target',label:'Margin you want',type:'range',min:5,max:60,step:5,def:15,unit:'min',lvl:'ap',noGut:true},
  {id:'reveal',label:'Show the interval now',type:'toggle',def:false,noGut:true}
 ],
 init(){return {};},step(){},
 metrics:[
  {id:'se',label:'Standard error of the mean',unit:'h',d:3,min:0,max:1,get:s=>M(s).se},
  {id:'tstar',label:'t* for this sample size',unit:'',d:3,min:1.6,max:3.3,get:s=>M(s).t},
  {id:'me',label:'Margin of error',unit:'min',d:1,min:0,max:130,get:s=>shown(s)?M(s).mem:null},
  {id:'lo',label:'Interval: low end',unit:'h',d:2,min:0,max:10,get:s=>shown(s)?M(s).lo:null},
  {id:'hi',label:'Interval: high end',unit:'h',d:2,min:0,max:12,get:s=>shown(s)?M(s).hi:null},
  {id:'need',label:'Sample needed for the margin you want',unit:'',d:0,min:0,max:6000,lvl:'ap',get:s=>shown(s)?M(s).need:null}
 ],
 draw(sim,ctx,vdt,k){const ONT=!!(sim.tour&&sim.tour.on);k=Math.min(k,1.4);const W=800,H=450,s=stg(sim),sh=shown(sim),m=M(sim),big=k>1.25;
  ctx.fillStyle=PAL['cv-bg'];ctx.fillRect(0,0,W,H);
  txt(ctx,big?`${m.n} students, daily screen time`:`Daily screen time reported by ${m.n} randomly picked students`,20,18,{s:14*k,w:700,b:'middle'});
  const X0=50,X1=W-30,base=big?200:228,hmax=11,sx=h=>X0+(X1-X0)*clamp(h,0,hmax)/hmax;
  ctx.strokeStyle=PAL['line'];ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(X0,base);ctx.lineTo(X1,base);ctx.stroke();
  for(let h=0;h<=hmax;h++){ctx.beginPath();ctx.moveTo(sx(h),base);ctx.lineTo(sx(h),base+5);ctx.stroke();if(!big||h%2===0)txt(ctx,h+(h===hmax?' h':''),sx(h),base+17*k,{s:11*k,a:'center',c:PAL['cv-soft'],b:'middle'});}
  /* dots */
  const z=sample(sim),bin=0.25,counts={},R=m.n>120?3:m.n>60?4:5.5;
  z.forEach(v=>{const h=clamp(m.x+m.s*v,0,hmax),b=Math.round(h/bin);counts[b]=(counts[b]||0)+1;const c=counts[b];ctx.fillStyle=PAL['s2'];ctx.globalAlpha=0.85;ctx.beginPath();ctx.arc(sx(b*bin),base-R-2-(c-1)*(R*2+1),R,0,7);ctx.fill();});ctx.globalAlpha=1;
  /* mean */
  if(s>=2){ctx.strokeStyle=PAL['cv-ink'];ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(sx(m.x),base+2);ctx.lineTo(sx(m.x),46);ctx.stroke();txt(ctx,`average ${f1(m.x)} h`,sx(m.x)+7,48,{s:12*k,w:700,b:'middle'});}
  /* claim */
  if(atLeast('honors')&&(s>=6||!ONT)&&Math.abs(m.claim-m.x)>0.05){ctx.strokeStyle=PAL['s1'];ctx.lineWidth=2;ctx.setLineDash([6,5]);ctx.beginPath();ctx.moveTo(sx(m.claim),base+2);ctx.lineTo(sx(m.claim),70);ctx.stroke();ctx.setLineDash([]);txt(ctx,`claim ${f1(m.claim)} h`,sx(m.claim)-7,(big?86:72),{s:11.5*k,w:700,c:PAL['s1'],a:'right',b:'middle'});}
  let y=base+(big?52:46);
  const bar=(lo,hi,col,label)=>{ctx.strokeStyle=col;ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(sx(lo),y);ctx.lineTo(sx(hi),y);ctx.stroke();ctx.lineCap='butt';ctx.lineWidth=3;[lo,hi].forEach(v=>{ctx.beginPath();ctx.moveTo(sx(v),y-8);ctx.lineTo(sx(v),y+8);ctx.stroke();});ctx.fillStyle=col;ctx.beginPath();ctx.arc(sx(m.x),y,5,0,7);ctx.fill();
   const right=sx(hi)+10,room=right<W-(big?200:250);txt(ctx,label,room?right:sx(lo)-10,y,{s:11.5*k,w:700,c:col,a:room?'left':'right',b:'middle'});y+=big?40:32;};
  if(!ONT){const g=sim.gutS&&sim.gutS.g?sim.gutS.g.guess:sim.p.guess;bar(m.x-g/60,m.x+g/60,PAL['s4'],`your gut: ± ${Math.round(g)} min`);}
  if(sh&&s>=4)bar(m.lo,m.hi,PAL['s3'],big?`± ${f1(m.mem)} min`:`${m.c}% interval: ± ${f1(m.mem)} min`);
  /* text */
  y+=2;const L=(t,o)=>{txt(ctx,t,X0,y,Object.assign({s:12*k,b:'middle'},o||{}));y+=20*k;};
  if(ONT&&s===1)L('Each dot is one student. Most are between 3 and 8 hours a day.');
  else if(ONT&&s===2)L(`Average ${f1(m.x)} h. Standard deviation ${f1(m.s)} h: the typical distance of a student from the average.`);
  else if(ONT&&s===3)L(`Standard error = ${f1(m.s)} ÷ √${m.n} = ${f3(m.se)} h. That is how much sample averages bounce.`,{w:700});
  else if(sh&&s>=4){
   L(big?`± = ${f3(m.t)} × ${f3(m.se)} h = ${f1(m.mem)} min`:`Margin = t* × s ÷ √n = ${f3(m.t)} × ${f1(m.s)} ÷ √${m.n} = ${f2(m.me)} h = ${f1(m.mem)} min`,{w:700,c:PAL['s3']});
   if(s>=5)L(big?`${hm(m.lo)} to ${hm(m.hi)}`:`${m.c}% confident the school average is between ${hm(m.lo)} and ${hm(m.hi)}.`);
   if(atLeast('honors')&&s>=6){const v=verdict(m);L(v==='above'?`The whole interval is above ${f1(m.claim)} h. The claim holds up.`:v==='below'?`The whole interval is below ${f1(m.claim)} h. The claim does not hold up.`:`${f1(m.claim)} h is inside the interval. This sample cannot settle the claim.`,{w:700,c:v==='unclear'?PAL['s1']:PAL['cv-ink']});}
   if(atLeast('ap')&&s>=7)L(big?`For ± ${sim.p.target} min: about ${m.need.toLocaleString('en-US')} students`:`For ± ${sim.p.target} min you would need about ${m.need.toLocaleString('en-US')} students.`);}
  else if(!ONT)L('The orange bar is your gut. Lock it in to see the real interval.',{c:PAL['cv-soft']});
 },
 narrate(sim){const m=M(sim);
  if(!shown(sim))return `Your ${m.n} students average <b>${f1(m.x)} hours</b> a day, with a standard deviation of ${f1(m.s)} hours. Your gut says that pins down the school average to within ${sim.p.guess} minutes.`;
  return `The margin of error is <b>${f1(m.mem)} minutes</b>. You can be ${m.c}% confident the school’s average is between ${hm(m.lo)} and ${hm(m.hi)}.`+(atLeast('honors')?(verdict(m)==='unclear'?` The claim of ${f1(m.claim)} hours sits inside the interval, so this sample cannot settle it.`:` The whole interval is ${verdict(m)} ${f1(m.claim)} hours.`):'')+(atLeast('ap')?` To get within ${sim.p.target} minutes you would need about ${m.need.toLocaleString('en-US')} students.`:'');},
 gut:{better:'lower',controls:['guess'],
  ask:{bio:'You have the daily screen time for a random sample of students. Their average is your best guess for the whole school, but how far off could it be? Drag to the plus-or-minus, in minutes, that you think a 95% confidence interval would have. Then lock it in.'},
  hint:{bio:'Lock in your gut. Then you will work out the margin yourself.'},
  lock(sim){const m=M(sim);return {v:Math.abs(sim.p.guess-m.mem),guess:sim.p.guess,label:'± '+sim.p.guess+' min'};},
  solve(sim){const m=M(sim);sim.p.guess=clamp(Math.round(m.mem),0,120);return {v:0,guess:m.mem,label:`± ${f1(m.mem)} min`};},
  calc:{unit:'min',d:1,tol:a=>Math.max(0.3,a*0.01),
   prompt:sim=>{const m=M(sim);return `Your sample: <b>n = ${m.n}</b> students, standard deviation <b>s = ${f1(m.s)} hours</b>. For ${m.c}% confidence with ${m.n-1} degrees of freedom, <b>t* = ${f3(m.t)}</b>. Margin of error = t* × s ÷ √n. Work it out in hours, then multiply by 60. How many minutes is it, to one decimal place?`;},
   answer:sim=>Math.round(M(sim).mem*10)/10,hint:'Divide s by the square root of n first. Multiply by t*, then by 60.',
   steps:sim=>{const m=M(sim);return [`Standard error: ${f1(m.s)} ÷ √${m.n} = ${f3(m.se)} h.`,`Margin: ${f3(m.t)} × ${f3(m.se)} = ${f3(m.me)} h.`,`In minutes: × 60 = <b>${f1(m.mem)} min</b>.`,`Interval: ${f1(m.x)} ± ${f2(m.me)} h, from ${f2(m.lo)} to ${f2(m.hi)} h.`];}},
  formula:sim=>{const m=M(sim);return `x̄ ± t* × s ÷ √n = ${f1(m.x)} ± ${f3(m.t)} × ${f1(m.s)} ÷ √${m.n} = ${f1(m.x)} ± ${f2(m.me)} h`+(atLeast('ap')?`<br>n needed ≈ (z* × s ÷ E)² = (${f2(Zc[m.c])} × ${f1(m.s)} ÷ ${f2(sim.p.target/60)})² ≈ ${m.need.toLocaleString('en-US')}`:'');},
  how:{bio:'The margin of error grows with how spread out people are and shrinks with the square root of how many you ask.',honors:'A claim is supported only when the whole interval is on one side of it.',ap:'To cut the margin in half you need four times the sample.'},
  compare(sim,g){const m=M(sim),off=Math.abs(g.guess-m.mem);const K=sim.ui&&sim.ui.calc,self=K&&K.done&&K.correct?' You worked the margin out yourself.':'';
   return (off<=m.mem*0.2+1?`Close: within ${f1(off)} minutes.`:g.guess<m.mem?`Your gut said ± ${Math.round(g.guess)} minutes. The real margin is <b>± ${f1(m.mem)} minutes</b>, ${f1(m.mem/Math.max(1,g.guess))} times as wide.`:`Your gut said ± ${Math.round(g.guess)} minutes. The real margin is tighter: <b>± ${f1(m.mem)} minutes</b>.`)+` People differ a lot in screen time, and ${m.n} of them is a small group. Any headline that gives one average from a small survey is hiding a range this wide.`+self;},
  again(sim){const pick=a=>a[Math.floor(Math.random()*a.length)];sim.p.n=pick([15,25,40,60,100]);sim.p.sd=pick([1.5,2,2.5]);sim.p.guess=15;sim.p.reveal=false;}
 },
 challenges:[
  {lvl:'bio',kind:'num',q:'A sample of 36 students has a standard deviation of 1.8 hours. What is the standard error of the mean, in hours?',answer:0.3,tol:0.005,unit:'h',d:2,hint:'s ÷ √n.',explain:'1.8 ÷ √36 = 1.8 ÷ 6 = 0.3 hours.'},
  {lvl:'bio',instant:true,q:'You want a margin of error half as wide. How much bigger must the sample be?',choices:['Twice as big','Four times as big','Half as big'],correct:1,explain:'The margin shrinks with √n, so halving it takes 4 times as many people.'},
  {lvl:'honors',instant:true,q:'A 95% interval for average screen time is 4.6 to 6.2 hours. Someone claims students average more than 5 hours. What can you say?',choices:['The claim is proven','The claim is disproven','The sample cannot settle it: 5 is inside the interval'],correct:2,explain:'Values from 4.6 to 6.2 are all plausible, and some of those are below 5.'},
  {lvl:'honors',kind:'num',q:'A sample has mean 5.4 h and a margin of error of 0.83 h. What is the low end of the interval?',answer:4.57,tol:0.006,unit:'h',d:2,hint:'Mean minus margin.',explain:'5.4 − 0.83 = 4.57 hours.'},
  {lvl:'ap',instant:true,q:'With the same data, you switch from 95% to 99% confidence. What happens to the interval?',choices:['It gets narrower','It gets wider','It stays the same'],correct:1,explain:'To be more sure of catching the true mean, the interval has to reach further: t* rises.'},
  {lvl:'ap',kind:'num',q:'You want a 95% margin of 0.25 hours and expect s = 2 hours. Using z* = 1.96, what sample size do you need? Round up.',answer:246,tol:0.5,unit:'',d:0,hint:'n = (z* × s ÷ E)².',explain:'(1.96 × 2 ÷ 0.25)² = 15.68² = 245.9, so 246 students.'}
 ],
 tour:[
  {title:'Twenty-five answers',text:'You send a survey to 25 students picked at random. At home, each one looks up the daily average on their phone’s screen-time report and enters it. Each dot is one student. They are spread out: a few under 3 hours, a few over 8.',pause:true,setup:sim=>{sim.tst=1;BioLab.setValues(sim,{n:25,sd:2,xbar:5.4,claim:5,conf:95,target:15});}},
  {title:'Two numbers sum it up',text:'The average is 5.4 hours. The standard deviation, 2 hours, says how far a typical student sits from that average.',pause:true,setup:sim=>{sim.tst=2;}},
  {title:'Averages bounce less than people',text:'If you surveyed a different 25, you would get a different average, but averages vary less than individuals do. The standard error is s ÷ √n = 2 ÷ 5 = 0.4 hours.',pause:true,setup:sim=>{sim.tst=3;}},
  {title:'The margin of error',text:'For 95% confidence with 25 people, go about 2.064 standard errors each way: 2.064 × 0.4 = 0.83 hours, or about 50 minutes.',pause:true,setup:sim=>{sim.tst=4;}},
  {title:'The interval',text:'So the school’s average is probably between about 4 h 34 min and 6 h 14 min. That is the honest answer from 25 students: a range of an hour and forty minutes.',pause:true,setup:sim=>{sim.tst=5;}},
  {lvl:'honors',title:'Checking a claim',text:'“Students here average more than 5 hours a day.” Your average, 5.4, is above 5. But 5 is inside the interval, so the true average could be below it. This sample cannot settle the claim.',pause:true,setup:sim=>{sim.tst=6;}},
  {lvl:'ap',title:'What a tight answer costs',text:'To pin the average down to ± 15 minutes, you would need about 246 students. Cutting the margin to a third or less takes roughly ten times the sample.',pause:true,setup:sim=>{sim.tst=7;}}
 ],
 onTourExit(sim){sim.tst=0;},
 lab:{bio:'<p><b>Question:</b> How does sample size change the margin of error?</p><ol><li>Record the margin for 25, 50, 100 and 200 students.</li><li>How many students does it take to cut the 25-student margin in half?</li></ol><p>Write a rule in one sentence.</p>',
  honors:'<p><b>Question:</b> When can a sample settle a claim?</p><ol><li>With 25 students, find the lowest sample average for which the whole interval is above 5 hours.</li><li>Repeat with 100 students.</li></ol><p>Explain why the bigger sample can settle closer calls.</p>',
  ap:'<p><b>Question:</b> What does confidence cost?</p><ol><li>Record the margin at 90%, 95% and 99%.</li><li>Find the sample needed for ± 10 minutes at 95%.</li></ol><p><b>CER:</b> Is it worth surveying the whole school to learn the average to the minute?</p>'},
 terms:[
  {t:'Sample mean (x̄)',d:'The average of the people you actually measured.'},
  {t:'Standard deviation (s)',d:'The typical distance of one value from the average.'},
  {t:'Standard error',d:'How much a sample average typically misses the true average by: s ÷ √n.'},
  {t:'Margin of error',d:'The plus-or-minus on an estimate: t* × standard error.'},
  {t:'Confidence interval',d:'The estimate plus and minus the margin of error: a range of plausible values for the true average.'},
  {t:'t*',d:'The number of standard errors to go each way. It is a little more than 2 for 95% confidence and shrinks toward 1.96 as the sample grows.',lvl:'honors'},
  {t:'Confidence level',d:'How often intervals built this way catch the true average, over many samples.',lvl:'ap'}
 ],
 about:'<p><b>The model.</b> A one-sample t-interval for a mean: x̄ ± t* × s ÷ √n, with n − 1 degrees of freedom. The sample size needed for a target margin E uses n ≈ (z* × s ÷ E)².</p><p><b>What this model leaves out.</b></p><ul><li>The numbers are made up for practice. They are not from a survey of any real school.</li><li>The interval is only as good as the sample. Asking your friends, or hearing only from students who chose to answer, is not a random sample, and no formula fixes that.</li><li>Screen time is skewed: a few very heavy users pull the average up. With small samples and strong skew, the t-interval is less reliable.</li><li>The interval is about the school’s average, not about any one student. Most individuals fall well outside it.</li></ul>'
};
BioLab.register(SIM);
})();
