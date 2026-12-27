/* Raider Labs: In the News (data for news.html).
   Newest week first. To add a week: put its stories at the TOP of the array.
   Each story: id, week (YYYY-MM-DD, the Sunday it was added), date (event date),
   title, summary, numbers[] (each with its source link and date), concept{title,html},
   hook{prompt, parts[{label, answer, tol, unit, signHint?}], worked}, hides, evidence,
   investigate, related[{href, label}].
   Rules: every number has a source and date; label company-reported figures;
   name agencies and programs, never parties; no em dashes. */
window.RAIDER_NEWS = [
 {
  "id": "us-life-expectancy-record-2025",
  "week": "2026-12-27",
  "date": "2026-12-17",
  "title": "US life expectancy reaches a record 79.3 years, even though more people died",
  "summary": "The CDC's final 2025 numbers show a record life expectancy and a 4.5% drop in the death rate. Yet the total number of deaths went up. Both are true, and the math shows why.",
  "numbers": [
   "Life expectancy at birth in the US was 79.3 years in 2025, up 0.3 year from 79.0 in 2024, a record: 81.8 for females and 76.8 for males (<a href=\"https://www.cdc.gov/nchs/products/databriefs/db581.htm\" target=\"_blank\" rel=\"noopener\">CDC NCHS Data Brief 581, Dec 17, 2026</a>).",
   "The age-adjusted death rate fell 4.5%, from 722.1 to 689.7 deaths per 100,000 people (<a href=\"https://www.cdc.gov/nchs/products/databriefs/db581.htm\" target=\"_blank\" rel=\"noopener\">CDC NCHS Data Brief 581, Dec 17, 2026</a>).",
   "Total deaths still rose slightly: 3,096,843 in 2025, 24,177 more than the 3,072,666 in 2024 (<a href=\"https://www.cdc.gov/nchs/products/databriefs/db581.htm\" target=\"_blank\" rel=\"noopener\">CDC NCHS Data Brief 581, Dec 17, 2026</a>).",
   "Death rates fell for every age group 1 year and older except ages 5 to 14 (no significant change). The unintentional injury death rate fell 8.4% (53.3 to 48.8); influenza and pneumonia rose 10.7% (11.2 to 12.4) and returned to the top 10 causes (<a href=\"https://www.cdc.gov/nchs/products/databriefs/db581.htm\" target=\"_blank\" rel=\"noopener\">CDC NCHS Data Brief 581, Dec 17, 2026</a>).",
   "Infant mortality fell 2.6%, from 552.5 to 538.0 infant deaths per 100,000 live births; 19,431 infants died, 619 fewer than in 2024 (<a href=\"https://www.cdc.gov/nchs/products/databriefs/db581.htm\" target=\"_blank\" rel=\"noopener\">CDC NCHS Data Brief 581, Dec 17, 2026</a>).",
   "Drug overdose deaths fell from 79,384 (2024) to 69,391 (2025); the age-adjusted rate fell from 23.1 to 20.1 per 100,000. Deaths involving synthetic opioids such as fentanyl fell from 47,735 to 37,713 (<a href=\"https://www.psychiatrictimes.com/view/us-drug-overdose-death-rate-fell-13-in-2025-according-to-cdc-data\" target=\"_blank\" rel=\"noopener\">Psychiatric Times, reporting CDC NCHS Data Brief 580, Dec 21, 2026</a>).",
   "Not every group improved: the death rate for American Indian and Alaska Native females rose 4.5% (<a href=\"https://www.cdc.gov/nchs/products/databriefs/db581.htm\" target=\"_blank\" rel=\"noopener\">CDC NCHS Data Brief 581, Dec 17, 2026</a>)."
  ],
  "concept": {
   "title": "Counts versus rates: how deaths can rise while the death rate falls",
   "html": "A <b>count</b> (3,096,843 deaths) depends on how many people there are and how old they are. A <b>rate</b> divides by the population, so places and years of different sizes can be compared. An <b>age-adjusted</b> rate goes one step further: it asks what the death rate would be if the population always had the same age mix (the US 2000 standard population). Because the US is growing and getting older, the count can rise while the age-adjusted rate falls. Percent change always uses the <b>old value</b> as the base: (new &minus; old) &divide; old."
  },
  "hook": {
   "prompt": "Use the CDC numbers above. Give percent changes with a sign (negative for a drop).",
   "parts": [
    {
     "label": "(a) Percent change in the age-adjusted death rate, 722.1 to 689.7. Two decimals.",
     "answer": -4.49,
     "tol": 0.01,
     "unit": "%",
     "signHint": "Right size, but the rate went down, so the change is negative."
    },
    {
     "label": "(b) Percent change in total deaths, 3,072,666 to 3,096,843. Two decimals.",
     "answer": 0.79,
     "tol": 0.01,
     "unit": "%",
     "signHint": "Right size, but total deaths went up, so the change is positive."
    },
    {
     "label": "(c) Percent drop in overdose deaths, 79,384 to 69,391 (give the size of the drop). One decimal.",
     "answer": 12.6,
     "tol": 0.1,
     "unit": "%"
    }
   ],
   "worked": "(a) (689.7 &minus; 722.1) &divide; 722.1 = &minus;32.4 &divide; 722.1 = <b>&minus;4.49%</b> (the CDC rounds to 4.5%). (b) 24,177 &divide; 3,072,666 = <b>+0.79%</b>. The count rose a little while the rate fell, because there are more people and more older people. (c) 9,993 &divide; 79,384 = <b>12.6%</b>. Headlines said 13% because they used the age-adjusted rate: (23.1 &minus; 20.1) &divide; 23.1 = 13.0%."
  },
  "hides": "Life expectancy here is a <b>period</b> measure: it applies 2025's death rates to an imaginary baby for its whole life. It is not a prediction for anyone born in 2025. The national average hides big gaps by group and place (one group's death rate rose). Total deaths went <i>up</i> even as the rate fell, because the population is larger and older. Overdose deaths are still about 69,000 a year, and categories overlap because one death can involve several drugs.",
  "evidence": "Strong: final death-certificate data from the CDC's National Center for Health Statistics. The mortality data brief was read directly on the CDC site. The overdose figures come from NCHS Data Brief 580 as reported by a medical news site; that CDC page itself would not open in this run.",
  "investigate": "In the <a href=\"https://www.cdc.gov/nchs/products/databriefs/db581.htm\" target=\"_blank\" rel=\"noopener\">CDC brief</a>, compute the percent change in the death rate for ages 25 to 34 (124.5 to 111.3) and for ages 85 and older (13,834.0 to 12,792.0). Which fell faster? Which saved more people? Why are those different questions?",
  "related": [
   {
    "href": "index.html#livessaved",
    "label": "Lives saved: an estimate, not a count"
   }
  ]
 },
{
  "id": "galleri-multicancer-blood-test-2026",
  "week": "2026-12-27",
  "date": "2026-12-15",
  "title": "FDA approves the first blood test that screens for many cancers at once, and the math of false alarms comes with it",
  "summary": "The FDA approved Galleri, a blood test for adults 50 and older that looks for DNA signals from many cancer types. It rarely gives a false alarm, but it misses about two of every three cancers, so it adds to regular screening rather than replacing it.",
  "numbers": [
   "The FDA approved Galleri (GRAIL) on Dec 15, 2026 for adults 50 and older who are not already being checked for suspected cancer; the company calls it the first FDA-approved multi-cancer detection test (<a href=\"https://www.sec.gov/Archives/edgar/data/0001699031/000162828026079335/gral-20261215.htm\" target=\"_blank\" rel=\"noopener\">GRAIL SEC filing (8-K), Dec 15, 2026, company-reported</a>; <a href=\"https://www.healio.com/news/hematology-oncology/20261215/galleri-wins-landmark-fda-approval-as-first-multicancer-blood-test-for-adults-over-50\" target=\"_blank\" rel=\"noopener\">Healio, Dec 15, 2026</a>).",
   "In the PATHFINDER 2 study of about 35,000 adults in the US and Canada, the test detected 35% of cancers and gave a negative result to 99.85% of people without cancer, a 0.15% false-positive rate (<a href=\"https://www.healio.com/news/hematology-oncology/20261215/galleri-wins-landmark-fda-approval-as-first-multicancer-blood-test-for-adults-over-50\" target=\"_blank\" rel=\"noopener\">Healio, Dec 15, 2026</a>).",
   "Positive predictive value 77%: of people told \"cancer signal detected,\" about 77% had cancer. Negative predictive value 99.07% (company-reported from the approval data, <a href=\"https://www.sec.gov/Archives/edgar/data/0001699031/000162828026079335/gral-20261215.htm\" target=\"_blank\" rel=\"noopener\">GRAIL SEC filing (8-K), Dec 15, 2026, company-reported</a>).",
   "Of the cancers detected, 49% were stage I or II (<a href=\"https://www.sec.gov/Archives/edgar/data/0001699031/000162828026079335/gral-20261215.htm\" target=\"_blank\" rel=\"noopener\">GRAIL SEC filing (8-K), Dec 15, 2026, company-reported</a>; <a href=\"https://www.ajmc.com/view/5-fda-firsts-to-round-out-2026\" target=\"_blank\" rel=\"noopener\">AJMC, Dec 25, 2026</a>).",
   "In the larger UK NHS-Galleri trial (about 140,000 adults), the test missed its main goal of reducing late-stage diagnoses; an FDA advisory panel voted only 6 to 4 that the test is effective (<a href=\"https://www.healio.com/news/hematology-oncology/20261215/galleri-wins-landmark-fda-approval-as-first-multicancer-blood-test-for-adults-over-50\" target=\"_blank\" rel=\"noopener\">Healio, Dec 15, 2026</a>).",
   "List price about $799; GRAIL must run a post-approval study of about 35,000 people (<a href=\"https://www.healio.com/news/hematology-oncology/20261215/galleri-wins-landmark-fda-approval-as-first-multicancer-blood-test-for-adults-over-50\" target=\"_blank\" rel=\"noopener\">Healio, Dec 15, 2026</a>; <a href=\"https://www.sec.gov/Archives/edgar/data/0001699031/000162828026079335/gral-20261215.htm\" target=\"_blank\" rel=\"noopener\">GRAIL SEC filing (8-K), Dec 15, 2026, company-reported</a>)."
  ],
  "concept": {
   "title": "Sensitivity, false positives and positive predictive value",
   "html": "Three numbers describe a screening test. <b>Sensitivity</b>: of people who <i>have</i> cancer, what share test positive (here about 35%)? <b>False-positive rate</b>: of people who do <i>not</i> have cancer, what share test positive anyway (0.15%)? <b>Positive predictive value (PPV)</b>: of people who test positive, what share really have cancer? PPV depends on how common the disease is. Because most people screened are healthy, even a tiny false-positive rate produces some false alarms, and a test with low sensitivity can still miss most cases. Build a table of 10,000 people and count."
  },
  "hook": {
   "prompt": "Made-up but realistic group: 10,000 adults over 50, and assume 1% of them (100 people) have cancer this year. Use the study's 35% detection rate and 0.15% false-positive rate.",
   "parts": [
    {
     "label": "(a) How many of the 100 people with cancer test positive?",
     "answer": 35,
     "tol": 0.5,
     "unit": "people"
    },
    {
     "label": "(b) How many of the 9,900 people without cancer test positive? One decimal.",
     "answer": 14.9,
     "tol": 0.1,
     "unit": "people"
    },
    {
     "label": "(c) What percent of all positive results are real cancers (the PPV)? One decimal.",
     "answer": 70.2,
     "tol": 0.2,
     "unit": "%"
    },
    {
     "label": "(d) How many cancers does the test miss?",
     "answer": 65,
     "tol": 0.5,
     "unit": "people"
    }
   ],
   "worked": "(a) 100 &times; 0.35 = <b>35</b>. (b) 9,900 &times; 0.0015 = <b>14.85</b>, about 14.9 (in real life 15 people). (c) 35 &divide; (35 + 14.85) = 35 &divide; 49.85 = <b>70.2%</b>, close to the reported 77% (the real group's cancer rate and mix differ from our 1%). (d) 100 &minus; 35 = <b>65</b> missed. A positive result is fairly trustworthy, but a negative result does not mean \"no cancer,\" which is why regular screenings still matter."
  },
  "hides": "Finding more cancers is not the same as saving lives; death-rate results are years away. The test misses about 2 of 3 cancers, so a negative result can give false comfort. The PPV, NPV and stage numbers come from the company's summary of the approval data. A false positive leads to scans and worry; insurance coverage is limited at about $800.",
  "evidence": "Moderate: a full FDA approval based on large studies, read through a medical news site and the company's SEC filing (company-reported figures); the FDA's own release was not opened. The UK trial missed its main goal, and the advisory panel was split on effectiveness.",
  "investigate": "Change the assumption in the hook: if only 0.5% of the group had cancer, what would the PPV be? Then try 2%. Make a small table and describe the pattern.",
  "related": [
   {
    "href": "index.html#rapidtest",
    "label": "Your rapid test says positive. Are you really sick?"
   }
  ]
 },
 {
  "id": "who-year-end-big-catch-up-2026",
  "week": "2026-12-20",
  "date": "2026-12-16",
  "title": "WHO year-end: 21 million children caught up on missed vaccines, and the malaria vaccine prevented about 1 in 8 child deaths",
  "summary": "At his year-end briefing, WHO's Director-General reported that a three-year catch-up campaign reached an estimated 21 million children who had missed vaccines, and that the first malaria vaccine prevented an estimated one in eight deaths among eligible children in three African countries. He also reported attacks on health care and an Ebola outbreak.",
  "numbers": [
   "WHO's Big Catch-Up campaign delivered nearly 160 million vaccine doses to an estimated 21 million children in 36 countries, from 2023 to March 2026 (WHO Director-General's year-end briefing, Dec 16, 2026, <a href=\"https://www.thestar.com.my/news/world/2026/12/17/who-reports-strong-2026-health-gains-despite-persistent-crises\" target=\"_blank\" rel=\"noopener\">Xinhua via The Star, Dec 17, 2026</a>).",
   "The RTS,S malaria vaccine prevented an estimated one in eight deaths among eligible children in Ghana, Kenya and Malawi over four years (<a href=\"https://www.thestar.com.my/news/world/2026/12/17/who-reports-strong-2026-health-gains-despite-persistent-crises\" target=\"_blank\" rel=\"noopener\">Xinhua via The Star, Dec 17, 2026</a>).",
   "190,000 people in nine African countries have begun receiving lenacapavir, a twice-yearly HIV prevention injection (<a href=\"https://www.thestar.com.my/news/world/2026/12/17/who-reports-strong-2026-health-gains-despite-persistent-crises\" target=\"_blank\" rel=\"noopener\">Xinhua via The Star, Dec 17, 2026</a>).",
   "Global life expectancy reached 73.3 years in 2023 and has almost fully recovered to its pre-pandemic level (<a href=\"https://www.thestar.com.my/news/world/2026/12/17/who-reports-strong-2026-health-gains-despite-persistent-crises\" target=\"_blank\" rel=\"noopener\">Xinhua via The Star, Dec 17, 2026</a>).",
   "Eight more countries eliminated trachoma, and Chile became the first country in the Americas verified as having eliminated leprosy (<a href=\"https://www.thestar.com.my/news/world/2026/12/17/who-reports-strong-2026-health-gains-despite-persistent-crises\" target=\"_blank\" rel=\"noopener\">Xinhua via The Star, Dec 17, 2026</a>; <a href=\"https://www.paho.org/en/news/4-3-2026-chile-becomes-first-country-americas-be-verified-who-elimination-leprosy\" target=\"_blank\" rel=\"noopener\">PAHO, Mar 4, 2026</a>).",
   "The same briefing reported 1,630 verified attacks on health care in 22 countries and territories so far in 2026 (<a href=\"https://www.thestar.com.my/news/world/2026/12/17/who-reports-strong-2026-health-gains-despite-persistent-crises\" target=\"_blank\" rel=\"noopener\">Xinhua via The Star, Dec 17, 2026</a>)."
  ],
  "concept": {
   "title": "\"Prevented 1 in 8\": reversing a percent",
   "html": "If a vaccine prevents 1 in 8 deaths that <i>would have happened</i>, the deaths we actually see are 7 in 8 of the expected number: observed = expected &times; (1 &minus; 1/8) = expected &times; 0.875. To find the expected number, <b>divide</b> by 0.875. A common mistake is to multiply the observed deaths by 1.125, which gives the wrong answer because the 1/8 was taken from the larger, expected number. The same idea works for any \"percent fewer\" claim."
  },
  "hook": {
   "prompt": "Use the WHO figures in (a) and a clearly made-up region in (b) and (c).",
   "parts": [
    {
     "label": "(a) About how many doses per child is 160 million doses for 21 million children? Two decimals.",
     "answer": 7.62,
     "tol": 0.01,
     "unit": "doses"
    },
    {
     "label": "(b) Made-up region: 7,000 deaths occurred among eligible children after the vaccine. If it prevented 1 in 8 deaths that would have happened, how many deaths would have happened without it?",
     "answer": 8000,
     "tol": 0,
     "unit": "deaths"
    },
    {
     "label": "(c) How many deaths did it prevent in that made-up region?",
     "answer": 1000,
     "tol": 0,
     "unit": "deaths"
    }
   ],
   "worked": "(a) 160 &divide; 21 = <b>7.62</b> doses per child (catch-up covers several vaccines). (b) 7,000 &divide; 0.875 = <b>8,000</b>. (c) 8,000 &minus; 7,000 = <b>1,000</b>, and 1,000 &divide; 8,000 = 1/8. Check the trap: 7,000 &times; 1.125 = 7,875, which is too small."
  },
  "hides": "\"Prevented one in eight deaths\" is a modeled estimate comparing areas and times with and without the vaccine, not a count of named children. Catch-up doses show children were reached, not that every child finished every series. The briefing mixes years (life expectancy is for 2023). WHO's April 24, 2026 release was headlined \"over 100 million childhood vaccinations\" for the same campaign; the larger year-end figure may reflect final counts or counting doses, and the two were not reconciled here.",
  "evidence": "Moderate to strong: official WHO estimates, but read through one wire-service report (Xinhua) of the Director-General's briefing; WHO's own transcript and the RTS,S evaluation were not opened. Treat each figure as WHO's estimate.",
  "investigate": "Look up the <a href=\"https://www.who.int/news/item/24-04-2026-largest-catch-up-initiative-delivers-over-100-million-childhood-vaccinations\" target=\"_blank\" rel=\"noopener\">WHO Big Catch-Up release (Apr 24, 2026)</a>. Does it count doses or vaccinations, and how does its total compare with the year-end figure?",
  "related": [
   {
    "href": "index.html#livessaved",
    "label": "Lives saved: an estimate, not a count"
   }
  ]
 },
 {
  "id": "sei-whale-triples-iucn-2026",
  "week": "2026-12-13",
  "date": "2026-12-03",
  "title": "Sei whales have tripled since whaling stopped, and are no longer listed as Endangered",
  "summary": "The IUCN Red List moved the sei whale from Endangered to Vulnerable after its population rose from about 15,000 to about 45,000 mature whales since the mid-1970s.",
  "numbers": [
   "The IUCN Red List moved the sei whale from Endangered to Vulnerable on Dec 3, 2026 (<a href=\"https://www.bairdmaritime.com/work-boat-world/research-environment-training/population-of-one-of-the-worlds-most-elusive-whales-triple-following-protections\" target=\"_blank\" rel=\"noopener\">Reuters via Baird Maritime, Dec 3, 2026</a>).",
   "The population has risen to around 45,000 mature individuals from about 15,000 in the mid-1970s (<a href=\"https://www.bairdmaritime.com/work-boat-world/research-environment-training/population-of-one-of-the-worlds-most-elusive-whales-triple-following-protections\" target=\"_blank\" rel=\"noopener\">Reuters via Baird Maritime, Dec 3, 2026</a>; <a href=\"https://www.downtoearth.org.in/amp/story/wildlife-biodiversity/sei-whale-rebounds-once-extinct-in-the-wild-arabian-oryx-edges-towards-recovery-iucn\" target=\"_blank\" rel=\"noopener\">Down To Earth, Dec 3, 2026</a>).",
   "Sei whales gained international protection in areas like the North Pacific in 1975, and whaling was banned in most areas in the late 1970s (<a href=\"https://www.bairdmaritime.com/work-boat-world/research-environment-training/population-of-one-of-the-worlds-most-elusive-whales-triple-following-protections\" target=\"_blank\" rel=\"noopener\">Reuters via Baird Maritime, Dec 3, 2026</a>).",
   "The population may still be 50 to 70 percent below its 1956 level (<a href=\"https://www.downtoearth.org.in/amp/story/wildlife-biodiversity/sei-whale-rebounds-once-extinct-in-the-wild-arabian-oryx-edges-towards-recovery-iucn\" target=\"_blank\" rel=\"noopener\">Down To Earth, Dec 3, 2026</a>).",
   "Remaining threats include ship collisions, entanglement in fishing gear and plastic ingestion (<a href=\"https://www.downtoearth.org.in/amp/story/wildlife-biodiversity/sei-whale-rebounds-once-extinct-in-the-wild-arabian-oryx-edges-towards-recovery-iucn\" target=\"_blank\" rel=\"noopener\">Down To Earth, Dec 3, 2026</a>).",
   "In the same update, the Arabian oryx moved from Vulnerable to Near Threatened, with more than 1,200 mature individuals estimated in the wild (<a href=\"https://www.downtoearth.org.in/amp/story/wildlife-biodiversity/sei-whale-rebounds-once-extinct-in-the-wild-arabian-oryx-edges-towards-recovery-iucn\" target=\"_blank\" rel=\"noopener\">Down To Earth, Dec 3, 2026</a>). The Red List now lists 50,633 species as threatened with extinction (<a href=\"https://www.bairdmaritime.com/work-boat-world/research-environment-training/population-of-one-of-the-worlds-most-elusive-whales-triple-following-protections\" target=\"_blank\" rel=\"noopener\">Reuters via Baird Maritime, Dec 3, 2026</a>)."
  ],
  "concept": {
   "title": "Steady growth, doubling time, and \"percent below\"",
   "html": "If a quantity grows by the same <b>factor</b> every year, then N = N<sub>0</sub>(1 + r)<sup>t</sup>. To find the steady rate, take the t-th root of the growth factor: 1 + r = (N &divide; N<sub>0</sub>)<sup>1/t</sup>. To find the <b>doubling time</b>, solve (1 + r)<sup>t</sup> = 2 with logarithms: t = ln 2 &divide; ln(1 + r). A phrase like \"70% below\" means the new value is 30% of the old one, so you divide by 0.30 to go back. A range in the claim (50% to 70% below) gives a range in the answer."
  },
  "hook": {
   "prompt": "Use the reported 15,000 (mid-1970s) and 45,000 (today). Assume 50 years.",
   "parts": [
    {
     "label": "(a) What steady yearly growth rate turns 15,000 into 45,000 in 50 years? Two decimals.",
     "answer": 2.22,
     "tol": 0.03,
     "unit": "% per year"
    },
    {
     "label": "(b) At that rate, what is the doubling time? One decimal.",
     "answer": 31.5,
     "tol": 0.3,
     "unit": "years"
    },
    {
     "label": "(c) If 45,000 is 50% below the 1956 level, what was the 1956 level?",
     "answer": 90000,
     "tol": 500,
     "unit": "whales"
    },
    {
     "label": "(d) If 45,000 is 70% below the 1956 level, what was the 1956 level?",
     "answer": 150000,
     "tol": 1000,
     "unit": "whales"
    }
   ],
   "worked": "(a) 3<sup>1/50</sup> = 1.0222, so <b>2.22%</b> a year. (b) t = ln 2 &divide; ln(1.0222) = 0.6931 &divide; 0.02197 = <b>31.5 years</b>. Check: tripling took 50 years, and 50 &times; ln 2 &divide; ln 3 = 31.5. (c) 45,000 &divide; 0.50 = <b>90,000</b>. (d) 45,000 &divide; 0.30 = <b>150,000</b>. One phrase, \"50 to 70 percent below,\" hides a 60,000-whale range."
  },
  "hides": "The counts are <b>estimates</b> for an animal that lives far offshore in deep water and is hard to survey, so 15,000 and 45,000 are rounded and uncertain. \"Mid-1970s\" and \"today\" are approximate, so the 50-year span is an assumption. Tripling is real progress, but the population may still be 50 to 70 percent below where it was in 1956, and ship strikes, fishing gear and plastic still kill whales.",
  "evidence": "Moderate to strong: a formal IUCN Red List reassessment, read through a Reuters wire story and an Indian science outlet; the IUCN assessment itself was not opened. Growth rates here assume steady growth, which real populations do not follow exactly.",
  "investigate": "Search the <a href=\"https://www.iucnredlist.org\" target=\"_blank\" rel=\"noopener\">IUCN Red List</a> for a species you care about. Find two population estimates with years and compute the steady yearly rate between them.",
  "related": [
   {
    "href": "index.html#yearlygrowth",
    "label": "What yearly rate did that?"
   },
   {
    "href": "index.html#lnbase",
    "label": "Why does your calculator have an “ln” button?"
   }
  ]
 },
 {
  "id": "who-measles-deaths-historic-low-2026",
  "week": "2026-12-06",
  "date": "2026-11-27",
  "title": "WHO: measles deaths have fallen 91% since 2000, to a historic low, but vaccine gaps are growing",
  "summary": "The World Health Organization's yearly measles report says about 72,000 people died of measles in 2025, the lowest on record, and that vaccines have saved more than 60 million lives since 2000. The same report warns that coverage has stalled and outbreaks are returning in places that had stopped them.",
  "numbers": [
   "An estimated 72,000 people died from measles worldwide in 2025, a 91% reduction since 2000 (<a href=\"https://paho.org/en/news/30-11-2026-historic-low-measles-deaths-immunization-gaps-threaten-progress\" target=\"_blank\" rel=\"noopener\">WHO news release, Nov 27, 2026, via PAHO</a>).",
   "Deaths fell from about 770,000 in 2000 to 72,000 in 2025 (<a href=\"https://healthpolicy-watch.news/measles-vaccine-coverage-is-fragile-even-as-global-deaths-hit-historic-low/\" target=\"_blank\" rel=\"noopener\">Health Policy Watch, reporting the WHO report, Nov 27, 2026</a>).",
   "Measles vaccination has saved more than 60 million lives since 2000 (<a href=\"https://paho.org/en/news/30-11-2026-historic-low-measles-deaths-immunization-gaps-threaten-progress\" target=\"_blank\" rel=\"noopener\">WHO news release, Nov 27, 2026, via PAHO</a>).",
   "Nearly 10 million people were infected in 2025, among the lowest levels reported (<a href=\"https://paho.org/en/news/30-11-2026-historic-low-measles-deaths-immunization-gaps-threaten-progress\" target=\"_blank\" rel=\"noopener\">WHO news release, Nov 27, 2026, via PAHO</a>); estimated cases were 38 million in 2000, a 74% reduction (<a href=\"https://healthpolicy-watch.news/measles-vaccine-coverage-is-fragile-even-as-global-deaths-hit-historic-low/\" target=\"_blank\" rel=\"noopener\">Health Policy Watch, reporting the WHO report, Nov 27, 2026</a>).",
   "In 2025, 84% of children worldwide got a first dose and 77% a second dose, largely unchanged from 2024 (<a href=\"https://paho.org/en/news/30-11-2026-historic-low-measles-deaths-immunization-gaps-threaten-progress\" target=\"_blank\" rel=\"noopener\">WHO news release, Nov 27, 2026, via PAHO</a>).",
   "Low-income countries: 69% first dose and 57% second dose. High-income countries: 93% and 91%. More than 29 million children were unvaccinated or under-immunized in 2025 (<a href=\"https://paho.org/en/news/30-11-2026-historic-low-measles-deaths-immunization-gaps-threaten-progress\" target=\"_blank\" rel=\"noopener\">WHO news release, Nov 27, 2026, via PAHO</a>).",
   "59 countries had large or disruptive outbreaks in 2025, and 11 outbreaks were in countries previously declared measles-free; 95 countries had achieved or kept elimination by the end of 2025 (<a href=\"https://paho.org/en/news/30-11-2026-historic-low-measles-deaths-immunization-gaps-threaten-progress\" target=\"_blank\" rel=\"noopener\">WHO news release, Nov 27, 2026, via PAHO</a>).",
   "In the Americas, cases rose 8-fold since 2000, to 73,000 infections in 2025 (<a href=\"https://paho.org/en/news/30-11-2026-historic-low-measles-deaths-immunization-gaps-threaten-progress\" target=\"_blank\" rel=\"noopener\">WHO news release, Nov 27, 2026, via PAHO</a>); the US, Bolivia and Mexico lost their measles elimination status (<a href=\"https://healthpolicy-watch.news/measles-vaccine-coverage-is-fragile-even-as-global-deaths-hit-historic-low/\" target=\"_blank\" rel=\"noopener\">Health Policy Watch, reporting the WHO report, Nov 27, 2026</a>).",
   "Two doses of measles vaccine are 97% effective at preventing the disease, according to WHO officials (<a href=\"https://healthpolicy-watch.news/measles-vaccine-coverage-is-fragile-even-as-global-deaths-hit-historic-low/\" target=\"_blank\" rel=\"noopener\">Health Policy Watch, reporting the WHO report, Nov 27, 2026</a>)."
  ],
  "concept": {
   "title": "Reversing a percent, and why rounding matters",
   "html": "A <b>percent change</b> compares a change with the starting value: (new &minus; old) &divide; old. To work backward from a percent, divide instead of multiply: if today's value is 91% <i>below</i> the old one, today is 9% <i>of</i> the old one, so old = today &divide; 0.09. Be careful with rounded percents. A drop reported as \"91%\" could really be anything from 90.5% to 91.5%, and when the remaining share is small (9%), that small rounding makes a big difference to the number you back out. A <b>growth factor</b> works the same way: \"8-fold\" means new = 8 &times; old, so old = new &divide; 8."
  },
  "hook": {
   "prompt": "Use only the WHO figures in the numbers list.",
   "parts": [
    {
     "label": "(a) 72,000 deaths is a 91% drop since 2000. Using only those two numbers, how many deaths were there in 2000?",
     "answer": 800000,
     "tol": 2000,
     "unit": "deaths"
    },
    {
     "label": "(b) The reported 2000 figure is 770,000. What is the exact percent drop to 72,000? Round to one decimal.",
     "answer": 90.6,
     "tol": 0.2,
     "unit": "%"
    },
    {
     "label": "(c) Estimated cases fell from 38 million to 10 million. Percent drop? Round to one decimal.",
     "answer": 73.7,
     "tol": 0.2,
     "unit": "%"
    },
    {
     "label": "(d) In the Americas, 73,000 infections in 2025 is 8 times the 2000 level. About how many infections were there in 2000?",
     "answer": 9125,
     "tol": 50,
     "unit": "infections"
    }
   ],
   "worked": "(a) 72,000 &divide; (1 &minus; 0.91) = 72,000 &divide; 0.09 = <b>800,000</b>. (b) (770,000 &minus; 72,000) &divide; 770,000 = <b>90.6%</b>. The two answers differ by 30,000 deaths only because 90.6% was rounded up to 91%. (c) (38 &minus; 10) &divide; 38 = <b>73.7%</b>, reported as 74%. (d) 73,000 &divide; 8 = <b>9,125</b>. Deaths fell worldwide while cases in the Americas rose: two true numbers that point in different directions."
  },
  "hides": "Deaths and cases are <b>model estimates</b>, and rounded ones, so back-calculations like (a) carry rounding error. The global fall in deaths reflects better nutrition and care as well as vaccines. A worldwide average hides big gaps: coverage is 93% in high-income countries but 69% in low-income ones, and the Americas went the other way on cases.",
  "evidence": "Strong: WHO's annual global measles estimates, read through WHO's release as reposted by PAHO and a health-policy news site that covered the press conference. The full report was not opened. The news site's outbreak breakdown was worded differently from WHO's, so WHO's wording is used.",
  "investigate": "Open the <a href=\"https://immunizationdata.who.int/\" target=\"_blank\" rel=\"noopener\">WHO immunization data portal</a>, pick a country, and compute the percent change in its measles first-dose coverage from 2015 to 2025. Then reverse it: start from 2025 and your percent, and check that you get 2015 back.",
  "related": [
   {
    "href": "index.html#livessaved",
    "label": "Lives saved"
   },
   {
    "href": "index.html#onepercent",
    "label": "1% apart: what a slightly higher rate costs"
   }
  ]
 },
 {
  "id": "fda-giredestrant-early-breast-cancer-2026",
  "week": "2026-11-29",
  "date": "2026-11-23",
  "title": "FDA approves the first new hormone therapy for early-stage breast cancer in more than 20 years",
  "summary": "On November 23, the FDA approved giredestrant (Wilserdly), a daily pill taken after surgery for the most common type of early breast cancer. In a trial of 4,170 adults it lowered the chance of the cancer coming back by 30% compared with standard hormone therapy.",
  "numbers": [
   "The FDA approved Wilserdly (giredestrant, from Genentech), a once-daily pill, on November 23, 2026, for adults with ER-positive, HER2-negative, stage I to III breast cancer at intermediate to high risk of coming back, taken after surgery. The FDA calls it the first new hormone therapy for early-stage breast cancer in more than 20 years (<a href=\"https://www.fda.gov/news-events/press-announcements/fda-approves-first-new-hormone-therapy-early-stage-breast-cancer-more-20-years\" target=\"_blank\" rel=\"noopener\">FDA, Nov 23, 2026</a>).",
   "The phase 3 lidERA trial randomly assigned 4,170 adults to giredestrant or to standard hormone therapy (tamoxifen or an aromatase inhibitor) for up to 5 years (<a href=\"https://www.fda.gov/news-events/press-announcements/fda-approves-first-new-hormone-therapy-early-stage-breast-cancer-more-20-years\" target=\"_blank\" rel=\"noopener\">FDA, Nov 23, 2026</a>).",
   "Invasive breast cancer coming back, or death, was 30% less likely with giredestrant: 140 patients had such an event, compared with 196 on standard therapy (<a href=\"https://www.fda.gov/news-events/press-announcements/fda-approves-first-new-hormone-therapy-early-stage-breast-cancer-more-20-years\" target=\"_blank\" rel=\"noopener\">FDA, Nov 23, 2026</a>).",
   "At 3 years, 92.4% of patients on giredestrant were alive and free of invasive breast cancer, compared with 89.6% on standard therapy, about 28 more people per 1,000 (<a href=\"https://www.fda.gov/news-events/press-announcements/fda-approves-first-new-hormone-therapy-early-stage-breast-cancer-more-20-years\" target=\"_blank\" rel=\"noopener\">FDA, Nov 23, 2026</a>).",
   "Overall survival is still being followed; the company agreed to submit those results later (<a href=\"https://www.fda.gov/news-events/press-announcements/fda-approves-first-new-hormone-therapy-early-stage-breast-cancer-more-20-years\" target=\"_blank\" rel=\"noopener\">FDA, Nov 23, 2026</a>).",
   "A week earlier, on November 16, 2026, the FDA approved giredestrant with everolimus for advanced breast cancer with an ESR1 mutation; in the evERA trial, median time without the cancer growing was 10.0 months vs 5.5 months (<a href=\"https://www.ajmc.com/view/fda-approves-oral-giredestrant-regimen-for-esr1-mutated-breast-cancer\" target=\"_blank\" rel=\"noopener\">AJMC, Nov 18, 2026</a>)."
  ],
  "concept": {
   "title": "Relative change, absolute change and number needed to treat",
   "html": "Two groups, two rates. The <b>absolute</b> difference subtracts the rates: 92.4% &minus; 89.6% = 2.8 percentage points. The <b>relative</b> difference divides the change by the starting value: fewer events by 56 out of 196 is 28.6% fewer. Both are true, but they sound very different. The <b>number needed to treat</b> (NNT) turns the absolute difference into people: NNT = 1 &divide; (absolute difference as a decimal). A small absolute difference gives a big NNT. A headline that gives only the relative number makes a result sound bigger; one that gives only the absolute number can make a real benefit sound tiny. Ask for both."
  },
  "hook": {
   "prompt": "Use the trial's numbers. Part (d) assumes the 4,170 patients were split equally, 2,085 per group (the FDA release did not say).",
   "parts": [
    {
     "label": "(a) At 3 years, how many percentage points higher was the share alive and cancer-free on giredestrant (92.4%) than on standard therapy (89.6%)?",
     "answer": 2.8,
     "tol": 0.05,
     "unit": "percentage points"
    },
    {
     "label": "(b) That gain, written per 1,000 patients: how many more people alive and free of invasive cancer?",
     "answer": 28,
     "tol": 0.5,
     "unit": "people"
    },
    {
     "label": "(c) Number needed to treat: about how many patients must take giredestrant instead of standard therapy for one more to be alive and cancer-free at 3 years? Give 1 &divide; (the gain as a decimal), to one decimal place.",
     "answer": 35.7,
     "tol": 0.3,
     "unit": "patients"
    },
    {
     "label": "(d) Compare event counts: by what percent were events lower in the giredestrant group (140) than the standard group (196)?",
     "answer": 28.6,
     "tol": 0.2,
     "unit": "%"
    }
   ],
   "worked": "(a) 92.4 &minus; 89.6 = <b>2.8 percentage points</b>. (b) 2.8% of 1,000 = <b>28 people</b>, matching the FDA's figure. (c) 1 &divide; 0.028 = <b>35.7</b>, so about 36 patients treated for one extra person to be alive and cancer-free at 3 years. (d) (196 &minus; 140) &divide; 196 = 56 &divide; 196 = <b>28.6%</b> fewer events. That is close to the reported 30%, which comes from a hazard ratio that also counts how early events happened. The same result sounds very different as \"30% lower risk\" (relative) and \"2.8 points\" or \"1 in 36\" (absolute). Honest reporting gives both."
  },
  "hides": "A 30% lower risk sounds large, but the absolute gain at 3 years is 2.8 percentage points, because most patients on standard therapy also did well. The 30% comes from a hazard ratio, which accounts for when events happen, so it is not exactly the same as comparing event counts (that gives about 28.6% if the groups were equal in size; the FDA release did not give the group sizes). Overall survival results are not in yet. Common side effects include muscle and joint pain, hot flashes, tiredness and a slower heart rate, and the drug may harm a developing baby.",
  "evidence": "Strong: a federal approval based on a large randomized phase 3 trial, read on the FDA's own release. The full trial paper was not read, and the size of each trial group was not stated, so part (d) assumes equal groups.",
  "investigate": "Look up breast cancer survival by stage in the National Cancer Institute's SEER Cancer Stat Facts (seer.cancer.gov). How does the 3-year number in this trial compare with 5-year survival for early-stage disease?",
  "related": [
   {
    "href": "index.html#livessaved",
    "label": "Lives saved: an estimate"
   },
   {
    "href": "index.html#rapidtest",
    "label": "Your rapid test says positive. Are you really sick?"
   }
  ]
 },
 {
  "id": "hainan-gibbon-rebound-2026",
  "week": "2026-11-29",
  "date": "2026-11-26",
  "title": "The world's rarest ape climbs from fewer than 10 to 44",
  "summary": "The Hainan gibbon, found only on China's Hainan Island, has grown from fewer than 10 animals to 44, scientists reported at a rainforest conference that ended November 22. A national park, replanted forest and rope bridges across landslide gaps helped.",
  "numbers": [
   "The Hainan gibbon population has rebounded from fewer than 10 to 44, as presented by Chinese Academy of Sciences academician Wei Fuwen at the Tropical Rainforest Ecological Partnership Conference in Haikou, Nov 18 to 22, 2026 (<a href=\"https://thestandard.com.hk/china/article/349746/Hainan-gibbons-rebound-to-44-with-Hong-Kongs-help\" target=\"_blank\" rel=\"noopener\">The Standard (Hong Kong), Nov 26, 2026</a>).",
   "The report calls it the only gibbon species in the world with steady population growth (<a href=\"https://thestandard.com.hk/china/article/349746/Hainan-gibbons-rebound-to-44-with-Hong-Kongs-help\" target=\"_blank\" rel=\"noopener\">The Standard (Hong Kong), Nov 26, 2026</a>).",
   "From the 1950s to the 1970s, Hainan's natural tropical forest shrank by more than 12 million mu, about 800,000 hectares (<a href=\"https://thestandard.com.hk/china/article/349746/Hainan-gibbons-rebound-to-44-with-Hong-Kongs-help\" target=\"_blank\" rel=\"noopener\">The Standard (Hong Kong), Nov 26, 2026</a>).",
   "Hainan Tropical Rainforest National Park was created in 2021, bringing more than 20 reserves and forest parks under one management (<a href=\"https://thestandard.com.hk/china/article/349746/Hainan-gibbons-rebound-to-44-with-Hong-Kongs-help\" target=\"_blank\" rel=\"noopener\">The Standard (Hong Kong), Nov 26, 2026</a>).",
   "Since 2015, Hainan forestry authorities and Hong Kong's Kadoorie Conservation China have planted about 1,200 saplings on landslide sites and strung rope bridges across valleys at Bawangling; monitoring shows gibbons using the bridges more and more (<a href=\"https://thestandard.com.hk/china/article/349746/Hainan-gibbons-rebound-to-44-with-Hong-Kongs-help\" target=\"_blank\" rel=\"noopener\">The Standard (Hong Kong), Nov 26, 2026</a>)."
  ],
  "concept": {
   "title": "Solving for time with logarithms",
   "html": "Steady growth by a rate r each year follows N = N<sub>0</sub>(1 + r)<sup>t</sup>. To find <b>when</b> a target is reached, divide by N<sub>0</sub> and take a logarithm of both sides: t = ln(N / N<sub>0</sub>) &divide; ln(1 + r). The <b>doubling time</b> is the special case N / N<sub>0</sub> = 2: t = ln 2 &divide; ln(1 + r), which is about 70 &divide; (rate in %), the \"rule of 70\". Real animal populations do not grow at a steady rate forever: they slow as they approach the habitat's carrying capacity, so these formulas are best for the early part of a recovery."
  },
  "hook": {
   "prompt": "Use the reported numbers. For parts (b) and (c), assume (as a teaching number) a steady 5% growth per year from 44.",
   "parts": [
    {
     "label": "(a) Growing from 10 to 44 is a growth factor of how much?",
     "answer": 4.4,
     "tol": 0.01,
     "unit": "times"
    },
    {
     "label": "(b) At 5% a year, how many years to reach 100 gibbons? t = ln(100/44) &divide; ln(1.05).",
     "answer": 16.8,
     "tol": 0.2,
     "unit": "years"
    },
    {
     "label": "(c) What is the doubling time at 5% a year? t = ln 2 &divide; ln(1.05).",
     "answer": 14.2,
     "tol": 0.1,
     "unit": "years"
    }
   ],
   "worked": "(a) 44 &divide; 10 = <b>4.4 times</b>. (b) ln(2.273) = 0.821; ln(1.05) = 0.04879; 0.821 &divide; 0.04879 = <b>16.8 years</b>. (c) 0.6931 &divide; 0.04879 = <b>14.2 years</b>. The rule of 70 gives 70 &divide; 5 = 14, very close. Check: 44 &times; 1.05<sup>16.8</sup> = 44 &times; 2.27 = about 100."
  },
  "hides": "The article does not say what year the population was below 10, how the gibbons were counted, or how many family groups there are now. With only 44 animals, one bad storm, disease or a run of unlucky births can undo years of growth, and the population carries little genetic variety. The 5% yearly rate in the hook is an assumption for practice, not a measured rate.",
  "evidence": "Moderate: a count presented by a leading scientist at a conference and reported by one newspaper; the survey method and underlying report were not read.",
  "investigate": "Look up the Hainan gibbon on the IUCN Red List (iucnredlist.org). What is its category, what population trend is listed, and what threats are named?",
  "related": [
   {
    "href": "index.html#lnbase",
    "label": "Why does your calculator have an “ln” button?"
   },
   {
    "href": "index.html#yearlygrowth",
    "label": "What yearly rate did that? nth roots and steady growth"
   }
  ]
 },
 {
  "id": "who-tb-report-2026",
  "week": "2026-11-22",
  "date": "2026-11-12",
  "title": "WHO: TB deaths have fallen 35% since 2015, and treatment has saved an estimated 86 million lives",
  "summary": "The World Health Organization released its Global Tuberculosis Report 2026 on November 12. Deaths from tuberculosis (TB), a bacterial lung disease, keep falling, though the world is about five years behind its targets and millions of cases are still missed.",
  "numbers": [
   "About 1.13 million people died of TB in 2025, down from 1.18 million in 2024 and 1.74 million in 2015, a 35% drop since 2015 (<a href=\"https://healthpolicy-watch.news/global-tuberculosis-burden-declining-but-five-years-behind-schedule/\" target=\"_blank\" rel=\"noopener\">Health Policy Watch, reporting the WHO Global TB Report 2026, Nov 13, 2026</a>).",
   "New TB cases in 2025: 129 per 100,000 people, down from 131 in 2024 and 14% lower than in 2015; the End TB Strategy milestone for 2025 was a 50% drop (<a href=\"https://healthpolicy-watch.news/global-tuberculosis-burden-declining-but-five-years-behind-schedule/\" target=\"_blank\" rel=\"noopener\">Health Policy Watch, reporting the WHO Global TB Report 2026, Nov 13, 2026</a>).",
   "About 10.6 million people fell ill with TB in 2025; 8.4 million were diagnosed, leaving about 2.2 million undiagnosed or unreported (<a href=\"https://www.manoramayearbook.in/current-affairs/world/2026/11/14/who-global-tuberculosis-report-2026.html\" target=\"_blank\" rel=\"noopener\">Manorama Yearbook, reporting the WHO Global TB Report 2026, Nov 14, 2026</a>).",
   "TB treatment has saved an estimated 86 million lives since 2000 (<a href=\"https://www.manoramayearbook.in/current-affairs/world/2026/11/14/who-global-tuberculosis-report-2026.html\" target=\"_blank\" rel=\"noopener\">Manorama Yearbook, reporting the WHO Global TB Report 2026, Nov 14, 2026</a>).",
   "About 370,000 people developed TB resistant to the drug rifampicin in 2025, and 42% of them got treatment (<a href=\"https://www.manoramayearbook.in/current-affairs/world/2026/11/14/who-global-tuberculosis-report-2026.html\" target=\"_blank\" rel=\"noopener\">Manorama Yearbook, reporting the WHO Global TB Report 2026, Nov 14, 2026</a>).",
   "Funding for TB care reached $6.6 billion in 2025, about 30% of the $22 billion a year targeted for 2027 (<a href=\"https://healthpolicy-watch.news/global-tuberculosis-burden-declining-but-five-years-behind-schedule/\" target=\"_blank\" rel=\"noopener\">Health Policy Watch, reporting the WHO Global TB Report 2026, Nov 13, 2026</a>)."
  ],
  "concept": {
   "title": "Rates per 100,000 and the pace needed to hit a target",
   "html": "A rate <b>per 100,000 people</b> lets you compare years and countries even as populations grow. To undo a percent change, divide: if a rate is 14% lower than before, today's rate is 86% of the old one, so old = new &divide; 0.86. To find the steady yearly change that reaches a target in n years, use the n-th root: yearly factor = (target &divide; start)<sup>1/n</sup>. Comparing the pace you <i>needed</i> with the pace you <i>got</i> tells you how far behind a plan is."
  },
  "hook": {
   "prompt": "Use the report's numbers.",
   "parts": [
    {
     "label": "(a) By what percent did TB deaths fall from 2015 (1.74 million) to 2025 (1.13 million)?",
     "answer": 35.1,
     "tol": 0.2,
     "unit": "%"
    },
    {
     "label": "(b) The 2025 rate of 129 new cases per 100,000 is 14% lower than in 2015. What was the 2015 rate?",
     "answer": 150,
     "tol": 0.5,
     "unit": "per 100,000"
    },
    {
     "label": "(c) To cut the rate 50% in the 10 years from 2015 to 2025, what steady yearly percent drop was needed?",
     "answer": 6.7,
     "tol": 0.1,
     "unit": "% per year"
    }
   ],
   "worked": "(a) (1.74 &minus; 1.13) &divide; 1.74 = 0.351, about <b>35.1%</b>. (b) 129 &divide; 0.86 = <b>150 per 100,000</b> (not 129 &times; 1.14 = 147). (c) The yearly factor must satisfy f<sup>10</sup> = 0.5, so f = 0.5<sup>1/10</sup> = 0.933, a drop of about <b>6.7% a year</b>. The actual pace: 0.86<sup>1/10</sup> = 0.985, about 1.5% a year. The world moved at less than a quarter of the planned pace."
  },
  "hides": "Deaths are estimates built from death records, surveys and models, especially in countries where many deaths are not registered. About 2.2 million cases were never diagnosed, so the counts depend on how hard countries look. Progress is uneven: the report shows a 42% drop in new cases in the European Region since 2015 but only 6.6% in the Eastern Mediterranean Region. Drug-resistant TB is rising as a share of the problem, and less than half of those cases got treatment. The mutation rates in the hook are teaching numbers, not measured values.",
  "evidence": "Strong: WHO's annual report, built from country data. This page read news coverage of the report, not the WHO report itself, and the two sources describe the 2030 target differently (80% or 90% fewer cases), so that target is not quoted.",
  "investigate": "Open WHO's <a href=\"https://www.who.int/teams/global-tuberculosis-programme/tb-reports/global-tuberculosis-report-2025\" target=\"_blank\" rel=\"noopener\">Global TB Report 2025 page</a> and find the estimated TB deaths for 2024. Use it with this year's 1.13 million for 2025. What one-year percent change do you get, and does it match the 4% drop reported?",
  "related": [
   {
    "href": "index.html#yearlygrowth",
    "label": "What yearly rate did that?"
   },
   {
    "href": "index.html#livessaved",
    "label": "Lives saved: an estimate, not a count"
   }
  ]
 },
 {
  "id": "nhtsa-traffic-deaths-h1-2026",
  "week": "2026-11-15",
  "date": "2026-11-10",
  "title": "US traffic deaths fell 2.5% in the first half of 2026, even as people drove more",
  "summary": "The National Highway Traffic Safety Administration (NHTSA) released early estimates showing 425 fewer people died on US roads from January to June 2026 than in the same months of 2025. Americans drove slightly more miles, so the death rate per mile fell to one of its lowest levels on record.",
  "numbers": [
   "An estimated 16,750 deaths in January to June 2026, down from 17,175 a year earlier, a 2.5% drop (<a href=\"https://aashtojournal.transportation.org/nhtsa-says-traffic-fatalities-fell-in-first-half-of-2026/\" target=\"_blank\" rel=\"noopener\">AASHTO Journal, reporting NHTSA estimates, Nov 13, 2026</a>).",
   "1.02 deaths per 100 million vehicle miles traveled, down from 1.05 (<a href=\"https://aashtojournal.transportation.org/nhtsa-says-traffic-fatalities-fell-in-first-half-of-2026/\" target=\"_blank\" rel=\"noopener\">AASHTO Journal, Nov 13, 2026</a>).",
   "Miles driven rose about 12.9 billion, or 0.8%, based on preliminary Federal Highway Administration data (<a href=\"https://aashtojournal.transportation.org/nhtsa-says-traffic-fatalities-fell-in-first-half-of-2026/\" target=\"_blank\" rel=\"noopener\">AASHTO Journal, Nov 13, 2026</a>).",
   "35 states and Puerto Rico are projected to have fewer deaths; deaths in April to June fell only 0.2% (<a href=\"https://www.carriermanagement.com/news/2026/11/12/294093.htm\" target=\"_blank\" rel=\"noopener\">Carrier Management, Nov 12, 2026</a>).",
   "Deaths in January to March 2026 fell 5%, and the half-year rate is the lowest since 2014 (<a href=\"https://www.fox13news.com/news/traffic-deaths-national-highway-traffic-safety-administration\" target=\"_blank\" rel=\"noopener\">Reuters via FOX 13, Nov 11, 2026</a>)."
  ],
  "concept": {
   "title": "A rate needs the right denominator",
   "html": "A count of deaths can fall just because people drove less. Safety experts divide by <b>exposure</b>: deaths per <b>100 million vehicle miles traveled</b> (VMT). Rate = deaths &divide; miles &times; 100,000,000. If miles go up while deaths go down, the rate falls faster than the count, so the roads really did get safer per mile driven."
  },
  "hook": {
   "prompt": "Use the NHTSA estimates.",
   "parts": [
    {
     "label": "(a) By what percent did deaths fall from 17,175 to 16,750?",
     "answer": 2.47,
     "tol": 0.03,
     "unit": "%"
    },
    {
     "label": "(b) Use deaths and the rate to estimate the miles driven in January to June 2026, in trillions of miles.",
     "answer": 1.64,
     "tol": 0.01,
     "unit": "trillion miles"
    },
    {
     "label": "(c) By what percent did the rate fall from 1.05 to 1.02?",
     "answer": 2.86,
     "tol": 0.03,
     "unit": "%"
    }
   ],
   "worked": "(a) 17,175 &minus; 16,750 = 425. 425 &divide; 17,175 = 0.0247, a <b>2.47%</b> drop (reported as 2.5%). (b) Miles = deaths &divide; rate &times; 100 million = 16,750 &divide; 1.02 &times; 100,000,000 = 1.642 &times; 10<sup>12</sup>, about <b>1.64 trillion miles</b> in six months. (c) (1.05 &minus; 1.02) &divide; 1.05 = 0.0286, a <b>2.86%</b> drop. The rate fell more than the count because miles went up."
  },
  "hides": "These are early estimates; final counts come later and often change. The rates are rounded to two decimals, so the miles you can back out of them are rough: 1.02 could be anything from 1.015 to 1.025, which swings the answer to (b) by about 8 billion miles. That is why your answer to (b) does not exactly match the 12.9 billion mile rise. The improvement slowed in the spring, and a national rate hides big differences between states and between drivers, passengers, walkers and cyclists.",
  "evidence": "Moderate to strong: official federal estimates, read through trade and news reports. The NHTSA release itself could not be opened by this automated run, so its exact date is from news reports (\"released Tuesday\", Nov 10).",
  "investigate": "NHTSA's <a href=\"https://www-fars.nhtsa.dot.gov/\" target=\"_blank\" rel=\"noopener\">Fatality Analysis Reporting System (FARS)</a> has deaths by state and year. Look up Colorado. Did its deaths per 100 million miles rise or fall over the last five years?",
  "related": [
   {
    "href": "index.html#speedlog",
    "label": "How far did we drive?"
   },
   {
    "href": "index.html#skidmarks",
    "label": "How far to stop?"
   }
  ]
 },
 {
  "id": "paho-malaria-plan-2026",
  "week": "2026-11-15",
  "date": "2026-11-06",
  "title": "Malaria cases in the Americas are falling, and a new plan aims to halve them by 2030",
  "summary": "The Pan American Health Organization (PAHO) launched its 2026 to 2030 malaria plan. Cases and deaths are down from a decade ago, five countries have been certified malaria-free since 2018, and most remaining cases are in three countries.",
  "numbers": [
   "About 458,000 cases in 2025, 18% fewer than in 2020; 480,000 cases in 2015 (<a href=\"https://www.paho.org/en/news/6-11-2026-new-paho-plan-aims-accelerate-malaria-elimination-americas-over-next-four-years\" target=\"_blank\" rel=\"noopener\">PAHO, Nov 6, 2026</a>).",
   "Deaths: 169 in 2015 and 115 in 2025 (<a href=\"https://www.paho.org/en/news/6-11-2026-new-paho-plan-aims-accelerate-malaria-elimination-americas-over-next-four-years\" target=\"_blank\" rel=\"noopener\">PAHO, Nov 6, 2026</a>).",
   "Targets for 2030: incidence 50% lower than in 2024, a year with about 537,000 cases, and 70% lower incidence of <i>P. falciparum</i>, the deadliest malaria parasite (<a href=\"https://www.paho.org/en/news/6-11-2026-new-paho-plan-aims-accelerate-malaria-elimination-americas-over-next-four-years\" target=\"_blank\" rel=\"noopener\">PAHO, Nov 6, 2026</a>).",
   "Certified malaria-free since 2018: Argentina, Paraguay, El Salvador, Belize and Suriname (<a href=\"https://www.paho.org/en/news/6-11-2026-new-paho-plan-aims-accelerate-malaria-elimination-americas-over-next-four-years\" target=\"_blank\" rel=\"noopener\">PAHO, Nov 6, 2026</a>).",
   "74% of 2025 cases were in Brazil, Colombia and Venezuela (<a href=\"https://www.paho.org/en/news/6-11-2026-new-paho-plan-aims-accelerate-malaria-elimination-americas-over-next-four-years\" target=\"_blank\" rel=\"noopener\">PAHO, Nov 6, 2026</a>)."
  ],
  "concept": {
   "title": "Recompute the percent yourself",
   "html": "Percent change = (new &minus; old) &divide; old. It is quick to check, and worth checking: PAHO's own page says deaths fell \"by nearly 20%\" from 169 to 115. Work it out below. A gap like this can come from a typo, or from a different measure (for example, deaths per 100,000 people instead of the raw count). Also note that <b>incidence</b> is a rate (cases per population), so a 50% cut in incidence is close to, but not exactly, a 50% cut in cases."
  },
  "hook": {
   "prompt": "Check PAHO's numbers.",
   "parts": [
    {
     "label": "(a) By what percent did malaria deaths fall from 169 (2015) to 115 (2025)?",
     "answer": 32.0,
     "tol": 0.3,
     "unit": "%"
    },
    {
     "label": "(b) If cases fall 50% from 2024's 537,000, how many cases is that, in thousands?",
     "answer": 268.5,
     "tol": 0.5,
     "unit": "thousand cases"
    },
    {
     "label": "(c) 2025's 458,000 cases are 18% fewer than 2020. About how many cases were there in 2020, in thousands?",
     "answer": 558.5,
     "tol": 1.5,
     "unit": "thousand cases"
    }
   ],
   "worked": "(a) (169 &minus; 115) &divide; 169 = 54 &divide; 169 = 0.320, a <b>32%</b> drop, much more than the \"nearly 20%\" written on PAHO's page. Ask which measure the 20% describes. (b) 537,000 &times; 0.5 = <b>268,500 cases</b>, treating incidence like a case count. (c) 458,000 is 82% of the 2020 value, so 2020 = 458,000 &divide; 0.82 = about <b>558,500 cases</b>. Common mistake: 458,000 &times; 1.18 = 540,440 is wrong, because the 18% is a percent of the 2020 value, not of 2025."
  },
  "hides": "Counts depend on testing: more testing can find more cases, which can make progress look slower than it is, and weak testing can hide cases. Cases rose in 2024 before falling again, so one year is not a trend. Most cases are in a few places, so the region's average hides very different situations country by country. This is a plan with targets, not a new achievement.",
  "evidence": "Strong for the counts: official regional surveillance data from PAHO, the World Health Organization's office for the Americas. The page's \"nearly 20%\" does not match its own counts, and this run could not find which measure it refers to.",
  "investigate": "PAHO's <a href=\"https://www.paho.org/en/topics/malaria\" target=\"_blank\" rel=\"noopener\">malaria page</a> links to country data. Pick one of the five certified countries and find how many years it took to go from its last local case to certification.",
  "related": [
   {
    "href": "index.html#livessaved",
    "label": "Lives saved: an estimate, not a count"
   },
   {
    "href": "index.html#yearlygrowth",
    "label": "What yearly rate did that?"
   }
  ]
 },
 {
  "id": "flint-rxkids-2026",
  "week": "2026-11-08",
  "date": "2026-11-03",
  "title": "Newborn deaths in Flint fell by half after the Rx Kids cash program began",
  "summary": "Rx Kids gives families in Flint, Michigan, $1,500 during pregnancy and $500 a month during infancy. A peer-reviewed study in <i>JAMA Pediatrics</i> compared newborn deaths in Flint with the rest of Michigan, using state birth and death records from 2021 to 2025.",
  "numbers": [
   "Flint newborn (first 28 days) deaths: 10.2 per 1,000 live births before the program, 5.1 in 2025 (<a href=\"https://news-medical.net/news/20261103/Flint-newborn-deaths-fall-5025-after-launch-of-cash-support-program.aspx\" target=\"_blank\" rel=\"noopener\">Michigan State University release, Nov 3, 2026</a>).",
   "Rest of Michigan: 4.0 before, 3.9 in 2025 (<a href=\"https://news-medical.net/news/20261103/Flint-newborn-deaths-fall-5025-after-launch-of-cash-support-program.aspx\" target=\"_blank\" rel=\"noopener\">Michigan State University release, Nov 3, 2026</a>).",
   "Flint deaths in the first 7 days: 7.9 per 1,000 before, 2.0 after (<a href=\"https://news-medical.net/news/20261103/Flint-newborn-deaths-fall-5025-after-launch-of-cash-support-program.aspx\" target=\"_blank\" rel=\"noopener\">Michigan State University release, Nov 3, 2026</a>).",
   "Study: Hanna M, et al., \"Changes in neonatal mortality after prenatal and infant cash transfers,\" <i>JAMA Pediatrics</i>, 2026, DOI <a href=\"https://doi.org/10.1001/jamapediatrics.2026.4943\" target=\"_blank\" rel=\"noopener\">10.1001/jamapediatrics.2026.4943</a>."
  ],
  "concept": {
   "title": "Difference-in-differences: compared to what?",
   "html": "A drop in Flint alone does not prove the program helped: maybe every hospital in Michigan improved that year. <b>Difference-in-differences</b> subtracts the change in a comparison group from the change in the program group, so changes that hit everyone cancel out. Rates <b>per 1,000 live births</b> let you compare a city with a whole state."
  },
  "hook": {
   "prompt": "(a) Find the difference-in-differences for newborn deaths: (change in Flint) minus (change in the rest of Michigan), per 1,000 births. (b) By what percent did Flint's first-7-days rate fall?",
   "parts": [
    {
     "label": "(a) Difference-in-differences, per 1,000 births",
     "answer": -5.0,
     "tol": 0.05,
     "unit": "per 1,000",
     "signHint": "Check the sign: the rates went down, so each change is negative."
    },
    {
     "label": "(b) Percent drop in the first-7-days rate",
     "answer": 74.7,
     "tol": 0.6,
     "unit": "%"
    }
   ],
   "worked": "(a) Flint: 5.1 &minus; 10.2 = &minus;5.1. Rest of Michigan: 3.9 &minus; 4.0 = &minus;0.1. Difference-in-differences: &minus;5.1 &minus; (&minus;0.1) = <b>&minus;5.0 per 1,000 births</b>, about 5 fewer newborn deaths for every 1,000 babies born. (b) (7.9 &minus; 2.0) &divide; 7.9 = 0.747, a <b>74.7%</b> drop (reported as 74%)."
  },
  "hides": "One city has a small number of births, so its rate can swing a lot from year to year by chance. This is one year after the program began, and an observational study cannot rule out every other cause. The researchers say they will keep checking whether the drop lasts and repeats elsewhere (<a href=\"https://news-medical.net/news/20261103/Flint-newborn-deaths-fall-5025-after-launch-of-cash-support-program.aspx\" target=\"_blank\" rel=\"noopener\">Michigan State University release, Nov 3, 2026</a>). The release did not say how many months the $500 payments last.",
  "evidence": "Moderate. A peer-reviewed observational study. The early finding was first reported in June 2026; the November item is the published paper. The full paper was not read.",
  "investigate": "CDC WONDER has <a href=\"https://wonder.cdc.gov/lbd.html\" target=\"_blank\" rel=\"noopener\">infant death data</a> by state and year. Find Colorado's infant death rate for the last five years. Is the change from year to year bigger or smaller than Flint's?",
  "related": [
   {
    "href": "index.html#livessaved",
    "label": "Lives saved: an estimate, not a count"
   }
  ]
 },
 {
  "id": "keep-colorado-wild-2026",
  "week": "2026-11-08",
  "date": "2026-11-04",
  "title": "Colorado: Keep Colorado Wild Pass raises $43.2 million",
  "summary": "Coloradans can add an optional $29 Keep Colorado Wild Pass when they register a vehicle. Colorado Parks and Wildlife (CPW) announced the pass raised $43.2 million for state parks, wildlife conservation and county search and rescue teams.",
  "numbers": [
   "$43.2 million raised, announced Nov 4, 2026 (<a href=\"https://cpw.state.co.us/news\" target=\"_blank\" rel=\"noopener\">CPW news, Nov 4, 2026</a>; headline figure).",
   "$39.7 million in the first fiscal year (ended June 30, 2024) and $41 million in the second year; more than 1.5 million Coloradans bought the pass (<a href=\"https://cpw.state.co.us/news/09022025/keep-colorado-wild-pass-raises-41m-colorado-state-parks-search-and-rescue-volunteers\" target=\"_blank\" rel=\"noopener\">CPW, Sept 2, 2025</a>).",
   "The $29 pass is a 60% savings compared with the $80 annual state park pass (<a href=\"https://cpw.state.co.us/news/09022025/keep-colorado-wild-pass-raises-41m-colorado-state-parks-search-and-rescue-volunteers\" target=\"_blank\" rel=\"noopener\">CPW, Sept 2, 2025</a>).",
   "How the money flows: the first $32.5 million goes to state parks, the next $2.5 million to search and rescue, then $1 million to the Colorado Avalanche Information Center. Anything beyond $36 million goes to wildlife projects and outdoor education (<a href=\"https://cpw.state.co.us/news/09022025/keep-colorado-wild-pass-raises-41m-colorado-state-parks-search-and-rescue-volunteers\" target=\"_blank\" rel=\"noopener\">CPW, Sept 2, 2025</a>)."
  ],
  "concept": {
   "title": "A waterfall is a piecewise function",
   "html": "In a <b>waterfall</b> (tiered) budget, each bucket fills to its cap before money spills into the next one. The amount in the last bucket is a piecewise function of the total T: it is 0 when T &le; 36 (in millions), and T &minus; 36 when T &gt; 36. Because the first $36 million is fixed, a small percent rise in the total can mean a big percent rise in the last bucket."
  },
  "hook": {
   "prompt": "Assume the same waterfall rules as last year. (a) How much went to wildlife projects and outdoor education this year, in millions? (b) Last year the total was $41 million. By what percent did the wildlife-and-education bucket grow? (c) By what percent did the total grow?",
   "parts": [
    {
     "label": "(a) Wildlife and education this year",
     "answer": 7.2,
     "tol": 0.05,
     "unit": "$ million"
    },
    {
     "label": "(b) Percent growth in that bucket",
     "answer": 44,
     "tol": 0.6,
     "unit": "%"
    },
    {
     "label": "(c) Percent growth in the total",
     "answer": 5.4,
     "tol": 0.1,
     "unit": "%"
    }
   ],
   "worked": "(a) 43.2 &minus; 36 = <b>$7.2 million</b>. (b) Last year: 41 &minus; 36 = $5.0 million. (7.2 &minus; 5.0) &divide; 5.0 = <b>44%</b>. (c) (43.2 &minus; 41) &divide; 41 = <b>5.4%</b>. The last bucket grew about 8 times faster than the total, because the first $36 million is fixed."
  },
  "hides": "Only the headline of the Nov 4, 2026 release could be read, so the fiscal period, the number of passes sold, and whether the rules changed are not checked. This question assumes the 2025 rules. A total also hides where the money is spent: which parks, which projects.",
  "evidence": "Official state agency figures. The 2026 total is from the release headline; the rules are from CPW's 2025 release.",
  "investigate": "CPW publishes news releases and budget reports at <a href=\"https://cpw.state.co.us/news\" target=\"_blank\" rel=\"noopener\">cpw.state.co.us</a>. Find this year's release and check whether the waterfall rules stayed the same.",
  "related": []
 },
 {
  "id": "small-populations-2026",
  "week": "2026-11-08",
  "date": "2026-11-05",
  "title": "Tiny animal populations can bounce back with help",
  "summary": "Researchers at Monash University and the Zoological Society of London reviewed every bird and mammal species known to have fallen below 50 wild animals since 1950. With direct help, most of them grew back.",
  "numbers": [
   "141 bird and mammal species had enough tracked history to study; 51 got direct conservation action (<a href=\"https://newshub.medianet.com.au/2026/11/small-populations-big-potential-new-research-overturns-extinction-assumptions/180371/\" target=\"_blank\" rel=\"noopener\">Monash University release, Nov 5, 2026</a>).",
   "61% of the 51 helped species recovered to at least 100 individuals (<a href=\"https://newshub.medianet.com.au/2026/11/small-populations-big-potential-new-research-overturns-extinction-assumptions/180371/\" target=\"_blank\" rel=\"noopener\">Monash University release, Nov 5, 2026</a>).",
   "Of species with no direct help, 37% went extinct and only 2% reached 100 (<a href=\"https://newshub.medianet.com.au/2026/11/small-populations-big-potential-new-research-overturns-extinction-assumptions/180371/\" target=\"_blank\" rel=\"noopener\">Monash University release, Nov 5, 2026</a>).",
   "The Lord Howe woodhen grew from 23 birds in the late 1970s to more than 1,600 today (<a href=\"https://newshub.medianet.com.au/2026/11/small-populations-big-potential-new-research-overturns-extinction-assumptions/180371/\" target=\"_blank\" rel=\"noopener\">Monash University release, Nov 5, 2026</a>).",
   "Paper: <i>Proceedings of the Royal Society B</i>, 2026, DOI <a href=\"https://doi.org/10.1098/rspb.2026.2436\" target=\"_blank\" rel=\"noopener\">10.1098/rspb.2026.2436</a>."
  ],
  "concept": {
   "title": "Exponential growth, then a ceiling",
   "html": "Very small populations face extra risks: a few unlucky births or deaths can wipe them out, and they lose genetic variety. Once the threats are removed (predators controlled, habitat restored, animals bred and moved), a population can grow by a roughly constant <b>percent</b> each year at first. That is exponential growth: N = N<sub>0</sub> &times; (1 + r)<sup>t</sup>. Later, growth slows as the population nears what its habitat can support (logistic growth). To find an average yearly rate, take the <b>t-th root</b> of the growth factor."
  },
  "hook": {
   "prompt": "(a) About how many of the 51 helped species reached 100 individuals? (b) If the woodhen grew from 23 to 1,600 birds over 47 years (assume 1979 to 2026), what average yearly growth rate does that imply?",
   "parts": [
    {
     "label": "(a) Number of helped species that recovered",
     "answer": 31,
     "tol": 0.6,
     "unit": "species"
    },
    {
     "label": "(b) Average yearly growth rate, as a percent",
     "answer": 9.4,
     "tol": 0.2,
     "unit": "% per year"
    }
   ],
   "worked": "(a) 0.61 &times; 51 = 31.1, so about <b>31 species</b>. (b) Growth factor = 1,600 &divide; 23 = 69.6. Yearly factor = 69.6<sup>1/47</sup> = 1.094, so about <b>9.4% per year</b> on average. The real growth was faster early and slower later, because the island has a ceiling."
  },
  "hides": "\"Late 1970s\" is approximate, so the 47-year span is our assumption. Reaching 100 animals is a milestone, not safety: the co-author notes that genetic risks are real (<a href=\"https://newshub.medianet.com.au/2026/11/small-populations-big-potential-new-research-overturns-extinction-assumptions/180371/\" target=\"_blank\" rel=\"noopener\">Monash University release, Nov 5, 2026</a>). Species that got help may differ from those that did not, so the comparison shows a pattern, not proof that each action works.",
  "evidence": "Moderate to strong. A peer-reviewed review of every known case since 1950. The paper itself could not be opened, and the size of the no-help group was not in the release.",
  "investigate": "The <a href=\"https://www.iucnredlist.org/\" target=\"_blank\" rel=\"noopener\">IUCN Red List</a> shows population trends. Find a species with a rising trend and estimate its yearly growth rate from two counts.",
  "related": [
   {
    "href": "index.html#onepercent",
    "label": "1% apart: what a slightly higher rate really costs"
   }
  ]
 },
 {
  "id": "who-ntd-2026",
  "week": "2026-11-08",
  "date": "2026-11-04",
  "title": "63 countries have now eliminated at least one neglected tropical disease",
  "summary": "WHO's Global report on neglected tropical diseases 2026 tracks diseases such as sleeping sickness, Guinea worm and river blindness that mostly affect the world's poorest communities. Fewer people need treatment than at any point WHO has tracked.",
  "numbers": [
   "63 countries had eliminated at least one neglected tropical disease (NTD) by June 2026, up from 42 at the end of 2020 (<a href=\"https://allafrica.com/stories/202611050063.html\" target=\"_blank\" rel=\"noopener\">WHO release of Nov 4, 2026, as reprinted by allAfrica</a>).",
   "1.41 billion people required NTD interventions in 2024, down 36% since 2010 and 19% since 2020 (<a href=\"https://allafrica.com/stories/202611050063.html\" target=\"_blank\" rel=\"noopener\">WHO release of Nov 4, 2026, as reprinted by allAfrica</a>).",
   "Sleeping sickness cases are down 98% since 1999, and Guinea worm fell to a record low of 10 human cases in 2025 (<a href=\"https://allafrica.com/stories/202611050063.html\" target=\"_blank\" rel=\"noopener\">WHO release of Nov 4, 2026, as reprinted by allAfrica</a>).",
   "2030 goals: 90% fewer people needing interventions than in 2010, and 100 countries eliminating at least one NTD (<a href=\"https://allafrica.com/stories/202611050063.html\" target=\"_blank\" rel=\"noopener\">WHO release of Nov 4, 2026, as reprinted by allAfrica</a>)."
  ],
  "concept": {
   "title": "Breaking the cycle, and running a percent change backward",
   "html": "Many NTDs pass through a cycle: a parasite, often a carrier such as a fly or a water snail, and a human host. Breaking any link (medicine for whole communities, clean water, or controlling the carrier) can push the average number of new cases caused by each case below 1, and then the disease shrinks. To undo a percent drop, divide: if a number fell 36%, today's value is 64% of the old one, so <b>old = today &divide; 0.64</b>. Subtracting 36% of today's number is a common mistake."
  },
  "hook": {
   "prompt": "Use WHO's numbers. (a) How many people needed NTD interventions in 2010? (b) In 2020? (c) Countries went from 42 (end of 2020) to 63 (June 2026). How many new countries per year are needed to reach 100 by the end of 2030?",
   "parts": [
    {
     "label": "(a) 2010, in billions of people",
     "answer": 2.2,
     "tol": 0.03,
     "unit": "billion"
    },
    {
     "label": "(b) 2020, in billions of people",
     "answer": 1.74,
     "tol": 0.03,
     "unit": "billion"
    },
    {
     "label": "(c) Countries per year needed, June 2026 to end of 2030",
     "answer": 8.2,
     "tol": 0.2,
     "unit": "per year"
    }
   ],
   "worked": "(a) 1.41 &divide; (1 &minus; 0.36) = 1.41 &divide; 0.64 = <b>2.20 billion</b>. (b) 1.41 &divide; 0.81 = <b>1.74 billion</b>. The 90% goal from 2010 would be about 0.22 billion. (c) 100 &minus; 63 = 37 countries in 4.5 years = <b>8.2 per year</b>. The past pace was 21 countries in 5.5 years, about 3.8 per year, so the goal needs more than double the pace."
  },
  "hides": "A global total can hide where things are getting worse: dengue reached a record 15.1 million cases in 2024, and yaws eradication is off track. Funding for NTD programs is about 30% below pre-COVID levels, and nearly 80% of 2018 to 2024 aid came from a small number of donors (<a href=\"https://allafrica.com/stories/202611050063.html\" target=\"_blank\" rel=\"noopener\">WHO release of Nov 4, 2026, as reprinted by allAfrica</a>).",
  "evidence": "Strong. An official WHO monitoring report. The numbers here come from WHO's release text as reprinted by allAfrica; the full report was not read.",
  "investigate": "WHO's <a href=\"https://www.who.int/data/gho/data/themes/neglected-tropical-diseases\" target=\"_blank\" rel=\"noopener\">Global Health Observatory</a> has NTD data by country. Pick one disease and graph the number of people needing treatment over time.",
  "related": []
 }
];
