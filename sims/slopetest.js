(function(){
'use strict';
const {clamp,txt,PAL,FONT,atLeast}=BioLab.h;
const rr=(ctx,x,y,w,h,r)=>BioLab.h.rr(ctx,x,y,Math.max(2,w),Math.max(2,h),Math.min(r,Math.max(1,w)/2,Math.max(1,h)/2));
/* Does sleep really go with quiz scores? Inference for the slope of a regression line (AP Statistics Unit 9; Inferential Statistics).
   n classmates report hours of sleep the night before a quiz and their score. The data are simulated:
   score = 78 + (true slope)(sleep − 7) + noise, with sleep spread from 5 to 9 hours. A fixed seed keeps a sample steady until "New sample".
   b = Sxy/Sxx; s = sqrt(SSE/(n − 2)); SE_b = s/sqrt(Sxx); t = b/SE_b with n − 2 degrees of freedom; two-sided p-value from the t distribution. */
function rng(seed){let a=seed>>>0;return ()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function lgam(x){const c=[76.18009172947146,-86.50532032941677,24.01409824083091,-1.231739572450155,0.1208650973866179e-2,-0.5395239384953e-5];let y=x,t=x+5.5;t-=(x+0.5)*Math.log(t);let s=1.000000000190015;for(let j=0;j<6;j++)s+=c[j]/++y;return -t+Math.log(2.5066282746310005*s/x);}
function tpdf(t,v){return Math.exp(lgam((v+1)/2)-lgam(v/2))/Math.sqrt(v*Math.PI)*Math.pow(1+t*t/v,-(v+1)/2);}
function tTwo(t,v){t=Math.abs(t);if(t>60)return 0;const N=400,h=t/N;let s=tpdf(0,v)+tpdf(t,v);for(let i=1;i<N;i++)s+=tpdf(i*h,v)*(i%2?4:2);return clamp(1-2*s*h/3,0,1);}
function gen(p,seed){const R=rng(seed*7919+p.n*31+Math.round(p.slope*10)*101+p.noise*13),n=p.n,pts=[];
 for(let i=0;i<n;i++){const x=Math.round((5+4*R())*4)/4,z=Math.sqrt(-2*Math.log(1-R()))*Math.cos(2*Math.PI*R());pts.push([x,clamp(Math.round(78+p.slope*(x-7)+p.noise*z),20,100)]);}
 const mx=pts.reduce((a,q)=>a+q[0],0)/n,my=pts.reduce((a,q)=>a+q[1],0)/n;let sxx=0,sxy=0;pts.forEach(q=>{sxx+=(q[0]-mx)**2;sxy+=(q[0]-mx)*(q[1]-my);});
 const b=sxx>0?sxy/sxx:0,a=my-b*mx;let sse=0;pts.forEach(q=>{sse+=(q[1]-a-b*q[0])**2;});const s=Math.sqrt(sse/(n-2)),se=sxx>0?s/Math.sqrt(sxx):0,t=se>0?b/se:0,pv=tTwo(t,n-2);
 /* 95% t critical value by bisection */let lo=1,hi=20;for(let i=0;i<50;i++){const m=(lo+hi)/2;tTwo(m,n-2)>0.05?lo=m:hi=m;}
 return {pts,n,b,a,s,se,t,pv,df:n-2,real:pv<0.05,tc:(lo+hi)/2,mx,my};}
const pend=sim=>!!(BioLab.calcPending&&BioLab.calcPending(sim));
const stg=sim=>(sim.tour&&sim.tour.on)?(sim.tst||1):99;
function shown(sim){if(sim.tour&&sim.tour.on)return true;if(sim.p.reveal)return true;const S=sim.gutS;return !!(S&&S.g&&!pend(sim));}
const f1=v=>(Math.round(v*10)/10).toFixed(1),f2=v=>(Math.round(v*100)/100).toFixed(2),f3=v=>(Math.round(v*1000)/1000).toFixed(3),pf=p=>p<0.001?'less than 0.001':f3(p);
function M(sim){const key=[sim.p.n,sim.p.slope,sim.p.noise,sim.st.seed].join('|');if(sim.st.key!==key){sim.st.key=key;sim.st.d=gen(sim.p,sim.st.seed);}return sim.st.d;}
function ring(ctx,x,y,w,h){ctx.strokeStyle=PAL['s1'];ctx.lineWidth=3;rr(ctx,x,y,w,h,8);ctx.stroke();}
const CALL={real:'More sleep really goes with higher scores',luck:'A slope like this could be luck'};

const SIM={
 id:'slopetest',hash:'slopetest',apUnit:15,order:8,tab:'Does sleep really go with scores?',kind:'Simulation',prereq:['lawnjob'],next:['bookshome'],
 skills:{bio:'Reading the slope of a trend line, and asking whether it is bigger than luck · Statistics (Inferential Statistics), AP Statistics (Unit 9)',
  honors:'Standard error of a slope and the t statistic · AP Statistics (Unit 9)',
  ap:'t-test and confidence interval for the slope of a least-squares line, df = n − 2 · AP Statistics (Unit 9)'},
 card:'Twelve classmates log their sleep and their quiz scores. The trend line tilts up. Call it real or luck by feel, then test the slope.',
 title:'Does sleep really go with scores?',
 lede:{bio:'A dozen classmates write down how long they slept before a quiz and what they scored. The line through the dots tilts up. But a handful of scattered dots will tilt some way even when there is no connection at all.',
  honors:'The slope from a sample is an estimate, and it comes with a standard error. A slope many standard errors from zero is hard to blame on luck.',
  ap:'H₀: β = 0. The statistic t = b ÷ SE_b has n − 2 degrees of freedom, and b ± t*·SE_b is a confidence interval for the true slope.'},
 scale:'One class’s sleep log and quiz scores. The data are simulated, so you can draw a new sample.',
 aspect:16/9,timeless:true,trials:false,graph:false,
 controlsTitle:'The sample',
 controls:[
  {id:'call',label:'Your call',type:'seg',def:'real',options:[{v:'real',l:'More sleep really goes with higher scores'},{v:'luck',l:'A slope like this could be luck'}]},
  {id:'n',label:'Classmates in the sample',type:'range',min:8,max:60,step:4,def:12,unit:'students',noGut:true},
  {id:'slope',label:'The real link built into the data (points per hour)',type:'range',min:0,max:6,step:0.5,def:3,unit:'pts/h',lvl:'honors',noGut:true},
  {id:'noise',label:'How much scores scatter',type:'range',min:4,max:16,step:2,def:10,unit:'pts',lvl:'honors',noGut:true},
  {id:'reveal',label:'Show the test now',type:'toggle',def:false,noGut:true}
 ],
 actions:[{id:'newsamp',label:'New sample',primary:true,run(sim){sim.st.seed=Math.floor(Math.random()*1e6)+1;sim.st.key='';BioLab.setValues(sim,{reveal:false});if(sim.gutS){sim.gutS.g=null;sim.gutS.m=null;}if(sim.ui)sim.ui.calc=null;}}],
 init(){return {seed:11,key:'',d:null};},step(){},
 metrics:[
  {id:'b',label:'Slope of the line',unit:'pts/h',d:2,min:-10,max:12,get:s=>M(s).b},
  {id:'se',label:'Typical wobble of the slope (SE)',unit:'pts/h',d:2,min:0,max:8,get:s=>M(s).se},
  {id:'t',label:'Slope ÷ wobble (t)',unit:'',d:2,min:-8,max:8,get:s=>shown(s)?M(s).t:null},
  {id:'pv',label:'Chance of a slope this steep from luck',unit:'',d:3,min:0,max:1,get:s=>shown(s)?M(s).pv:null},
  {id:'s',label:'Typical miss of the line, s',unit:'pts',d:2,min:0,max:25,lvl:'ap',get:s=>M(s).s}
 ],
 draw(sim,ctx,vdt,k){const ONT=!!(sim.tour&&sim.tour.on);k=Math.min(k,1.4);const W=800,H=450,s=stg(sim),sh=shown(sim),m=M(sim),big=k>1.25;
  ctx.fillStyle=PAL['cv-bg'];ctx.fillRect(0,0,W,H);
  txt(ctx,big?'Sleep and quiz scores':`Sleep and quiz scores for ${m.n} classmates`,20,18,{s:14*k,w:700,b:'middle'});
  const L=58,T=44,GW=big?420:440,GH=H-T-62,X=v=>L+GW*(v-4.5)/5,Y=v=>T+GH*(1-(v-40)/62);
  ctx.strokeStyle=PAL['line'];ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(L,T);ctx.lineTo(L,T+GH);ctx.lineTo(L+GW,T+GH);ctx.stroke();
  [5,6,7,8,9].forEach(v=>txt(ctx,String(v),X(v),T+GH+13*k,{s:11*k,a:'center',c:PAL['cv-soft'],b:'middle'}));[40,60,80,100].forEach(v=>txt(ctx,String(v),L-6,Y(v),{s:11*k,a:'right',c:PAL['cv-soft'],b:'middle'}));
  txt(ctx,'hours of sleep',L+GW/2,T+GH+32*k,{s:11.5*k,a:'center',c:PAL['cv-soft'],b:'middle'});txt(ctx,'score',L-40,T-8,{s:11.5*k,c:PAL['cv-soft'],b:'middle'});
  if(sh&&atLeast('ap')&&(s===6||s===99)){const lo=m.b-m.tc*m.se,hi=m.b+m.tc*m.se;ctx.fillStyle=PAL['s2'];ctx.globalAlpha=.14;ctx.beginPath();ctx.moveTo(X(5),Y(m.my+lo*(5-m.mx)));ctx.lineTo(X(9),Y(m.my+lo*(9-m.mx)));ctx.lineTo(X(9),Y(m.my+hi*(9-m.mx)));ctx.lineTo(X(5),Y(m.my+hi*(5-m.mx)));ctx.closePath();ctx.fill();ctx.globalAlpha=1;}
  ctx.save();ctx.beginPath();ctx.rect(L,T,GW,GH);ctx.clip();
  m.pts.forEach(q=>{ctx.fillStyle=PAL['s2'];ctx.globalAlpha=.85;ctx.beginPath();ctx.arc(X(q[0]),Y(q[1]),5,0,7);ctx.fill();});ctx.globalAlpha=1;
  if(s>=2){ctx.strokeStyle=PAL['s1'];ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(X(4.6),Y(m.a+m.b*4.6));ctx.lineTo(X(9.4),Y(m.a+m.b*9.4));ctx.stroke();}
  if(s===3||s===99){ctx.strokeStyle=PAL['cv-soft'];ctx.lineWidth=1.5;ctx.setLineDash([6,5]);ctx.beginPath();ctx.moveTo(X(4.6),Y(m.my));ctx.lineTo(X(9.4),Y(m.my));ctx.stroke();ctx.setLineDash([]);}
  ctx.restore();
  if(s===3||s===99)txt(ctx,'flat: no link',L+GW-4,Y(m.my)-9*k,{s:10.5*k,a:'right',c:PAL['cv-soft'],b:'middle'});
  if(ONT&&s<=3)ring(ctx,L-50,T-20,GW+62,GH+62);
  const RX=big?520:530,RW=W-RX-16;let ry=58;
  if(s>=2){txt(ctx,'The line',RX,ry,{s:13*k,w:700,b:'middle'});ry+=22*k;txt(ctx,`${m.b>=0?'+':'−'}${f2(Math.abs(m.b))} points per hour`,RX,ry,{s:13*k,w:700,c:PAL['s1'],b:'middle'});ry+=28*k;}
  if(!sh){txt(ctx,'Your call:',RX,ry,{s:12.5*k,w:700,c:PAL['s4'],b:'middle'});ry+=20*k;txt(ctx,sim.p.call==='real'?'a real link':'could be luck',RX,ry,{s:13*k,w:700,c:PAL['s4'],b:'middle'});}
  else if(s>=4){const y0=ry-10;txt(ctx,big?`wobble: ${f2(m.se)}`:`Typical wobble: ${f2(m.se)}`,RX,ry,{s:12.5*k,b:'middle'});ry+=22*k;txt(ctx,`t = ${f2(m.b)} ÷ ${f2(m.se)}`,RX,ry,{s:12.5*k,b:'middle'});ry+=22*k;txt(ctx,'= '+f2(m.t),RX,ry,{s:17*k,w:700,c:PAL['s1'],b:'middle'});ry+=28*k;if(ONT&&s===4)ring(ctx,RX-10,y0-6,RW+20,ry-y0);
   if(s>=5){const y1=ry-10;txt(ctx,`p = ${pf(m.pv)}`,RX,ry,{s:12.5*k,b:'middle'});ry+=22*k;txt(ctx,m.real?'Below 0.05: a real link.':'Not below 0.05:',RX,ry,{s:12.5*k,w:700,c:m.real?PAL['s3']:PAL['s4'],b:'middle'});ry+=20*k;if(!m.real){txt(ctx,'could be luck.',RX,ry,{s:12.5*k,w:700,c:PAL['s4'],b:'middle'});ry+=20*k;}if(ONT&&s===5)ring(ctx,RX-10,y1-6,RW+20,ry-y1);}
   if(atLeast('ap')&&(s===6||s===99)){ry+=6;txt(ctx,`df = ${m.df}, t* = ${f2(m.tc)}`,RX,ry,{s:12*k,b:'middle'});ry+=20*k;txt(ctx,`95%: ${f2(m.b-m.tc*m.se)} to ${f2(m.b+m.tc*m.se)}`,RX,ry,{s:12*k,w:700,b:'middle'});}}
 },
 narrate(sim){const m=M(sim);
  if(!shown(sim))return `Across these ${m.n} classmates, each extra hour of sleep goes with <b>${f2(m.b)} points</b> on the quiz. Is that a real link, or the tilt any ${m.n} scattered dots might show?`;
  return `The slope is ${f2(m.b)} points per hour, and a slope from ${m.n} students typically wobbles by ${f2(m.se)}. That makes t = <b>${f2(m.t)}</b>. With no real link, luck gives a slope this steep with probability <b>${pf(m.pv)}</b>, so ${m.real?'the data support a real link':'this sample is not enough to say there is a link'}.`;},
 gut:{better:'lower',controls:['call'],lockLabel:'Lock in my call',
  ask:{bio:'Look at the dots and the line through them. Pick one here: does more sleep really go with higher scores, or could a line tilt this much by luck with so few students? Go with your gut, then lock it in.'},
  hint:{bio:'Lock in your call. Then you will compare the slope with its typical wobble.'},
  lock(sim){const m=M(sim),c=sim.p.call;return {v:(c==='real')===m.real?0:1,call:c,label:CALL[c]};},
  solve(sim){const m=M(sim),c=m.real?'real':'luck';sim.p.call=c;return {v:0,call:c,label:`${CALL[c]} (t = ${f2(m.t)}, p = ${pf(m.pv)})`};},
  calc:{unit:'',d:2,tol:0.03,
   prompt:{bio:sim=>{const m=M(sim);return `The line’s slope is <b>${f2(m.b)}</b> points per hour. In samples of ${m.n} students, a slope typically wobbles by about <b>${f2(m.se)}</b> from luck alone. How many times its typical wobble is this slope? Divide, and round to two decimal places.`;},
    ap:sim=>{const m=M(sim);return `b = <b>${f2(m.b)}</b>, SE<sub>b</sub> = <b>${f2(m.se)}</b>, n = <b>${m.n}</b>. Compute the t statistic for H₀: β = 0, to two decimal places. State its degrees of freedom to yourself.`;}},
   answer:sim=>{const m=M(sim);return Math.round((Math.round(m.b*100)/100)/(Math.round(m.se*100)/100)*100)/100;},hint:'t = slope ÷ standard error.',
   steps:sim=>{const m=M(sim),tt=(Math.round(m.b*100)/100)/(Math.round(m.se*100)/100);return [`t = ${f2(m.b)} ÷ ${f2(m.se)} = <b>${f2(tt)}</b>.`,`Degrees of freedom: ${m.n} − 2 = ${m.df}.`,`A slope this many wobbles from zero happens by luck with probability ${pf(m.pv)}.`];}},
  formula:sim=>{const m=M(sim);return `t = b ÷ SE = ${f2(m.b)} ÷ ${f2(m.se)} = ${f2(m.t)}, df = ${m.df}, two-sided p = ${pf(m.pv)}`;},
  how:{bio:'Divide the slope by how much a slope usually wobbles from sample to sample.',honors:'t = b ÷ SE_b. More students or less scatter makes SE smaller, so the same slope counts for more.',ap:'t-test for the slope with n − 2 degrees of freedom. Reject H₀: β = 0 when the two-sided p-value is below 0.05.'},
  compare(sim,g){const m=M(sim),same=(g.call==='real')===m.real;const K=sim.ui&&sim.ui.calc,self=K&&K.done&&K.correct?' You computed t yourself.':'';
   return (same?'Your gut made the same call as the test. ':`Your gut said “${CALL[g.call].toLowerCase()}.” The test says the opposite. `)+`The slope is ${f2(Math.abs(m.t))} times its typical wobble, and luck alone matches that with probability ${pf(m.pv)}. `+(m.real?'Even so, a link in a class log is not proof that sleep causes the scores: students who sleep more may also study more.':'That is not proof of no link. Press New sample a few times: a real link can hide in a sample this small.')+self;},
  again(sim){sim.st.seed=Math.floor(Math.random()*1e6)+1;sim.st.key='';sim.p.n=[12,16,24,40][Math.floor(Math.random()*4)];sim.p.reveal=false;}
 },
 challenges:[
  {lvl:'bio',kind:'num',q:'A trend line has slope 4 points per hour. Slopes from samples this size typically wobble by 2.5. How many times its wobble is the slope?',answer:1.6,tol:0.01,unit:'',d:1,hint:'4 ÷ 2.5.',explain:'4 ÷ 2.5 = 1.6. Under about 2 is not strong evidence.'},
  {lvl:'bio',instant:true,q:'Two samples show the same upward slope. One has 10 students, the other 60. Which is stronger evidence of a real link?',choices:['The 10 students','The 60 students','They are equal'],correct:1,explain:'With more students the slope wobbles less from sample to sample, so the same tilt is harder to blame on luck.'},
  {lvl:'honors',kind:'num',q:'A regression on 20 students gives b = 2.4 and SE = 0.8. What is t?',answer:3,tol:0.01,unit:'',d:0,hint:'b ÷ SE.',explain:'2.4 ÷ 0.8 = 3, with 20 − 2 = 18 degrees of freedom.'},
  {lvl:'honors',instant:true,q:'The scores scatter more widely around the line, with the same slope and the same students’ sleep. What happens to the standard error of the slope?',choices:['It gets larger','It gets smaller','It stays the same'],correct:0,explain:'SE = s ÷ √Σ(x − x̄)². More scatter means a larger s.'},
  {lvl:'ap',kind:'num',q:'A slope test uses a sample of 27 students. How many degrees of freedom does the t statistic have?',answer:25,tol:0.01,unit:'',d:0,hint:'n − 2.',explain:'27 − 2 = 25: two are used up estimating the slope and the intercept.'},
  {lvl:'ap',instant:true,q:'A 95% confidence interval for a slope is 0.4 to 5.2. What does a two-sided test of H₀: β = 0 at α = 0.05 conclude?',choices:['Reject H₀: zero is not in the interval','Fail to reject H₀','It cannot be determined'],correct:0,explain:'A 95% interval that excludes 0 matches a two-sided p-value below 0.05.'}
 ],
 tour:[
  {title:'A class sleep log',text:'Each dot is one classmate: hours of sleep the night before across, quiz score up. There are only a dozen of them, and they are scattered.',pause:true,setup:sim=>{sim.tst=1;sim.st.seed=11;sim.st.key='';BioLab.setValues(sim,{n:12,slope:3,noise:10});}},
  {title:'The trend line',text:'The red line is the best straight fit. Its slope says how many quiz points go with each extra hour of sleep in this sample.',pause:true,setup:sim=>{sim.tst=2;}},
  {title:'Compared with what?',text:'The dashed line is flat: no link at all. Even if the truth were flat, a dozen scattered dots would give a line that tilts a little, up or down. The question is whether this tilt is more than that.',pause:true,setup:sim=>{sim.tst=3;}},
  {title:'Slope ÷ wobble',text:'The standard error is how much the slope typically changes from one sample of this size to another. Divide the slope by it. The result, t, counts how many wobbles the slope is from flat.',pause:true,setup:sim=>{sim.tst=4;}},
  {title:'The call',text:'The p-value is how often a flat truth would give a t this far from zero. Below 0.05, call the link real. Then press New sample: the same real link sometimes passes the test and sometimes does not with only 12 students.',pause:true,setup:sim=>{sim.tst=5;}},
  {lvl:'ap',title:'An interval for the slope',text:'b ± t*·SE gives a 95% confidence interval for the true slope, with n − 2 degrees of freedom. The shaded band shows the steepest and flattest lines in that interval.',pause:true,setup:sim=>{sim.tst=6;}}
 ],
 onTourExit(sim){sim.tst=0;},
 lab:{bio:'<p><b>Question:</b> How often does a small sample catch a real link?</p><ol><li>With 12 classmates, press New sample 10 times. Record the call each time.</li><li>Repeat with 40 classmates.</li></ol><p>The link built into the data is the same every time. What changed?</p>',
  honors:'<p><b>Question:</b> What makes the standard error small?</p><ol><li>Record SE for 12, 24 and 48 students.</li><li>Then change how much scores scatter and record again.</li></ol>',
  ap:'<p><b>Question:</b> How often does a 5% test raise a false alarm?</p><ol><li>Set the real link to 0. Draw 20 samples and count how many reject H₀.</li><li>Compare with what α = 0.05 predicts.</li></ol><p><b>CER:</b> Claim, evidence and reasoning.</p>'},
 terms:[
  {t:'Slope',d:'How much the line rises for each one-unit step across: here, quiz points per hour of sleep.'},
  {t:'Sample',d:'The part of a group you actually measured.'},
  {t:'Standard error of the slope',d:'How much a slope typically varies from one sample to another.',lvl:'honors'},
  {t:'t statistic',d:'The slope divided by its standard error.',lvl:'honors'},
  {t:'p-value',d:'The probability of a slope at least this steep if there were no real link.',lvl:'honors'},
  {t:'Degrees of freedom',d:'For a slope test, n − 2.',lvl:'ap'}
 ],
 about:'<p><b>The model.</b> Simulated data: score = 78 + (real link)(sleep − 7) + noise, with sleep between 5 and 9 hours and normal noise. Least-squares slope b = S<sub>xy</sub>/S<sub>xx</sub>, s = √(SSE/(n − 2)), SE<sub>b</sub> = s/√S<sub>xx</sub>, t = b/SE<sub>b</sub> with n − 2 degrees of freedom, two-sided p-value from the t distribution.</p><p><b>What this model leaves out.</b></p><ul><li>These are not real students. The numbers are built to behave like a class survey.</li><li>A link in observed data is not proof of cause. Sleep and scores can both follow from something else, such as how busy a student’s week is.</li><li>The test assumes a straight-line pattern, independent students and roughly even scatter around the line.</li></ul>'
};
BioLab.register(SIM);
})();
