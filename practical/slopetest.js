BioLab.addPractical({
slopetest:{
 hook:'Twelve classmates log how long they slept before a quiz and what they scored. The trend line tilts up. Does more sleep really go with higher scores, or could twelve scattered dots tilt that way by luck?',
 answer:'It depends on how the slope compares with its own wobble. Divide the slope by its standard error to get t. A slope more than about 2 wobbles from flat is hard to blame on luck. With only 12 students, even a real link of 3 points per hour often fails that test.',
 uses:[
  '<b>Do:</b> when a headline says one thing “is linked to” another, look for the sample size. <b>Why:</b> a trend line through a dozen points can tilt steeply by chance, and the same line through thousands barely moves.',
  '<b>Do:</b> in a lab report with a best-fit line, report the slope with its uncertainty. <b>Why:</b> scientists state a slope as a value plus or minus a margin, because a slope from data is an estimate.',
  '<b>Do:</b> even when a trend is real, ask what else could explain it. <b>Why:</b> a significant slope shows two things move together. It does not show that one causes the other.'
 ],
 takeaway:'A slope from a sample is an estimate. t = slope ÷ standard error says how many wobbles it is from zero, and more data or less scatter makes the wobble smaller.'
}
});
