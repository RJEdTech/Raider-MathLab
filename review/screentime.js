BioLab.addReview({
screentime:{
 questions:[
  {id:'se',kind:'test',lvl:'bio',q:'A random sample of 25 students has a standard deviation of 2 hours of daily screen time. What is the standard error of the mean, in hours?',num:{ans:0.4,tol:0.005,unit:'h'},
   steps:['Standard error = s ÷ √n.','2 ÷ √25 = 2 ÷ 5 = 0.4 hours.'],lab:{set:{n:25,sd:2,reveal:true},look:'Read <b>Standard error of the mean</b>.'},verify:[['se',0.4,0.005]]},
  {id:'me',kind:'test',lvl:'bio',q:'With n = 25, s = 2 hours and t* = 2.064, what is the 95% margin of error in minutes, to one decimal place?',num:{ans:49.5,tol:0.3,unit:'min'},
   steps:['2.064 × 2 ÷ √25 = 0.826 hours.','0.826 × 60 = 49.5 minutes.'],lab:{set:{n:25,sd:2,reveal:true},look:'Read <b>Margin of error</b>.'},verify:[['me',49.5,0.3]]},
  {id:'big',kind:'real',lvl:'bio',q:'You survey 100 students instead of 25, with the same spread. Roughly what happens to the margin of error?',choices:['It is cut to about a quarter','It is cut to about half','It stays the same'],correct:1,
   steps:['The margin depends on √n.','√100 is twice √25, so the margin is about half (a bit less, because t* also drops).']},
  {id:'lo',kind:'test',lvl:'honors',q:'A sample of 25 has mean 5.4 hours, s = 2 hours and t* = 2.064. What is the low end of the 95% interval, in hours, to two decimal places?',num:{ans:4.57,tol:0.01,unit:'h'},
   steps:['Margin: 2.064 × 0.4 = 0.826 hours.','5.4 − 0.826 = 4.57 hours.'],lab:{set:{n:25,sd:2,xbar:5.4,reveal:true},look:'Read <b>Interval: low end</b>.'},verify:[['lo',4.57,0.01]]},
  {id:'claim',kind:'real',lvl:'honors',q:'The interval runs from 4.57 to 6.23 hours. A news story says students at your school average more than 5 hours a day. Does your sample back that up?',choices:['Yes, because 5.4 is more than 5','No, because 5 is inside the interval','Yes, because most of the interval is above 5'],correct:1,
   steps:['Every value in the interval is plausible for the true average.','Some of those values are below 5, so the sample cannot settle it.']},
  {id:'interp',kind:'test',lvl:'honors',q:'Which statement about a 95% interval of 4.57 to 6.23 hours is correct?',choices:['95% of students have between 4.57 and 6.23 hours of screen time','We are 95% confident the school’s average is between 4.57 and 6.23 hours','There is a 95% chance the sample average is between 4.57 and 6.23 hours'],correct:1,
   steps:['The interval is about the average of the whole school.','It says nothing about individual students, most of whom fall outside it.']},
  {id:'conf',kind:'ap',lvl:'ap',q:'For n = 25 and s = 2 hours, t* for 99% confidence is 2.797. What is the 99% margin of error in minutes, to one decimal place?',num:{ans:67.1,tol:0.3,unit:'min'},
   steps:['2.797 × 0.4 = 1.119 hours.','1.119 × 60 = 67.1 minutes.'],lab:{set:{n:25,sd:2,conf:99,reveal:true},look:'Read <b>Margin of error</b>.'},verify:[['me',67.1,0.3]]},
  {id:'need',kind:'ap',lvl:'ap',q:'You want a 95% margin of 15 minutes (0.25 hours) and expect s = 2 hours. Using z* = 1.96, how many students do you need? Round up.',num:{ans:246,tol:0.5,unit:''},
   steps:['n = (z* × s ÷ E)² = (1.96 × 2 ÷ 0.25)².','15.68² = 245.9, so 246 students.'],lab:{set:{sd:2,conf:95,target:15,reveal:true},look:'Read <b>Sample needed for the margin you want</b>.'},verify:[['need',246,0.5]]},
  {id:'cond',kind:'ap',lvl:'ap',q:'You collected the 25 screen times by asking students at your lunch table. Which condition for the t-interval fails?',choices:['The sample is not random','The sample is too large','The standard deviation is unknown'],correct:0,
   steps:['Inference needs a random sample from the population.','Friends at one table share habits, so the interval does not describe the school.']}
 ]
}
});
