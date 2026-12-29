BioLab.addPractical({
screentime:{
 hook:'25 randomly picked students report their daily screen time on a survey, and the average is 5.4 hours a day. How close is that to the real average for the whole school?',
 answer:'Closer than a guess, but not close: about 50 minutes either way. With a standard deviation of 2 hours, the standard error is 2 ÷ √25 = 0.4 hours, and a 95% interval reaches 2.064 standard errors each way. The school average is probably between about 4 h 34 min and 6 h 14 min.',
 uses:[
  '<b>Do:</b> when a headline gives one average from a survey, look for the sample size and the margin of error. <b>Why:</b> an average from 25 people can easily be most of an hour off. Without the plus-or-minus you cannot tell a real difference from noise.',
  '<b>Do:</b> before running your own survey, decide how precise you need to be and work out the sample size first. <b>Why:</b> halving the margin takes four times the people. Knowing that up front saves you from a survey too small to answer your question.',
  '<b>Do:</b> judge a claim by the whole interval, not the middle. <b>Why:</b> a sample average of 5.4 does not show the school is over 5 if the interval runs from 4.6 to 6.2.'
 ],
 takeaway:'A sample average is an estimate with a range around it. The range depends on how different people are and on the square root of how many you asked.'
}
});
