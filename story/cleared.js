/* Raider MathLab story: "How sure is 'cleared'?"  Sampling, estimating a total from a sample, the chance of missing
   ((1 − p)ⁿ), and why clustered things need targeted (stratified) sampling, told through the cleanup of the former Lowry
   Bombing and Gunnery Range east of Aurora. Written Nov 29, 2026. Sister page: Raider PhysLab "How do you find a bomb you
   can't see?" Uses the shared Raider Labs story kit (story-kit.js), the same one as the ChemLab story pages.
   True to the real thing: the range is about 100 square miles (CDPHE). In the 1990s the Army Corps of Engineers proposed and
   tried a statistical sampling-and-extrapolation approach there (EPA comments on the proposed Range Rule); Colorado's health
   department sued the Defense Department over how thoroughly the range was being surveyed, and the two settled in 1998. By
   2004, searchers had found more than 3,000 live munitions with most of the search still ahead, as thousands of homes were
   planned on and next to the range (news reports via CPEO). Bombs on a practice range cluster around the old targets.
   Simplified: the field is a 40 × 25 grid of squares; the hidden bombs, their clustering and the search times are made up
   for the model. Each dug square is searched perfectly (real detection is not perfect: see the PhysLab story). */
(function(){
'use strict';
const {clamp,lerp,ease,rr,txt,pill,arrow}=Story.h;
const W=1200,H=600;
const C={ink:'#26262b',soft:'#62626a',rj:'#C11430',grass:'#9cb87a',dug:'#c9b38f',bomb:'#3a3e44',blue:'#2f63d6',amber:'#e08a1e'};
const bg=(ctx,c)=>{ctx.fillStyle=c||'#f4f6f8';ctx.fillRect(0,0,W,H);};
const GC=40,GR=25,N=GC*GR,CS=20,GX=40,GY=40;
function rng(seed){let s=seed;return()=>{s=(s*16807)%2147483647;return s/2147483647;};}
/* a field with bombs: 'spread' = scattered evenly, 'cluster' = most near two old targets */
const TG=[[10,8],[29,16]];
function newField(kind,seed){const R=rng(seed||7),b=new Set();const want=20;
  while(b.size<want){let c,r;if(kind==='cluster'&&R()<.85){const t=TG[R()<.5?0:1],a=R()*6.283,d=Math.abs((R()+R()+R()-1.5))*3.2;c=Math.round(t[0]+Math.cos(a)*d);r=Math.round(t[1]+Math.sin(a)*d);}else{c=Math.floor(R()*GC);r=Math.floor(R()*GR);}
    if(c>=0&&c<GC&&r>=0&&r<GR)b.add(r*GC+c);}
  return {kind,bombs:b,dug:new Set(),found:0,reveal:false};}
function digRandom(F,n,R){let k=0,guard=0;while(k<n&&guard++<5000){const i=Math.floor(R()*N);if(!F.dug.has(i)){F.dug.add(i);if(F.bombs.has(i))F.found++;k++;}}}
function inTarget(i){const c=i%GC,r=Math.floor(i/GC);return TG.some(t=>Math.hypot(c-t[0],r-t[1])<=5);}
const TGN=(()=>{let n=0;for(let i=0;i<N;i++)if(inTarget(i))n++;return n;})();
function digTargeted(F,n,R){// spend 3/4 of the digs inside the old target circles, 1/4 outside; estimate each part separately
  const nIn=Math.round(n*.75);let a=0,b=0,g=0;while((a<nIn||b<n-nIn)&&g++<20000){const i=Math.floor(R()*N),t=inTarget(i);if(F.dug.has(i))continue;if(t&&a<nIn){F.dug.add(i);a++;if(F.bombs.has(i))F.found++;}else if(!t&&b<n-nIn){F.dug.add(i);b++;if(F.bombs.has(i))F.found++;}}}
function estimate(F){const d=[...F.dug];if(!d.length)return 0;return F.found/d.length*N;}
function estimateStrat(F){const d=[...F.dug],din=d.filter(inTarget),dout=d.filter(i=>!inTarget(i));const fin=din.filter(i=>F.bombs.has(i)).length,fout=dout.filter(i=>F.bombs.has(i)).length;
  return (din.length?fin/din.length*TGN:0)+(dout.length?fout/dout.length*(N-TGN):0);}
function drawGrid(ctx,F,opt){opt=opt||{};const cs=opt.cs||CS,gx=opt.x||GX,gy=opt.y||GY;
  if(opt.rings)TG.forEach(t=>{const x=gx+(t[0]+.5)*cs,y=gy+(t[1]+.5)*cs;for(let k=3;k>=1;k--){ctx.fillStyle=k%2?'rgba(193,20,48,.10)':'rgba(255,255,255,.25)';ctx.beginPath();ctx.arc(x,y,k*cs*1.7,0,7);ctx.fill();}});
  for(let i=0;i<N;i++){const c=i%GC,r=Math.floor(i/GC),x=gx+c*cs,y=gy+r*cs,d=F.dug.has(i),b=F.bombs.has(i);
    ctx.fillStyle=d?C.dug:(opt.rings&&inTarget(i)?'#b4c48e':C.grass);ctx.fillRect(x,y,cs-1,cs-1);
    if(b&&(d||F.reveal)){ctx.fillStyle=d?C.rj:'rgba(58,62,68,.85)';ctx.beginPath();ctx.ellipse(x+cs/2,y+cs/2,cs*.36,cs*.2,0,0,7);ctx.fill();}}
  if(opt.rings)TG.forEach(t=>{ctx.strokeStyle='rgba(193,20,48,.6)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(gx+(t[0]+.5)*cs,gy+(t[1]+.5)*cs,5*cs,0,7);ctx.stroke();});}

/* ---------- step 3: chance of missing ---------- */
function missGraph(ctx,p,n){const L=80,B=520,Wd=740,Ht=420;ctx.fillStyle='#fff';rr(ctx,40,40,820,530,12);ctx.fill();ctx.strokeStyle='#d5d9de';ctx.stroke();
  ctx.strokeStyle='#62626a';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(L,B-Ht);ctx.lineTo(L,B);ctx.lineTo(L+Wd,B);ctx.stroke();
  for(let q=0;q<=100;q+=25){const y=B-Ht*q/100;txt(ctx,q+'%',L-8,y+5,{s:13,c:C.soft,a:'right'});ctx.strokeStyle='#eef0f2';ctx.beginPath();ctx.moveTo(L+1,y);ctx.lineTo(L+Wd,y);ctx.stroke();}
  for(let k=0;k<=200;k+=50)txt(ctx,String(k),L+Wd*k/200,B+20,{s:13,c:C.soft,a:'center'});
  txt(ctx,'squares dug at random',L+Wd/2,B+42,{s:14,c:C.soft,a:'center'});txt(ctx,'chance you find NO bombs',L,B-Ht-12,{s:14,w:700,c:C.ink});
  ctx.strokeStyle=C.rj;ctx.lineWidth=3.5;ctx.beginPath();for(let k=0;k<=200;k++){const x=L+Wd*k/200,y=B-Ht*Math.pow(1-p,k);k?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();
  const x=L+Wd*n/200,v=Math.pow(1-p,n),y=B-Ht*v;ctx.setLineDash([5,4]);ctx.strokeStyle='#62626a';ctx.beginPath();ctx.moveTo(x,B);ctx.lineTo(x,y);ctx.lineTo(L,y);ctx.stroke();ctx.setLineDash([]);
  ctx.beginPath();ctx.arc(x,y,8,0,7);ctx.fillStyle=C.rj;ctx.fill();pill(ctx,Math.round(v*100)+'%',x+40,y-18,{s:15,bg:'#fff',bd:C.rj,c:C.rj});}

/* ---------- step 4: many trials ---------- */
function trials(kind,method,nDig,T){const out=[];for(let t=0;t<T;t++){const F=newField(kind,101+t*13),R=rng(9001+t*31);if(method==='targeted')digTargeted(F,nDig,R);else digRandom(F,nDig,R);
    out.push(method==='targeted'?estimateStrat(F):estimate(F));}return out;}
function hist(ctx,vals,x,y,w,h,col,label){ctx.fillStyle='#fff';rr(ctx,x,y,w,h,10);ctx.fill();ctx.strokeStyle='#d5d9de';ctx.stroke();
  const bins=new Array(13).fill(0);vals.forEach(v=>{bins[clamp(Math.floor(v/5),0,12)]++;});const mx=Math.max(4,...bins),bw=(w-60)/13;
  bins.forEach((b,i)=>{const bh=(h-70)*b/mx;ctx.fillStyle=col;ctx.fillRect(x+40+i*bw,y+h-36-bh,bw-3,bh);});
  for(let i=0;i<=12;i+=2)txt(ctx,String(i*5),x+40+i*bw,y+h-18,{s:12,c:C.soft,a:'center'});
  const tx=x+40+20/5*bw;ctx.strokeStyle=C.ink;ctx.lineWidth=2.5;ctx.setLineDash([6,4]);ctx.beginPath();ctx.moveTo(tx,y+24);ctx.lineTo(tx,y+h-36);ctx.stroke();ctx.setLineDash([]);txt(ctx,'true: 20',tx+6,y+40,{s:13,w:700,c:C.ink});
  txt(ctx,label,x+14,y+22,{s:15,w:700,c:col});
  const inside=vals.filter(v=>Math.abs(v-20)<=5).length;txt(ctx,inside+' of '+vals.length+' estimates within 5 of the truth',x+w-14,y+22,{s:13,w:700,c:C.ink,a:'right'});}

/* ---------- tell-it pictures ---------- */
const fr=fn=>ctx=>{ctx.save();ctx.beginPath();ctx.rect(0,0,300,193.3);ctx.clip();ctx.fillStyle='#f4f6f8';ctx.fillRect(0,0,300,194);fn(ctx);ctx.restore();};
const mini=(ctx,F,rings)=>drawGrid(ctx,F,{cs:7,x:10,y:10,rings});
const FA=newField('cluster',7);FA.reveal=true;const FB=newField('spread',7);digRandom(FB,60,rng(3));
const FRAMES=[
 {label:'An old bombing range has bombs hidden under the grass',draw:fr(ctx=>mini(ctx,FA,true))},
 {label:'Digging every square costs too much, so crews dig a sample',draw:fr(ctx=>mini(ctx,FB))},
 {label:'Found ÷ dug × all squares estimates the total',draw:fr(ctx=>{txt(ctx,'2 ÷ 100 × 1,000 = 20',150,100,{s:22,w:800,c:C.ink,a:'center'});})},
 {label:'Finding nothing is not proof: (1 − p)ⁿ can still be big',draw:fr(ctx=>{ctx.strokeStyle=C.rj;ctx.lineWidth=3;ctx.beginPath();for(let k=0;k<=100;k++){const x=20+k*2.6,y=170-150*Math.pow(.98,k);k?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();})},
 {label:'Bombs cluster near old targets, so dig more there',draw:fr(ctx=>mini(ctx,FA,true))},
 {label:'Where people will live, search everything',draw:fr(ctx=>{for(let i=0;i<4;i++){const x=30+i*65;ctx.fillStyle='#e8dcc6';ctx.fillRect(x,100,50,50);ctx.fillStyle='#7d4b3a';ctx.beginPath();ctx.moveTo(x-6,102);ctx.lineTo(x+25,76);ctx.lineTo(x+56,102);ctx.closePath();ctx.fill();}ctx.fillStyle=C.dug;ctx.fillRect(0,150,300,44);})}];

/* ---------- chapters ---------- */
const PICK=['Yes: 100 squares found nothing','Not necessarily: dozens of bombs could still be there','Yes, as long as the squares were picked at random','Only if they dug deeper'];
let R2=rng(42);
Story.start({
  id:'cleared',title:'How sure is “cleared”?',W,H,labHref:'../index.html#lootdrop',
  about:'<p><b>What is real.</b> The former Lowry Bombing and Gunnery Range east of Aurora is about 100 square miles. In the 1990s the Army Corps of Engineers tried a statistical sampling-and-extrapolation approach there; Colorado sued over how thoroughly the range was being surveyed, and the two settled in 1998. By 2004 searchers had found more than 3,000 live munitions with most of the search still ahead. Bombs on a practice range cluster near the old targets.</p><p><b>What is simplified.</b> The field is a 1,000-square grid with 20 hidden bombs that I placed (clustered or spread out). Every dug square is searched perfectly; real detection misses some (see the Raider PhysLab story). The targeted method spends 3/4 of the digs inside the target circles and estimates each part separately (stratified sampling).</p>',
  tell:{frames:FRAMES,terms:['sample','estimate','percent|probability|chance','(1|1−p|1 - p|power','cluster|target','random','stratif|targeted'],
    nudge:'For each picture ask: what had to happen just before this could happen?',
    done:'<b>That is the story.</b> Now tell it in your own words.',
    prompt:'A crew digs 100 random squares on an old bombing range and finds nothing. Should a builder call the land “cleared”? Explain with the math. Use “because” and “so”.',placeholder:'They only dug… the chance of finding nothing is… because… so…'},
  chapters:[
  {rail:'The question',title:'Nothing found. Is it safe?',
   predict:{key:'safe',q:'A field on the old Lowry range is split into 1,000 squares. A crew digs 100 squares picked at random and finds no bombs. Is the field safe to build on?',opts:PICK,right:1,after:'<b>Locked in.</b> Step 3 does the math.'},
   text:'<p class="why">This is a real argument Colorado had with the Army in the 1990s, just east of RJ. Take your best guess.</p>',
   alt:'If you check 10% of a parking lot for a lost key and don’t find it, are you sure the key isn’t there?',
   draw(ctx,S){bg(ctx,'#eef2ea');const F=newField('spread',7);digRandom(F,100,rng(3));drawGrid(ctx,F);txt(ctx,'100 of 1,000 squares dug · bombs found: '+F.found,GX,GY+GR*CS+30,{s:16,w:700,c:C.ink});
     Who.panel(ctx,'The old range',[['📍','east of Aurora'],['📐','about 100 sq miles'],['💣','WWII bombing practice'],['🏘️','homes being built'],['❓','how much to search?']],['Sources: CDPHE; news reports.']);}},

  {rail:'Sample it',title:'Estimate the total from a sample',live:true,
   text(S){const F=S.f1,d=F.dug.size;if(!d)return 'There are 1,000 squares. Digging all of them takes too long, so <b>dig a random sample</b> and estimate. Each dig costs time.';
     const e=estimate(F);return 'Dug <b>'+d+'</b>, found <b>'+F.found+'</b>. Estimate: '+F.found+' ÷ '+d+' × 1,000 = <b>'+Math.round(e)+' bombs</b>. '+(F.reveal?'The truth: <b>20</b>. '+(Math.abs(e-20)<=5?'Close!':'Off by '+Math.abs(Math.round(e-20))+': small samples bounce around.'):(d>=100?'<b>Reveal the truth</b> when you are ready.':'Keep digging.'));},
   alt:'If 2 out of 100 squares you dug had a bomb, then about 2% of all the squares do. 2% of 1,000 is 20.',
   ui:[{type:'button',label:'⛏️ Dig 25 random squares',pulse:true,act(S){digRandom(S.f1,25,R2);},show:S=>S.f1.dug.size<300},{type:'button',label:'👁 Reveal the truth',ghost:true,act(S){S.f1.reveal=true;},show:S=>S.f1.dug.size>=100&&!S.f1.reveal},{type:'button',label:'New field',ghost:true,act(S){S.f1=newField('spread',Math.floor(Math.random()*1e6)+1);},show:S=>S.f1.reveal}],
   todo:[{t:'Dig at least 100 squares',ok:S=>S.f1.dug.size>=100},{t:'Reveal the truth',ok:S=>S.f1.reveal}],
   strip:{terms:[{k:'f',html:'found',note:'Bombs found in the squares you dug.'},{k:'d',html:'dug',note:'How many squares you dug. found ÷ dug is the share of squares with a bomb.'},{k:'n',html:'1,000',note:'All the squares in the field. Share × all = estimated total.'}],ops:['÷','×'],hint:'estimate = found ÷ dug × all squares.'},
   enter(S){S.f1=newField('spread',7);R2=rng(42);},
   draw(ctx,S){bg(ctx,'#eef2ea');const F=S.f1;drawGrid(ctx,F);const d=F.dug.size,e=estimate(F);
     txt(ctx,'dug '+d+' · found '+F.found,GX,GY+GR*CS+30,{s:16,w:700,c:C.ink});
     Who.panel(ctx,'Your estimate',[['⛏️','dug: '+d],['💣','found: '+F.found],['➗','share: '+(d?(F.found/d*100).toFixed(1)+'%':'?')],['🧮','estimate: '+(d?Math.round(e):'?')],['🎯','truth: '+(F.reveal?20:'hidden')],['⏱️','time: '+Math.round(d*.5)+' crew-hours']],['Model: 1 square = 30 min to','search (made up).']);}},

  {rail:'Chance of missing',title:'How likely is it to find nothing?',live:true,
   text(S){const n=S.v.n,p=S.v.p/100,v=Math.pow(1-p,n);return 'If <b>'+S.v.p+'%</b> of squares hide a bomb, one random square is clean with chance '+(1-p).toFixed(2)+'. '+n+' clean squares in a row: <b>('+(1-p).toFixed(2)+')<sup>'+n+'</sup> = '+(v*100).toFixed(0)+'%</b>. '+
     (n>=100&&S.v.p<=2?'So with 20 bombs in the field, digging 100 random squares finds <b>nothing '+Math.round(v*100)+'% of the time</b>. “We found nothing” is not “there is nothing.”':'Slide to 100 squares.');},
   alt:'Each square is like a coin that comes up “bomb” 2% of the time. To find nothing, every single flip has to come up “clean.” Multiply 0.98 by itself once for each square.',
   ui:[{type:'range',key:'n',min:1,max:200,step:1,val:10,label:'Squares dug',fmt:v=>String(v),stops:[{v:10,l:'10'},{v:50,l:'50'},{v:100,l:'100'},{v:200,l:'200'}]},
       {type:'seg',key:'p',val:2,label:'Share of squares with a bomb',opts:[{v:1,l:'1%'},{v:2,l:'2%'},{v:5,l:'5%'}]}],
   todo:[{t:'Tap each part of the formula',ok:S=>S.v.termsHit&&S.v.termsHit.q&&S.v.termsHit.n},{t:'Slide to 100 squares at 2%',ok:S=>S.v.n>=100&&S.v.p===2}],
   strip:{terms:[{k:'q',html:'(1 − p)',note:'The chance one random square is clean. If p = 2% = 0.02, it is 0.98.'},{k:'n',html:'<sup>n</sup>',note:'One factor of 0.98 for each square dug: all n must be clean to find nothing.'},{k:'v',html:'chance of finding nothing',note:'(0.98)¹⁰⁰ ≈ 0.13 = 13%. Not zero!'}],ops:['','='],hint:'Chance of finding nothing = (1 − p)ⁿ.'},
   enter(S){S.v.n=10;S.v.p=2;},
   draw(ctx,S){bg(ctx);missGraph(ctx,S.v.p/100,S.v.n);const n=S.v.n,p=S.v.p/100;
     Who.panel(ctx,'The math',[['🎲','p = '+S.v.p+'%'],['✅','one clean: '+(1-p).toFixed(2)],['🔁','n = '+n+' squares'],['🧮','('+(1-p).toFixed(2)+')^'+n],['🫥','find nothing: '+(Math.pow(1-p,n)*100).toFixed(0)+'%']],['Each square picked at random,','independent of the others.']);}},

  {rail:'Clusters',title:'Bombs bunch up near the targets',live:true,
   text(S){const m=S.v.m;if(!S.v.ran)return 'On a practice range, pilots aimed at <b>targets</b>, so bombs bunch up around them. Old Army maps show where the targets were. <b>Run 60 crews</b>, each digging 100 squares, and see how good their estimates are.';
     const v=S.v.res;const inside=v.filter(x=>Math.abs(x-20)<=5).length;return (m==='random'?'Random digging: ':'Targeted digging (3/4 of digs inside the target circles, then estimate each area separately): ')+'<b>'+inside+' of 60</b> crews land within 5 of the truth. '+
       (m==='random'?'Most random samples miss the clusters, or hit one and overshoot. <b>Try targeted.</b>':'Using what you know about where bombs are likely makes the same 100 digs far more accurate. This is <b>stratified sampling</b>.');},
   alt:'If you lost your earbuds, you would look first under the couch where you always sit, then do a quick pass everywhere else. That is targeted searching.',
   ui:[{type:'seg',key:'m',val:'random',label:'How each crew digs 100 squares',opts:[{v:'random',l:'🎲 Random'},{v:'targeted',l:'🎯 Targeted'}],on(S,v){S.v.ran=1;S.v.res=trials('cluster',v,100,60);S.v.tried[v]=1;}},
       {type:'button',label:'▶ Run 60 crews',pulse:true,act(S){S.v.ran=1;S.v.res=trials('cluster',S.v.m,100,60);S.v.tried[S.v.m]=1;},show:S=>!S.v.ran}],
   todo:[{t:'Run random crews',ok:S=>S.v.tried.random},{t:'Run targeted crews',ok:S=>S.v.tried.targeted}],
   enter(S){S.v.m='random';S.v.ran=0;S.v.tried={};S.v.res=[];S.f4=newField('cluster',7);S.f4.reveal=true;},
   draw(ctx,S){bg(ctx,'#eef2ea');drawGrid(ctx,S.f4,{cs:11,x:30,y:60,rings:true});txt(ctx,'one field: 20 bombs, clustered near 2 old targets',30,40,{s:15,w:700,c:C.ink});
     if(S.v.ran)hist(ctx,S.v.res,30,350,840,230,S.v.m==='random'?C.amber:C.blue,(S.v.m==='random'?'Random':'Targeted')+': 60 crews’ estimates');
     else{ctx.fillStyle='#fff';rr(ctx,30,350,840,230,10);ctx.fill();txt(ctx,'Run the crews to see their estimates here',450,470,{s:16,c:C.soft,a:'center'});}
     txt(ctx,'red circles = old targets on Army maps',500,140,{s:14,w:700,c:C.rj});
     Who.panel(ctx,'Two ways to dig 100',[['🎲','random: anywhere'],['🎯','targeted: 75 near targets'],['➗','estimate each area'],['➕','then add them up'],['📊','tighter estimates']],['Model: 60 runs, 1,000 squares,','20 bombs, perfect digging.']);}},

  {rail:'Who decides',title:'Sampling vs. searching where people live',live:true,
   links:[{t:'CDPHE: Former Lowry Bombing and Gunnery Range',u:'https://cdphe.colorado.gov/hm/former-lowry-bombing-gunnery-range',d:'Colorado’s cleanup page'},{t:'How do you find a bomb you can’t see? (Raider PhysLab)',u:'https://rjedtech.github.io/Raider-PhysLab/story/uxo.html',d:'the physics of the search'}],
   text(S){const f=S.v.f/100,left=20*(1-f);return 'A sample can <b>estimate</b> how many bombs there are; it doesn’t <b>remove</b> them. Where homes, schools and parks will go, crews search every square. Searching <b>'+S.v.f+'%</b> fully leaves about <b>'+left.toFixed(1)+' bombs</b> on average, and takes '+Math.round(N*f*.5)+' crew-hours. '+
     (S.v.f>=100?'Colorado pushed for this kind of thorough search where people would live, sued in the 1990s, and settled with the Army in 1998. By 2004 crews had found <b>more than 3,000 live munitions</b>.':'Slide to 100% for the housing area.');},
   alt:'Estimating how many cookies are in a jar by counting one handful is fine. Promising a guest with a nut allergy that there are no nut cookies needs you to check every cookie.',
   ui:[{type:'range',key:'f',min:0,max:100,step:5,val:10,label:'Share of the housing area searched fully',fmt:v=>v+'%',stops:[{v:10,l:'10%'},{v:50,l:'50%'},{v:100,l:'all of it'}]}],
   todo:[{t:'Slide to 100%',ok:S=>S.v.f>=100}],
   enter(S){S.v.f=10;},
   draw(ctx,S){bg(ctx,'#eef2ea');const f=S.v.f/100,F=newField('spread',7);for(let i=0;i<Math.round(N*f);i++)F.dug.add(i);F.found=[...F.dug].filter(i=>F.bombs.has(i)).length;F.reveal=true;drawGrid(ctx,F);
     // houses fade in on the searched part
     const rows=Math.floor(GR*f);for(let r=0;r<rows;r+=4)for(let c=1;c<GC;c+=5){const x=GX+c*CS,y=GY+r*CS+CS*2;ctx.fillStyle='#e8dcc6';ctx.fillRect(x,y,60,40);ctx.fillStyle='#7d4b3a';ctx.beginPath();ctx.moveTo(x-6,y+2);ctx.lineTo(x+30,y-20);ctx.lineTo(x+66,y+2);ctx.closePath();ctx.fill();}
     Who.panel(ctx,'Lowry: who did what',[['🏛️','Army Corps of Engineers'],['📉','tried sampling + estimate'],['⚖️','Colorado sued (1990s)'],['🤝','settled in 1998'],['💣','3,000+ found by 2004'],['🏘️','search where people live']],['Sources: EPA comments; CDPHE;','news reports (Westword, CPEO).']);}},

  {rail:'Tell it',title:'Now you tell the story',tell:true}
  ]});
})();
