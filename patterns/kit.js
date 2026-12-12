/* Raider MathLab · Patterns in nature (Nov 29, 2026). The shared kit for the seven pattern story pages.
   Each page calls PS.run(cfg) with its own chapters, steps (beats), picture and story. The kit builds the page,
   runs one canvas picture (1200 by 675 logical px) that redraws every frame, and wires in the same supports every
   MathLab story page has: read aloud, easier reading, "This confused me" (story-help.js), Test yourself
   (test-yourself.js), Copy for Canvas, and the anonymous GoatCounter count.

   The arc of every page: notice a pattern in nature, build it with your own hands, find the rule, test it on a new
   case, think again (where the pattern breaks or gets oversold), who is using it now, and tell the story. */
(function(){
'use strict';
const PS={};window.PS=PS;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),lerp=(a,b,t)=>a+(b-a)*t;
const easeIO=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,easeOut=t=>1-Math.pow(1-t,3);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function rnd(seed){let s=seed>>>0||1;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
PS.u={clamp,lerp,easeIO,easeOut,esc,rnd};
const W=1200,H=675;PS.W=W;PS.H=H;
const RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);PS.RM=RM;
let C=null,S=null,cv,cx,stage,panel,storyEl,dpr=1,sx=1,K=1,GEN=0,beatT=0,lastTs=0,now=0;const anims=[];
const P={};PS.P=P;
function palette(){const cs=getComputedStyle(document.documentElement),g=n=>cs.getPropertyValue('--'+n).trim();
  ['paper','fg','muted','line','grid','axis','rj','good','blue','orange','magenta','violet','ghost','card','card2','bg'].forEach(k=>P[k]=g(k));P.rjInk=g('rj-ink');
  const m=/^#?([0-9a-f]{6})$/i.exec(P.paper.replace('#',''));P.dark=m?(parseInt(m[1].slice(0,2),16)<100):false;}
PS.palette=palette;

/* ---------- drawing helpers (logical px; text grows with K on small screens) ---------- */
PS.K=()=>K;
PS.font=(s,w,math)=>`${w||500} ${Math.round(s*K*10)/10}px ${math?'"Cambria Math","STIX Two Math",Cambria,Georgia,serif':'"Segoe UI",system-ui,-apple-system,Roboto,Arial,sans-serif'}`;
PS.text=function(c,s,x,y,o){o=o||{};const sz=o.fixed?o.s||15:(o.s||15)*K;c.font=`${o.it?'italic ':''}${o.w||500} ${sz}px ${o.math?'"Cambria Math","STIX Two Math",Cambria,Georgia,serif':'"Segoe UI",system-ui,-apple-system,Roboto,Arial,sans-serif'}`;
  c.textAlign=o.a||'left';c.textBaseline=o.bl||'alphabetic';
  if(o.halo){c.lineWidth=o.halo===true?5:o.halo;c.strokeStyle=o.hc||P.paper;c.lineJoin='round';c.strokeText(s,x,y);}
  c.fillStyle=o.c||P.fg;c.fillText(s,x,y);return c.measureText(s).width;};
PS.measure=(c,s,o)=>{o=o||{};c.font=`${o.w||500} ${(o.s||15)*(o.fixed?1:K)}px "Segoe UI",system-ui,sans-serif`;return c.measureText(s).width;};
/* wrapped text: returns the y after the last line */
PS.wrap=function(c,s,x,y,maxW,o){o=o||{};const lh=(o.lh||1.35)*(o.s||15)*(o.fixed?1:K);const words=String(s).split(' ');let line='';
  for(const w of words){const t=line?line+' '+w:w;if(PS.measure(c,t,o)>maxW&&line){PS.text(c,line,x,y,o);y+=lh;line=w;}else line=t;}
  if(line){PS.text(c,line,x,y,o);y+=lh;}return y;};
PS.rr=function(c,x,y,w,h,r){r=Math.min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();};
PS.card=function(c,x,y,w,h,o){o=o||{};PS.rr(c,x,y,w,h,o.r==null?12:o.r);c.fillStyle=o.fill||P.card;c.fill();c.lineWidth=o.lw||1.5;c.strokeStyle=o.stroke||P.line;c.stroke();};
PS.arrow=function(c,x0,y0,x1,y1,o){o=o||{};c.strokeStyle=c.fillStyle=o.c||P.fg;c.lineWidth=o.lw||2.5;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();
  const a=Math.atan2(y1-y0,x1-x0),h=o.h||12;c.beginPath();c.moveTo(x1,y1);c.lineTo(x1-h*Math.cos(a-.42),y1-h*Math.sin(a-.42));c.lineTo(x1-h*Math.cos(a+.42),y1-h*Math.sin(a+.42));c.closePath();c.fill();};
PS.dot=(c,x,y,r,fill,stroke,lw)=>{c.beginPath();c.arc(x,y,r,0,Math.PI*2);if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.lineWidth=lw||2;c.strokeStyle=stroke;c.stroke();}};
PS.line=(c,pts,stroke,lw,dash)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.strokeStyle=stroke||P.fg;c.lineWidth=lw||2;c.setLineDash(dash||[]);c.stroke();c.setLineDash([]);};
/* a button drawn on the picture, for things you tap on the canvas */
PS.pill=function(c,cxp,cyp,s,o){o=o||{};const fs=o.s||15;c.font=`${o.w||700} ${fs*K}px "Segoe UI",system-ui,sans-serif`;const w=c.measureText(s).width+fs*K*1.3,h=fs*K*1.9;
  PS.rr(c,cxp-w/2,cyp-h/2,w,h,h/2);c.fillStyle=o.fill||P.card;c.fill();c.lineWidth=2;c.strokeStyle=o.stroke||P.line;c.stroke();PS.text(c,s,cxp,cyp+fs*K*.36,{s:fs,w:o.w||700,a:'center',c:o.c||P.fg});return {x:cxp-w/2,y:cyp-h/2,w,h};};
PS.hit=(b,p)=>b&&p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h;
function hex2rgb(h){h=h.replace('#','');if(h.length===3)h=h.split('').map(x=>x+x).join('');const n=parseInt(h,16);return[(n>>16)&255,(n>>8)&255,n&255];}
PS.shade=(hex,f,a)=>{const[r,g,b]=hex2rgb(hex);const m=v=>Math.round(f>=1?v+(255-v)*(f-1):v*f);return a==null?`rgb(${m(r)},${m(g)},${m(b)})`:`rgba(${m(r)},${m(g)},${m(b)},${a})`;};
PS.mix=(h1,h2,t)=>{const a=hex2rgb(h1),b=hex2rgb(h2);return '#'+a.map((v,i)=>Math.round(lerp(v,b[i],t)).toString(16).padStart(2,'0')).join('');};

/* ---------- a small 3-D view (no libraries): turn it by dragging ---------- */
PS.cam=o=>Object.assign({yaw:-.62,pitch:.42,scale:40,cx:600,cy:380,persp:0},o||{});
PS.proj=function(cam,p){const cy=Math.cos(cam.yaw),sy=Math.sin(cam.yaw),cp=Math.cos(cam.pitch),sp=Math.sin(cam.pitch);
  const x1=p[0]*cy-p[2]*sy,z1=p[0]*sy+p[2]*cy,y2=p[1]*cp+z1*sp,z2=-p[1]*sp+z1*cp,f=cam.persp?cam.persp/(cam.persp+z2):1;
  return[cam.cx+x1*cam.scale*f,cam.cy-y2*cam.scale*f,z2];};
PS.rot=function(cam,v){const cy=Math.cos(cam.yaw),sy=Math.sin(cam.yaw),cp=Math.cos(cam.pitch),sp=Math.sin(cam.pitch);
  const x1=v[0]*cy-v[2]*sy,z1=v[0]*sy+v[2]*cy;return[x1,v[1]*cp+z1*sp,-v[1]*sp+z1*cp];};
const LIGHT=(()=>{const v=[-.45,.8,-.4],n=Math.hypot(...v);return v.map(x=>x/n);})();
const FACES=[[[1,0,0],[[1,0,0],[1,1,0],[1,1,1],[1,0,1]]],[[-1,0,0],[[0,0,0],[0,0,1],[0,1,1],[0,1,0]]],[[0,1,0],[[0,1,0],[0,1,1],[1,1,1],[1,1,0]]],
  [[0,-1,0],[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]],[[0,0,1],[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]],[[0,0,-1],[[0,0,0],[0,1,0],[1,1,0],[1,0,0]]]];
/* boxes: [{x,y,z,w,h,d,color,line,alpha,cull:Set-key fn}] drawn back to front with simple shading */
PS.boxes=function(c,cam,boxes,o){o=o||{};const faces=[];
  for(const b of boxes){for(const[n,q]of FACES){if(b.skip&&b.skip(n))continue;const rn=PS.rot(cam,n);if(rn[2]>=-1e-6)continue;
    const pts=q.map(v=>PS.proj(cam,[b.x+v[0]*b.w,b.y+v[1]*b.h,b.z+v[2]*b.d]));const z=(pts[0][2]+pts[1][2]+pts[2][2]+pts[3][2])/4;
    faces.push({pts,z,b,f:.62+.42*Math.max(0,n[0]*LIGHT[0]+n[1]*LIGHT[1]+n[2]*LIGHT[2])});}}
  faces.sort((a,b)=>b.z-a.z);
  for(const F of faces){c.beginPath();F.pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();
    c.globalAlpha=F.b.alpha==null?1:F.b.alpha;c.fillStyle=PS.shade(F.b.color,F.f);c.fill();
    if(F.b.line!==false){c.lineWidth=F.b.lw||1;c.strokeStyle=F.b.line||'rgba(0,0,0,.35)';c.stroke();}c.globalAlpha=1;}
  return faces.length;};
/* unit cubes on a grid, hiding faces two cubes share */
PS.voxels=function(c,cam,cells,o){o=o||{};const key=(i,j,k)=>i+','+j+','+k,set=new Set(cells.map(q=>key(q[0],q[1],q[2])));const s=o.size||1,g=o.gap||0;
  return PS.boxes(c,cam,cells.map(q=>({x:q[0]*s+g/2,y:q[1]*s+g/2,z:q[2]*s+g/2,w:s-g,h:s-g,d:s-g,color:q[3]||o.color||'#c8945c',line:o.line,lw:o.lw,alpha:q[4],
    skip:g?null:n=>set.has(key(q[0]+n[0],q[1]+n[1],q[2]+n[2]))})));};

/* ---------- animation (runs inside the picture's frame loop; Back/Next cancels it) ---------- */
PS.anim=function(ms,fn,ease){const g=GEN;ease=ease||easeIO;if(RM)ms=Math.min(ms,250);
  return new Promise(res=>{anims.push({t0:now,ms:ms/1000,fn,ease,g,res});});};
PS.wait=ms=>PS.anim(ms,()=>{});
PS.gen=()=>GEN;PS.now=()=>now;

/* ---------- panel helpers ---------- */
PS.slider=(id,label,min,max,step,val,shown)=>`<label class="rngw" for="${id}"><span class="rl"><span>${label}</span><b id="${id}V">${shown==null?val:shown}</b></span><input class="rng" type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}"></label>`;
PS.picks=(act,opts,cur,seen)=>opts.map(([v,l])=>`<button type="button" class="btn pick ${String(cur)===String(v)?'on':''}" data-act="${act}" data-v="${esc(v)}" aria-pressed="${String(cur)===String(v)}">${l}${seen&&seen[v]?'<span class="ck" aria-label="seen">✓</span>':''}</button>`).join('');
PS.miss=(items)=>{const now=items.findIndex(m=>!m[1]);return `<ul class="miss">${items.map(([t,d],i)=>`<li class="${d?'done':i===now?'now':''}"><span class="bx">${d?'✓':''}</span><span>${t}</span></li>`).join('')}</ul>`;};
PS.ask=(form,label,id,btn,w)=>`<form class="ans" data-form="${form}"><label for="${id}" class="muted">${label}</label><input id="${id}" inputmode="decimal" autocomplete="off" style="width:${w||96}px"><button class="btn primary" type="submit">${btn||'Check'}</button><p class="fb" id="${id}Fb" aria-live="polite"></p></form>`;
PS.fb=(id,s,ok)=>{const n=document.getElementById(id+'Fb');if(n){n.className='fb '+(ok?'ok':'no');n.innerHTML=s;}};
PS.near=(v,x,tol)=>isFinite(v)&&Math.abs(v-x)<=(tol==null?1e-9:tol);

/* ---------- the page ---------- */
const $=id=>document.getElementById(id);
function shell(){
  document.body.innerHTML=`<header class="mast"><div class="mast-in"><a href="index.html"><img class="rjmark" alt="RJ" src="rj-mark.png"><div><h1>Raider MathLab</h1><p class="tag">${C.tag||'Patterns in nature · story version'}</p></div></a><a class="up" href="../index.html">All MathLab tools</a></div></header>
<main class="wrap">
  <div class="head"><div><p class="eyebrow">${C.eyebrow}</p><h2>${C.title}</h2></div><ol class="chs" id="chs" aria-label="Chapters"></ol></div>
  <div class="lay" id="lay">
    <div class="stage" id="stage"><canvas id="cv" role="img" aria-label="${esc(C.pic)}"></canvas></div>
    <aside class="side"><div class="sh-bar" id="shbar"></div><div class="panel" id="panel" aria-live="polite"></div><div class="sh-help" id="shhelp" role="region" aria-label="Help with this step" hidden></div></aside>
  </div>
  <p class="turn">Built for a laptop or a projector. On a phone, turn it sideways for a bigger picture.</p>
  <section class="story" id="story" hidden></section>
  <section id="ty" aria-label="Test yourself"></section>
  <details class="teach"><summary>For teachers: what this page is</summary>${C.teach||''}
    <h4>Ways to use it</h4><ul><li><b>Projected:</b> the chapter buttons jump anywhere. The "In class" lines are short prompts for the room.</li><li><b>On laptops:</b> about ${C.minutes||12} minutes, alone or in pairs. Nothing moves until the student does it.</li><li><b>Homework or catching up:</b> students paste their story and their Test yourself results into a Canvas text entry.</li></ul>
    ${C.partOf||'<p>Part of <a href="index.html">Patterns in nature</a>: seven pages with the same arc (notice it, build it, find the rule, test it, think again, who is doing this, tell the story). It supplements your lesson; it does not replace it.</p>'}</details>
  <p class="foot">RJ Ed Tech · Raider MathLab · &copy; 2026 Jason Beyer, RJ Ed Tech · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></p>
</main>`;
  cv=$('cv');cx=cv.getContext('2d');stage=$('stage');panel=$('panel');storyEl=$('story');}
function chapters(){const cur=C.beats[S.beat].ch,rc=C.beats[S.reached].ch;
  $('chs').innerHTML=C.chapters.map((c,i)=>`<li><button type="button" data-ch="${i}" class="${i===cur?'on':i<=rc?'done':''}" ${i===cur?'aria-current="step"':''}><span class="n">${i+1}</span><span class="l">${c}</span></button></li>`).join('');}
const bid=()=>C.beats[S.beat].id;PS.bid=bid;
function ui(){const b=S.beat,ch=C.beats[b].ch,r=C.ui(S,bid())||{};const last=b===C.beats.length-1;
  panel.innerHTML=`<p class="kicker">Chapter ${ch+1} of ${C.chapters.length} · ${C.chapters[ch]}</p><p class="cap">${r.cap||''}</p><div class="sub">${r.sub||''}</div>${r.ctl?`<div class="ctl">${r.ctl}</div>`:''}${r.room?`<p class="room">${r.room}</p>`:''}
  <div class="nav"><button class="btn" data-act="back" ${b===0?'disabled':''}>Back</button>${!last?`<button class="btn ${r.ok?'primary':''}" data-act="next" ${r.ok?'':'disabled'}>${r.next||'Next'}</button>`:`<button class="btn" data-act="restart">Start over</button>`}</div>`;
  if(C.afterUi)C.afterUi(S,bid());}
PS.ui=()=>ui();
function go(i){i=clamp(i,0,C.beats.length-1);GEN++;anims.length=0;const from=S.beat;S.beat=i;S.reached=Math.max(S.reached,i);beatT=0;
  if(C.enter)C.enter(S,bid(),from);
  storyEl.hidden=bid()!=='story';if(bid()==='story')buildStory();
  chapters();ui();if(window.StoryHelp)StoryHelp.step();
  if(bid()==='story'&&from!==i)setTimeout(()=>{try{storyEl.scrollIntoView({behavior:RM?'auto':'smooth',block:'nearest'});}catch(e){}},300);}
PS.go=i=>go(i);PS.goId=id=>go(C.beats.findIndex(b=>b.id===id));
PS.beatT=()=>beatT;

/* ---------- tell the story ---------- */
PS.sel=(id,opts)=>`<select id="${id}" aria-label="choose"><option value="">choose…</option>${opts.map(o=>`<option${S.ST[id]===o?' selected':''}>${esc(o)}</option>`).join('')}</select>`;
PS.txt=(id,ph)=>`<input type="text" id="${id}" placeholder="${esc(ph)}" value="${esc(S.ST[id]||'')}" aria-label="${esc(ph)}">`;
PS.num=(id)=>`<input class="n" id="${id}" inputmode="decimal" value="${esc(S.ST[id]||'')}" aria-label="number">`;
PS.gv=id=>(S.ST[id]||'').trim()||'____';
function buildStory(){const St=C.story;if(St.prefill)St.prefill(S);
  storyEl.innerHTML=`<h3>${St.title||'The story of the math'}</h3><p class="lead">${St.lead||'Four frames. Fill each gap, then read it out loud. If it sounds like a story, you understand the math.'}</p>
  <div class="frames">${St.frames.map((f,i)=>`<div class="frame"><canvas width="480" height="270" data-mini="${i}" aria-hidden="true"></canvas><p class="no">${i+1} · ${f.name}</p><p>${f.html(S)}</p></div>`).join('')}</div>
  ${St.last?`<p class="last">${St.last(S)}</p>`:''}
  <div class="srow"><button class="btn primary" id="copyBtn" type="button">Copy my story for Canvas</button><span id="copyMsg" class="muted" aria-live="polite"></span></div>
  <textarea id="copyOut" hidden readonly aria-label="Your story, ready to copy"></textarea>`;
  storyEl.querySelectorAll('canvas[data-mini]').forEach(m=>{const c=m.getContext('2d');c.scale(.4,.4);c.fillStyle=P.paper;c.fillRect(0,0,W,H);const k=K;K=1;try{St.frames[+m.dataset.mini].draw(c,S,P);}catch(e){}K=k;});
  storyEl.oninput=storyEl.onchange=e=>{const t=e.target;if(t.id&&t.id.startsWith('s_')){S.ST[t.id]=t.value;checkStory();}};
  $('copyBtn').onclick=()=>{const text=[C.title+': the story of the math'].concat(St.text(S,PS.gv)).join('\n'),out=$('copyOut'),msg=$('copyMsg');out.value=text;
    const fail=()=>{out.hidden=false;out.focus();out.select();msg.textContent='Select the text below and copy it.';};
    try{if(window.StoryHelp&&StoryHelp.copied)StoryHelp.copied();}catch(e){}
    try{navigator.clipboard.writeText(text).then(()=>{msg.textContent='Copied. Paste it into Canvas.';},fail);}catch(_){fail();}};
  checkStory();}
function checkStory(){const R=C.story.right||{};for(const id in R){const n=$(id);if(n)n.classList.toggle('okk',!!S.ST[id]&&R[id](String(S.ST[id]).trim()));}}

/* ---------- fit to the screen ---------- */
function fit(){const two=window.innerWidth>1020,lay=$('lay');let w=lay.clientWidth-(two?354:0);
  if(two&&window.innerHeight<1500){const top=stage.getBoundingClientRect().top+window.scrollY,avail=window.innerHeight-Math.min(top,260)-14;w=Math.min(w,Math.max(560,avail*16/9));}
  stage.style.maxWidth=two?w+'px':'';lay.style.gridTemplateColumns=two?`${Math.floor(w)}px minmax(310px,1fr)`:'';
  const sw=stage.clientWidth||w;dpr=Math.min(2,window.devicePixelRatio||1);cv.width=Math.round(sw*dpr);cv.height=Math.round(sw*9/16*dpr);sx=cv.width/W;K=clamp(880/sw,1,1.7);}

/* ---------- pointer on the picture ---------- */
function pt(e){const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*W,y:(e.clientY-r.top)/r.height*H};}
function bindPointer(){let on=false;
  cv.addEventListener('pointerdown',e=>{if(e.button)return;const p=pt(e);if(C.down&&C.down(S,p,bid(),e)){on=true;try{cv.setPointerCapture(e.pointerId);}catch(_){}e.preventDefault();cv.classList.add('grabbing');}});
  cv.addEventListener('pointermove',e=>{const p=pt(e);if(on){if(C.move)C.move(S,p,bid(),e);return;}if(C.hover){const k=C.hover(S,p,bid());cv.className=k||'';}});
  const up=e=>{if(!on)return;on=false;cv.classList.remove('grabbing');if(C.up)C.up(S,pt(e),bid());};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);}
/* drag-to-turn helper for 3-D views */
PS.turner=function(cam){let p0=null,y0=0,q0=0;return{down(p){p0=p;y0=cam.yaw;q0=cam.pitch;return true;},move(p){if(!p0)return;cam.yaw=y0+(p.x-p0.x)*.008;cam.pitch=clamp(q0+(p.y-p0.y)*.006,-.2,1.35);cam.touched=true;},up(){p0=null;}};};

/* ---------- frame loop ---------- */
function frame(ts){requestAnimationFrame(frame);const t=ts/1000,dt=Math.min(.05,t-(lastTs||t));lastTs=t;if(document.hidden)return;now=t;beatT+=dt;
  for(let i=anims.length-1;i>=0;i--){const a=anims[i];if(a.g!==GEN){anims.splice(i,1);continue;}const k=clamp((now-a.t0)/a.ms,0,1);a.fn(a.ease(k));if(k>=1){anims.splice(i,1);a.res(true);}}
  if(C.tick)C.tick(S,bid(),dt);
  cx.setTransform(sx,0,0,sx,0,0);cx.clearRect(0,0,W,H);cx.fillStyle=P.paper;cx.fillRect(0,0,W,H);
  try{C.draw(cx,S,bid(),{t:beatT,dt,now,K,P});}catch(err){if(!frame.err){frame.err=1;console.error(err);}}}

PS.run=function(cfg){C=cfg;S=cfg.S;S.beat=0;S.reached=0;S.ST=S.ST||{};
  shell();palette();
  try{const mq=matchMedia('(prefers-color-scheme: dark)');(mq.addEventListener?mq.addEventListener('change',palette):mq.addListener(palette));}catch(e){}
  $('chs').addEventListener('click',e=>{const t=e.target.closest('button[data-ch]');if(!t)return;go(C.beats.findIndex(b=>b.ch===+t.dataset.ch));});
  panel.addEventListener('click',e=>{const t=e.target.closest('[data-act]');if(!t||t.disabled)return;const a=t.dataset.act,v=t.dataset.v;
    if(a==='next'){go(S.beat+1);return;}if(a==='back'){go(S.beat-1);return;}
    if(a==='restart'){if(C.reset)C.reset(S);S.ST={};S.reached=0;go(0);return;}
    if(C.act&&C.act(S,a,v,t,e)!==false)ui();});
  panel.addEventListener('input',e=>{if(C.input&&C.input(S,e.target))ui();});
  panel.addEventListener('submit',e=>{e.preventDefault();const f=e.target.dataset.form,num=id=>{const n=$(id);return n?parseFloat(String(n.value).replace(/,/g,'').trim()):NaN;};if(C.submit&&C.submit(S,f,num)!==false)ui();});
  document.addEventListener('keydown',e=>{if(e.target.closest('input,select,textarea,button,a'))return;
    if(e.key==='ArrowRight'){const n=panel.querySelector('[data-act=next]');if(n&&!n.disabled)go(S.beat+1);}else if(e.key==='ArrowLeft'&&S.beat>0)go(S.beat-1);});
  bindPointer();window.addEventListener('resize',fit);fit();
  if(window.StoryHelp)StoryHelp.init({id:cfg.id,title:cfg.short||cfg.title,beat:()=>S.beat,go,help:cfg.help||[]});
  go(0);requestAnimationFrame(frame);
  if(window.TestYourself&&cfg.test)TestYourself.mount({lab:'MathLab',id:cfg.id,title:'Raider MathLab · '+cfg.title,el:'#ty',scrollTo:'#stage',go:i=>go(i),questions:cfg.test});
  if(/github\.io$/.test(location.hostname)){window.goatcounter={path:function(p){try{var u=new URL(p,location.origin);var sd=u.searchParams.has('scrlybrkr');u.searchParams.delete('scrlybrkr');u.searchParams.delete('sd');var q=u.searchParams.toString();if(sd)q=q?q+'&sd':'sd';return u.pathname.replace(/index\.html$/,'')+(q?'?'+q:'');}catch(e){return p;}}};const s=document.createElement('script');s.async=true;s.src='//gc.zgo.at/count.js';s.setAttribute('data-goatcounter','https://rjedtech.goatcounter.com/count');document.head.appendChild(s);}
  window.__ps={S,go,ui,beats:C.beats,B:Object.fromEntries(C.beats.map((b,i)=>[b.id,i]))};};
})();
