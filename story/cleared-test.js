/* Test yourself questions for "How sure is 'cleared'?" Steps are 1-based story steps. */
TestYourself.mount({lab:'MathLab',id:'cleared',title:'Raider MathLab · How sure is “cleared”?',el:'#ty',scrollTo:'#story',go:i=>window.Story.go(i),
 questions:[
 {q:'A school has 1,200 lockers. Custodians check 60 at random and find 3 broken locks. About how many lockers in the school have broken locks?',answer:60,tol:1,unit:'lockers',
  hint:v=>Math.abs(v-3)<.5?'That is only the ones you checked. Scale up to all 1,200.':'3 ÷ 60 × 1,200.',step:2,stepName:'estimate the total',
  why:'3 ÷ 60 = 5% of the lockers checked. 5% of 1,200 = 60.'},
 {q:'If 2% of squares hide a bomb, what is the chance that 50 randomly chosen squares are all clean? (to the nearest percent)',answer:36,tol:1.5,unit:'%',
  hint:v=>Math.abs(v-2)<1||Math.abs(v-100)<1?'Use (1 − 0.02) raised to the 50th power.':'0.98⁵⁰. Use a calculator’s ^ key.',step:3,stepName:'how likely is it to find nothing',
  why:'0.98⁵⁰ ≈ 0.364, about 36%. More than a third of the time, a 50-square sample would find nothing even though bombs are there.'},
 {q:'A free game drops a rare skin 1% of the time. You open 100 loot boxes. What is the chance you get none?',choices:['About 37%','0%','1%','About 99%'],answer:0,
  hint:'Same math as step 3: (1 − p)ⁿ with p = 0.01 and n = 100.',step:3,stepName:'how likely is it to find nothing',
  why:'0.99¹⁰⁰ ≈ 0.366. Even after 100 tries, more than a third of players get nothing. “1 in 100” does not mean “guaranteed in 100.”'},
 {q:'Bombs on a practice range bunch up near the old targets. Which sampling plan gives a better estimate with the same 100 digs?',choices:['Dig more near the targets and less elsewhere, then estimate each area separately','Dig all 100 in one corner','Dig only far from the targets, where it is safer','Dig 100 random squares and ignore the maps'],answer:0,
  hint:'Compare the two histograms in step 4.',step:4,stepName:'bombs bunch up near the targets',
  why:'Stratified (targeted) sampling spends effort where the variation is, so the estimate lands near the truth far more often.'},
 {q:'Why do crews search every square where houses will be built, even after a sample gives a good estimate?',choices:['An estimate tells how many bombs there are; only searching removes them','Samples are always wrong','The law forbids sampling','Houses make the bombs explode'],answer:0,
  hint:'In step 5, what was left after searching only 10%?',step:5,stepName:'sampling vs. searching',
  why:'A sample answers “how many?” It does not make the unsearched ground safe. Where people live, the goal is removal, not an estimate.'}]});
