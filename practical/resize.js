BioLab.addPractical({
resize:{
 hook:'You drop a 1,200 × 800 photo into a slide and drag it to 750 pixels wide. What height keeps everyone in the picture from looking stretched or squashed?',
 answer:'500 pixels. The width was multiplied by 750 ÷ 1,200 = 0.625, so the height must be multiplied by 0.625 too: 800 × 0.625 = 500. Any other height changes the shape.',
 uses:[
  '<b>Do:</b> resize pictures from a corner handle, or hold Shift if your app needs it. <b>Why:</b> a corner drag applies one scale factor to both width and height, which is a dilation. A side handle changes only one of them and distorts the picture.',
  '<b>Do:</b> when a site asks for an image of a certain size, check the ratio of width to height before you upload. <b>Why:</b> if the ratios do not match, the site must crop or stretch your image to make it fit.',
  '<b>Do:</b> expect file size to fall faster than the dimensions when you shrink a photo. <b>Why:</b> halving width and height leaves one quarter of the pixels, because area scales by the square of the scale factor.'
 ],
 takeaway:'A dilation multiplies every length by one scale factor. Shape and angles stay the same, lengths are multiplied by k, and area is multiplied by k².'
}
});
