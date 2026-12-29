BioLab.addReview({
cropped:{
 questions:[
  {id:'k',kind:'real',lvl:'bio',q:'A 3,000 × 4,000 photo must fill a 1,920 × 1,080 frame without stretching. What scale factor does the app use?',num:{ans:0.64,tol:0.005,unit:''},
   steps:['Width ratio: 1,920 ÷ 3,000 = 0.64. Height ratio: 1,080 ÷ 4,000 = 0.27.','To cover the whole frame it must use the larger: 0.64.'],lab:{set:{photo:'tall',frame:'land',mode:'fill',reveal:true},look:'Read <b>Scale factor</b>.'},verify:[['k',0.64,0.005]]},
  {id:'lost',kind:'real',lvl:'bio',q:'At a scale factor of 0.64 that photo becomes 1,920 × 2,560, and the frame shows 1,920 × 1,080 of it. What percent of the photo is cut off, to one decimal place?',num:{ans:57.8,tol:0.2,unit:'%'},
   steps:['Kept: 1,080 ÷ 2,560 = 42.2%.','Cut: 100 − 42.2 = 57.8%.'],lab:{set:{photo:'tall',frame:'land',mode:'fill',reveal:true},look:'Read <b>Share of your photo cut off</b>.'},verify:[['lost',57.8,0.2]]},
  {id:'sq',kind:'real',lvl:'bio',q:'The same tall 3,000 × 4,000 photo goes into a square frame. What percent is cut off?',num:{ans:25,tol:0.2,unit:'%'},
   steps:['The square keeps the full width, 3,000, and 3,000 of the 4,000 rows.','3,000 ÷ 4,000 = 75% kept, so 25% is cut.'],lab:{set:{photo:'tall',frame:'sq',mode:'fill',reveal:true},look:'Read <b>Share of your photo cut off</b>.'},verify:[['lost',25,0.2]]},
  {id:'ratio',kind:'test',lvl:'bio',q:'Which photo fits a 1,920 × 1,080 frame with nothing cut and nothing stretched?',choices:['3,000 × 4,000','3,840 × 2,160','1,080 × 1,080'],correct:1,
   steps:['The shapes must match: width ÷ height must be the same.','3,840 ÷ 2,160 and 1,920 ÷ 1,080 are both about 1.78.']},
  {id:'fit',kind:'test',lvl:'honors',q:'A 3,000 × 4,000 photo is fitted inside a 1,920 × 1,080 frame with nothing cut. What percent of the frame is empty bars, to one decimal place?',num:{ans:57.8,tol:0.2,unit:'%'},
   steps:['Fit uses the smaller ratio, 0.27: the photo becomes 810 × 1,080.','810 ÷ 1,920 = 42.2% of the frame is photo, so 57.8% is bars.'],lab:{set:{photo:'tall',frame:'land',mode:'fit',reveal:true},look:'Read <b>Share of the frame left empty</b>.'},verify:[['bars',57.8,0.2]]},
  {id:'area',kind:'test',lvl:'honors',q:'A photo is resized by a scale factor of 0.4 with nothing cropped. What percent of its pixels remain?',num:{ans:16,tol:0.05,unit:'%'},
   steps:['Area scales by k² = 0.4².','0.16, so 16% remain.']},
  {id:'sim',kind:'test',lvl:'honors',q:'Triangle ABC is dilated by a scale factor of 2.5. Side AB was 6. How long is its image?',num:{ans:15,tol:0.01,unit:''},
   steps:['Every length is multiplied by the scale factor.','6 × 2.5 = 15.']},
  {id:'window',kind:'ap',lvl:'ap',q:'For the tall photo filling the widescreen frame, how many pixels down from the top of the original does the centered crop begin, to the nearest pixel?',num:{ans:1156,tol:1,unit:'px'},
   steps:['Crop height in the original: 1,080 ÷ 0.64 = 1,687.5.','Centered: (4,000 − 1,687.5) ÷ 2 = 1,156.25.'],lab:{set:{photo:'tall',frame:'land',mode:'fill',reveal:true},look:'Read <b>Crop starts this many pixels down</b>.'},verify:[['cy',1156,1]]},
  {id:'center',kind:'test',lvl:'ap',q:'The point (10, 4) is dilated by a scale factor of 3 about the center (2, 2). What is the x-coordinate of its image?',num:{ans:26,tol:0.01,unit:''},
   steps:['x′ = 2 + 3 × (10 − 2) = 2 + 24 = 26.','y′ = 2 + 3 × (4 − 2) = 8, so the image is (26, 8).']}
 ]
}
});
