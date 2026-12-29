BioLab.addPractical({
abtest:{
 hook:'Your club tries a redesigned flyer. Of 100 students who got the plain one, 20 signed up. Of 100 who got the new one, 30 did. Is the new flyer better, or did you just get lucky with who you handed it to?',
 answer:'Not proven yet. Two equally good flyers would typically differ by about 6 points in groups of 100, so a 10-point gap is only 1.63 times the usual luck, and chance alone produces a gap that big about 10 times in 100. With 400 students per flyer, the same percents would be convincing.',
 uses:[
  '<b>Do:</b> when you change a post, a flyer or a pitch and results go up, ask how many people were in each group before you believe it. <b>Why:</b> small groups swing widely by luck, and the same gap means far more with 400 people than with 40.',
  '<b>Do:</b> if you can, split people at random and try both versions at the same time. <b>Why:</b> this is an A/B test, the method websites and apps use to decide which button, headline or layout to keep.',
  '<b>Do:</b> when a study reports that a treatment group did better, look for the p-value or the margin of error. <b>Why:</b> drug trials compare two groups’ rates with this same test before a medicine is approved.'
 ],
 takeaway:'A gap between two groups is evidence only when it is large compared with the gap luck alone produces. z = gap ÷ standard error measures exactly that, and bigger samples shrink the standard error.'
}
});
