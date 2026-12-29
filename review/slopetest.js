BioLab.addReview({
slopetest:{
 questions:[
  {id:'read',kind:'real',lvl:'bio',q:'A trend line through a sleep log has slope 3. What does that mean?',choices:['Students who slept 3 hours scored best','Each extra hour of sleep goes with about 3 more points, in this sample','Sleep causes 3 more points'],correct:1,
   steps:['Slope is rise over run: points per hour.','It describes this sample and does not by itself show cause.']},
  {id:'t1',kind:'test',lvl:'bio',q:'A slope of 3.6 has a typical wobble of 1.5. How many wobbles from zero is it?',num:{ans:2.4,tol:0.01,unit:''},
   steps:['3.6 ÷ 1.5 = 2.4.','More than about 2 is hard to blame on luck.']},
  {id:'n',kind:'real',lvl:'bio',q:'You add 40 more classmates to the sleep log and the slope stays about the same. What happens to its wobble?',choices:['It gets smaller','It gets larger','It does not change'],correct:0,
   steps:['More data pins the line down.','The standard error shrinks, so the same slope is stronger evidence.']},
  {id:'cause',kind:'real',lvl:'bio',q:'A sleep log shows a real upward trend. Which conclusion is safe?',choices:['Sleeping more will raise anyone’s score','Students who slept more tended to score higher','Low scores cause poor sleep'],correct:1,
   steps:['The log only observed students; nobody was assigned a bedtime.','It shows the two go together, not which causes which.']},
  {id:'t2',kind:'test',lvl:'honors',q:'A regression gives b = 1.8 and SE = 0.45. What is t?',num:{ans:4,tol:0.01,unit:''},
   steps:['t = b ÷ SE.','1.8 ÷ 0.45 = 4.']},
  {id:'se',kind:'test',lvl:'honors',q:'For a regression, s = 9 and √Σ(x − x̄)² = 4.5. What is the standard error of the slope?',num:{ans:2,tol:0.01,unit:''},
   steps:['SE = s ÷ √Σ(x − x̄)².','9 ÷ 4.5 = 2.']},
  {id:'spread',kind:'test',lvl:'honors',q:'Two studies have the same scatter and sample size. In one, sleep ranges from 5 to 9 hours. In the other, from 6.5 to 7.5. Which gives the smaller standard error for the slope?',choices:['The wider range of sleep','The narrower range of sleep','They are equal'],correct:0,
   steps:['SE = s ÷ √Σ(x − x̄)².','Spreading the x-values out makes the denominator larger and SE smaller.']},
  {id:'df',kind:'ap',lvl:'ap',q:'A slope is tested with data from 14 students. How many degrees of freedom?',num:{ans:12,tol:0.01,unit:''},
   steps:['df = n − 2.','14 − 2 = 12.']},
  {id:'ci',kind:'ap',lvl:'ap',q:'b = 3.0, SE = 1.2 and t* = 2.228 for 10 degrees of freedom. What is the upper end of the 95% confidence interval, to two decimal places?',num:{ans:5.67,tol:0.01,unit:''},
   steps:['Margin: 2.228 × 1.2 ≈ 2.67.','3.0 + 2.67 = 5.67 (the lower end is 0.33).']},
  {id:'hyp',kind:'ap',lvl:'ap',q:'What is the null hypothesis in a test for a linear relationship?',choices:['H₀: β = 0','H₀: b = 0','H₀: r = 1'],correct:0,
   steps:['The hypothesis is about the true slope β, not the sample slope b.','β = 0 means no linear relationship.']}
 ]
}
});
