(function(){
'use strict';
const {clamp,txt,PAL,FONT,atLeast}=BioLab.h;
const rr=(ctx,x,y,w,h,r)=>BioLab.h.rr(ctx,x,y,Math.max(2,w),Math.max(2,h),Math.min(r,Math.max(1,w)/2,Math.max(1,h)/2));
/* Did the new thumbnail get more clicks? Two-sample z-test for a difference in proportions (AP Statistics Unit 6; Inferential Statistics).
   A video is shown with its old thumbnail to n viewers and with a new thumbnail to n other viewers, chosen at random (an A/B test). x1 and x2 click.
   Pooled proportion p = (x1 + x2)/(2n). Standard error of the gap if the thumbnails are really the same: SE = sqrt(p(1 − p)(2/n)).
   z = (p2 − p1)/SE. Two-sided p-value from the normal curve. The counts are an example the student sets, not data. */
function phi(z){const t=1/(1+0.2316419*Math.abs(z)),d=0.3989423*Math.exp(-z*z/2);const p=d*t*(0.3193815+t*(-0.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));return z>0?1-p:p;}
const pend=sim=>!!(BioLab.calcPending&&BioLab.calcPending(sim));
const stg=sim=>(sim.tour&&sim.tour.on)?(sim.tst||1):99;
function shown(sim){if(sim.tour&&sim.tour.on)return true;if(sim.p.reveal)return true;const S=sim.gutS;return !!(S&&S.g&&!pend(sim));}
const f1=v=>(Math.round(v*10)/10).toFixed(1),f2=v=>(Math.round(v*100)/100).toFixed(2),f3=v=>(Math.round(v*1000)/1000).toFixed(3),pf=p=>p<0.001?'less than 0.001':f3(p);
function M(sim){const p=sim.p,n=p.n,x1=Math.round(n*p.p1/100),x2=Math.round(n*p.p2/100),h1=x1/n,h2=x2/n,pool=(x1+x2)/(2*n),se=Math.sqrt(pool*(1-pool)*2/n),gap=h2-h1,z=se>0?gap/se:0,pv=2*(1-phi(Math.abs(z)));
 return {n,x1,x2,h1,h2,pool,se,gap,z,pv,real:pv<0.05,lo:gap-1.96*Math.sqrt(h1*(1-h1)/n+h2*(1-h2)/n),hi:gap+1.96*Math.sqrt(h1*(1-h1)/n+h2*(1-h2)/n)};}
function ring(ctx,x,y,w,h){ctx.strokeStyle=PAL['s1'];ctx.lineWidth=3;rr(ctx,x,y,w,h,8);ctx.stroke();}
const CALL={real:'The new thumbnail really gets more clicks',luck:'A gap this size could be luck'};

const SIM={
 id:'abtest',hash:'abtest',apUnit:15,order:3,tab:'Did the new thumbnail get more clicks?',kind:'Simulation',prereq:['pollmargin'],next:['studymethod'],
 skills:{bio:'Comparing two percents, and asking whether the gap is bigger than luck · Statistics (Inferential Statistics), AP Statistics (Unit 6)',
  honors:'Standard error of a difference in proportions and the z-score of a gap · AP Statistics (Unit 6)',
  ap:'Two-sample z-test for p₁ − p₂ with a pooled proportion; the matching confidence interval · AP Statistics (Unit 6)'},
 card:'You swap the thumbnail on a video and the click rate goes up. Call it a real improvement or luck by feel, then measure the gap against what chance alone produces.',
 title:'Did the new thumbnail get more clicks?',
 lede:{bio:'You post a video. Half the people who scroll past see the old thumbnail and half see a new one, chosen at random. More of the second group clicks. Before you redo every thumbnail on the channel: could that gap have happened with two thumbnails that work equally well?',
  honors:'Even identical thumbnails give different click rates in two random groups. The standard error says how big that gap usually is. Divide your gap by it to see how unusual yours is.',
  ap:'State H₀: p₁ = p₂. Pool the two samples to estimate the shared proportion, compute z, and find the two-sided p-value.'},
 scale:'Two random groups of viewers, each shown one thumbnail. The counts are an example you can change.',
 aspect:16/9,timeless:true,trials:false,graph:false,
 controlsTitle:'The test',
 controls:[
  {id:'call',label:'Your call',type:'seg',def:'real',options:[{v:'real',l:'The new thumbnail really gets more clicks'},{v:'luck',l:'A gap this size could be luck'}]},
  {id:'n',label:'Viewers shown each thumbnail',type:'range',min:200,max:8000,step:200,def:1000,unit:'viewers',noGut:true},
  {id:'p1',label:'Old thumbnail: percent who clicked',type:'range',min:1,max:20,step:0.5,def:5,unit:'%',noGut:true},
  {id:'p2',label:'New thumbnail: percent who clicked',type:'range',min:1,max:20,step:0.5,def:6.5,unit:'%',noGut:true},
  {id:'reveal',label:'Show the test now',type:'toggle',def:false,noGut:true}
 ],
 init(){return {};},step(){},
 metrics:[
  {id:'gap',label:'Gap between the thumbnails',unit:'points',d:2,min:-20,max:20,get:s=>M(s).gap*100},
  {id:'se',label:'Typical gap from luck alone',unit:'points',d:2,min:0,max:5,get:s=>M(s).se*100},
  {id:'z',label:'Gap ÷ typical luck (z)',unit:'',d:2,min:-6,max:6,get:s=>shown(s)?M(s).z:null},
  {id:'pv',label:'Chance of a gap this big from luck',unit:'',d:3,min:0,max:1,get:s=>shown(s)?M(s).pv:null},
  {id:'pool',label:'Pooled click rate',unit:'%',d:1,min:0,max:100,lvl:'ap',get:s=>M(s).pool*100}
 ],
 draw(sim,ctx,vdt,k){const ONT=!!(sim.tour&&sim.tour.on);k=Math.min(k,1.4);const W=800,H=450,s=stg(sim),sh=shown(sim),m=M(sim),big=k>1.25;
  ctx.fillStyle=PAL['cv-bg'];ctx.fillRect(0,0,W,H);
  txt(ctx,big?'Who clicked':`Who clicked, out of ${m.n.toLocaleString('en-US')} viewers each`,20,18,{s:14*k,w:700,b:'middle'});
  const bx=40,base=H-70,bh=base-70,bw=110;
  [['Old thumbnail',m.x1,m.h1,PAL['cv-soft']],['New thumbnail',m.x2,m.h2,PAL['s2']]].forEach(([l,x,h,c],i)=>{const X=bx+i*(bw+50);ctx.fillStyle=PAL['cv-bg2'];rr(ctx,X,base-bh,bw,bh,6);ctx.fill();const hh=bh*h/(Math.max(m.h1,m.h2,0.02)*1.5);ctx.fillStyle=c;rr(ctx,X,base-Math.min(bh,hh),bw,Math.min(bh,hh),6);ctx.fill();
   txt(ctx,`${x} of ${m.n}`,X+bw/2,base-Math.min(bh,hh)-26*k,{s:12*k,a:'center',b:'middle'});txt(ctx,f1(h*100)+'%',X+bw/2,base-Math.min(bh,hh)-10*k,{s:14*k,w:700,a:'center',b:'middle'});txt(ctx,l,X+bw/2,base+16*k,{s:12.5*k,w:700,a:'center',b:'middle'});});
  txt(ctx,`gap: ${f2(m.gap*100)} points`,bx+bw+25,base+40*k,{s:13*k,w:700,a:'center',c:PAL['s1'],b:'middle'});
  if(ONT&&s===1)ring(ctx,bx-14,40,2*bw+78,base+10);
  /* right: the luck curve */
  const RX=big?360:380,RW=W-RX-20,cy=250,ch=150;
  if(s>=2){txt(ctx,big?'Gaps luck alone makes':'Gaps that luck alone makes, if the thumbnails are the same',RX,52,{s:13*k,w:700,b:'middle'});
   const zmax=Math.max(4,Math.abs(m.z)+0.6),X=z=>RX+RW*(z+zmax)/(2*zmax),Y=z=>cy-ch*Math.exp(-z*z/2);
   if(sh&&s>=4){ctx.fillStyle=PAL['s1'];ctx.globalAlpha=.3;[[Math.abs(m.z),zmax],[-zmax,-Math.abs(m.z)]].forEach(([a,b])=>{ctx.beginPath();ctx.moveTo(X(a),cy);for(let z=a;z<=b+1e-9;z+=0.05)ctx.lineTo(X(z),Y(z));ctx.lineTo(X(b),cy);ctx.closePath();ctx.fill();});ctx.globalAlpha=1;}
   ctx.strokeStyle=PAL['cv-ink'];ctx.lineWidth=2.5;ctx.beginPath();for(let z=-zmax;z<=zmax;z+=0.05)z===-zmax?ctx.moveTo(X(z),Y(z)):ctx.lineTo(X(z),Y(z));ctx.stroke();
   ctx.strokeStyle=PAL['line'];ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(RX,cy);ctx.lineTo(RX+RW,cy);ctx.stroke();
   for(let z=-Math.floor(zmax);z<=Math.floor(zmax);z+=(zmax>6?2:1)){txt(ctx,f1(z*m.se*100),X(z),cy+13*k,{s:10.5*k,a:'center',c:PAL['cv-soft'],b:'middle'});}
   txt(ctx,'gap in points',RX+RW/2,cy+30*k,{s:11*k,a:'center',c:PAL['cv-soft'],b:'middle'});
   if(s>=3){ctx.strokeStyle=PAL['s1'];ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(X(m.z),cy+4);ctx.lineTo(X(m.z),cy-ch-8);ctx.stroke();txt(ctx,big?'yours':'your gap',clamp(X(m.z),RX+30,RX+RW-30),cy-ch-18*k,{s:12*k,w:700,a:'center',c:PAL['s1'],b:'middle'});}
   if(ONT&&s>=2&&s<=4)ring(ctx,RX-10,34,RW+20,cy-34+44*k);
   let ry=cy+56*k;
   if(sh&&s>=3){txt(ctx,big?`z = ${f2(m.z)}`:`${f2(m.gap*100)} ÷ ${f2(m.se*100)} = ${f2(m.z)} times the typical luck`,RX,ry,{s:12.5*k,w:700,b:'middle'});ry+=22*k;}
   if(sh&&s>=4){txt(ctx,big?`p = ${pf(m.pv)}`:`Luck alone makes a gap this big ${pf(m.pv)==='less than 0.001'?'less than 1 time in 1,000':'about '+Math.round(m.pv*100)+' times in 100'}`,RX,ry,{s:12.5*k,b:'middle'});ry+=22*k;
    txt(ctx,m.real?'Below 5 in 100: call it a real difference.':'Not below 5 in 100: luck could explain it.',RX,ry,{s:12.5*k,w:700,c:m.real?PAL['s3']:PAL['s4'],b:'middle'});ry+=22*k;}
   if(atLeast('ap')&&sh&&(s===6||s===99))txt(ctx,`95% interval for the gap: ${f1(m.lo*100)} to ${f1(m.hi*100)} points`,RX,Math.min(ry,H-12),{s:12*k,b:'middle'});
  }else if(!ONT){const gv=sim.p.call;txt(ctx,'Your call: '+CALL[gv],RX,60,{s:12.5*k,w:700,c:PAL['s4'],b:'middle'});}
 },
 narrate(sim){const m=M(sim);
  if(!shown(sim))return `<b>${m.x1} of ${m.n}</b> clicked after the old thumbnail and <b>${m.x2} of ${m.n}</b> after the new one: a gap of ${f2(m.gap*100)} points. Real, or luck?`;
  return `Two identical thumbnails would typically differ by about ${f2(m.se*100)} points in groups this size. Your gap of ${f2(m.gap*100)} points is <b>${f2(m.z)}</b> times that. Luck alone makes a gap this big with probability <b>${pf(m.pv)}</b>, so ${m.real?'the evidence says the new thumbnail is better':'this is not enough evidence that the new thumbnail is better'}.`;},
 gut:{better:'lower',controls:['call'],lockLabel:'Lock in my call',
  ask:{bio:'Look at the two bars. Pick one here: does the new thumbnail really work better, or could a gap this size happen by luck with two equally good thumbnails? Go with your gut, then lock it in.'},
  hint:{bio:'Lock in your call. Then you will measure the gap against luck yourself.'},
  lock(sim){const m=M(sim),c=sim.p.call;return {v:(c==='real')===m.real?0:1,call:c,label:CALL[c]};},
  solve(sim){const m=M(sim),c=m.real?'real':'luck';sim.p.call=c;return {v:0,call:c,label:`${CALL[c]} (z = ${f2(m.z)}, p = ${pf(m.pv)})`};},
  calc:{unit:'',d:2,tol:0.03,
   prompt:{bio:sim=>{const m=M(sim);return `The gap is <b>${f2(m.gap*100)} points</b>. With ${m.n.toLocaleString('en-US')} viewers per thumbnail, two equally good thumbnails typically differ by about <b>${f2(m.se*100)} points</b> from luck alone. How many times the typical luck is your gap? Divide, and round to two decimal places.`;},
    ap:sim=>{const m=M(sim);return `x₁ = <b>${m.x1}</b>, x₂ = <b>${m.x2}</b>, n₁ = n₂ = <b>${m.n}</b>. Find the pooled proportion, then SE = √(p̂(1 − p̂)(1/n₁ + 1/n₂)), then z. Round z to two decimal places.`;}},
   answer:sim=>Math.round(M(sim).z*100)/100,hint:'z = gap ÷ standard error.',
   steps:sim=>{const m=M(sim);return [`Pooled rate: (${m.x1} + ${m.x2}) ÷ ${2*m.n} = ${f3(m.pool)}.`,`Typical luck: √(${f3(m.pool)} × ${f3(1-m.pool)} × 2 ÷ ${m.n}) = ${f3(m.se)}, or ${f2(m.se*100)} points.`,`z = ${f3(m.gap)} ÷ ${f3(m.se)} = <b>${f2(m.z)}</b>.`];}},
  formula:sim=>{const m=M(sim);return `z = (p̂₂ − p̂₁) ÷ √(p̂(1 − p̂)(2/n)) = ${f3(m.gap)} ÷ ${f3(m.se)} = ${f2(m.z)}; two-sided p = ${pf(m.pv)}`;},
  how:{bio:'Divide your gap by the gap luck usually makes. Past about 2, luck is a poor explanation.',honors:'z = gap ÷ standard error. A |z| above 1.96 happens by chance less than 5 times in 100.',ap:'Two-sample z-test for a difference in proportions with a pooled p̂. Reject H₀ at α = 0.05 when the two-sided p-value is below 0.05.'},
  compare(sim,g,mm){const m=M(sim),same=(g.call==='real')===m.real;const K=sim.ui&&sim.ui.calc,self=K&&K.done&&K.correct?' You computed z yourself.':'';
   return (same?'Your gut made the same call as the test. ':`Your gut said “${CALL[g.call].toLowerCase()}.” The test says the opposite. `)+`The gap is ${f2(Math.abs(m.z))} times what luck usually makes, and luck alone beats it with probability ${pf(m.pv)}. `+(m.real?`Over the next 10,000 views that is about ${Math.round(10000*m.gap)} more clicks, give or take.`:`Let the test run longer before you change anything: the same percents from more viewers could settle it.`)+self;},
  again(sim){const pick=a=>a[Math.floor(Math.random()*a.length)];sim.p.n=pick([400,1000,2000,4000]);sim.p.p1=pick([3,4,5,6]);sim.p.p2=sim.p.p1+pick([0.5,1,1.5,2,3]);sim.p.reveal=false;}
 },
 challenges:[
  {lvl:'bio',kind:'num',q:'A gap between two thumbnails is 1.8 points. Luck alone typically makes a gap of 1.2 points. How many times the typical luck is this gap?',answer:1.5,tol:0.01,unit:'',d:1,hint:'Divide the gap by the typical luck.',explain:'1.8 ÷ 1.2 = 1.5. That is not unusual: luck makes a gap that big fairly often.'},
  {lvl:'bio',instant:true,q:'After 1,000 viewers each, 5% vs 6.5% is not convincing. The same 5% vs 6.5% after 4,000 viewers each is…',choices:['Weaker evidence','Stronger evidence','The same evidence'],correct:1,explain:'Bigger groups make luck’s typical gap smaller, so the same 1.5 points stands out more.'},
  {lvl:'honors',kind:'num',q:'The pooled click rate is 0.06 and each thumbnail was shown to 1,000 viewers. What is the standard error of the gap, to four decimal places?',answer:Math.sqrt(0.06*0.94*2/1000),tol:0.00006,unit:'',d:4,hint:'√(0.06 × 0.94 × 2 ÷ 1,000).',explain:'√(0.0001128) ≈ 0.0106, about 1.06 points.'},
  {lvl:'honors',instant:true,q:'A test gives z = 2.5. What does that mean?',choices:['The new thumbnail is 2.5 times as good','The gap is 2.5 standard errors from zero','There is a 2.5% chance the thumbnails differ'],correct:1,explain:'z counts standard errors. A gap 2.5 of them from zero happens by luck only about 1 time in 80.'},
  {lvl:'ap',kind:'num',q:'x₁ = 45 of 1,500 and x₂ = 60 of 1,500. What is the pooled proportion p̂?',answer:0.035,tol:0.0005,unit:'',d:3,hint:'(x₁ + x₂) ÷ (n₁ + n₂).',explain:'105 ÷ 3,000 = 0.035. Pooling is right because H₀ says both groups share one proportion.'},
  {lvl:'ap',instant:true,q:'A two-sided test gives p = 0.03. Which conclusion is correct at α = 0.05?',choices:['There is a 3% chance the null hypothesis is true','If the thumbnails were equally good, a gap at least this large would occur about 3% of the time','The new thumbnail is 97% likely to be better'],correct:1,explain:'A p-value is computed assuming H₀ is true. It is not the probability that H₀ is true.'}
 ],
 tour:[
  {title:'Two thumbnails, two groups',text:'1,000 viewers were shown the old thumbnail and 50 clicked: 5%. Another 1,000, picked at random, were shown the new one and 65 clicked: 6.5%. The gap is 1.5 points.',pause:true,setup:sim=>{sim.tst=1;BioLab.setValues(sim,{n:1000,p1:5,p2:6.5});}},
  {title:'What luck does',text:'Suppose the thumbnails are equally good. Two random groups still would not match exactly. This curve shows the gaps luck alone makes: most are within about 1 point either way.',pause:true,setup:sim=>{sim.tst=2;}},
  {title:'Where your gap falls',text:'Your 1.5-point gap is the red line. It is 1.5 ÷ 1.04 ≈ 1.44 times the typical luck. Statisticians call that number z.',pause:true,setup:sim=>{sim.tst=3;}},
  {title:'How often luck beats it',text:'The shaded tails are every gap at least that far from zero, in either direction. Together they are about 15% of the curve. The usual standard is below 5%, so this is not strong enough evidence.',pause:true,setup:sim=>{sim.tst=4;}},
  {title:'Let the test run',text:'Same percents after 4,000 viewers per thumbnail: 200 and 260 clicks. Luck’s typical gap shrinks to about half a point, z doubles to about 2.88, and luck explains a gap that big only about 4 times in 1,000.',pause:true,setup:sim=>{sim.tst=4;BioLab.setValues(sim,{n:4000});}},
  {lvl:'ap',title:'An interval for the gap',text:'The test asks whether the gap is zero. A 95% confidence interval says how big it plausibly is: here roughly 0.5 to 2.5 points. Zero is outside the interval, which matches rejecting H₀.',pause:true,setup:sim=>{sim.tst=6;BioLab.setValues(sim,{n:4000,p1:5,p2:6.5});}}
 ],
 onTourExit(sim){sim.tst=0;},
 lab:{bio:'<p><b>Question:</b> How many viewers does it take before a 1.5-point gap is convincing?</p><ol><li>Keep 5% and 6.5%. Record z for 400, 1,000, 2,000 and 4,000 viewers.</li><li>Find the smallest group where luck beats the gap less than 5 times in 100.</li></ol>',
  honors:'<p><b>Question:</b> How does the standard error depend on n?</p><ol><li>Record the typical gap from luck at n = 1,000 and n = 4,000.</li><li>Predict it for n = 16,000.</li></ol><p>Explain using √n.</p>',
  ap:'<p><b>Question:</b> Do the test and the interval agree?</p><ol><li>Find settings where p is just above 0.05 and just below.</li><li>Record the 95% interval each time.</li></ol><p><b>CER:</b> State H₀ and Hₐ, check conditions, and conclude in context.</p>'},
 terms:[
  {t:'Proportion',d:'A share of a group, such as 30 of 100 or 30%.'},
  {t:'Random assignment',d:'Letting chance decide who gets which version, so the groups differ only by luck.'},
  {t:'Standard error',d:'The typical size of the gap that luck alone produces.',lvl:'honors'},
  {t:'z-score',d:'How many standard errors a result is from what was expected.',lvl:'honors'},
  {t:'p-value',d:'The probability of a result at least this extreme if nothing but luck is at work.',lvl:'honors'},
  {t:'Pooled proportion',d:'Both samples combined into one estimate, used because H₀ says the proportions are equal.',lvl:'ap'}
 ],
 about:'<p><b>The model.</b> Two-sample z-test for a difference in proportions with equal group sizes: p̂ = (x₁ + x₂)/(2n), SE = √(p̂(1 − p̂)(2/n)), z = (p̂₂ − p̂₁)/SE, two-sided p-value from the standard normal curve. The Deep dive interval uses the unpooled standard error.</p><p><b>What this model leaves out.</b></p><ul><li>The counts are an example you set, not data from a real channel.</li><li>The test needs random assignment and at least about 10 clicks and 10 non-clicks in each group.</li><li>A small p-value says the gap is unlikely to be luck. It does not say the gap is large enough to matter.</li></ul>'
};
BioLab.register(SIM);
})();
