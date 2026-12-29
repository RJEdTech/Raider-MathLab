BioLab.addPractical({
crowddensity:{
 hook:'A festival field is 80 m by 50 m. The crowd is thin at the back corner, one person for every two square meters, and crushed at the front corner by the stage, 4.5 per square meter. How many people are on the field?',
 answer:'About 6,000. The density is different at every point, so the count is the double integral of the density over the field. It averages 1.5 people per square meter, not the 2.5 halfway between the two corners, because only one corner is packed. 4,000 m² × 1.5 = 6,000.',
 uses:[
  '<b>Do:</b> when a crowd count comes from a drone or helicopter photo, picture a grid laid over it. <b>Why:</b> analysts estimate the density in each box and add density × area, a Riemann sum for exactly this double integral.',
  '<b>Do:</b> at a festival or a big game, pay attention to where it is tightest, not how full the place is overall. <b>Why:</b> crowd-safety researchers treat about 5 people per square meter as the point where people can no longer move on their own, and a venue can be half empty on average while one area is past that line.',
  '<b>Do:</b> expect this integral anywhere something is spread unevenly: people on a map, rain over a watershed, charge on a plate, mass in a solid. <b>Why:</b> total = ∬ density dA is one of the most used results in engineering and physics.'
 ],
 takeaway:'When a density changes from place to place, the total is its double integral over the region. Dividing by the area gives the average, and where the high values sit matters as much as how high they are.'
}
});
