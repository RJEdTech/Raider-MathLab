BioLab.addPractical({
gradient:{
 hook:'You are on a hillside at the point (2, 3) on a contour map, northeast of the summit. Which way is straight uphill, and how steep is it?',
 answer:'At about 209°, a little south of west, with a slope of about 36.7 m per 100 m. Going east the hill drops 32 m per 100 m and going north it drops 18, so the gradient is ⟨−32, −18⟩. It does not point at the summit: it crosses the contour lines at a right angle.',
 uses:[
  '<b>Do:</b> on a trail map, look at how the contour lines run where you stand. <b>Why:</b> the steepest way up or down is always straight across them, and water, snow slides and loose rock all start out in that direction.',
  '<b>Do:</b> when you hear that an AI model was “trained,” picture this hill upside down. <b>Why:</b> training works by computing a gradient, the direction that changes the error fastest, and taking many small steps the opposite way. The method is called gradient descent.',
  '<b>Do:</b> when a weather map shows tightly packed lines of equal pressure, expect wind. <b>Why:</b> air is pushed along the pressure gradient, and closer lines mean a larger gradient.'
 ],
 takeaway:'A function of two variables has two partial derivatives. Together they form the gradient, which points in the direction of steepest increase, and its length is how steep that is.'
}
});
