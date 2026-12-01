/* Raider MathLab · Patterns in data (Dec 1, 2026). Shared helpers for the data story pages that run on the
   patterns kit (kit.js): small stats, chart frames, bar charts, tap-to-predict picture cards and the
   "Who is doing this" icon timeline. Load after kit.js. */
(function(){
'use strict';
const P=PS.P,T=PS.text,{clamp,lerp}=PS.u;
const DK={};window.DK=DK;
DK.mean=a=>a.reduce((s,x)=>s+x,0)/(a.length||1);
DK.corr=function(a,b){const ma=DK.mean(a),mb=DK.mean(b);let sab=0,saa=0,sbb=0;for(let i=0;i<a.length;i++){const x=a[i]-ma,y=b[i]-mb;sab+=x*y;saa+=x*x;sbb+=y*y;}return saa&&sbb?sab/Math.sqrt(saa*sbb):0;};
DK.gauss=R=>{R=R||Math.random;let u=0,v=0;while(!u)u=R();while(!v)v=R();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v);};
DK.r2=x=>(x<0?'−':'')+Math.abs(x).toFixed(2);
DK.pct=x=>Math.round(x*100)+'%';
DK.frame=(c,x,y,w,h,fill)=>PS.card(c,x,y,w,h,{fill:fill||P.card,r:10});
/* vertical bars: vals [{v,label,col}], max; labels under, values over */
DK.bars=function(c,x,y,w,h,vals,o){o=o||{};const n=vals.length,gap=o.gap==null?14:o.gap,bw=(w-gap*(n+1))/n,mx=o.max||Math.max(1e-9,...vals.map(q=>q.v));
  c.strokeStyle=P.axis;c.lineWidth=1.5;c.beginPath();c.moveTo(x,y+h);c.lineTo(x+w,y+h);c.stroke();
  vals.forEach((q,i)=>{const bx=x+gap+i*(bw+gap),bh=clamp(q.v/mx,0,1)*h;PS.rr(c,bx,y+h-bh,bw,bh,4);c.fillStyle=q.col||P.violet;c.fill();
    if(q.top!==false)T(c,q.top||String(q.v),bx+bw/2,y+h-bh-8,{s:o.vs||15,w:700,a:'center',c:q.tc||P.fg});
    if(q.label)PS.wrap(c,q.label,bx+bw/2,y+h+20,bw+gap-4,{s:o.ls||13,a:'center',c:P.muted,lh:1.15});});};
/* tap-to-predict picture cards: list [{v,x,y,w,h,l,draw(c,x,y,w,h)}] */
DK.cards=function(c,list,picked,t){list.forEach(cd=>{PS.card(c,cd.x,cd.y,cd.w,cd.h,{fill:picked===cd.v?(P.dark?'#3a3520':'#fff4d0'):P.card,stroke:picked===cd.v?P.rj:P.line,lw:picked===cd.v?3:1.5});
    if(cd.draw)cd.draw(c,cd.x,cd.y,cd.w,cd.h);T(c,cd.l,cd.x+cd.w/2,cd.y+cd.h-16,{s:16,w:700,a:'center'});});
  if(picked==null&&Math.sin((t||0)*4)>-.2){const last=list[list.length-1];T(c,'tap a picture',(list[0].x+last.x+last.w)/2,last.y+last.h+28,{s:15,a:'center',c:P.muted});}};
DK.hit=(list,p)=>{const cd=list.find(cd=>p.x>=cd.x&&p.x<=cd.x+cd.w&&p.y>=cd.y&&p.y<=cd.y+cd.h);return cd?cd.v:null;};
/* the "Who is doing this" icon timeline, right side of the picture */
DK.timeline=function(c,title,rows,src,o){o=o||{};const x=o.x||880,w=o.w||300;PS.card(c,x,20,w,635);T(c,title,x+18,56,{s:18,w:700});
  const gap=o.gap||Math.min(62,470/Math.max(1,rows.length));
  rows.forEach(([i,s],k)=>{const y=100+k*gap;T(c,i,x+34,y,{s:22,a:'center'});PS.wrap(c,s,x+60,y-4,w-74,{s:14,w:600,lh:1.2});});
  (src||[]).forEach((s,k)=>T(c,s,x+18,640-((src.length-1-k)*17),{s:11,c:P.muted}));};
/* a headline card */
DK.head=(c,s,x,y,w,o)=>{o=o||{};PS.card(c,x,y,w,o.h||52,{fill:o.fill||(P.dark?'#3a3520':'#fff4d0')});T(c,s,x+w/2,y+(o.h||52)/2+7,{s:o.s||19,w:800,a:'center',c:o.c||(P.dark?'#f3e3b0':'#5a3d00')});};
/* a small person token seen from the side-ish: head and shoulders */
DK.person=(c,x,y,s,col,ring)=>{c.fillStyle=col;c.beginPath();c.arc(x,y-s*.55,s*.42,0,Math.PI*2);c.fill();PS.rr(c,x-s*.55,y-s*.1,s*1.1,s*.9,s*.35);c.fill();if(ring){c.lineWidth=2.5;c.strokeStyle=ring;c.beginPath();c.arc(x,y,s*1.15,0,Math.PI*2);c.stroke();}};
DK.page=(id,title)=>`<p>Part of <a href="index.html">Patterns</a>: story pages with the same arc (notice it, build it, find the rule, test it, think again, who is doing this, tell the story). It supplements your lesson; it does not replace it.</p>`;
})();
