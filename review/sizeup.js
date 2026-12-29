BioLab.addReview({
sizeup:{
 questions:[
  {id:'vol',kind:'test',lvl:'bio',q:'A cylinder has radius 3 cm and height 10 cm. What is its volume in cubic centimeters, to the nearest whole number?',num:{ans:283,tol:0.6,unit:'cm³'},
   steps:['V = π × r × r × h = π × 3 × 3 × 10.','90π ≈ 282.7, so about 283 cm³.']},
  {id:'unit',kind:'real',lvl:'bio',q:'A 20-ounce drink costs $3.00 and a 32-ounce drink costs $4.00. What is the price per ounce of the larger drink, in cents?',num:{ans:12.5,tol:0.05,unit:'¢'},
   steps:['$4.00 ÷ 32 = $0.125.','12.5¢ an ounce. The smaller is $3.00 ÷ 20 = 15¢ an ounce.']},
  {id:'double',kind:'real',lvl:'bio',q:'A candle is twice as wide and twice as tall as another of the same shape. How many times as much wax does it contain?',choices:['2','4','8'],correct:2,
   steps:['Twice as wide doubles it in two directions, twice as tall in the third.','2 × 2 × 2 = 8.'],lab:{set:{k:2,grow:'all',reveal:true},look:'Read <b>Large ÷ small</b>.'},verify:[['ratio',8,0.01]]},
  {id:'radius',kind:'test',lvl:'bio',q:'The radius of a cylinder is doubled and its height is unchanged. How many times as large is the volume?',choices:['2','4','8'],correct:1,
   steps:['V = πr²h. Doubling r multiplies r² by 4.','The volume is 4 times as large.']},
  {id:'k3',kind:'test',lvl:'honors',q:'Two similar cans have a scale factor of 1.2. The smaller holds 250 mL. How many mL does the larger hold?',num:{ans:432,tol:0.5,unit:'mL'},
   steps:['Volume scales by k³ = 1.2³ = 1.728.','250 × 1.728 = 432 mL.']},
  {id:'findk',kind:'test',lvl:'honors',q:'A large bottle holds 8 times as much as a similar small bottle. The small is 6 inches tall. How tall is the large, in inches?',num:{ans:12,tol:0.01,unit:'in'},
   steps:['k³ = 8, so k = 2.','6 × 2 = 12 inches.']},
  {id:'tallonly',kind:'real',lvl:'honors',q:'A “tall” cup is 1.25 times as tall as the regular and no wider. The regular holds 16 ounces. How many ounces does the tall hold?',num:{ans:20,tol:0.05,unit:'oz'},
   steps:['Only one dimension grew, so volume is multiplied by 1.25.','16 × 1.25 = 20 ounces.'],lab:{set:{k:1.25,grow:'tall',reveal:true},look:'Read <b>Large ÷ small</b>.'},verify:[['ratio',1.25,0.01]]},
  {id:'area',kind:'test',lvl:'ap',q:'Two similar boxes have a scale factor of 3. The small one needs 2 square feet of cardboard. How many square feet does the large one need?',num:{ans:18,tol:0.01,unit:'sq ft'},
   steps:['Surface area scales by k² = 9.','2 × 9 = 18 square feet. It holds 27 times as much.']},
  {id:'ratio',kind:'test',lvl:'ap',q:'A solid is scaled by k = 4. By what factor does its surface-area-to-volume ratio change?',choices:['It is multiplied by 4','It is divided by 4','It does not change'],correct:1,
   steps:['Surface × 16, volume × 64.','16 ÷ 64 = 1/4: the ratio is divided by k.']}
 ]
}
});
