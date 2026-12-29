BioLab.addReview({
abtest:{
 questions:[
  {id:'gap',kind:'real',lvl:'bio',q:'50 of 1,000 viewers clicked the old thumbnail and 65 of 1,000 clicked the new one. What is the gap, in percentage points?',num:{ans:1.5,tol:0.01,unit:'points'},
   steps:['50 ÷ 1,000 = 5% and 65 ÷ 1,000 = 6.5%.','6.5 − 5 = 1.5 percentage points.'],lab:{set:{n:1000,p1:5,p2:6.5,reveal:true},look:'Read <b>Gap between the thumbnails</b>.'},verify:[['gap',1.5,0.01]]},
  {id:'ratio',kind:'test',lvl:'bio',q:'A 1.5-point gap, when luck typically makes a 1.04-point gap. How many times the typical luck is it, to two decimal places?',num:{ans:1.44,tol:0.01,unit:''},
   steps:['1.5 ÷ 1.04 = 1.44.','Under about 2, luck is still a reasonable explanation.'],lab:{set:{n:1000,p1:5,p2:6.5,reveal:true},look:'Read <b>Gap ÷ typical luck (z)</b>.'},verify:[['z',1.44,0.01]]},
  {id:'bigger',kind:'real',lvl:'bio',q:'You keep the same two click rates and wait for four times as many viewers. What happens to the gap luck typically makes?',choices:['It doubles','It is cut in half','It stays the same'],correct:1,
   steps:['Typical luck shrinks like 1 ÷ √n.','Four times the viewers: √4 = 2, so it is cut in half.'],lab:{set:{n:4000,p1:5,p2:6.5,reveal:true},look:'Read <b>Typical gap from luck alone</b>.'},verify:[['se',0.52,0.01]]},
  {id:'random',kind:'real',lvl:'bio',q:'Why should the two thumbnails be shown to viewers picked at random, instead of the old one this week and the new one next week?',choices:['It is faster','So the two groups differ only by luck, not by what else changed that week','Random groups make the gap bigger'],correct:1,
   steps:['A different week has different viewers, trends and competing videos.','Random assignment at the same time removes those explanations.']},
  {id:'pool',kind:'test',lvl:'honors',q:'x₁ = 50 of 1,000 and x₂ = 65 of 1,000. What is the pooled proportion, to four decimal places?',num:{ans:0.0575,tol:0.0002,unit:''},
   steps:['(50 + 65) ÷ (1,000 + 1,000) = 115 ÷ 2,000.','0.0575.']},
  {id:'se',kind:'test',lvl:'honors',q:'With pooled p̂ = 0.0575 and 1,000 in each group, what is the standard error of the difference, to four decimal places?',num:{ans:0.0104,tol:0.0001,unit:''},
   steps:['SE = √(0.0575 × 0.9425 × (1/1,000 + 1/1,000)).','√(0.0001084) ≈ 0.0104.']},
  {id:'z2',kind:'test',lvl:'honors',q:'200 of 4,000 and 260 of 4,000 click. What is z, to two decimal places?',num:{ans:2.88,tol:0.01,unit:''},
   steps:['p̂ = 460 ÷ 8,000 = 0.0575. SE = √(0.0575 × 0.9425 × 2 ÷ 4,000) ≈ 0.00521.','z = 0.015 ÷ 0.00521 ≈ 2.88.'],lab:{set:{n:4000,p1:5,p2:6.5,reveal:true},look:'Read <b>Gap ÷ typical luck (z)</b>.'},verify:[['z',2.88,0.01]]},
  {id:'hyp',kind:'ap',lvl:'ap',q:'Which pair of hypotheses fits a two-sided test of whether the thumbnails differ?',choices:['H₀: p₁ = p₂; Hₐ: p₁ ≠ p₂','H₀: p̂₁ = p̂₂; Hₐ: p̂₁ ≠ p̂₂','H₀: p₁ ≠ p₂; Hₐ: p₁ = p₂'],correct:0,
   steps:['Hypotheses are about the true proportions, p, not the sample values, p̂.','The null says no difference.']},
  {id:'pmean',kind:'ap',lvl:'ap',q:'A test gives a p-value of 0.10. Which statement is correct?',choices:['There is a 10% chance the thumbnails are equally good','If the thumbnails were equally good, a gap at least this large would occur about 10% of the time','The new thumbnail is better with 90% confidence'],correct:1,
   steps:['The p-value is computed assuming H₀ is true.','It is the chance of data this extreme, not the chance that H₀ is true.']},
  {id:'cond',kind:'ap',lvl:'ap',q:'One thumbnail was shown to 100 viewers and only 4 clicked. Which condition for the z-test fails?',choices:['Random assignment','At least about 10 successes and 10 failures in each group','Equal group sizes'],correct:1,
   steps:['The normal approximation needs enough successes and failures.','4 successes is fewer than 10.']}
 ]
}
});
