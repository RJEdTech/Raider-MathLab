BioLab.addReview({
summerpay:{
 questions:[
  {id:'eval1',kind:'test',lvl:'bio',q:'Evaluate 200x² + 100x when x = 1.5.',num:{ans:600,tol:0.01,unit:''},
   steps:['x² = 1.5 × 1.5 = 2.25.','200 × 2.25 = 450 and 100 × 1.5 = 150.','450 + 150 = 600.']},
  {id:'bal',kind:'real',lvl:'bio',q:'You deposit $1,200, $1,500 and $2,000 at the ends of three summers. The account multiplies the balance by 1.04 each year. What is the balance one year after the last deposit, to the nearest cent?',num:{ans:5052.24,tol:0.02,unit:'$'},
   steps:['1200 × 1.04³ = 1200 × 1.124864 = 1,349.84.','1500 × 1.04² = 1500 × 1.0816 = 1,622.40.','2000 × 1.04 = 2,080.00.','Sum: $5,052.24.'],lab:{set:{d1:1200,d2:1500,d3:2000,rate:4,reveal:true},look:'Read <b>Balance at graduation</b>.'},verify:[['tot',5052.24,0.02]]},
  {id:'zero',kind:'real',lvl:'bio',q:'The account pays 0% interest. You deposit $1,200, $1,500 and $2,000. What does 1200x³ + 1500x² + 2000x equal?',num:{ans:4700,tol:0.01,unit:'$'},
   steps:['At 0% the growth factor is x = 1.','Every power of 1 is 1, so the polynomial is just 1200 + 1500 + 2000.','$4,700: exactly what you put in.'],lab:{set:{d1:1200,d2:1500,d3:2000,rate:0,reveal:true},look:'Read <b>Balance at graduation</b>.'},verify:[['tot',4700,0.01]]},
  {id:'order',kind:'test',lvl:'bio',q:'To evaluate 3x² + 5 at x = 4, which step comes first?',choices:['Multiply 3 × 4','Square the 4','Add 5'],correct:1,
   steps:['Powers come before multiplication.','4² = 16, then 3 × 16 = 48, then 48 + 5 = 53.']},
  {id:'add',kind:'test',lvl:'honors',q:'Add (1200x³ + 1500x² + 2000x) + (300x³ + 500x). What is the coefficient of x in the sum?',num:{ans:2500,tol:0.01,unit:''},
   steps:['Combine like terms: same power of x.','x terms: 2000x + 500x = 2500x.','Sum: 1500x³ + 1500x² + 2500x.']},
  {id:'sub',kind:'test',lvl:'honors',q:'Subtract (4x² + 7x − 2) − (x² − 3x + 5). What is the constant term of the result?',num:{ans:-7,tol:0.01,unit:''},
   steps:['Subtracting changes every sign in the second polynomial: −x² + 3x − 5.','Constants: −2 − 5 = −7.','Result: 3x² + 10x − 7.']},
  {id:'deg',kind:'test',lvl:'honors',q:'A student saves for five summers and graduates one year after the last deposit. What is the degree of the balance polynomial?',choices:['4','5','15'],correct:1,
   steps:['The first deposit waits five years, so its term is x⁵.','The degree is the highest power: 5.']},
  {id:'nest',kind:'test',lvl:'ap',q:'Evaluate ((2x + 3)x + 4)x at x = 2.',num:{ans:36,tol:0.01,unit:''},
   steps:['Inside out: 2 × 2 + 3 = 7.','7 × 2 + 4 = 18.','18 × 2 = 36. It equals 2x³ + 3x² + 4x at x = 2: 16 + 12 + 8.']},
  {id:'sens',kind:'real',lvl:'ap',q:'A deposit of $1,000 grows for 3 years. How much more does it become at 5% a year than at 4%, to the nearest cent?',num:{ans:1000*(1.05**3-1.04**3),tol:0.02,unit:'$'},
   steps:['At 5%: 1000 × 1.05³ = 1,157.63.','At 4%: 1000 × 1.04³ = 1,124.86.','Difference: about $32.76.']}
 ]
}
});
