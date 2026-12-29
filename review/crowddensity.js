BioLab.addReview({
crowddensity:{
 questions:[
  {id:'const',kind:'test',lvl:'bio',q:'Evaluate the double integral of the constant 3 over a rectangle 10 by 4.',num:{ans:120,tol:0.01,unit:''},
   steps:['A constant times the area.','3 × 40 = 120.']},
  {id:'count',kind:'real',lvl:'bio',q:'Crowd density on an 80 m by 50 m field is 0.5 + 4·(x/80)·(y/50) people per square meter. How many people are on the field?',num:{ans:6000,tol:2,unit:'people'},
   steps:['Average of (x/80)(y/50) over the field is ½ × ½ = ¼.','Average density: 0.5 + 4 × ¼ = 1.5 per m².','4,000 × 1.5 = 6,000 people.'],lab:{set:{L:80,Wd:50,b:0.5,g:4,reveal:true},look:'Read <b>People on the field</b>.'},verify:[['vol',6000,2]]},
  {id:'peak',kind:'real',lvl:'bio',q:'For that field, what is the density at the front corner (80, 50), in people per square meter?',num:{ans:4.5,tol:0.01,unit:'per m²'},
   steps:['Put x = 80 and y = 50 into the rule.','0.5 + 4 × 1 × 1 = 4.5.'],lab:{set:{L:80,Wd:50,b:0.5,g:4,reveal:true},look:'Read <b>Density at the front corner</b>.'},verify:[['peak',4.5,0.01]]},
  {id:'avg',kind:'test',lvl:'bio',q:'A density has a double integral of 600 over a region of area 150. What is its average value on the region?',num:{ans:4,tol:0.01,unit:''},
   steps:['Average value = integral ÷ area.','600 ÷ 150 = 4.']},
  {id:'riemann',kind:'test',lvl:'honors',q:'For the field above, a 4 × 4 grid sampled at each box’s low corner counts how many people?',num:{ans:4250,tol:2,unit:'people'},
   steps:['The low-corner sum is L·W·(b + g·((n − 1)/(2n))²).','((4 − 1)/8)² = 0.140625, so 4,000 × (0.5 + 0.5625) = 4,250.'],lab:{set:{L:80,Wd:50,b:0.5,g:4,n:4,reveal:true},look:'Read <b>Box-by-box count</b>.'},verify:[['vn',4250,2]]},
  {id:'under',kind:'test',lvl:'honors',q:'Why is that 4 × 4 count below the true 6,000?',choices:['The boxes are too big to count','Each box is given the density at its thinnest corner','Riemann sums are always too low'],correct:1,
   steps:['Density increases in both x and y.','The low corner is the minimum on each box, so every term is an underestimate.']},
  {id:'mid',kind:'test',lvl:'honors',q:'With a single box sampled at its center, what count does the estimate give for this field?',num:{ans:6000,tol:2,unit:'people'},
   steps:['Density at the center (40, 25) is 0.5 + 4 × ½ × ½ = 1.5 per m².','4,000 × 1.5 = 6,000: exact, because for this density the center value equals the average.']},
  {id:'iter',kind:'ap',lvl:'ap',q:'Evaluate ∫₀¹ ∫₀² (x + y) dx dy.',num:{ans:3,tol:0.01,unit:''},
   steps:['Inner: ∫₀² (x + y) dx = 2 + 2y.','Outer: ∫₀¹ (2 + 2y) dy = 2 + 1 = 3.']},
  {id:'inner',kind:'ap',lvl:'ap',q:'Compute the inner integral ∫₀⁸⁰ (0.5 + xy/1,000) dx. What is the coefficient of y in the result?',num:{ans:3.2,tol:0.01,unit:''},
   steps:['∫₀⁸⁰ 0.5 dx = 40.','∫₀⁸⁰ (xy/1,000) dx = (y/1,000)(80²/2) = 3.2y.']},
  {id:'order',kind:'ap',lvl:'ap',q:'For a continuous function on a rectangle, ∫∫ f dx dy and ∫∫ f dy dx are…',choices:['Always equal','Equal only for polynomials','Never equal'],correct:0,
   steps:['This is Fubini’s theorem.','On a rectangle the order of integration can be switched.']}
 ]
}
});
