BioLab.addReview({
yardarea:{
 questions:[
  {id:'trap1',kind:'test',lvl:'bio',q:'A trapezoid has parallel sides 12 cm and 8 cm, and they are 5 cm apart. What is its area in square centimeters?',num:{ans:50,tol:0.01,unit:'cm²'},
   steps:['Average the parallel sides: (12 + 8) ÷ 2 = 10.','Multiply by the distance between them: 10 × 5 = 50 cm².']},
  {id:'yard',kind:'real',lvl:'bio',q:'A yard is 60 ft wide at the back, 36 ft wide at the front and 40 ft deep. How many square feet is it?',num:{ans:1920,tol:0.5,unit:'sq ft'},
   steps:['(60 + 36) ÷ 2 = 48 ft average width.','48 × 40 = 1,920 square feet.'],lab:{set:{a:60,b:36,h:40,reveal:true},look:'Read <b>Area of the yard</b>.'},verify:[['area',1920,0.5]]},
  {id:'rolls',kind:'real',lvl:'bio',q:'A yard is 1,265 square feet. Sod rolls cover 10 square feet each. How many rolls must you buy?',num:{ans:127,tol:0.01,unit:'rolls'},
   steps:['1,265 ÷ 10 = 126.5.','You cannot buy half a roll, so round up: 127.']},
  {id:'rect',kind:'test',lvl:'bio',q:'If both parallel sides of a trapezoid are 20 ft and they are 15 ft apart, what is the area in square feet?',num:{ans:300,tol:0.01,unit:'sq ft'},
   steps:['(20 + 20) ÷ 2 = 20.','20 × 15 = 300. With equal sides the rule is just length × width.'],lab:{set:{a:20,b:20,h:20,reveal:true},look:'Set both sides equal and compare with a rectangle.'}},
  {id:'pieces',kind:'test',lvl:'honors',q:'A trapezoid with parallel sides 30 ft and 18 ft, 10 ft apart, is cut into a rectangle and two triangles. What is the total area of the two triangles, in square feet?',num:{ans:60,tol:0.01,unit:'sq ft'},
   steps:['The rectangle is 18 × 10 = 180.','The whole trapezoid is (30 + 18) ÷ 2 × 10 = 240.','Triangles: 240 − 180 = 60. Check: ½ × (30 − 18) × 10 = 60.']},
  {id:'lean',kind:'test',lvl:'honors',q:'One of the parallel sides of a trapezoid is slid sideways, staying parallel and the same length. What happens to the area?',choices:['It increases','It decreases','It stays the same'],correct:2,
   steps:['The area depends only on the two parallel lengths and the distance between them.','None of those changed.'],lab:{set:{shift:24,reveal:true},look:'Slide the front edge and watch <b>Area of the yard</b>.'}},
  {id:'height',kind:'real',lvl:'honors',q:'A trapezoid-shaped patio must be 420 square feet. Its parallel sides are 24 ft and 18 ft. How far apart must they be, in feet?',num:{ans:20,tol:0.01,unit:'ft'},
   steps:['420 = (24 + 18) ÷ 2 × h = 21h.','h = 420 ÷ 21 = 20 ft.']},
  {id:'shoe',kind:'test',lvl:'ap',q:'A quadrilateral has vertices (0, 0), (8, 0), (6, 5) and (2, 5). What is its area?',num:{ans:30,tol:0.01,unit:''},
   steps:['Shoelace: sum of x·(next y) − (next x)·y = 0 + 40 + 20 + 0 = 60.','Half of 60 is 30.','Check: a trapezoid with parallel sides 8 and 4, 5 apart: (8 + 4) ÷ 2 × 5 = 30.']},
  {id:'tri',kind:'test',lvl:'ap',q:'A triangle has vertices (1, 1), (7, 1) and (4, 9). What is its area?',num:{ans:24,tol:0.01,unit:''},
   steps:['Base from (1, 1) to (7, 1) is 6. Height is 9 − 1 = 8.','½ × 6 × 8 = 24.']}
 ]
}
});
