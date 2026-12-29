BioLab.addReview({
abtest:{
 questions:[
  {id:'gap',kind:'real',lvl:'bio',q:'20 of 100 students signed up after the plain flyer and 30 of 100 after the new one. What is the gap, in percentage points?',num:{ans:10,tol:0.05,unit:'points'},
   steps:['20 ÷ 100 = 20% and 30 ÷ 100 = 30%.','30 − 20 = 10 percentage points.'],lab:{set:{n:100,p1:20,p2:30,reveal:true},look:'Read <b>Gap between the flyers</b>.'},verify:[['gap',10,0.05]]},
  {id:'ratio',kind:'test',lvl:'bio',q:'A 10-point gap, when luck typically makes a 6.12-point gap. How many times the typical luck is it, to two decimal places?',num:{ans:1.63,tol:0.01,unit:''},
   steps:['10 ÷ 6.12 = 1.63.','Under about 2, luck is still a reasonable explanation.'],lab:{set:{n:100,p1:20,p2:30,reveal:true},look:'Read <b>Gap ÷ typical luck (z)</b>.'},verify:[['z',1.63,0.01]]},
  {id:'bigger',kind:'real',lvl:'bio',q:'You keep the same two percents and survey four times as many students. What happens to the gap luck typically makes?',choices:['It doubles','It is cut in half','It stays the same'],correct:1,
   steps:['Typical luck shrinks like 1 ÷ √n.','Four times the students: √4 = 2, so it is cut in half.'],lab:{set:{n:400,p1:20,p2:30,reveal:true},look:'Read <b>Typical gap from luck alone</b>.'},verify:[['se',3.06,0.02]]},
  {id:'random',kind:'real',lvl:'bio',q:'Why hand out the two flyers by coin flip instead of giving the new one to your friends?',choices:['It is faster','So the two groups differ only by luck, not by who they are','Coin flips make the gap bigger'],correct:1,
   steps:['If friends get the new flyer, a higher sign-up rate could be friendship, not the flyer.','Random assignment removes that explanation.']},
  {id:'pool',kind:'test',lvl:'honors',q:'x₁ = 20 of 100 and x₂ = 30 of 100. What is the pooled proportion?',num:{ans:0.25,tol:0.001,unit:''},
   steps:['(20 + 30) ÷ (100 + 100) = 50 ÷ 200.','0.25.']},
  {id:'se',kind:'test',lvl:'honors',q:'With pooled p̂ = 0.25 and 100 in each group, what is the standard error of the difference, to three decimal places?',num:{ans:0.061,tol:0.001,unit:''},
   steps:['SE = √(0.25 × 0.75 × (1/100 + 1/100)).','√(0.1875 × 0.02) = √0.00375 ≈ 0.061.']},
  {id:'z2',kind:'test',lvl:'honors',q:'80 of 400 and 120 of 400 sign up. What is z, to two decimal places?',num:{ans:3.27,tol:0.01,unit:''},
   steps:['p̂ = 200 ÷ 800 = 0.25. SE = √(0.25 × 0.75 × 2 ÷ 400) ≈ 0.0306.','z = 0.10 ÷ 0.0306 ≈ 3.27.'],lab:{set:{n:400,p1:20,p2:30,reveal:true},look:'Read <b>Gap ÷ typical luck (z)</b>.'},verify:[['z',3.27,0.01]]},
  {id:'hyp',kind:'ap',lvl:'ap',q:'Which pair of hypotheses fits a two-sided test of whether the flyers differ?',choices:['H₀: p₁ = p₂; Hₐ: p₁ ≠ p₂','H₀: p̂₁ = p̂₂; Hₐ: p̂₁ ≠ p̂₂','H₀: p₁ ≠ p₂; Hₐ: p₁ = p₂'],correct:0,
   steps:['Hypotheses are about the true proportions, p, not the sample values, p̂.','The null says no difference.']},
  {id:'pmean',kind:'ap',lvl:'ap',q:'A test gives a p-value of 0.10. Which statement is correct?',choices:['There is a 10% chance the flyers are equally good','If the flyers were equally good, a gap at least this large would occur about 10% of the time','The new flyer is better with 90% confidence'],correct:1,
   steps:['The p-value is computed assuming H₀ is true.','It is the chance of data this extreme, not the chance that H₀ is true.']},
  {id:'cond',kind:'ap',lvl:'ap',q:'One group has 40 students and only 4 signed up. Which condition for the z-test fails?',choices:['Random assignment','At least about 10 successes and 10 failures in each group','Equal group sizes'],correct:1,
   steps:['The normal approximation needs enough successes and failures.','4 successes is fewer than 10.']}
 ]
}
});
