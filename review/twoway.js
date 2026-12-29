BioLab.addReview({
twoway:{
 questions:[
  {id:'exp1',kind:'test',lvl:'bio',q:'A poll of 200 students includes 100 seniors. Altogether 77 students said most of their phone time goes to messaging. If grade made no difference, how many seniors would you expect to say messaging?',num:{ans:38.5,tol:0.05,unit:'students'},
   steps:['Row total × column total ÷ grand total.','100 × 77 ÷ 200 = 38.5.'],lab:{set:{n:100,diff:50,reveal:true},look:'Read <b>Expected seniors who say messaging</b>.'},verify:[['e',38.5,0.05]]},
  {id:'pct',kind:'real',lvl:'bio',q:'40 of 100 ninth graders and 30 of 100 seniors say short videos. How many percentage points apart are the two grades?',num:{ans:10,tol:0.05,unit:'points'},
   steps:['40% − 30% = 10 percentage points.','Whether 10 points is more than luck depends on how many students were asked.']},
  {id:'same',kind:'real',lvl:'bio',q:'In a two-way table, the two grades have exactly the same percents in every column. What does that say?',choices:['Grade and the answer are strongly linked','Grade and the answer show no link in this poll','The poll was done wrong'],correct:1,
   steps:['Identical rows mean knowing the grade tells you nothing about the answer.','Every observed count equals its expected count.'],lab:{set:{diff:0,reveal:true},look:'Read <b>Chi-square</b>.'},verify:[['x2',0,0.01]]},
  {id:'marg',kind:'test',lvl:'bio',q:'A table has row totals 80 and 120 and one column total of 50. What is the expected count for the cell in the first row and that column?',num:{ans:20,tol:0.05,unit:''},
   steps:['Grand total: 80 + 120 = 200.','80 × 50 ÷ 200 = 20.']},
  {id:'part',kind:'test',lvl:'honors',q:'A cell has O = 42 and E = 38.5. How much does it add to chi-square, to two decimal places?',num:{ans:0.32,tol:0.01,unit:''},
   steps:['(42 − 38.5)² = 12.25.','12.25 ÷ 38.5 ≈ 0.32.']},
  {id:'x2',kind:'test',lvl:'honors',q:'With 100 students per grade, 9th graders answer 25, 40, 35 and seniors answer 28, 30, 42. What is chi-square, to two decimal places?',num:{ans:2.23,tol:0.02,unit:''},
   steps:['Expected counts: 26.5, 35 and 38.5 in each row.','Each column’s two cells add the same amount: 2 × (1.5² ÷ 26.5) + 2 × (5² ÷ 35) + 2 × (3.5² ÷ 38.5).','0.17 + 1.43 + 0.64 ≈ 2.23.'],lab:{set:{n:100,diff:50,reveal:true},look:'Read <b>Chi-square</b>.'},verify:[['x2',2.23,0.02]]},
  {id:'big',kind:'real',lvl:'honors',q:'The same percents come from a poll three times as large. What happens to chi-square?',choices:['It stays the same','It triples','It is divided by three'],correct:1,
   steps:['Every O and E triples, so each (O − E)² is multiplied by 9 and each E by 3.','9 ÷ 3 = 3: chi-square triples, to about 6.70, which is past the 5.99 cutoff.']},
  {id:'df',kind:'ap',lvl:'ap',q:'A table compares 4 grades across 3 kinds of phone use. How many degrees of freedom?',num:{ans:6,tol:0.01,unit:''},
   steps:['df = (rows − 1)(columns − 1).','(4 − 1)(3 − 1) = 6.']},
  {id:'pval',kind:'ap',lvl:'ap',q:'For a 2 × 3 table the p-value is e^(−χ²/2). What is the p-value when χ² = 5.99, to two decimal places?',num:{ans:0.05,tol:0.005,unit:''},
   steps:['e^(−5.99 ÷ 2) = e^(−2.995).','≈ 0.050: this is why 5.99 is the 5% cutoff for 2 degrees of freedom.']},
  {id:'cond',kind:'ap',lvl:'ap',q:'Which condition must hold for the chi-square test to be reliable?',choices:['Every observed count is at least 30','Every expected count is at least 5','The table is square'],correct:1,
   steps:['The chi-square approximation depends on the expected counts.','The usual rule is all expected counts at least 5.']}
 ]
}
});
