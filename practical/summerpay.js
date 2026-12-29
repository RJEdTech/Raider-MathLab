BioLab.addPractical({
summerpay:{
 hook:'You save $1,200, $1,500 and $2,000 from three summer jobs and leave it in an account that pays 4% a year. How much is there on graduation day?',
 answer:'$5,052.24. You put in $4,700, and interest added $352.24. The balance is the polynomial 1200x³ + 1500x² + 2000x with x = 1.04: each deposit is multiplied by 1.04 once for every year it waited.',
 uses:[
  '<b>Do:</b> when you start earning, put the first savings in early, even if it is small. <b>Why:</b> the earliest deposit gets the highest power, so each of its dollars is multiplied the most times.',
  '<b>Do:</b> when a savings account or a loan lists a yearly rate, turn it into a multiplier: 4% is × 1.04. <b>Why:</b> banks compute balances by multiplying, so the multiplier is the x in the polynomial.',
  '<b>Do:</b> build the same total in a spreadsheet with one row per year: last balance × 1.04 + new deposit. <b>Why:</b> that row-by-row rule is the nested form of the polynomial, and it is how spreadsheets and banking software do the math.'
 ],
 takeaway:'A stream of deposits is a polynomial in the growth factor. The exponent on each term is how many years that deposit grows, so evaluating the polynomial is working out your balance.'
}
});
