BioLab.addReview({
gradient:{
 questions:[
  {id:'px',kind:'test',lvl:'bio',q:'For h = 300 − 8x² − 3y², what is ∂h/∂x at (2, 3)?',num:{ans:-32,tol:0.05,unit:''},
   steps:['Hold y fixed: ∂h/∂x = −16x.','−16 × 2 = −32.'],lab:{set:{px:2,py:3,reveal:true},look:'Read <b>Slope going east</b>.'},verify:[['hx',-32,0.05]]},
  {id:'py',kind:'test',lvl:'bio',q:'For the same hill, what is ∂h/∂y at (2, 3)?',num:{ans:-18,tol:0.05,unit:''},
   steps:['Hold x fixed: ∂h/∂y = −6y.','−6 × 3 = −18.'],lab:{set:{px:2,py:3,reveal:true},look:'Read <b>Slope going north</b>.'},verify:[['hy',-18,0.05]]},
  {id:'mag',kind:'test',lvl:'bio',q:'∇h = ⟨−32, −18⟩. What is the steepest slope at that point, to one decimal place?',num:{ans:36.7,tol:0.06,unit:''},
   steps:['|∇h| = √(32² + 18²) = √1,348.','≈ 36.7.'],lab:{set:{px:2,py:3,reveal:true},look:'Read <b>Steepest slope</b>.'},verify:[['mag',36.7,0.06]]},
  {id:'map',kind:'real',lvl:'bio',q:'On a trail map the contour lines are packed tightly on one side of a peak and spread out on the other. Which side is steeper?',choices:['The side with tightly packed lines','The side with spread-out lines','They are the same'],correct:0,
   steps:['Each line is the same change in height.','Lines close together mean that change happens over a short distance: a large gradient.']},
  {id:'du',kind:'test',lvl:'honors',q:'∇f = ⟨4, −3⟩ at a point. What is the directional derivative in the direction of the unit vector ⟨0.6, 0.8⟩?',num:{ans:0,tol:0.01,unit:''},
   steps:['D_u f = ∇f · u = 4 × 0.6 + (−3) × 0.8.','2.4 − 2.4 = 0: that direction runs along a level curve.']},
  {id:'south',kind:'test',lvl:'honors',q:'At (2, 3) on h = 300 − 8x² − 3y², what is the slope walking due south?',num:{ans:18,tol:0.05,unit:''},
   steps:['Due south is u = ⟨0, −1⟩.','⟨−32, −18⟩ · ⟨0, −1⟩ = 18: a climb of 18 m per 100 m.'],lab:{set:{px:2,py:3,head:270,reveal:true},look:'Read <b>Slope in the heading you chose</b>.'},verify:[['du',18,0.05]]},
  {id:'max',kind:'test',lvl:'honors',q:'∇f = ⟨5, 12⟩ at a point. What is the largest directional derivative there?',num:{ans:13,tol:0.01,unit:''},
   steps:['The largest value is |∇f|.','√(25 + 144) = 13.']},
  {id:'crit',kind:'ap',lvl:'ap',q:'Where is ∇h = ⟨0, 0⟩ for h = 300 − 8x² − 3y²?',choices:['At (0, 0), the summit','Everywhere on the x-axis','Nowhere'],correct:0,
   steps:['−16x = 0 and −6y = 0.','x = 0 and y = 0: the summit, a critical point.'],lab:{set:{px:0,py:0,reveal:true},look:'Read <b>Steepest slope</b>.'},verify:[['mag',0,0.01]]},
  {id:'perp',kind:'ap',lvl:'ap',q:'∇f = ⟨2, 6⟩ at a point. Which vector is tangent to the level curve through that point?',choices:['⟨2, 6⟩','⟨−3, 1⟩','⟨1, 3⟩'],correct:1,
   steps:['A tangent to the level curve is perpendicular to the gradient.','⟨2, 6⟩ · ⟨−3, 1⟩ = −6 + 6 = 0.']},
  {id:'partial',kind:'ap',lvl:'ap',q:'For f(x, y) = x²y + 3y, what is ∂f/∂y at (2, 5)?',num:{ans:7,tol:0.01,unit:''},
   steps:['Hold x fixed: ∂f/∂y = x² + 3.','2² + 3 = 7.']}
 ]
}
});
