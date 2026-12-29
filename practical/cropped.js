BioLab.addPractical({
cropped:{
 hook:'You take a tall photo of your friends with the sunset behind them and post it in a wide frame. The app cuts off the sky and their heads. How much of your photo did you lose?',
 answer:'57.8%. A 3,000 × 4,000 photo going into a 1,920 × 1,080 frame is resized by one scale factor, 1,920 ÷ 3,000 = 0.64, so that it covers the frame. That makes it 1,920 × 2,560, and the frame keeps only 1,080 of those 2,560 rows.',
 uses:[
  '<b>Do:</b> before you shoot something you plan to post, decide which shape it is going into and hold the phone that way. <b>Why:</b> when the photo and the frame have the same shape, one scale factor fits both directions and nothing is cut.',
  '<b>Do:</b> keep faces and anything that matters near the middle of the frame. <b>Why:</b> a fill crop keeps the center and trims the edges, so whatever sits near the trimmed edges is what you lose.',
  '<b>Do:</b> when a video shows black bars on the sides or top, read that as the app choosing “fit” over “fill.” <b>Why:</b> those are the only two ways to put one rectangle into another of a different shape without stretching it, and every screen, slide and thumbnail picks one.'
 ],
 takeaway:'Resizing without distortion is a dilation: one scale factor for width and height. When the two shapes are not similar, that factor can match only one side, so you either crop the overflow or leave empty bars.'
}
});
