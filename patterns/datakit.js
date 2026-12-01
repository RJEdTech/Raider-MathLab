/* Raider MathLab · Patterns in data (Dec 1, 2026; visual pass v2). Shared helpers for the data story pages that run
   on the patterns kit (kit.js): small stats, chart frames, animated bar charts, tap-to-predict picture cards, callout
   notes that say what to notice, people, and the "Who is doing this" timeline. Load after kit.js. */
(function(){
'use strict';
const P=PS.P,T=PS.text,{clamp,lerp}=PS.u;
const DK={};window.DK=DK;
DK.mean=a=>a.reduce((s,x)=>s+x,0)/(a.length||1);
DK.corr=function(a,b){const ma=DK.mean(a),mb=DK.mean(b);let sab=0,saa=0,sbb=0;for(let i=0;i<a.length;i++){const x=a[i]-ma,y=b[i]-mb;sab+=x*y;saa+=x*x;sbb+=y*y;}return saa&&sbb?sab/Math.sqrt(saa*sbb):0;};
DK.gauss=R=>{R=R||Math.random;let u=0,v=0;while(!u)u=R();while(!v)v=R();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v);};
DK.r2=x=>(x<0?'−':'')+Math.abs(x).toFixed(2);
DK.pct=x=>Math.round(x*100)+'%';
const rgb=col=>{col=String(col).trim();let m=/^#?([0-9a-f]{6})$/i.exec(col);if(m){const n=parseInt(m[1],16);return[n>>16,(n>>8)&255,n&255];}m=/rgba?\(([^)]+)\)/.exec(col);if(m){const a=m[1].split(',').map(Number);return a.slice(0,3);}return[124,77,204];};
DK.light=(col,f)=>{const a=rgb(col);return `rgb(${a.map(v=>Math.round(v+(255-v)*f)).join(',')})`;};
DK.dark=(col,f)=>{const a=rgb(col);return `rgb(${a.map(v=>Math.round(v*(1-f))).join(',')})`;};
const easeOut=x=>1-Math.pow(1-clamp(x,0,1),3);
/* grow(c,key): 0→1 over ms the first time a key is drawn on the main canvas; always 1 in story thumbnails */
const seen=new Map();
DK.grow=function(c,key,ms){if(!c||!c.canvas||c.canvas.id!=='cv'||!PS.now)return 1;const t=PS.now();if(!seen.has(key)){if(seen.size>400)seen.clear();seen.set(key,t);}return easeOut((t-seen.get(key))/((ms||700)/1000));};
DK.pulse=(t,sp)=>.5+.5*Math.sin((t||0)*(sp||4));
DK.frame=(c,x,y,w,h,fill)=>{c.save();c.shadowColor=P.dark?'rgba(0,0,0,.45)':'rgba(20,30,50,.10)';c.shadowBlur=14;c.shadowOffsetY=3;PS.rr(c,x,y,w,h,14);c.fillStyle=fill||P.card;c.fill();c.restore();PS.rr(c,x,y,w,h,14);c.lineWidth=1.2;c.strokeStyle=P.line;c.stroke();};
DK.bg=(c,top,bot)=>{const g=c.createLinearGradient(0,0,0,675);g.addColorStop(0,top);g.addColorStop(1,bot);c.fillStyle=g;c.fillRect(0,0,1200,675);};
DK.title=(c,s,x,y,o)=>{o=o||{};T(c,s,x,y,{s:o.s||22,w:800,c:o.c||P.fg,a:o.a});if(o.sub)T(c,o.sub,x,y+28,{s:o.ss||16,c:P.muted,a:o.a});};
/* a bar with a lighter top, rounded top corners and a soft shadow */
DK.bar=function(c,x,y,w,h,col){if(h<=0.5)return;c.save();c.shadowColor='rgba(0,0,0,.14)';c.shadowBlur=6;c.shadowOffsetY=2;const r=Math.min(8,w/2,h);
  c.beginPath();c.moveTo(x,y+h);c.lineTo(x,y+r);c.arcTo(x,y,x+r,y,r);c.lineTo(x+w-r,y);c.arcTo(x+w,y,x+w,y+r,r);c.lineTo(x+w,y+h);c.closePath();
  const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,DK.light(col,.18));g.addColorStop(1,col);c.fillStyle=g;c.fill();c.restore();};
/* vertical bars: vals [{v,label,col,top}]; values over (big), labels under; bars grow in when they first appear */
DK.bars=function(c,x,y,w,h,vals,o){o=o||{};const n=vals.length,gap=o.gap==null?14:o.gap,bw=Math.min(o.maxw||220,(w-gap*(n+1))/n),mx=o.max||Math.max(1e-9,...vals.map(q=>q.v));
  const tot=n*bw+(n+1)*gap,x0=x+(w-tot)/2;
  c.strokeStyle=P.axis;c.lineWidth=2;c.beginPath();c.moveTo(x,y+h);c.lineTo(x+w,y+h);c.stroke();
  vals.forEach((q,i)=>{const bx=x0+gap+i*(bw+gap),g=DK.grow(c,'b|'+x+'|'+y+'|'+i+'|'+(q.label||'')+'|'+q.v.toFixed(3)),bh=clamp(q.v/mx,0,1)*h*g;DK.bar(c,bx,y+h-bh,bw,bh,q.col||P.violet);
    if(q.top!==false&&g>.6){c.globalAlpha=clamp((g-.6)/.4,0,1);T(c,q.top||String(q.v),bx+bw/2,y+h-bh-10,{s:o.vs||22,w:800,a:'center',c:q.tc||P.fg});c.globalAlpha=1;}
    if(q.label)PS.wrap(c,q.label,bx+bw/2,y+h+24,bw+gap-6,{s:o.ls||15,a:'center',c:P.muted,lh:1.15,w:600});});};
/* a striped block (the luck part of a bar) */
DK.stripes=function(c,x,y,w,h,col,bg){if(h<=0.5||w<=0.5)return;c.save();PS.rr(c,x,y,w,h,Math.min(5,w/2,h/2));c.clip();c.fillStyle=bg||DK.light(col,.7);c.fillRect(x,y,w,h);c.strokeStyle=col;c.lineWidth=Math.max(2,w/9);const st=Math.max(8,w/3);for(let k=-Math.ceil(h/st)-2;k<Math.ceil(w/st)+2;k++){c.beginPath();c.moveTo(x+k*st,y+h);c.lineTo(x+k*st+h,y);c.stroke();}c.restore();PS.rr(c,x,y,w,h,Math.min(5,w/2,h/2));c.lineWidth=1.5;c.strokeStyle=col;c.stroke();};
/* a sticky note that says what to notice, with an optional pointer line to the thing */
DK.small=()=>PS.K()>1.3;
DK.note=function(c,s,x,y,w,o){o=o||{};const k=PS.K(),lines=Math.max(1,Math.ceil(s.length*(o.s||17)*k*.53/(w-30))),h=Math.max(o.h||0,22+lines*(o.s||17)*k*1.25);
  const fill=o.fill||(P.dark?'#3a3520':'#fff3c4'),ink=o.c||(P.dark?'#f6e7b4':'#4d3600'),edge=o.edge||'#e0a91b';
  if(o.to){c.strokeStyle=edge;c.lineWidth=3;c.setLineDash([2,6]);c.lineCap='round';c.beginPath();c.moveTo(clamp(o.to[0],x+12,x+w-12),o.to[1]<y?y:y+h);c.lineTo(o.to[0],o.to[1]);c.stroke();c.setLineDash([]);c.lineCap='butt';PS.dot(c,o.to[0],o.to[1],6,edge);}
  c.save();c.shadowColor='rgba(0,0,0,.15)';c.shadowBlur=8;c.shadowOffsetY=2;PS.rr(c,x,y,w,h,10);c.fillStyle=fill;c.fill();c.restore();c.fillStyle=edge;PS.rr(c,x,y,7,h,3);c.fill();
  PS.wrap(c,s,x+20,y+(o.s||17)+9,w-30,{s:o.s||17,w:700,c:ink,lh:1.25});return h;};
/* a numbered step badge */
DK.badge=(c,n,x,y,col)=>{PS.dot(c,x,y,15,col||P.rj);T(c,String(n),x,y+6,{s:16,w:800,a:'center',c:'#fff'});};
/* tap-to-predict picture cards: list [{v,x,y,w,h,l,draw(c,x,y,w,h)}] */
DK.cards=function(c,list,picked,t){list.forEach((cd,k)=>{const on=picked===cd.v;c.save();c.shadowColor='rgba(0,0,0,.14)';c.shadowBlur=on?16:8;c.shadowOffsetY=3;
    PS.rr(c,cd.x,cd.y,cd.w,cd.h,16);c.fillStyle=on?(P.dark?'#3a3520':'#fff4d0'):P.card;c.fill();c.restore();PS.rr(c,cd.x,cd.y,cd.w,cd.h,16);c.lineWidth=on?4:1.5;c.strokeStyle=on?P.rj:P.line;c.stroke();
    if(cd.draw)cd.draw(c,cd.x,cd.y,cd.w,cd.h);T(c,cd.l,cd.x+cd.w/2,cd.y+cd.h-18,{s:18,w:800,a:'center'});
    if(picked==null)DK.badge(c,String.fromCharCode(65+k),cd.x+22,cd.y+22,P.muted);});
  if(picked==null){c.globalAlpha=.55+.45*DK.pulse(t,3);const last=list[list.length-1];T(c,'👆 tap a picture',(list[0].x+last.x+last.w)/2,last.y+last.h+34,{s:18,w:700,a:'center',c:P.rjInk});c.globalAlpha=1;}};
DK.hit=(list,p)=>{const cd=list.find(cd=>p.x>=cd.x&&p.x<=cd.x+cd.w&&p.y>=cd.y&&p.y<=cd.y+cd.h);return cd?cd.v:null;};
/* the "Who is doing this" timeline, right side of the picture. rows: [icon, 'YEAR: text'] or [icon, year, text].
   A row starting "Hard part:" becomes a highlighted box at the bottom. */
DK.timeline=function(c,title,rows,src,o){o=o||{};const x=o.x||880,w=o.w||300;DK.frame(c,x,20,w,635);T(c,title,x+18,58,{s:20,w:800,c:P.rjInk});
  let hard=null;const R=[];rows.forEach(r=>{let ic=r[0],yr='',tx=r[1];if(r.length>2){yr=r[1];tx=r[2];}else{const m=/^((?:\d{4}s?|\d{4}–\d{2,4}|Later|Today|Now)):?\s+(.*)$/.exec(tx);if(m){yr=m[1];tx=m[2];}}
    if(/^Hard part:/i.test(tx))hard=tx.replace(/^Hard part:\s*/i,'');else R.push([ic,yr,tx]);});
  const bottom=hard?520:600,gap=Math.min(76,(bottom-92)/Math.max(1,R.length));
  c.strokeStyle=P.line;c.lineWidth=3;c.beginPath();c.moveTo(x+34,96);c.lineTo(x+34,92+gap*(R.length-1)+4);c.stroke();
  const sm=DK.small();R.forEach(([ic,yr,tx],k)=>{const y=96+k*gap;PS.dot(c,x+34,y,17,P.card2,P.line,2);T(c,ic,x+34,y+7,{s:18,a:'center'});
    if(sm){if(yr)T(c,yr,x+62,y+7,{s:17,w:800,c:P.rjInk});return;}
    if(yr){T(c,yr,x+62,y-3,{s:15,w:800,c:P.rjInk});PS.wrap(c,tx,x+62,y+17,w-74,{s:14,w:600,lh:1.18});}else PS.wrap(c,tx,x+62,y+5,w-74,{s:14,w:600,lh:1.18});});
  if(DK.small()){T(c,'details below the picture',x+w/2,620,{s:13,a:'center',c:P.muted});return;}
  if(hard){PS.rr(c,x+14,536,w-28,src&&src.length>1?78:88,10);c.fillStyle=P.dark?'#3a3520':'#fff3c4';c.fill();T(c,'Hard part',x+28,560,{s:14,w:800,c:P.dark?'#f6e7b4':'#7a5300'});PS.wrap(c,hard,x+28,580,w-50,{s:14,w:600,lh:1.15,c:P.dark?'#f6e7b4':'#4d3600'});}
  (src||[]).forEach((s,k)=>T(c,s,x+18,645-((src.length-1-k)*15),{s:11,c:P.muted}));};
/* a headline card */
DK.head=(c,s,x,y,w,o)=>{o=o||{};const h=o.h||56;c.save();c.shadowColor='rgba(0,0,0,.12)';c.shadowBlur=8;c.shadowOffsetY=2;PS.rr(c,x,y,w,h,12);c.fillStyle=o.fill||(P.dark?'#3a3520':'#fff4d0');c.fill();c.restore();T(c,s,x+w/2,y+h/2+8,{s:o.s||21,w:800,a:'center',c:o.c||(P.dark?'#f3e3b0':'#5a3d00')});};
/* a person token: head and shoulders, with a shirt color; skin tones vary by index */
const SKIN=['#f1c9a5','#d9a47a','#b5784f','#8a5a3b','#e8b48c','#6e4630'];
DK.person=(c,x,y,s,col,ring,k)=>{const sk=k==null?null:SKIN[Math.abs(k)%SKIN.length];
  c.fillStyle=col;PS.rr(c,x-s*.58,y-s*.1,s*1.16,s*.95,s*.42);c.fill();c.fillStyle=sk||col;c.beginPath();c.arc(x,y-s*.55,s*.42,0,Math.PI*2);c.fill();
  if(sk){c.fillStyle='rgba(0,0,0,.18)';c.beginPath();c.arc(x,y-s*.55,s*.42,Math.PI*1.05,Math.PI*1.95);c.fill();}
  if(ring){c.lineWidth=3;c.strokeStyle=ring;c.beginPath();c.arc(x,y-s*.1,s*1.2,0,Math.PI*2);c.stroke();}};
DK.page=(id,title)=>`<p>Part of <a href="index.html">Patterns</a>: story pages with the same arc (notice it, build it, find the rule, test it, think again, who is doing this, tell the story). It supplements your lesson; it does not replace it.</p>`;
})();
