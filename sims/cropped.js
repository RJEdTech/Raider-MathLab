(function(){
'use strict';
const {clamp,txt,PAL,FONT,atLeast}=BioLab.h;
const rr=(ctx,x,y,w,h,r)=>BioLab.h.rr(ctx,x,y,Math.max(2,w),Math.max(2,h),Math.min(r,Math.max(1,w)/2,Math.max(1,h)/2));
/* Why did my post get cropped? Dilations, scale factor and similar rectangles (Geometry: Transformations and coordinate geometry).
   A photo W0 × H0 pixels goes into a frame fw × fh. Apps resize with ONE scale factor so nothing is stretched (a dilation).
   Fill: k = the larger of fw/W0 and fh/H0, so the photo covers the frame and the overflow is cut. Share kept = (fw·fh) ÷ (k²·W0·H0).
   Fit (Closer look): k = the smaller of the two, so the whole photo shows and the leftover frame is empty bars.
   Deep dive: the centered crop window in the original's own pixel coordinates.
   The frame sizes are common shapes (square, 4:5, 9:16, 16:9) at 1,080 pixels on the short side; no app is named because apps change their sizes. */
const PH={tall:[3000,4000,'Tall phone photo, 3,000 × 4,000'],wide:[4000,3000,'Sideways phone photo, 4,000 × 3,000'],video:[1920,1080,'Widescreen frame, 1,920 × 1,080']};
const FR={sq:[1080,1080,'Square 1 : 1'],port:[1080,1350,'Portrait 4 : 5'],story:[1080,1920,'Full-screen vertical 9 : 16'],land:[1920,1080,'Widescreen 16 : 9']};
const pend=sim=>!!(BioLab.calcPending&&BioLab.calcPending(sim));
const stg=sim=>(sim.tour&&sim.tour.on)?(sim.tst||1):99;
function shown(sim){if(sim.tour&&sim.tour.on)return true;if(sim.p.reveal)return true;const S=sim.gutS;return !!(S&&S.g&&!pend(sim));}
const f0=v=>Math.round(v).toLocaleString('en-US'),f1=v=>(Math.round(v*10)/10).toFixed(1),fk=v=>String(Math.round(v*1000)/1000);
function M(sim){const p=sim.p,P=PH[p.photo]||PH.tall,F=FR[p.frame]||FR.land,W0=P[0],H0=P[1],fw=F[0],fh=F[1],kx=fw/W0,ky=fh/H0,fit=atLeast('honors')&&p.mode==='fit',k=fit?Math.min(kx,ky):Math.max(kx,ky),sw=W0*k,shh=H0*k;
 const kept=fit?1:(fw*fh)/(sw*shh),lost=1-kept,bars=fit?1-(sw*shh)/(fw*fh):0,cw=fw/k,ch=fh/k;
 return {W0,H0,fw,fh,kx,ky,k,fit,sw,sh:shh,kept,lost,bars,cw:Math.min(cw,W0),ch:Math.min(ch,H0),cx:Math.max(0,(W0-cw)/2),cy:Math.max(0,(H0-ch)/2),pn:P[2],fn:F[2],same:Math.abs(kx-ky)<1e-9};}
function ring(ctx,x,y,w,h){ctx.strokeStyle=PAL['s1'];ctx.lineWidth=3;rr(ctx,x,y,w,h,8);ctx.stroke();}
function photo(ctx,x,y,w,h){ctx.fillStyle='#7fb7e6';ctx.fillRect(x,y,w,h);
 ctx.fillStyle='#f2c94c';ctx.beginPath();ctx.ellipse(x+w*0.74,y+h*0.14,Math.min(w,h)*0.09,Math.min(w,h)*0.09,0,0,7);ctx.fill();
 ctx.fillStyle='#5b6b7a';ctx.beginPath();ctx.moveTo(x,y+h*0.62);ctx.lineTo(x+w*0.3,y+h*0.36);ctx.lineTo(x+w*0.55,y+h*0.58);ctx.lineTo(x+w*0.72,y+h*0.44);ctx.lineTo(x+w,y+h*0.64);ctx.lineTo(x+w,y+h);ctx.lineTo(x,y+h);ctx.closePath();ctx.fill();
 ctx.fillStyle='#3d8b4a';ctx.fillRect(x,y+h*0.7,w,h*0.3);
 /* two friends near the bottom */const u=Math.min(w,h);[[0.36,'#c8102e'],[0.5,'#2b5fb3']].forEach(([fx,c])=>{ctx.fillStyle='#f1c9a5';ctx.beginPath();ctx.arc(x+w*fx,y+h*0.8,u*0.05,0,7);ctx.fill();ctx.fillStyle=c;ctx.fillRect(x+w*fx-u*0.06,y+h*0.8+u*0.05,u*0.12,u*0.14);});}

const SIM={
 id:'cropped',hash:'cropped',apUnit:12,order:6,tab:'Why did my post get cropped?',kind:'Simulation',prereq:['sprites'],next:['scaleit','photofilter'],
 skills:{bio:'Scale factor and ratios: resizing with one number so nothing stretches · Geometry (Transformations: dilations)',
  honors:'Similar rectangles, and area scaling by k² · Geometry (Transformations), Honors Geometry (Unit 6)',
  ap:'A dilation in coordinates: finding the crop window in the original’s own pixels · Honors Geometry (Unit 13: coordinate geometry)'},
 card:'You post a tall photo and the app chops off the sky and your friend’s head. Guess how much of your photo gets cut, then use one scale factor to find out exactly.',
 title:'Why did my post get cropped?',
 lede:{bio:'Your photo has one shape and the frame it is going into has another. Apps will not stretch your picture, so they resize it with one scale factor and cut off whatever hangs over the edge. How much you lose depends on how different the two shapes are.',
  honors:'There are two honest ways to put a rectangle into a rectangle of a different shape: fill the frame and crop, or fit inside it and leave empty bars. Both are dilations. They just use different scale factors.',
  ap:'The crop is a rectangle inside your original photo. Work the dilation backward and you get its exact corners in your photo’s own pixels, which is how you would frame the shot on purpose.'},
 scale:'A photo and a frame, both measured in pixels. The frame shapes are common ones; apps change their exact sizes.',
 aspect:16/9,timeless:true,trials:false,graph:false,
 controlsTitle:'The photo and the frame',
 controls:[
  {id:'guess',label:'Your gut: how much of your photo gets cut off',type:'range',min:0,max:90,step:1,def:20,unit:'%'},
  {id:'photo',label:'Your photo',type:'seg',def:'tall',noGut:true,options:[{v:'tall',l:'Tall phone photo'},{v:'wide',l:'Sideways phone photo'},{v:'video',l:'Widescreen frame'}]},
  {id:'frame',label:'The frame it goes into',type:'seg',def:'land',noGut:true,options:[{v:'sq',l:'Square'},{v:'port',l:'Portrait 4 : 5'},{v:'story',l:'Full-screen vertical'},{v:'land',l:'Widescreen'}]},
  {id:'mode',label:'How it is placed',type:'seg',def:'fill',lvl:'honors',noGut:true,options:[{v:'fill',l:'Fill the frame and crop'},{v:'fit',l:'Fit inside, with bars'}]},
  {id:'reveal',label:'Show the crop now',type:'toggle',def:false,noGut:true}
 ],
 init(){return {};},step(){},
 metrics:[
  {id:'k',label:'Scale factor',unit:'',d:3,min:0,max:1.2,get:s=>shown(s)?M(s).k:null},
  {id:'lost',label:'Share of your photo cut off',unit:'%',d:1,min:0,max:100,get:s=>shown(s)?M(s).lost*100:null},
  {id:'kept',label:'Share of your photo that shows',unit:'%',d:1,min:0,max:100,get:s=>shown(s)?M(s).kept*100:null},
  {id:'bars',label:'Share of the frame left empty',unit:'%',d:1,min:0,max:100,lvl:'honors',get:s=>shown(s)?M(s).bars*100:null},
  {id:'cy',label:'Crop starts this many pixels down',unit:'px',d:0,min:0,max:2000,lvl:'ap',get:s=>shown(s)?M(s).cy:null}
 ],
 draw(sim,ctx,vdt,k){const ONT=!!(sim.tour&&sim.tour.on);k=Math.min(k,1.4);const W=800,H=450,s=stg(sim),sh=shown(sim),m=M(sim),big=k>1.25;
  ctx.fillStyle=PAL['cv-bg'];ctx.fillRect(0,0,W,H);
  const top=52,maxH=H-top-(big?150:120),sc=Math.min(210/m.W0,maxH/m.H0),ox=24,pw=m.W0*sc,ph=m.H0*sc;
  txt(ctx,big?'Your photo':`Your photo: ${f0(m.W0)} × ${f0(m.H0)}`,ox,30,{s:13*k,w:700,b:'middle'});
  photo(ctx,ox,top,pw,ph);
  if(sh&&s>=4&&!m.fit){ctx.fillStyle='rgba(0,0,0,.55)';const cx=ox+m.cx*sc,cy=top+m.cy*sc,cw=m.cw*sc,chh=m.ch*sc;ctx.fillRect(ox,top,pw,cy-top);ctx.fillRect(ox,cy+chh,pw,top+ph-cy-chh);ctx.fillRect(ox,cy,cx-ox,chh);ctx.fillRect(cx+cw,cy,ox+pw-cx-cw,chh);ctx.strokeStyle=PAL['s1'];ctx.lineWidth=3;ctx.strokeRect(cx,cy,cw,chh);}
  ctx.strokeStyle=PAL['cv-ink'];ctx.lineWidth=2;ctx.strokeRect(ox,top,pw,ph);
  if(ONT&&s===1)ring(ctx,ox-8,14,pw+16,ph+top-6);
  /* the frame */
  const fx=big?300:290,fs=Math.min(230/m.fw,maxH/m.fh),fw=m.fw*fs,fh=m.fh*fs;
  if(s>=2){txt(ctx,big?'The frame':`The frame: ${f0(m.fw)} × ${f0(m.fh)}`,fx,30,{s:13*k,w:700,b:'middle'});
   ctx.fillStyle='#111';ctx.fillRect(fx,top,fw,fh);
   if(sh&&s>=3){ctx.save();ctx.beginPath();ctx.rect(fx,top,fw,fh);ctx.clip();const dw=m.sw*fs,dh=m.sh*fs;photo(ctx,fx+(fw-dw)/2,top+(fh-dh)/2,dw,dh);ctx.restore();}
   else txt(ctx,'?',fx+fw/2,top+fh/2,{s:22*k,w:700,a:'center',b:'middle',c:'#888'});
   ctx.strokeStyle=PAL['s1'];ctx.lineWidth=3;ctx.strokeRect(fx,top,fw,fh);
   if(ONT&&(s===2||s===3))ring(ctx,fx-8,14,fw+16,fh+top-6);}
  /* the numbers */
  const RX=big?560:560,RW=W-RX-14;let ry=52;
  if(!sh){const gv=sim.gutS&&sim.gutS.g?sim.gutS.g.guess:sim.p.guess;txt(ctx,'Cut off',RX,ry,{s:13*k,w:700,b:'middle'});ry+=26*k;txt(ctx,'? %',RX,ry,{s:18*k,w:700,c:PAL['cv-soft'],b:'middle'});ry+=26*k;txt(ctx,'your gut '+gv+'%',RX,ry,{s:12*k,w:700,c:PAL['s4'],b:'middle'});}
  else if(s>=3){txt(ctx,'Scale factor',RX,ry,{s:13*k,w:700,b:'middle'});ry+=22*k;
   txt(ctx,`width: ${f0(m.fw)} ÷ ${f0(m.W0)} = ${fk(m.kx)}`,RX,ry,{s:11.5*k,w:(!m.fit&&m.kx>=m.ky)||(m.fit&&m.kx<=m.ky)?700:400,b:'middle'});ry+=19*k;
   txt(ctx,`height: ${f0(m.fh)} ÷ ${f0(m.H0)} = ${fk(m.ky)}`,RX,ry,{s:11.5*k,w:(!m.fit&&m.ky>m.kx)||(m.fit&&m.ky<m.kx)?700:400,b:'middle'});ry+=20*k;
   txt(ctx,m.fit?'Fit uses the smaller.':'Fill uses the larger.',RX,ry,{s:11.5*k,c:PAL['cv-soft'],b:'middle'});ry+=24*k;if(ONT&&s===3)ring(ctx,RX-10,34,RW+18,ry-38);
   if(s>=4){const y0=ry-10;txt(ctx,`Resized: ${f0(m.sw)} × ${f0(m.sh)}`,RX,ry,{s:12*k,b:'middle'});ry+=22*k;
    if(m.fit){txt(ctx,'Nothing is cut.',RX,ry,{s:13*k,w:700,c:PAL['s3'],b:'middle'});ry+=22*k;txt(ctx,`${f1(m.bars*100)}% of the frame is bars`,RX,ry,{s:12*k,b:'middle'});ry+=22*k;}
    else{txt(ctx,f1(m.lost*100)+'% cut off',RX,ry,{s:17*k,w:700,c:PAL['s1'],b:'middle'});ry+=26*k;txt(ctx,`${f1(m.kept*100)}% of your photo shows`,RX,ry,{s:12*k,b:'middle'});ry+=22*k;}
    if(ONT&&(s===4||s===5))ring(ctx,RX-10,y0-6,RW+18,ry-y0);}
   if(atLeast('ap')&&!m.fit&&(s===6||s===99)){const y0=ry-8;txt(ctx,'Crop window, your pixels:',RX,ry,{s:11.5*k,w:700,b:'middle'});ry+=19*k;txt(ctx,`${f0(m.cw)} × ${f0(m.ch)} at (${f0(m.cx)}, ${f0(m.cy)})`,RX,ry,{s:11.5*k,b:'middle'});ry+=20*k;if(ONT)ring(ctx,RX-10,y0-8,RW+18,ry-y0);}}
  const by=top+Math.max(ph,s>=2?fh:0)+24*k;
  if(sh&&s>=4)txt(ctx,m.fit?'The whole photo shows, smaller, with empty bars beside it.':(m.same?'Same shape: nothing is cut.':'The red box is what survives. Everything in the dark part is gone.'),ox,Math.min(by,H-16),{s:12*k,w:700,b:'middle'});
 },
 narrate(sim){const m=M(sim);
  if(!shown(sim))return `Your photo is <b>${f0(m.W0)} × ${f0(m.H0)}</b>. The frame is <b>${f0(m.fw)} × ${f0(m.fh)}</b>. The app will resize your photo to fill the frame and cut off the rest. Your gut: ${sim.p.guess}% cut.`;
  if(m.fit)return `To fit inside, the app uses the smaller scale factor, <b>${fk(m.k)}</b>. Your photo becomes ${f0(m.sw)} × ${f0(m.sh)}: all of it shows, and ${f1(m.bars*100)}% of the frame is empty bars.`;
  return m.same?`The photo and the frame are the same shape, so one scale factor, ${fk(m.k)}, fits both directions and nothing is cut.`:`To fill the frame, the app uses the larger scale factor, <b>${fk(m.k)}</b>. Your photo becomes ${f0(m.sw)} × ${f0(m.sh)}, bigger than the frame in one direction, and <b>${f1(m.lost*100)}%</b> of it is cut off.`;},
 gut:{better:'lower',controls:['guess'],
  ask:{bio:'The app will shrink your photo until it just covers the frame, keeping its shape, and cut off whatever sticks out. How much of your photo gets cut? Drag to your gut guess, then lock it in.'},
  hint:{bio:'Lock in your gut. Then you will find the scale factor and work it out.'},
  lock(sim){const m=M(sim);return {v:Math.abs(sim.p.guess-m.lost*100),guess:sim.p.guess,label:sim.p.guess+'%'};},
  solve(sim){const m=M(sim);sim.p.guess=Math.round(m.lost*100);return {v:0,guess:m.lost*100,label:`${f1(m.lost*100)}% cut (scale factor ${fk(m.k)})`};},
  calc:{unit:'%',d:1,tol:0.3,
   prompt:sim=>{const m=M(sim);return m.fit?`Fit mode: the photo (<b>${f0(m.W0)} × ${f0(m.H0)}</b>) is resized by the smaller of ${f0(m.fw)} ÷ ${f0(m.W0)} and ${f0(m.fh)} ÷ ${f0(m.H0)} so all of it shows. What percent of the photo is cut off?`:`Photo: <b>${f0(m.W0)} × ${f0(m.H0)}</b>. Frame: <b>${f0(m.fw)} × ${f0(m.fh)}</b>. Find ${f0(m.fw)} ÷ ${f0(m.W0)} and ${f0(m.fh)} ÷ ${f0(m.H0)}. The larger one is the scale factor. Multiply your photo’s width and height by it. Then: what percent of the resized photo’s area is outside the frame? Round to one decimal place.`;},
   answer:sim=>Math.round(M(sim).lost*1000)/10,hint:'Kept share = frame area ÷ resized photo area. Cut share = 100% − kept.',
   steps:sim=>{const m=M(sim);return m.fit?[`Scale factor: the smaller of ${fk(m.kx)} and ${fk(m.ky)} is ${fk(m.k)}.`,`Resized photo: ${f0(m.sw)} × ${f0(m.sh)}, which fits inside ${f0(m.fw)} × ${f0(m.fh)}.`,`Nothing is cut: <b>0.0%</b>.`]:[`Scale factors: ${f0(m.fw)} ÷ ${f0(m.W0)} = ${fk(m.kx)} and ${f0(m.fh)} ÷ ${f0(m.H0)} = ${fk(m.ky)}. Use the larger, ${fk(m.k)}.`,`Resized photo: ${f0(m.W0)} × ${fk(m.k)} = ${f0(m.sw)} wide and ${f0(m.H0)} × ${fk(m.k)} = ${f0(m.sh)} tall.`,`Kept: (${f0(m.fw)} × ${f0(m.fh)}) ÷ (${f0(m.sw)} × ${f0(m.sh)}) = ${f1(m.kept*100)}%. Cut: <b>${f1(m.lost*100)}%</b>.`];}},
  formula:sim=>{const m=M(sim);return `k = ${m.fit?'smaller':'larger'} of (frame width ÷ photo width, frame height ÷ photo height) = ${fk(m.k)}; kept = frame area ÷ (k² × photo area) = ${f1(m.kept*100)}%`;},
  how:{bio:'Find the one scale factor that makes the photo cover the frame, resize both sides by it, and compare areas.',honors:'Filling uses the larger of the two ratios and crops. Fitting uses the smaller and leaves bars. Either way it is one dilation.'},
  compare(sim,g){const m=M(sim),off=Math.abs(g.guess-m.lost*100);const K=sim.ui&&sim.ui.calc,self=K&&K.done&&K.correct?' You worked it out yourself.':'';
   return (off<=4?`Close: within ${Math.round(off)} points.`:`You guessed ${g.guess}% cut. The app cuts <b>${f1(m.lost*100)}%</b> of your photo.`)+(m.lost>0.4?' That is most of the picture. Next time, shoot in the frame’s shape, or stand back and keep what matters in the middle.':m.lost>0.05?' Keep faces and anything you care about away from the edges that get trimmed.':' The shapes nearly match, so almost nothing is lost.')+self;},
  again(sim){const pick=a=>a[Math.floor(Math.random()*a.length)];sim.p.photo=pick(['tall','wide','video']);sim.p.frame=pick(['sq','port','story','land']);sim.p.guess=20;sim.p.reveal=false;}
 },
 challenges:[
  {lvl:'bio',kind:'num',q:'A 2,000 × 1,000 photo must fill a 500 × 500 square. What scale factor does the app use?',answer:0.5,tol:0.005,unit:'',d:2,hint:'Compare 500 ÷ 2,000 with 500 ÷ 1,000 and take the larger.',explain:'0.25 and 0.5: the larger, 0.5, makes the photo 1,000 × 500, which covers the square. Half of it is cut off.'},
  {lvl:'bio',instant:true,q:'You shoot a photo tall and post it in a wide frame. Which parts get cut?',choices:['The left and right sides','The top and bottom','Nothing'],correct:1,explain:'The photo is scaled until its width matches the frame, which leaves it much too tall. The top and bottom hang over and are cut.'},
  {lvl:'honors',kind:'num',q:'A 4,000 × 3,000 photo is fitted inside a 1,080 × 1,080 square with nothing cut. What percent of the square is empty bars?',answer:25,tol:0.2,unit:'%',d:0,hint:'Fit uses the smaller ratio: 1,080 ÷ 4,000 = 0.27. The photo becomes 1,080 × 810.',explain:'810 ÷ 1,080 = 75% of the square is photo, so 25% is bars.'},
  {lvl:'honors',instant:true,q:'A photo is resized by a scale factor of 0.5 with nothing cropped. What happens to the number of pixels?',choices:['It is halved','It becomes one quarter','It stays the same'],correct:1,explain:'Area scales by k²: 0.5² = 0.25.'},
  {lvl:'ap',kind:'num',q:'A 3,000 × 4,000 photo fills a 1,920 × 1,080 frame with a centered crop. The crop window in the original is 3,000 pixels wide. How tall is it, to the nearest pixel?',answer:1687.5,tol:1,unit:'px',d:0,hint:'Divide the frame’s height by the scale factor 0.64.',explain:'1,080 ÷ 0.64 = 1,687.5 pixels of the original’s 4,000 survive.'},
  {lvl:'ap',instant:true,q:'A photo and a frame are similar rectangles. How much is cropped when the photo fills the frame?',choices:['Nothing','Half','It depends on the scale factor'],correct:0,explain:'Similar means the width ratio equals the height ratio, so one scale factor matches both sides exactly.'}
 ],
 tour:[
  {title:'Your photo',text:'You held the phone upright, so the photo is tall: 3,000 pixels wide and 4,000 high. The sky and the sun are at the top, your friends are near the bottom.',pause:true,setup:sim=>{sim.tst=1;BioLab.setValues(sim,{photo:'tall',frame:'land',mode:'fill'});}},
  {title:'The frame',text:'It is going into a widescreen frame, 1,920 wide and 1,080 high: a banner, a video thumbnail or a slide. A tall shape has to go into a wide one.',pause:true,setup:sim=>{sim.tst=2;}},
  {title:'One scale factor',text:'Stretching would distort everyone, so the app multiplies width and height by the same number. To match the width it needs 1,920 ÷ 3,000 = 0.64. To match the height, only 0.27. To cover the whole frame it must use the larger: 0.64.',pause:true,setup:sim=>{sim.tst=3;}},
  {title:'What hangs over',text:'At 0.64 the photo is 1,920 × 2,560. The frame is only 1,080 high, so 1,480 pixels of height hang over and are cut: 57.8% of your photo. The sun is gone and so are your friends.',pause:true,setup:sim=>{sim.tst=4;}},
  {lvl:'honors',title:'The other choice: fit',text:'Use the smaller factor, 0.27, and the photo becomes 810 × 1,080. All of it shows, but it covers only 42% of the frame. The rest is empty bars. Fill or fit: those are the only two choices that do not stretch.',pause:true,setup:sim=>{sim.tst=5;BioLab.setValues(sim,{mode:'fit'});}},
  {lvl:'ap',title:'Where the crop lands',text:'Run the dilation backward. The frame’s 1,080 pixels of height came from 1,080 ÷ 0.64 = 1,687.5 pixels of your original, centered, starting about 1,156 pixels down. Anything you want in the post has to be inside that band.',pause:true,setup:sim=>{sim.tst=6;BioLab.setValues(sim,{mode:'fill'});}}
 ],
 onTourExit(sim){sim.tst=0;},
 lab:{bio:'<p><b>Question:</b> Which photo and frame lose the most?</p><ol><li>Lock in your gut for the tall photo in the widescreen frame, then work it out.</li><li>Record the percent cut for all four frames.</li></ol><p>Which frame would you shoot a tall photo for?</p>',
  honors:'<p><b>Question:</b> Fill or fit?</p><ol><li>For three photo and frame pairs, record the percent cut when filling and the percent of bars when fitting.</li><li>Find a pair where both are zero.</li></ol><p>What is true about the two shapes when that happens?</p>',
  ap:'<p><b>Question:</b> Where should you stand?</p><ol><li>For the tall photo in the widescreen frame, find the crop window’s top and bottom in the original’s pixels.</li><li>Decide where a face must be to survive.</li></ol><p><b>CER:</b> Claim, evidence and reasoning.</p>'},
 terms:[
  {t:'Scale factor',d:'The one number every length is multiplied by when a picture is resized without stretching.'},
  {t:'Aspect ratio',d:'A shape’s width compared with its height, such as 1 : 1, 4 : 5 or 16 : 9.'},
  {t:'Crop',d:'To cut off the parts of a picture that fall outside a frame.'},
  {t:'Dilation',d:'A transformation that multiplies every distance from a center point by the same scale factor.',lvl:'honors'},
  {t:'Similar rectangles',d:'Rectangles with the same aspect ratio. One is a dilation of the other.',lvl:'honors'}
 ],
 about:'<p><b>The model.</b> Fill: k = max(frame width ÷ photo width, frame height ÷ photo height); the resized photo covers the frame and the centered overflow is cut. Share kept = frame area ÷ (k² × photo area). Fit: k = the smaller ratio; share of the frame covered = (k² × photo area) ÷ frame area. The crop window in the original is (frame width ÷ k) by (frame height ÷ k), centered.</p><p><b>What this model leaves out.</b></p><ul><li>The frame sizes are common shapes, not any one app’s rules. Apps change their sizes and many let you drag the crop yourself.</li><li>Some apps crop around faces they detect, not around the center.</li></ul>'
};
BioLab.register(SIM);
})();
