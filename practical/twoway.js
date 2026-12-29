BioLab.addPractical({
twoway:{
 hook:'Student council surveys 100 ninth graders and 100 seniors on where they study most: library, commons or home. Seniors pick home more and the library less. Should council plan around that difference?',
 answer:'Not from this survey. If grade made no difference you would expect 28.5 seniors to say home, and 32 did. Across the whole table the gaps add up to a chi-square of about 2.41, which luck alone produces about 30 times in 100.',
 uses:[
  '<b>Do:</b> when a survey compares groups, look for the counts behind the percents. <b>Why:</b> “32% vs 25%” means little without knowing whether 100 or 1,000 people answered.',
  '<b>Do:</b> to check whether two things are related, first work out what the table would look like if they were not. <b>Why:</b> that expected table is the fair comparison, and it is how researchers test whether a side effect, a preference or an outcome differs between groups.',
  '<b>Do:</b> when a chart shows one group choosing differently, ask whether the gap could be sampling luck before asking why. <b>Why:</b> explaining a pattern that is not really there wastes time and can lead to unfair conclusions about a group.'
 ],
 takeaway:'Expected count = row total × column total ÷ grand total. Chi-square adds up how far a real table is from that, and tells you whether two categories are linked or the differences are small enough to be luck.'
}
});
