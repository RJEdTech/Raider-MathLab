BioLab.addPractical({
micpattern:{
 hook:'You set up a mic for a stream or a podcast. It hears best from the front. Your keyboard is off to the side at 90°. How much of that noise does the mic pick up?',
 answer:'Half. A cardioid mic follows r = (1 + cos θ) ÷ 2, and cos 90° = 0, so r = 0.5. Straight behind the mic, at 180°, r = 0: that is where the keyboard belongs.',
 uses:[
  '<b>Do:</b> point the front of a cardioid mic at your mouth and put noise sources directly behind it. <b>Why:</b> its polar pattern has full pickup at 0° and a dead spot at 180°. Mic makers print this polar graph in the manual.',
  '<b>Do:</b> when you look at a weather radar loop, notice that it sweeps in a circle from one point. <b>Why:</b> radar measures each echo as a direction and a distance, which are polar coordinates, and software converts them to the map’s x and y.',
  '<b>Do:</b> if a Wi-Fi router has movable antennas, look up its antenna pattern before you place it. <b>Why:</b> antennas, speakers and microphones all send or receive more strongly in some directions, and engineers describe every one of them with a polar function.'
 ],
 takeaway:'A polar function gives a distance r for each direction θ. Reading one tells you how strongly something sends or receives in every direction, and x = r cos θ, y = r sin θ turn any polar point into an ordinary one.'
}
});
