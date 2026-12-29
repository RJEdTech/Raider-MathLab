BioLab.addReview({
crowdsize:{
 questions:[
  {id:'trap1',kind:'test',lvl:'bio',q:'A trapezoid has parallel sides 12 cm and 8 cm, and they are 5 cm apart. What is its area in square centimeters?',num:{ans:50,tol:0.01,unit:'cm²'},
   steps:['Average the parallel sides: (12 + 8) ÷ 2 = 10.','Multiply by the distance between them: 10 × 5 = 50 cm².']},
  {id:'lawn',kind:'real',lvl:'bio',q:'A lawn in front of a stage is 160 ft wide at the back, 100 ft at the stage and 90 ft deep. How many square feet is it?',num:{ans:11700,tol:1,unit:'sq ft'},
   steps:['(160 + 100) ÷ 2 = 130 ft average width.','130 × 90 = 11,700 square feet.'],lab:{set:{a:160,b:100,h:90,front:0,reveal:true},look:'Read <b>Area of the lawn</b>.'},verify:[['area',11700,1]]},
  {id:'count',kind:'real',lvl:'bio',q:'That 11,700-square-foot lawn holds a dense crowd at 4.5 square feet per person. About how many people is that?',num:{ans:2600,tol:5,unit:'people'},
   steps:['People = area ÷ space per person.','11,700 ÷ 4.5 = 2,600.'],lab:{set:{a:160,b:100,h:90,den:'dense',front:0,reveal:true},look:'Read <b>People that fit at this spacing</b>.'},verify:[['people',2600,5]]},
  {id:'claim',kind:'real',lvl:'bio',q:'A post claims 10,000 people were on that lawn. How many square feet would each person have, to two decimal places?',num:{ans:1.17,tol:0.01,unit:'sq ft'},
   steps:['11,700 ÷ 10,000 = 1.17 square feet each.','Shoulder to shoulder takes about 2.5, so the claim cannot be right.'],lab:{set:{a:160,b:100,h:90,claim:10000,reveal:true},look:'Read <b>Space per person the post’s number would need</b>.'},verify:[['need',1.17,0.01]]},
  {id:'width',kind:'test',lvl:'honors',q:'A trapezoid is 100 ft wide at one base and 160 ft at the other, 90 ft apart. How wide is it 30 ft from the shorter base?',num:{ans:120,tol:0.5,unit:'ft'},
   steps:['The width grows 60 ft over 90 ft: ⅔ ft per foot.','100 + ⅔ × 30 = 120 ft.']},
  {id:'zone',kind:'real',lvl:'honors',q:'The first 30 ft from the stage on that lawn is packed at 2.5 square feet per person. The zone is 100 ft wide at the stage and 120 ft wide at its back. How many people are in it?',num:{ans:1320,tol:3,unit:'people'},
   steps:['Zone area: (100 + 120) ÷ 2 × 30 = 3,300 square feet.','3,300 ÷ 2.5 = 1,320 people.'],lab:{set:{a:160,b:100,h:90,front:30,reveal:true},look:'Read <b>Area of the packed zone</b>.'},verify:[['af',3300,1]]},
  {id:'height',kind:'test',lvl:'honors',q:'A trapezoid-shaped plaza must hold 2,000 people at 5 square feet each. Its parallel sides are 120 ft and 80 ft. How far apart must they be?',num:{ans:100,tol:0.5,unit:'ft'},
   steps:['Area needed: 2,000 × 5 = 10,000 square feet.','10,000 = (120 + 80) ÷ 2 × h = 100h, so h = 100 ft.']},
  {id:'shoe',kind:'test',lvl:'ap',q:'A quadrilateral has vertices (0, 0), (8, 0), (6, 5) and (2, 5). What is its area?',num:{ans:30,tol:0.01,unit:''},
   steps:['Shoelace: sum of x·(next y) − (next x)·y = 0 + 40 + 20 + 0 = 60.','Half of 60 is 30.','Check: a trapezoid with parallel sides 8 and 4, 5 apart: (8 + 4) ÷ 2 × 5 = 30.']},
  {id:'lawnshoe',kind:'ap',lvl:'ap',q:'The lawn’s corners are (30, 0), (130, 0), (160, 90) and (0, 90), in feet. What area does the shoelace formula give?',num:{ans:11700,tol:1,unit:'sq ft'},
   steps:['Terms: 30·0 − 130·0 = 0; 130·90 − 160·0 = 11,700; 160·90 − 0·90 = 14,400; 0·0 − 30·90 = −2,700.','Sum 23,400, and half is 11,700.'],lab:{set:{a:160,b:100,h:90,reveal:true},look:'Read <b>Area from the corner coordinates</b>.'},verify:[['shoe',11700,1]]}
 ]
}
});
