/* Raider MathLab: course order comes from the RJ math teachers' Canvas modules (Statistics, AP Statistics and AP Calculus added Nov 6, 2026 from the 2025-26 and Fall 2026 shells) (Fall 2026 shells for semester 1,
   Spring 2026 shells for semester 2). Each unit may carry a "why" card: {hook, problems:[...], uses:[...]}. */
BioLab.COURSES = [
 {id:'alg1',finals:[{"t": "Algebra 1 fall final review", "units": [0, 1, 2, 3], "note": "Covers Units 1 to 4. Your teacher decides what is on the final, so check the study guide."}, {"t": "Honors Algebra 1 fall final review", "units": [0, 1, 2, 3, 4], "note": "Covers Chapters 1 to 5, through systems of equations and inequalities. Your teacher decides what is on the final, so check the study guide."}, {"t": "Algebra 1 spring final review", "units": [4, 5, 6, 7], "note": "Covers Units 5 to 8: systems, polynomials, quadratics, and exponents and radicals. Your teacher decides what is on the final, so check the study guide."}, {"t": "Honors Algebra 1 spring final review", "units": [5, 6, 7], "note": "Covers Chapters 6 to 9: exponents and radicals, polynomials and factoring, and quadratics. Your teacher decides what is on the final, so check the study guide."}],name:'Algebra 1',blurb:'Algebra 1 and Honors Algebra 1, in the order your class covers it. Honors chapter numbers are in each unit’s note.',
  units:[
   {n:'Unit 1',t:'Intro to algebra: expressions and variables',ids:['formulas'],note:'Honors: Chapter 1.'},
   {n:'Unit 2',t:'Multistep equations and proportions',ids:['scaleit','formulas','debtfit','livessaved','costofliving','carquote','livingwage','aidoptimizer','rankcolleges','billions','minutesofwork','stickernet','povertypremium'],note:'Honors: Chapter 1.'},
   {n:'Unit 3',t:'Functions',ids:['checkout','rideshare','formulas','debtfit','hotspot'],note:'Honors: Chapter 3.'},
   {n:'Unit 4',t:'Writing and graphing linear equations',ids:['rideshare'],note:'Honors: Chapters 3 and 4.'},
   {n:'Unit 5',t:'Systems of equations and inequalities',ids:['breakeven','budget','carhouse','schedule'],note:'Honors: Chapter 2 (inequalities) and Chapter 5 (systems).'},
   {n:'Unit 6',t:'Polynomials',ids:['areamodel','summerpay'],note:'Honors: Chapter 7.'},
   {n:'Unit 7',t:'Graphing and solving quadratics',ids:['freethrow','ticketprice'],note:'Honors: Chapters 8 and 9.'},
   {n:'Unit 8',t:'Exponents and radicals',ids:['datasize','skidmarks','billions','yearlygrowth'],note:'Honors: Chapter 6. Some sections take this unit before quadratics.'}
  ]},
 {id:'geo',finals:[{"t": "Geometry fall final review", "units": [0, 1, 2, 3], "note": "Covers Units 1 to 4, through triangles. Your teacher decides what is on the final, so check the study guide."}, {"t": "Honors Geometry fall final review", "units": [0, 1, 2, 3, 9], "note": "Covers basics, logic, parallel lines, triangles and similarity, and probability. Your teacher decides what is on the final, so check the study guide."}, {"t": "Geometry spring final review", "units": [4, 5, 6, 7], "note": "Covers right-triangle trigonometry, polygons, circles and solids. Your teacher decides what is on the final, so check the study guide."}, {"t": "Honors Geometry spring final review", "units": [4, 5, 6, 7, 8], "note": "Covers Units 8 to 13: right triangles, quadrilaterals, circles, solids, and transformations and coordinate geometry. Your teacher decides what is on the final, so check the study guide."}],name:'Geometry',blurb:'Geometry and Honors Geometry, in the order your class covers it.',
  units:[
   {n:'Unit 1',t:'Geometry basics: distance, midpoint and the Pythagorean theorem',ids:['screens']},
   {n:'Unit 2',t:'Logic and reasoning',ids:['logic','kidneyswap','schoolmatch']},
   {n:'Unit 3',t:'Parallel lines and angles',ids:['parking']},
   {n:'Triangles',t:'Congruence and similarity',ids:['truss','shadow'],note:'Honors: Units 5 and 6.'},
   {n:'Right triangles',t:'Right-triangle trigonometry',ids:['ramp','clinometer'],note:'Honors: Unit 8. Geometry: the first spring unit.'},
   {n:'Polygons',t:'Polygons and quadrilaterals',ids:['crowdsize','tiling'],note:'Honors: Unit 9.'},
   {n:'Circles',t:'Circles: arcs, chords and inscribed angles',ids:['gps','tires','shotangle'],note:'Honors: Unit 10.'},
   {n:'Solids',t:'Surface area and volume',ids:['packaging','sizeup'],note:'Honors: Unit 11.'},
   {n:'Transformations',t:'Transformations and coordinate geometry',ids:['sprites','cropped'],note:'Honors: transformations and Unit 13.'},
   {n:'Probability',t:'Probability (Honors Geometry)',ids:['targetdrop','lunchcount','rapidtest','makethepros'],note:'Honors Geometry probability unit: geometric probability, two-way tables and Venn diagrams, conditional probability, and multiplying probabilities.'}
  ]},
 {id:'alg2',finals:[{"t": "Algebra 2 fall final review", "units": [0, 1, 2], "note": "Covers Units 1 to 3: parent functions, quadratics and polynomials. Your teacher decides what is on the final, so check the study guide."}, {"t": "Honors Algebra 2/Trig fall final review", "units": [0, 1, 2, 3], "note": "Covers Chapters 1 to 3, through rational exponents and radicals. Your teacher decides what is on the final, so check the study guide."}, {"t": "Algebra 2 spring final review", "units": [3, 4, 5], "note": "Covers Units 4 to 6: radicals, exponentials and logarithms, and rational functions. Your teacher decides what is on the final, so check the study guide."}, {"t": "Honors Algebra 2/Trig spring final review", "units": [4, 5, 6], "note": "Covers exponential and logarithmic functions, rational functions and trigonometry. Your teacher decides what is on the final, so check the study guide."}],name:'Algebra 2',blurb:'Algebra 2 and Honors Algebra 2 / Trigonometry, in the order your class covers it.',
  further:['fontcurves'],
  units:[
   {n:'Unit 1',t:'Parent functions and transformations',ids:['pondday','photofilter']},
   {n:'Unit 2',t:'Quadratic functions',ids:['dish','ticketprice','freethrow']},
   {n:'Unit 3',t:'Polynomials',ids:['coaster','openbox']},
   {n:'Unit 4',t:'Radicals and rational exponents',ids:['skidmarks','yearlygrowth']},
   {n:'Unit 5',t:'Exponential and logarithmic functions',ids:['creditcard','startearly','mortgageterm','caffeine','decibels','passwords','stickernet','onepercent','povertypremium'],note:'Honors: Chapter 6.'},
   {n:'Unit 6',t:'Rational functions',ids:['splitcost','sharedwork'],note:'Algebra 2 only.'},
   {n:'Trig',t:'Trigonometry',ids:['unitcircle','daylight','noisecancel'],note:'Honors Algebra 2 / Trig only.'}
  ]},
 {id:'precalc',finals:[{"t": "Precalculus fall final review", "units": [0, 1, 2], "note": "Covers complex numbers, function basics, and polynomial and rational functions. Your teacher decides what is on the final, so check the study guide."}, {"t": "Precalculus spring final review", "units": [3, 4, 5, 6], "note": "Covers triangle trigonometry, the unit circle, trigonometric graphs, and exponents and logarithms. Your teacher decides what is on the final, so check the study guide."}],name:'Precalculus',blurb:'Precalculus, in the order your class covers it.',
  further:['matrices','windvectors','orbits'],
  units:[
   {n:'Unit 0',t:'Complex numbers',ids:['rotations']},
   {n:'Unit 1',t:'Function basics: composition and inverses',ids:['checkout','pondday','cipher','photofilter']},
   {n:'Unit 2',t:'Polynomial and rational functions',ids:['coaster','splitcost']},
   {n:'Unit 3',t:'Triangle trigonometry',ids:['clinometer','triangulate','ramp']},
   {n:'Unit 4',t:'Trigonometry and the unit circle',ids:['unitcircle','daylight']},
   {n:'Unit 5',t:'Graphing trigonometric functions',ids:['daylight','noisecancel']},
   {n:'Unit 6',t:'Exponents and logarithms',ids:['logscale','creditcard','startearly','mortgageterm','fuel','logslow','lnbase','decibels']}
  ]},
 {id:'apprecalc',finals:[{"t": "AP Precalculus fall final review", "units": [0, 1, 2, 3], "note": "Covers Units 1A to 2B. Your teacher decides what is on the final, so check the study guide."}, {"t": "AP Precalculus spring final review", "units": [4, 5, 6], "note": "Covers Units 3A, 3B and 4. Your teacher decides what is on the final, so check the study guide."}, {"t": "AP Precalculus exam review", "units": [0, 1, 2, 3, 4, 5], "note": "Covers Units 1 to 3, the units on the AP exam. For official practice questions, use AP Classroom."}],name:'AP Precalculus',blurb:'AP Precalculus, by College Board unit. Unit 4 is taught at RJ but is not on the AP exam.',
  units:[
   {n:'Unit 1A',t:'Polynomial functions',ids:['coaster','openbox']},
   {n:'Unit 1B',t:'Rational functions',ids:['splitcost','sharedwork']},
   {n:'Unit 2A',t:'Exponential functions',ids:['yearlygrowth','creditcard','startearly','mortgageterm','caffeine','fuel','logscale','hotspot','onepercent','lifesim','lnbase']},
   {n:'Unit 2B',t:'Logarithmic functions and inverses',ids:['logslow','lnbase','decibels','passwords','logscale','mortgageterm','cipher','billions']},
   {n:'Unit 3A',t:'Trigonometric functions',ids:['unitcircle','daylight','noisecancel']},
   {n:'Unit 3B',t:'Polar functions and rotations',ids:['micpattern','rotations']},
   {n:'Unit 4',t:'Functions involving parameters, vectors and matrices',ids:['matrices','windvectors','orbits','opportunity'],note:'Not on the AP exam.'}
  ]},
 {id:'stats',finals:[{"t": "Probability & Statistics fall final review", "units": [0, 1, 2], "note": "Covers one-variable data, the normal model and two-variable data. Your teacher decides what is on the final, so check the study guide."}, {"t": "Inferential Statistics final review", "units": [4, 5, 6, 7, 8, 9, 10], "note": "Covers Chapters 4 and 6 to 11: collecting data, random variables, sampling distributions, confidence intervals and significance tests. Your teacher decides what is on the final, so check the study guide."}],name:'Statistics',blurb:'Probability & Statistics (fall) and Inferential Statistics (spring), in the order your class covers it.',
  further:['pollmargin'],
  units:[
   {n:'Chapter 1',t:'Analyzing one-variable data',ids:['busroute','babysit'],note:'Probability & Statistics (fall).'},
   {n:'Chapter 2',t:'Modeling one-variable data: percentiles, z-scores and the normal model',ids:['testchoice','hoodies','rankcolleges'],note:'Probability & Statistics (fall).'},
   {n:'Chapter 3',t:'Analyzing two-variable data: scatterplots and regression',ids:['lawnjob','zipscores','bookshome'],note:'Probability & Statistics (fall).'},
   {n:'Chapter 5',t:'Probability',ids:['lunchcount','rapidtest','opportunity','beatbot','makethepros','fairscore','lifesim'],note:'Probability & Statistics (fall).'},
   {n:'Chapter 4',t:'Collecting data: sampling and experiments',ids:['survey','warmup','vapegraph'],note:'Inferential Statistics (spring).'},
   {n:'Chapter 6',t:'Random variables: expected value and the binomial',ids:['insurance','rsvp','povertypremium'],note:'Inferential Statistics (spring).'},
   {n:'Chapter 7',t:'Sampling distributions',ids:['slump','wordgap','valueadded','carquote'],note:'Inferential Statistics (spring).'},
   {n:'Chapter 8',t:'Estimating with confidence: margins of error and confidence intervals',ids:['pollmargin','screentime'],note:'Inferential Statistics (spring).'},
   {n:'Chapter 9',t:'Testing a claim: significance tests',ids:['fryshort','slump'],note:'Inferential Statistics (spring).'},
   {n:'Chapter 10',t:'Comparing two groups',ids:['abtest','studymethod'],note:'Inferential Statistics (spring).'},
   {n:'Chapter 11',t:'Chi-square tests and inference for slope',ids:['lootdrop','twoway','slopetest'],note:'Inferential Statistics (spring).'}
  ]},
 {id:'apstats',finals:[{"t": "AP Statistics fall final review", "units": [0, 1, 2], "note": "Covers AP Units 1 to 3. Your teacher decides what is on the final, so check the study guide."}, {"t": "AP Statistics spring final review", "units": [3, 4, 5, 6, 7, 8], "note": "Covers AP Units 4 to 9: probability, sampling distributions and inference. Your teacher decides what is on the final, so check the study guide."}, {"t": "AP Statistics exam review", "units": [0, 1, 2, 3, 4, 5, 6, 7, 8], "note": "Covers every unit that has a Raider Labs tool, in class order. For official practice questions, use AP Classroom."}],name:'AP Statistics',blurb:'AP Statistics, by College Board unit.',
  units:[
   {n:'Unit 1',t:'Exploring one-variable data',ids:['busroute','babysit','testchoice','hoodies']},
   {n:'Unit 2',t:'Exploring two-variable data',ids:['lunchcount','lawnjob','zipscores','bookshome']},
   {n:'Unit 3',t:'Collecting data',ids:['survey','warmup','bookshome','vapegraph']},
   {n:'Unit 4',t:'Probability, random variables and probability distributions',ids:['lunchcount','rapidtest','insurance','rsvp','opportunity','beatbot','makethepros','fairscore','lifesim']},
   {n:'Unit 5',t:'Sampling distributions',ids:['slump','wordgap','valueadded']},
   {n:'Unit 6',t:'Inference for categorical data: proportions',ids:['pollmargin','abtest']},
   {n:'Unit 7',t:'Inference for quantitative data: means',ids:['screentime','fryshort','studymethod']},
   {n:'Unit 8',t:'Inference for categorical data: chi-square',ids:['lootdrop','twoway']},
   {n:'Unit 9',t:'Inference for quantitative data: slopes',ids:['slopetest','lawnjob'],note:'For the trend-line tool, use the Deep dive level.'}
  ]},
 {id:'calcab',finals:[{"t": "AP Calculus AB fall final review", "units": [0, 1, 2, 3], "note": "Covers AP Units 1 to 4. Your teacher decides what is on the final, so check the study guide."}, {"t": "AP Calculus AB spring final review", "units": [4, 5, 6, 7], "note": "Covers AP Units 5 to 8: optimization, integration, differential equations and applications of integration. Your teacher decides what is on the final, so check the study guide."}, {"t": "AP Calculus AB exam review", "units": [0, 1, 2, 3, 4, 5, 6, 7], "note": "Covers every unit that has a Raider Labs tool, in class order. For official practice questions, use AP Classroom."}],name:'AP Calculus AB',blurb:'AP Calculus AB, by College Board unit, in the order your class covers it.',
  units:[
   {n:'Unit 1',t:'Limits and continuity',ids:['runpace']},
   {n:'Unit 2',t:'Differentiation: definition and basic rules',ids:['runpace','battery']},
   {n:'Unit 3',t:'The chain rule, implicit and inverse functions',ids:['camerapan']},
   {n:'Unit 4',t:'Contextual applications: motion, related rates and linearization',ids:['camerapan','battery']},
   {n:'Unit 5',t:'Analytical applications: extrema, concavity and optimization',ids:['shortcut','viewcurve','aidoptimizer']},
   {n:'Unit 6',t:'Integration and accumulation of change',ids:['speedlog','concession']},
   {n:'Unit 7',t:'Differential equations',ids:['cooling']},
   {n:'Unit 8',t:'Applications of integration: average value, motion, area and volume',ids:['concession','bottle']}
  ]},
 {id:'calcbc',finals:[{"t": "AP Calculus BC fall final review", "units": [0, 1, 2, 3, 4], "note": "Covers Fall 1 to 5. Your teacher decides what is on the final, so check the study guide."}, {"t": "AP Calculus BC spring final review", "units": [5, 6, 7, 8], "note": "Covers Spring 1 to 4: applications of derivatives and integrals, parametric and polar, and differential equations. Your teacher decides what is on the final, so check the study guide."}, {"t": "AP Calculus BC exam review", "units": [0, 1, 2, 3, 4, 5, 6, 7, 8], "note": "Covers every unit that has a Raider Labs tool, in class order. For official practice questions, use AP Classroom."}],name:'AP Calculus BC',blurb:'AP Calculus BC, in the order your class covers it: series in the fall, applications, parametric and polar, and differential equations in the spring.',
  units:[
   {n:'Fall 1',t:'Limits and continuity',ids:['runpace']},
   {n:'Fall 2',t:'Derivatives and derivative rules',ids:['runpace','battery','camerapan']},
   {n:'Fall 3',t:'Integrals, the Fundamental Theorem, and integrating exponential and log functions',ids:['speedlog','concession']},
   {n:'Fall 4',t:'Sequences and series',ids:['caffeinedaily']},
   {n:'Fall 5',t:'Taylor series and error',ids:['sincode']},
   {n:'Spring 1',t:'Applications of derivatives and optimization',ids:['shortcut','viewcurve','camerapan']},
   {n:'Spring 2',t:'Applications of integrals: area and volume',ids:['concession','bottle']},
   {n:'Spring 3',t:'Parametric equations and polar curves',ids:['leadpass','sprinkler']},
   {n:'Spring 4',t:'Differential equations, slope fields and Euler’s method',ids:['cooling']}
  ]},
 {id:'appcalc',finals:[{"t": "Applied Calculus fall final review", "units": [0, 1, 2], "note": "Covers functions and models, exponential and log functions, and limits. Your teacher decides what is on the final, so check the study guide."},{"t": "Applied Calculus spring final review", "units": [3, 4, 5, 6], "note": "Covers derivatives, graphs, optimization and integrals. Your teacher decides what is on the final, so check the study guide."}],name:'Applied Calculus',blurb:'Applied Calculus, in the order your class covers it: functions and models, exponentials and logs, then rates of change, optimization and accumulation.',
  units:[
   {n:'Unit 1',t:'Functions and models: linear, quadratic and rational',ids:['rideshare','breakeven','ticketprice','freethrow','splitcost']},
   {n:'Unit 2',t:'Exponential and logarithmic functions',ids:['creditcard','startearly','caffeine','decibels','logscale']},
   {n:'Unit 3',t:'Limits and average vs. instantaneous rate of change',ids:['runpace']},
   {n:'Unit 4',t:'Derivatives and what they mean',ids:['runpace','battery','camerapan']},
   {n:'Unit 5',t:'Graphs: increasing, decreasing and concavity',ids:['viewcurve','battery']},
   {n:'Unit 6',t:'Optimization',ids:['shortcut','openbox','packaging','ticketprice','aidoptimizer']},
   {n:'Unit 7',t:'Accumulation and integrals',ids:['speedlog','concession']}
  ]},
 {id:'calc3',finals:[{"t": "Calculus 3 final review", "units": [0, 1, 2, 3], "note": "Covers every unit that has a Raider Labs tool. Your teacher decides what is on the final, so check the study guide."}],name:'Calculus 3',blurb:'Calculus 3 (multivariable calculus), in the usual order of the course. Your teacher’s order may differ.',
  units:[
   {n:'Unit 1',t:'Vectors and matrices',ids:['windvectors','matrices']},
   {n:'Unit 2',t:'Curves and motion: parametric and polar',ids:['leadpass','sprinkler','micpattern']},
   {n:'Unit 3',t:'Partial derivatives and the gradient',ids:['gradient']},
   {n:'Unit 4',t:'Multiple integrals',ids:['bottle','crowddensity'],note:'Start with slicing a solid in one variable, then add a second.'}
  ]}
];BioLab.TOPIC_ORDER = {
 1:['formulas','scaleit','debtfit'],2:['rideshare','breakeven','budget','carhouse'],3:['areamodel','summerpay','freethrow','ticketprice','dish','coaster','openbox'],
 4:['datasize','skidmarks','creditcard','startearly','mortgageterm','caffeine','decibels','passwords','logscale','billions'],5:['splitcost','sharedwork'],6:['checkout','pondday','photofilter','cipher','rotations'],
 7:['logic'],8:['screens','parking','truss','shadow','ramp','clinometer','triangulate'],12:['tiling','crowdsize','packaging','sizeup','sprites','cropped'],10:['gps','tires','shotangle'],
 9:['unitcircle','daylight','noisecancel','micpattern'],11:['fontcurves','matrices','windvectors','orbits'],
 13:['busroute','babysit','testchoice','hoodies','lawnjob'],14:['survey','warmup','vapegraph','targetdrop','lunchcount','rapidtest','insurance','rsvp'],15:['slump','pollmargin','screentime','abtest','fryshort','studymethod','lootdrop','twoway','slopetest'],
 16:['runpace','battery','camerapan','shortcut','viewcurve'],17:['speedlog','concession','cooling','bottle'],18:['leadpass','sprinkler','caffeinedaily','sincode'],22:['gradient','crowddensity'],
 19:['stickernet','aidoptimizer','rankcolleges','carquote','valueadded','hotspot','beatbot','schedule','fairscore','onepercent'],
 20:['kidneyswap','schoolmatch','livessaved','costofliving','livingwage','povertypremium','minutesofwork'],
 21:['zipscores','wordgap','bookshome','opportunity','makethepros','lifesim']};
BioLab.setSections({units:{},extra:{1:'Expressions, equations and proportions',2:'Linear functions and systems',3:'Quadratics and polynomials',4:'Exponents, radicals and logarithms',5:'Rational functions',6:'Functions, inverses and transformations',7:'Logic and reasoning',8:'Distance, angles and triangles',12:'Shapes, solids and motion',10:'Circles',9:'Trigonometry and waves',13:'Describing data',14:'Collecting data and probability',15:'Statistical inference',16:'Derivatives: rates of change',17:'Integrals: accumulation',18:'Calculus BC: motion, polar and series',22:'Calculus 3: surfaces, gradients and double integrals',19:'Who’s scoring you? The math deciding your life',20:'Math that works for people',21:'Who gets a head start? Measuring opportunity',11:'Go further'},
 order:[1,2,3,4,5,6,7,8,12,10,9,13,14,15,16,17,18,22,19,20,21,11],further:11,unitPrefix:''});
(function(){const P={};Object.keys(BioLab.TOPIC_ORDER).forEach(k=>BioLab.TOPIC_ORDER[k].forEach(id=>P[id]=+k));
 BioLab.defs.forEach(d=>{if(P[d.id]!==undefined)d.apUnit=P[d.id];});
 const keep=new Set(BioLab.defs.map(d=>d.id));BioLab.defs.forEach(d=>{['prereq','next'].forEach(k=>{if(d[k])d[k]=d[k].filter(i=>keep.has(i));});});})();
