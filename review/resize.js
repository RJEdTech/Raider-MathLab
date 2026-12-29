BioLab.addReview({
resize:{
 questions:[
  {id:'h1',kind:'real',lvl:'bio',q:'A photo is 1,200 pixels wide and 800 tall. You resize it to 750 wide. What height keeps its shape, in pixels?',num:{ans:500,tol:0.5,unit:'px'},
   steps:['Scale factor: 750 ÷ 1,200 = 0.625.','800 × 0.625 = 500 pixels.'],lab:{set:{shape:'a',w:750,reveal:true},look:'Read <b>Height that keeps the shape</b>.'},verify:[['h',500,0.5]]},
  {id:'k',kind:'test',lvl:'bio',q:'A drawing 8 inches wide is copied at 12 inches wide. What is the scale factor?',num:{ans:1.5,tol:0.005,unit:''},
   steps:['Scale factor = new ÷ old.','12 ÷ 8 = 1.5.']},
  {id:'prop',kind:'test',lvl:'bio',q:'Solve the proportion 1920 ÷ 1080 = 960 ÷ h for h.',num:{ans:540,tol:0.5,unit:''},
   steps:['960 is half of 1,920.','So h is half of 1,080: 540.'],lab:{set:{shape:'c',w:960,reveal:true},look:'Read <b>Height that keeps the shape</b>.'},verify:[['h',540,0.5]]},
  {id:'stretch',kind:'real',lvl:'bio',q:'A 1,000 × 1,000 profile picture is forced into a 1,000 × 500 banner. What happens to a circle in the picture?',choices:['It stays a circle, smaller','It becomes an oval, wider than it is tall','It becomes an oval, taller than it is wide'],correct:1,
   steps:['Width × 1, height × 0.5: two different scale factors.','The circle is squashed top to bottom.']},
  {id:'area',kind:'test',lvl:'honors',q:'A figure is dilated with scale factor 3. Its area was 20 cm². What is the new area in cm²?',num:{ans:180,tol:0.01,unit:'cm²'},
   steps:['Area scales by k² = 9.','20 × 9 = 180 cm².']},
  {id:'pix',kind:'real',lvl:'honors',q:'You resize a photo to 40% of its width and height. What percent of its pixels remain?',num:{ans:16,tol:0.05,unit:'%'},
   steps:['Pixels scale by k² = 0.4².','0.16, so 16% remain.']},
  {id:'sim',kind:'test',lvl:'honors',q:'Triangle ABC is dilated by a scale factor of 2.5. Side AB was 6. How long is its image?',num:{ans:15,tol:0.01,unit:''},
   steps:['Every length is multiplied by the scale factor.','6 × 2.5 = 15.']},
  {id:'center',kind:'test',lvl:'ap',q:'The point (10, 4) is dilated by a scale factor of 3 about the center (2, 2). What is the x-coordinate of its image?',num:{ans:26,tol:0.01,unit:''},
   steps:['x′ = 2 + 3 × (10 − 2) = 2 + 24 = 26.','y′ = 2 + 3 × (4 − 2) = 8, so the image is (26, 8).']},
  {id:'origin',kind:'test',lvl:'ap',q:'A dilation about the origin sends (6, −9) to (4, −6). What is the scale factor, as a decimal to three places?',num:{ans:0.667,tol:0.002,unit:''},
   steps:['k = 4 ÷ 6 = 2/3.','Check: −9 × 2/3 = −6. About 0.667.']}
 ]
}
});
