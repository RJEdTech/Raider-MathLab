(function(){
'use strict';
const {clamp,txt,PAL,FONT,atLeast}=BioLab.h;
const rr=(ctx,x,y,w,h,r)=>BioLab.h.rr(ctx,x,y,Math.max(2,w),Math.max(2,h),Math.min(r,Math.max(1,w)/2,Math.max(1,h)/2));
/* Is every grade on a different app? Chi-square test for a two-way table (AP Statistics Unit 8; Inferential Statistics).
   A poll asks n ninth graders and n seniors where most of their phone time goes: games, short videos or messaging.
   Expected count = row total × column total ÷ grand total. χ² = Σ (O − E)²/E. df = (2 − 1)(3 − 1) = 2, so p = e^(−χ²/2).
   The survey counts are an example the student sets with two sliders, not data from a real school. */
const COLS=['Games','Short videos','Messaging'],ROWS=['9th graders','Seniors'],BASE=[25,40,35],SHIFT=[5,-20,15];
const pend=sim=>!!(BioLab.calcPending&&BioLab.calcPending(sim));
const stg=sim=>(sim.tour&&sim.tour.on)?(sim.tst||1):99;
function shown(sim){if(sim.tour&&sim.tour.on)return true;if(sim.p.reveal)return true;const S=sim.gutS;return !!(S&&S.g&&!pend(sim));}
const f1=v=>(Math.round(v*10)/10).toFixed(1),f2=v=>(Math.round(v*100)/100).toFixed(2),f3=v=>(Math.round(v*1000)/1000).toFixed(3),pf=p=>p<0.001?'less than 0.001':f3(p);
function row(n,sh){const c=sh.map(x=>Math.round(n*x/100));c[2]=n-c[0]-c[1];return c;}
function M(sim){const p=sim.p,n=p.n,s=p.diff/100,O=[row(n,BASE),row(n,BASE.map((b,i)=>b+SHIFT[i]*s))],col=[0,1,2].map(j=>O[0][j]+O[1][j]),tot=2*n;
 const E=[0,1].map(i=>col.map(c=>n*c/tot));let x2=0;const part=[0,1].map(i=>[0,1,2].map(j=>{const v=E[i][j]>0?(O[i][j]-E[i][j])**2/E[i][j]:0;x2+=v;return v;}));
 const pv=Math.exp(-x2/2);return {n,O,E,col,tot,x2,pv,part,real:pv<0.05};}
function ring(ctx,x,y,w,h){ctx.strokeStyle=PAL['s1'];ctx.lineWidth=3;rr(ctx,x,y,w,h,8);ctx.stroke();}
const CALL={real:'The grades really use their phones differently',luck:'These differences could be luck'};

const SIM={
 id:'twoway',hash:'twoway',apUnit:15,order:6,tab:'Is every grade on a different app?',kind:'Simulation',prereq:['lootdrop','lunchcount'],next:['abtest'],
 skills:{bio:'Reading a two-way table and finding the count you would expect if two things were unrelated · Statistics (Inferential Statistics), AP Statistics (Unit 8)',
  honors:'Expected counts and the chi-square statistic for a two-way table · AP Statistics (Unit 8)',
  ap:'Chi-square test for homogeneity or independence: hypotheses, degrees of freedom, conditions and p-value · AP Statistics (Unit 8)'},
 card:'“Freshmen just scroll videos all day.” A poll asks 9th graders and seniors where their phone time goes. Call the difference real or luck by feel, then test it.',
 title:'Is every grade on a different app?',
 lede:{bio:'Everyone has a theory about what the other grades do on their phones. A poll asks 9th graders and seniors where most of their phone time goes: games, short videos or messaging. The two grades answer differently. But two samples never match exactly, even when the groups are the same.',
  honors:'If grade made no difference, each grade would split the same way the whole survey does. Those are the expected counts. Chi-square adds up how far the real counts are from them.',
  ap:'H₀: the distribution of answers is the same for both grades. With a 2 × 3 table, df = 2, and the p-value has a closed form: e^(−χ²/2).'},
 scale:'A poll of two grades, the same number of students from each. The counts are an example you can change. Run the real poll in your own class.',
 aspect:16/9,timeless:true,trials:false,graph:false,
 controlsTitle:'The survey',
 controls:[
  {id:'call',label:'Your call',type:'seg',def:'real',options:[{v:'real',l:'The grades really use their phones differently'},{v:'luck',l:'These differences could be luck'}]},
  {id:'n',label:'Students polled in each grade',type:'range',min:40,max:300,step:20,def:100,unit:'students',noGut:true},
  {id:'diff',label:'How differently the seniors answered',type:'range',min:0,max:100,step:5,def:50,unit:'',noGut:true},
  {id:'reveal',label:'Show the test now',type:'toggle',def:false,noGut:true}
 ],
 init(){return {};},step(){},
 metrics:[
  {id:'e',label:'Expected seniors who say messaging, if grade made no difference',unit:'students',d:1,min:0,max:150,get:s=>shown(s)?M(s).E[1][2]:null},
  {id:'o',label:'Seniors who said messaging',unit:'students',d:0,min:0,max:150,get:s=>M(s).O[1][2]},
  {id:'x2',label:'Chi-square',unit:'',d:2,min:0,max:40,get:s=>shown(s)?M(s).x2:null},
  {id:'pv',label:'Chance of a table this uneven from luck',unit:'',d:3,min:0,max:1,get:s=>shown(s)?M(s).pv:null}
 ],
 draw(sim,ctx,vdt,k){const ONT=!!(sim.tour&&sim.tour.on);k=Math.min(k,1.4);const W=800,H=450,s=stg(sim),sh=shown(sim),m=M(sim),big=k>1.25;
  ctx.fillStyle=PAL['cv-bg'];ctx.fillRect(0,0,W,H);
  txt(ctx,big?'Where does your phone time go?':'Poll: where does most of your phone time go?',20,18,{s:14*k,w:700,b:'middle'});
  const tx=20,ty=44,lw=big?92:118,cw=big?100:92,rh=big?58:62,showE=sh&&s>=3;
  COLS.concat(['Total']).forEach((c,j)=>txt(ctx,c,tx+lw+cw*j+cw/2,ty+12,{s:12*k,w:700,a:'center',b:'middle'}));
  ROWS.concat(['Total']).forEach((r,i)=>{const y=ty+28+rh*i;txt(ctx,big&&i===0?'9th':r,tx,y+rh/2,{s:12*k,w:700,b:'middle'});
   for(let j=0;j<4;j++){const x=tx+lw+cw*j;ctx.fillStyle=(i<2&&j<3)?PAL['cv-bg2']:PAL['cv-bg'];rr(ctx,x+3,y+3,cw-6,rh-6,6);ctx.fill();
    const v=i<2?(j<3?m.O[i][j]:m.n):(j<3?m.col[j]:m.tot);
    if(i<2&&j<3&&showE&&m.part[i][j]>0){ctx.fillStyle=PAL['s1'];ctx.globalAlpha=clamp(m.part[i][j]/4,0.06,0.5);rr(ctx,x+3,y+3,cw-6,rh-6,6);ctx.fill();ctx.globalAlpha=1;}
    txt(ctx,String(v),x+cw/2,y+rh/2-(i<2&&j<3&&showE?8*k:0),{s:15*k,w:700,a:'center',b:'middle'});
    if(i<2&&j<3&&showE)txt(ctx,'exp. '+f1(m.E[i][j]),x+cw/2,y+rh/2+11*k,{s:10.5*k,a:'center',c:PAL['cv-soft'],b:'middle'});}});
  if(ONT&&s===1)ring(ctx,tx-8,ty-4,lw+cw*4+12,rh*3+36);
  if(ONT&&s===2)ring(ctx,tx+lw,ty+28+rh*2,cw*4,rh);
  if(ONT&&s===3)ring(ctx,tx+lw+cw*2,ty+28+rh,cw,rh);
  const by=ty+28+rh*3+22;
  /* percent bars */
  txt(ctx,'Each grade as percents',tx,by,{s:12.5*k,w:700,b:'middle'});
  [0,1].forEach(i=>{const y=by+18*k+i*26*k;txt(ctx,big&&i===0?'9th':ROWS[i],tx,y,{s:11.5*k,b:'middle'});let x=tx+lw;const bw=cw*3;[PAL['s2'],PAL['s4'],PAL['s3']].forEach((c,j)=>{const w=bw*m.O[i][j]/m.n;ctx.fillStyle=c;ctx.fillRect(x,y-9,w,18);if(w>34)txt(ctx,Math.round(100*m.O[i][j]/m.n)+'%',x+w/2,y,{s:10.5*k,w:700,a:'center',b:'middle',c:'#fff'});x+=w;});});
  const RX=big?520:530,RW=W-RX-16;let ry=58;
  if(!sh){txt(ctx,'Your call:',RX,ry,{s:12.5*k,w:700,c:PAL['s4'],b:'middle'});ry+=20*k;txt(ctx,sim.p.call==='real'?'really different':'could be luck',RX,ry,{s:13*k,w:700,c:PAL['s4'],b:'middle'});}
  else{if(s>=3){txt(ctx,'Expected count',RX,ry,{s:13*k,w:700,b:'middle'});ry+=22*k;txt(ctx,big?'row × column ÷ total':'row total × column total ÷ total',RX,ry,{s:11.5*k,c:PAL['cv-soft'],b:'middle'});ry+=20*k;
    txt(ctx,`${m.n} × ${m.col[2]} ÷ ${m.tot} = ${f1(m.E[1][2])}`,RX,ry,{s:12.5*k,b:'middle'});ry+=28*k;}
   if(s>=4){const y0=ry-10;txt(ctx,'How far off, in all',RX,ry,{s:13*k,w:700,b:'middle'});ry+=24*k;txt(ctx,'χ² = '+f2(m.x2),RX,ry,{s:18*k,w:700,c:PAL['s1'],b:'middle'});ry+=28*k;if(ONT&&s===4)ring(ctx,RX-10,y0-6,RW+20,ry-y0);}
   if(s>=5){const y0=ry-10;txt(ctx,big?`p = ${pf(m.pv)}`:`Luck makes this: p = ${pf(m.pv)}`,RX,ry,{s:12.5*k,b:'middle'});ry+=22*k;txt(ctx,m.real?'Below 0.05: a real link.':'Not below 0.05:',RX,ry,{s:12.5*k,w:700,c:m.real?PAL['s3']:PAL['s4'],b:'middle'});ry+=20*k;if(!m.real){txt(ctx,'could be luck.',RX,ry,{s:12.5*k,w:700,c:PAL['s4'],b:'middle'});ry+=20*k;}if(ONT&&s===5)ring(ctx,RX-10,y0-6,RW+20,ry-y0);
    if(atLeast('ap')&&(s===6||s===99)){ry+=6;txt(ctx,'df = (2 − 1)(3 − 1) = 2',RX,ry,{s:12*k,b:'middle'});ry+=20*k;txt(ctx,'p = e^(−χ²/2)',RX,ry,{s:12*k,b:'middle'});}}}
 },
 narrate(sim){const m=M(sim);
  if(!shown(sim))return `Of ${m.n} students in each grade, <b>${m.O[0][1]}</b> 9th graders and <b>${m.O[1][1]}</b> seniors said short videos, and <b>${m.O[0][2]}</b> and <b>${m.O[1][2]}</b> said messaging. A real difference between the grades, or luck?`;
  return `If grade made no difference, ${f1(m.E[1][2])} seniors would say messaging; ${m.O[1][2]} did. Adding up every cell’s gap gives χ² = <b>${f2(m.x2)}</b>. Luck alone makes a table this uneven with probability <b>${pf(m.pv)}</b>, so ${m.real?'the grades really do answer differently':'this poll does not show a difference between the grades'}.`;},
 gut:{better:'lower',controls:['call'],lockLabel:'Lock in my call',
  ask:{bio:'Compare the two rows of the table, or the two percent bars under it. Pick one here: do the two grades really use their phones differently, or could two samples differ this much by luck? Go with your gut, then lock it in.'},
  hint:{bio:'Lock in your call. Then you will find one of the expected counts yourself.'},
  lock(sim){const m=M(sim),c=sim.p.call;return {v:(c==='real')===m.real?0:1,call:c,label:CALL[c]};},
  solve(sim){const m=M(sim),c=m.real?'real':'luck';sim.p.call=c;return {v:0,call:c,label:`${CALL[c]} (χ² = ${f2(m.x2)}, p = ${pf(m.pv)})`};},
  calc:{unit:'students',d:1,tol:0.06,
   prompt:sim=>{const m=M(sim);return `In all, <b>${m.col[2]}</b> of the <b>${m.tot}</b> students polled said messaging. There are <b>${m.n}</b> seniors. If grade made no difference, the seniors would say messaging at the same rate as everyone. How many seniors is that? Round to one decimal place.`;},
   answer:sim=>Math.round(M(sim).E[1][2]*10)/10,hint:'Row total × column total ÷ grand total.',
   steps:sim=>{const m=M(sim);return [`Overall rate for messaging: ${m.col[2]} ÷ ${m.tot} = ${f3(m.col[2]/m.tot)}.`,`Apply it to the ${m.n} seniors: ${m.n} × ${m.col[2]} ÷ ${m.tot} = <b>${f1(m.E[1][2])}</b>.`,`${m.O[1][2]} seniors actually said messaging. That cell adds (${m.O[1][2]} − ${f1(m.E[1][2])})² ÷ ${f1(m.E[1][2])} = ${f2(m.part[1][2])} to chi-square.`];}},
  formula:sim=>{const m=M(sim);return `E = row total × column total ÷ grand total; χ² = Σ (O − E)² ÷ E = ${f2(m.x2)}`+(atLeast('ap')?`; df = 2, p = ${pf(m.pv)}`:'');},
  how:{bio:'Work out what each cell would be if grade made no difference, then see how far the real table is from that.',honors:'χ² = Σ (O − E)²/E over all six cells. Large values mean the rows differ more than luck usually allows.',ap:'Chi-square test for homogeneity, df = (rows − 1)(columns − 1) = 2. Reject H₀ at α = 0.05 when χ² > 5.99.'},
  compare(sim,g){const m=M(sim),same=(g.call==='real')===m.real;const K=sim.ui&&sim.ui.calc,self=K&&K.done&&K.correct?' You found the expected count yourself.':'';
   return (same?'Your gut made the same call as the test. ':`Your gut said “${CALL[g.call].toLowerCase()}.” The test says the opposite. `)+`χ² = ${f2(m.x2)}, and luck alone makes a table at least this uneven with probability ${pf(m.pv)}. `+(m.real?'The stereotype has some data behind it here. It still describes the group, not any one student.':'Before anyone repeats “that grade is always on their phones doing that,” this poll cannot tell the difference from luck. A larger one could.')+self;},
  again(sim){const pick=a=>a[Math.floor(Math.random()*a.length)];sim.p.n=pick([60,100,160,240]);sim.p.diff=pick([10,25,40,55,80]);sim.p.reveal=false;}
 },
 challenges:[
  {lvl:'bio',kind:'num',q:'A poll of 200 students has 100 juniors. In all, 60 of the 200 say they game every day. If grade made no difference, how many juniors would you expect to say that?',answer:30,tol:0.05,unit:'students',d:0,hint:'100 × 60 ÷ 200.',explain:'60 of 200 is 30%, and 30% of 100 juniors is 30.'},
  {lvl:'bio',instant:true,q:'Two grades answer a poll question with slightly different percents. What else do you need before calling it a real difference?',choices:['Nothing: any difference is real','How many students were asked','Which grade is older'],correct:1,explain:'Small samples differ a lot by luck. The same percents from more students are stronger evidence.'},
  {lvl:'honors',kind:'num',q:'A cell has an observed count of 30 and an expected count of 20. How much does it add to chi-square?',answer:5,tol:0.01,unit:'',d:0,hint:'(O − E)² ÷ E.',explain:'(30 − 20)² ÷ 20 = 100 ÷ 20 = 5.'},
  {lvl:'honors',instant:true,q:'Every observed count equals its expected count. What is chi-square?',choices:['0','1','It cannot be computed'],correct:0,explain:'Every (O − E) is zero, so the sum is zero: no evidence of any link.'},
  {lvl:'ap',kind:'num',q:'A two-way table has 3 rows and 4 columns. How many degrees of freedom does the chi-square test have?',answer:6,tol:0.01,unit:'',d:0,hint:'(rows − 1)(columns − 1).',explain:'(3 − 1)(4 − 1) = 6.'},
  {lvl:'ap',instant:true,q:'One sample of students is classified by both grade and phone use. Which test is this?',choices:['Chi-square goodness of fit','Chi-square test for independence','Two-sample t-test'],correct:1,explain:'One sample, two categorical variables: independence. Separate samples from each grade would make it a test for homogeneity. The arithmetic is the same.'}
 ],
 tour:[
  {title:'The poll',text:'100 ninth graders and 100 seniors were asked where most of their phone time goes. Among 9th graders: 25 games, 40 short videos, 35 messaging. Among seniors: 28, 30 and 42.',pause:true,setup:sim=>{sim.tst=1;BioLab.setValues(sim,{n:100,diff:50});}},
  {title:'Everyone together',text:'Ignore grade and look at the bottom row. Of all 200 students, 53 said games, 70 short videos and 77 messaging.',pause:true,setup:sim=>{sim.tst=2;}},
  {title:'What “no difference” would look like',text:'If grade made no difference, each grade would split like the whole group. 77 of 200 said messaging, so you would expect 100 × 77 ÷ 200 = 38.5 seniors to say it. 42 did.',pause:true,setup:sim=>{sim.tst=3;}},
  {title:'One number for the whole table',text:'For each cell, square the gap and divide by the expected count, then add all six: χ² ≈ 2.23. Darker cells add more.',pause:true,setup:sim=>{sim.tst=4;}},
  {title:'Could luck do this?',text:'Two samples from identical grades give a chi-square of 2.23 or more about 33 times in 100. That is far above the usual 5 in 100 standard. Ten fewer seniors on short videos looks like a pattern, but with 100 per grade it is not evidence.',pause:true,setup:sim=>{sim.tst=5;}},
  {lvl:'ap',title:'Degrees of freedom',text:'Once the totals are fixed, only (2 − 1)(3 − 1) = 2 cells are free to vary. With 2 degrees of freedom the p-value is exactly e^(−χ²/2), and the 5% cutoff is χ² = 5.99.',pause:true,setup:sim=>{sim.tst=6;}}
 ],
 onTourExit(sim){sim.tst=0;},
 lab:{bio:'<p><b>Question:</b> How different do the grades have to be?</p><ol><li>With 100 per grade, raise “how differently the seniors answered” until luck falls below 0.05. Record the table.</li><li>Repeat with 300 per grade.</li></ol>',
  honors:'<p><b>Question:</b> Which cells drive chi-square?</p><ol><li>Compute (O − E)²/E for all six cells by hand.</li><li>Name the two largest and say which stereotype they would support, if the test were significant.</li></ol>',
  ap:'<p><b>Question:</b> How does sample size change the test?</p><ol><li>Hold the percents and triple n. Record χ² both times.</li><li>Explain the factor.</li></ol><p><b>CER:</b> State hypotheses, check that every expected count is at least 5, and conclude in context.</p>'},
 terms:[
  {t:'Two-way table',d:'A table of counts sorted by two categories at once, such as grade and phone use.'},
  {t:'Expected count',d:'The count a cell would have if the two categories were unrelated: row total × column total ÷ grand total.'},
  {t:'Chi-square (χ²)',d:'One number for how far a whole table is from its expected counts.',lvl:'honors'},
  {t:'p-value',d:'The probability of a table at least this uneven if only luck is at work.',lvl:'honors'},
  {t:'Degrees of freedom',d:'(rows − 1) × (columns − 1): how many cells can vary once the totals are set.',lvl:'ap'}
 ],
 about:'<p><b>The model.</b> Chi-square test on a 2 × 3 table: E = row total × column total ÷ grand total, χ² = Σ (O − E)²/E, df = 2, p = e^(−χ²/2). The 9th-grade row is 25%, 40%, 35%. The slider moves the senior row from the same split toward 30%, 20%, 50%.</p><p><b>What this model leaves out.</b></p><ul><li>The counts are an example you set, not a poll of a real school. A poll of your own class is real data.</li><li>A difference between groups describes the groups. It does not tell you about any one person.</li><li>The test needs random samples and expected counts of at least 5 in every cell.</li><li>A link in a survey does not say why the groups differ.</li></ul>'
};
BioLab.register(SIM);
})();
