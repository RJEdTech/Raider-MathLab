(function(){
'use strict';
const {clamp,txt,PAL,FONT,atLeast}=BioLab.h;
const rr=(ctx,x,y,w,h,r)=>BioLab.h.rr(ctx,x,y,Math.max(2,w),Math.max(2,h),Math.min(r,Math.max(1,w)/2,Math.max(1,h)/2));
/* Why does my photo look stretched? Dilations and scale factor (Geometry: Transformations and coordinate geometry).
   A photo W0 × H0 pixels is resized to a new width w. To keep its shape the height must be H0 × (w ÷ W0): one scale factor k for both directions.
   Pixel count scales by k². Deep dive: a dilation about a center C sends P to C + k(P − C). */
const SHAPES={a:[1200,800,'3 : 2'],b:[1200,900,'4 : 3'],c:[1920,1080,'16 : 9'],d:[1080,1080,'1 : 1']};
const pend=sim=>!!(BioLab.calcPending&&BioLab.calcPending(sim));
const stg=sim=>(sim.tour&&sim.tour.on)?(sim.tst||1):99;
function shown(sim){if(sim.tour&&sim.tour.on)return true;if(sim.p.reveal)return true;const S=sim.gutS;return !!(S&&S.g&&!pend(sim));}
const f0=v=>Math.round(v).toLocaleString('en-US'),fk=v=>String(Math.round(v*1000)/1000);
function M(sim){const p=sim.p,S=SHAPES[p.shape]||SHAPES.a,W0=S[0],H0=S[1],w=p.w,k=w/W0,h=H0*k;return {W0,H0,name:S[2],w,k,h,px0:W0*H0,px:w*h,pr:k*k};}
function ring(ctx,x,y,w,h){ctx.strokeStyle=PAL['s1'];ctx.lineWidth=3;rr(ctx,x,y,w,h,8);ctx.stroke();}
function photo(ctx,x,y,w,h){ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();ctx.fillStyle='#7fb7e6';ctx.fillRect(x,y,w,h);
 ctx.fillStyle='#f2c94c';ctx.beginPath();ctx.ellipse(x+w*0.76,y+h*0.26,w*0.09,h*0.135,0,0,7);ctx.fill();
 ctx.fillStyle='#5b6b7a';ctx.beginPath();ctx.moveTo(x,y+h*0.82);ctx.lineTo(x+w*0.3,y+h*0.34);ctx.lineTo(x+w*0.52,y+h*0.7);ctx.lineTo(x+w*0.68,y+h*0.5);ctx.lineTo(x+w,y+h*0.86);ctx.lineTo(x+w,y+h);ctx.lineTo(x,y+h);ctx.closePath();ctx.fill();
 ctx.fillStyle='#3d8b4a';ctx.fillRect(x,y+h*0.84,w,h*0.16);ctx.restore();ctx.strokeStyle=PAL['cv-ink'];ctx.lineWidth=2;ctx.strokeRect(x,y,w,h);}

const SIM={
 id:'resize',hash:'resize',apUnit:12,order:6,tab:'Why does my photo look stretched?',kind:'Simulation',prereq:['sprites'],next:['scaleit','photofilter'],
 skills:{bio:'Proportions: one scale factor for width and height · Geometry (Transformations: dilations)',
  honors:'Dilations and similar figures: lengths × k, area × k² · Geometry (Transformations), Honors Geometry (Unit 6)',
  ap:'Dilation about any center: P → C + k(P − C) · Honors Geometry (Unit 13: coordinate geometry)'},
 card:'Shrink a photo to fit a slide. Set the new height by eye, see the sun turn into an egg, then use one scale factor to get it exactly right.',
 title:'Why does my photo look stretched?',
 lede:{bio:'Drag one side of a photo and faces go wide or thin. A resize keeps the picture’s shape only when width and height are multiplied by the same number.',
  honors:'Multiplying every length by one number k is a dilation. The new photo is similar to the old one: same angles, same shape, every length k times as long, and k² times the pixels.',
  ap:'A dilation needs a center. Zoom in on a map and the point under your fingers stays put while everything else moves away from it by the same factor.'},
 scale:'A photo measured in pixels, resized to fit a slide, a post or a print.',
 aspect:16/9,timeless:true,trials:false,graph:false,
 controlsTitle:'The resize',
 controls:[
  {id:'guess',label:'Your gut: the new height that keeps the shape',type:'range',min:100,max:1200,step:5,def:500,unit:'px'},
  {id:'w',label:'New width',type:'range',min:300,max:1500,step:30,def:750,unit:'px',noGut:true},
  {id:'shape',label:'The original photo',type:'seg',def:'a',noGut:true,options:[{v:'a',l:'1200 × 800'},{v:'b',l:'1200 × 900'},{v:'c',l:'1920 × 1080'},{v:'d',l:'1080 × 1080'}]},
  {id:'cx',label:'Zoom center, across the photo',type:'range',min:0,max:100,step:10,def:0,unit:'%',lvl:'ap',noGut:true},
  {id:'reveal',label:'Show the right height now',type:'toggle',def:false,noGut:true}
 ],
 init(){return {};},step(){},
 metrics:[
  {id:'k',label:'Scale factor',unit:'',d:3,min:0,max:2,get:s=>M(s).k},
  {id:'h',label:'Height that keeps the shape',unit:'px',d:0,min:0,max:1300,get:s=>shown(s)?M(s).h:null},
  {id:'pr',label:'Pixels: new ÷ old',unit:'×',d:3,min:0,max:2,lvl:'honors',get:s=>shown(s)?M(s).pr:null},
  {id:'px',label:'Pixels in the new photo',unit:'px',d:0,min:0,max:2500000,lvl:'honors',get:s=>shown(s)?M(s).px:null}
 ],
 draw(sim,ctx,vdt,k){const ONT=!!(sim.tour&&sim.tour.on);k=Math.min(k,1.4);const W=800,H=450,s=stg(sim),sh=shown(sim),m=M(sim),big=k>1.25;
  ctx.fillStyle=PAL['cv-bg'];ctx.fillRect(0,0,W,H);
  const sc=Math.min(330/Math.max(m.W0,1500),250/1200)*1.0,ox=20,oy=64;
  txt(ctx,`Original: ${f0(m.W0)} × ${f0(m.H0)}`,ox,34,{s:13*k,w:700,b:'middle'});photo(ctx,ox,oy,m.W0*sc,m.H0*sc);
  if(ONT&&s===1)ring(ctx,ox-8,18,m.W0*sc+16,m.H0*sc+oy-10);
  const nx=big?400:420,gv=sim.gutS&&sim.gutS.g?sim.gutS.g.guess:sim.p.guess,hh=(sh&&s>=3)?m.h:(ONT?m.h:gv);
  if(s>=2){txt(ctx,(sh&&s>=3)?`Resized: ${f0(m.w)} × ${f0(m.h)}`:(ONT?`New width: ${f0(m.w)}`:`Your version: ${f0(m.w)} × ${f0(gv)}`),nx,34,{s:13*k,w:700,b:'middle',c:(sh||ONT)?PAL['cv-ink']:PAL['s4']});
   if(ONT&&s===2){ctx.fillStyle=PAL['cv-bg2'];ctx.fillRect(nx,oy,m.w*sc,m.h*sc);ctx.strokeStyle=PAL['cv-ink'];ctx.lineWidth=2;ctx.strokeRect(nx,oy,m.w*sc,m.h*sc);txt(ctx,'height = ?',nx+m.w*sc/2,oy+m.h*sc/2,{s:13*k,w:700,a:'center',b:'middle',c:PAL['cv-soft']});}
   else photo(ctx,nx,oy,m.w*sc,hh*sc);
   if(!sh&&!ONT){const off=Math.abs(gv-m.h)/m.h;txt(ctx,off<0.02?'The sun looks round.':'Is the sun still round?',nx,oy+hh*sc+16*k,{s:12*k,w:700,c:PAL['s4'],b:'middle'});}
   if(ONT&&(s===2||s===3))ring(ctx,nx-8,18,m.w*sc+16,m.h*sc+oy-10);}
  let ry=Math.max(oy+m.H0*sc,oy+(s>=2?hh*sc:0))+44*k;ry=Math.min(ry,H-96*k);
  if(sh&&s>=3){txt(ctx,`Scale factor: ${f0(m.w)} ÷ ${f0(m.W0)} = ${fk(m.k)}`,ox,ry,{s:13*k,w:700,b:'middle'});ry+=22*k;
   txt(ctx,`Height: ${f0(m.H0)} × ${fk(m.k)} = ${f0(m.h)} px`,ox,ry,{s:13*k,w:700,c:PAL['s3'],b:'middle'});ry+=22*k;
   if(atLeast('honors')&&(s>=4)){txt(ctx,`Pixels: ${fk(m.k)}² = ${fk(m.pr)} of the original`,ox,ry,{s:12.5*k,b:'middle'});if(ONT&&s===4)ring(ctx,ox-8,ry-12*k,430,26*k);ry+=22*k;}
   if(atLeast('ap')&&(s===5||s===99)){const cx=sim.p.cx/100*m.W0,nxr=cx+m.k*(m.W0-cx),nxl=cx+m.k*(0-cx);txt(ctx,big?`Center x=${f0(cx)}: edges → ${f0(nxl)}, ${f0(nxr)}`:`Zoom about x = ${f0(cx)}: left edge → ${f0(nxl)}, right edge → ${f0(nxr)}`,ox,ry,{s:12*k,b:'middle'});if(ONT)ring(ctx,ox-8,ry-12*k,big?520:560,26*k);}}
 },
 narrate(sim){const m=M(sim);
  if(!shown(sim))return `The original is <b>${f0(m.W0)} × ${f0(m.H0)}</b> pixels. The new width is <b>${f0(m.w)}</b>. Your gut for the height: ${f0(sim.p.guess)}. Watch the sun: it is only round when the shape is kept.`;
  return `The width was multiplied by ${f0(m.w)} ÷ ${f0(m.W0)} = <b>${fk(m.k)}</b>, so the height must be too: ${f0(m.H0)} × ${fk(m.k)} = <b>${f0(m.h)} pixels</b>.`+(atLeast('honors')?` The new photo has ${fk(m.pr)} times the pixels: the factor counts once for width and once for height.`:'');},
 gut:{better:'lower',controls:['guess'],
  ask:{bio:'The photo on the left is being resized to the new width shown. Drag to the height you think keeps it from looking stretched or squashed, then lock it in.'},
  hint:{bio:'Lock in your gut. Then you will work out the exact height.'},
  lock(sim){const m=M(sim);return {v:Math.abs(sim.p.guess-m.h),guess:sim.p.guess,label:f0(sim.p.guess)+' px'};},
  solve(sim){const m=M(sim);sim.p.guess=clamp(Math.round(m.h/5)*5,100,1200);return {v:0,guess:m.h,label:`${f0(m.h)} px (scale factor ${fk(m.k)})`};},
  calc:{unit:'px',d:0,tol:0.6,
   prompt:sim=>{const m=M(sim);return `The original photo is <b>${f0(m.W0)}</b> pixels wide and <b>${f0(m.H0)}</b> tall. The new width is <b>${f0(m.w)}</b>. Divide new width by old width to get the scale factor, then multiply the old height by it. What height keeps the shape?`;},
   answer:sim=>Math.round(M(sim).h*100)/100,hint:'new height = old height × (new width ÷ old width).',
   steps:sim=>{const m=M(sim);return [`Scale factor: ${f0(m.w)} ÷ ${f0(m.W0)} = ${fk(m.k)}.`,`Height: ${f0(m.H0)} × ${fk(m.k)} = <b>${f0(m.h)} pixels</b>.`,`Check with a proportion: ${f0(m.w)} ÷ ${f0(m.h)} and ${f0(m.W0)} ÷ ${f0(m.H0)} are both ${fk(m.W0/m.H0)}.`];}},
  formula:sim=>{const m=M(sim);return `k = new width ÷ old width = ${fk(m.k)}; new height = k × old height = ${f0(m.h)}`+(atLeast('honors')?`<br>pixels × k² = ${fk(m.pr)}`:'');},
  how:{bio:'Multiply the height by the same number the width was multiplied by.',honors:'A dilation multiplies every length by one scale factor k, so shape is kept and area is multiplied by k².'},
  compare(sim,g){const m=M(sim),off=g.guess-m.h,pct=Math.abs(off)/m.h*100;const K=sim.ui&&sim.ui.calc,self=K&&K.done&&K.correct?' You found the height yourself.':'';
   return (pct<2?'Your eye kept the shape: the sun stays round.':`You set ${f0(g.guess)} pixels. The right height is <b>${f0(m.h)}</b>, so your version was ${pct.toFixed(0)}% too ${off>0?'tall':'short'}: everyone in the photo ${off>0?'stretched thin':'squashed wide'}.`)+self;},
  again(sim){const pick=a=>a[Math.floor(Math.random()*a.length)];sim.p.shape=pick(['a','b','c','d']);sim.p.w=pick([300,450,600,750,900]);sim.p.guess=500;sim.p.reveal=false;}
 },
 challenges:[
  {lvl:'bio',kind:'num',q:'A photo is 1,000 pixels wide and 600 tall. You resize it to 250 wide. What height keeps its shape?',answer:150,tol:0.5,unit:'px',d:0,hint:'250 ÷ 1,000 = 0.25. Multiply the height by the same number.',explain:'600 × 0.25 = 150 pixels.'},
  {lvl:'bio',instant:true,q:'You make a photo half as wide but leave the height alone. What happens to the people in it?',choices:['They look thinner','They look wider','Nothing changes'],correct:0,explain:'Width shrank and height did not, so everything is squeezed sideways.'},
  {lvl:'honors',kind:'num',q:'A photo is dilated by a scale factor of 0.5. It had 6,000,000 pixels. How many does it have now?',answer:1500000,tol:1,unit:'px',d:0,hint:'Area scales by k².',explain:'0.5² = 0.25, and 0.25 × 6,000,000 = 1,500,000 pixels.'},
  {lvl:'honors',instant:true,q:'A triangle on a photo has angles 40°, 60° and 80°. The photo is enlarged by a scale factor of 3. What are the angles now?',choices:['120°, 180°, 240°','40°, 60°, 80°','43°, 63°, 83°'],correct:1,explain:'A dilation multiplies lengths, not angles. That is why the shape is kept.'},
  {lvl:'ap',kind:'num',q:'A point is at x = 900. The picture is dilated by a scale factor of 2 about the center x = 300. What is the point’s new x?',answer:1500,tol:0.5,unit:'',d:0,hint:'New = center + k × (old − center).',explain:'300 + 2 × (900 − 300) = 300 + 1,200 = 1,500.'},
  {lvl:'ap',instant:true,q:'You pinch-zoom a map with your fingers on your own street. Which point does not move?',choices:['The top-left corner of the screen','The point under your fingers: the center of the dilation','Every point moves'],correct:1,explain:'P → C + k(P − C) leaves P = C where it is.'}
 ],
 tour:[
  {title:'The original',text:'The photo is 1,200 pixels wide and 800 tall. Look at the sun: a circle.',pause:true,setup:sim=>{sim.tst=1;BioLab.setValues(sim,{shape:'a',w:750,cx:0});}},
  {title:'A new width',text:'It has to fit a space 750 pixels wide. The width is being multiplied by 750 ÷ 1,200 = 0.625. That number is the scale factor.',pause:true,setup:sim=>{sim.tst=2;}},
  {title:'The same factor for the height',text:'To keep the shape, multiply the height by 0.625 too: 800 × 0.625 = 500 pixels. The sun is still a circle. Any other height turns it into an egg.',pause:true,setup:sim=>{sim.tst=3;}},
  {lvl:'honors',title:'Fewer pixels than you think',text:'Width × 0.625 and height × 0.625 means pixels × 0.625² ≈ 0.39. The resized photo keeps 39% of the pixels, not 62.5%. Lengths scale by k, area by k².',pause:true,setup:sim=>{sim.tst=4;}},
  {lvl:'ap',title:'Where the zoom is centered',text:'A dilation has a center that stays put. With the center at the left edge, x = 0, the right edge moves from 1,200 to 750. Move the center and each point lands at center + 0.625 × (its distance from the center).',pause:true,setup:sim=>{sim.tst=5;}}
 ],
 onTourExit(sim){sim.tst=0;},
 lab:{bio:'<p><b>Question:</b> How good is your eye at keeping a shape?</p><ol><li>Lock in your gut for three different widths. Record your height and the right height each time.</li><li>Try the square photo.</li></ol><p>Write the rule for the new height in your own words.</p>',
  honors:'<p><b>Question:</b> How do pixels change with the scale factor?</p><ol><li>Record the scale factor and “pixels: new ÷ old” for five widths.</li><li>Graph one against the other.</li></ol>',
  ap:'<p><b>Question:</b> What does the center of a dilation do?</p><ol><li>For centers at 0%, 50% and 100%, record where both edges land.</li><li>Check each with C + k(P − C).</li></ol><p><b>CER:</b> Claim, evidence and reasoning.</p>'},
 terms:[
  {t:'Scale factor',d:'The number every length is multiplied by. Here: new width ÷ old width.'},
  {t:'Proportion',d:'Two ratios that are equal, such as width ÷ height before and after.'},
  {t:'Dilation',d:'A transformation that multiplies every distance from a center point by the same scale factor.',lvl:'honors'},
  {t:'Similar figures',d:'Figures with the same shape: equal angles and all lengths in the same ratio.',lvl:'honors'},
  {t:'Aspect ratio',d:'Width compared with height, such as 3 : 2 or 16 : 9.',lvl:'honors'},
  {t:'Center of dilation',d:'The one point a dilation leaves in place.',lvl:'ap'}
 ],
 about:'<p><b>The model.</b> Scale factor k = new width ÷ old width. New height = k × old height. Pixel count is multiplied by k². A dilation about a center C sends a point P to C + k(P − C).</p><p><b>What this model leaves out.</b></p><ul><li>Real resizing rounds to whole pixels.</li><li>Enlarging (k above 1) cannot add detail that was never captured; software fills in the new pixels by estimating.</li></ul>'
};
BioLab.register(SIM);
})();
