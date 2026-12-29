BioLab.addReview({
micpattern:{
 questions:[
  {id:'side',kind:'real',lvl:'bio',q:'A cardioid mic follows r = (1 + cos θ) ÷ 2. What percent does it pick up from the side, at 90°?',num:{ans:50,tol:0.5,unit:'%'},
   steps:['cos 90° = 0.','r = (1 + 0) ÷ 2 = 0.5, so 50%.'],lab:{set:{ang:90,pat:'card',reveal:true},look:'Read <b>Pickup as a percent</b>.'},verify:[['pct',50,0.5]]},
  {id:'back',kind:'real',lvl:'bio',q:'For the same mic, what is r for a sound from directly behind, at 180°?',num:{ans:0,tol:0.005,unit:''},
   steps:['cos 180° = −1.','r = (1 − 1) ÷ 2 = 0: no pickup.'],lab:{set:{ang:180,pat:'card',reveal:true},look:'Read <b>Pickup compared with the front, r</b>.'},verify:[['r',0,0.005]]},
  {id:'read',kind:'test',lvl:'bio',q:'On a polar graph, what do the two numbers in a point (r, θ) mean?',choices:['Across and up','Distance from the center and direction','Slope and intercept'],correct:1,
   steps:['r is how far the point is from the center (the pole).','θ is the angle of its direction, measured from the positive x-axis.']},
  {id:'r120',kind:'test',lvl:'bio',q:'Evaluate r = (1 + cos θ) ÷ 2 at θ = 120°. Use cos 120° = −0.5.',num:{ans:0.25,tol:0.005,unit:''},
   steps:['1 + (−0.5) = 0.5.','0.5 ÷ 2 = 0.25.'],lab:{set:{ang:120,pat:'card',reveal:true},look:'Read <b>Pickup compared with the front, r</b>.'},verify:[['r',0.25,0.005]]},
  {id:'fig8',kind:'test',lvl:'honors',q:'A figure-8 mic follows r = |cos θ|. At which of these angles does it pick up nothing?',choices:['0°','90°','180°'],correct:1,
   steps:['cos 90° = 0, so r = 0.','At 0° and 180°, |cos θ| = 1.'],lab:{set:{ang:90,pat:'fig8',reveal:true},look:'Read <b>Pickup compared with the front, r</b>.'},verify:[['r',0,0.005]]},
  {id:'max',kind:'test',lvl:'honors',q:'What is the largest value of r = 3 + 2 cos θ?',num:{ans:5,tol:0.01,unit:''},
   steps:['cos θ is at most 1.','3 + 2 × 1 = 5, at θ = 0°.']},
  {id:'circle',kind:'test',lvl:'honors',q:'What shape is the polar graph of r = 4?',choices:['A horizontal line','A circle of radius 4 centered at the pole','A spiral'],correct:1,
   steps:['Every direction has the same distance, 4.','That is a circle of radius 4.']},
  {id:'xy',kind:'test',lvl:'ap',q:'Convert the polar point r = 6, θ = 60° to rectangular form. What is x?',num:{ans:3,tol:0.01,unit:''},
   steps:['x = r cos θ = 6 × 0.5 = 3.','y = r sin θ = 6 × 0.866 ≈ 5.196.']},
  {id:'toPolar',kind:'test',lvl:'ap',q:'Convert the point (3, 4) to polar form. What is r?',num:{ans:5,tol:0.01,unit:''},
   steps:['r = √(x² + y²) = √(9 + 16).','r = 5, with θ = tan⁻¹(4 ÷ 3) ≈ 53.1°.']},
  {id:'cardxy',kind:'ap',lvl:'ap',q:'For r = (1 + cos θ) ÷ 2 at θ = 60°, what is y, to three decimal places?',num:{ans:0.65,tol:0.002,unit:''},
   steps:['r = (1 + 0.5) ÷ 2 = 0.75.','y = r sin θ = 0.75 × 0.8660 ≈ 0.650.'],lab:{set:{ang:60,pat:'card',reveal:true},look:'Read <b>y = r sin θ</b>.'},verify:[['y',0.65,0.002]]}
 ]
}
});
