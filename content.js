/* Everything that changes on the site lives in this file.
   Dates are year-month. Leave "to" empty for a current role: its bar grows on its own. */
const LENSES = [
 {id:'operations', name:'Operations leadership',
  line:'I lead 130 to 190 associates on a typical night, coach on the floor, and stay with a problem until it is fixed.',
  proof:[
   ['Coaching on the floor','I work beside the team and coach in the moment on productivity, quality and safety.','Amazon'],
   ['Full-scope ownership','For more than two months I covered every floor of my department as its only area manager.','Amazon'],
   ['A major cleanup','I built and ran the night-shift roster for a site-led effort that cleared most of a large backlog.','Amazon'],
   ['Fair accountability','I address performance gaps directly and make sure strong work is recognized.','Amazon']],
  skills:['Shift leadership','Labor planning','Performance coaching','Standard work','Safety coaching','KPI management']},
 {id:'programs', name:'Projects and programs',
  line:'I turn a recurring problem into a tracker, an owner and a deadline, then write it down so it lasts.',
  proof:[
   ['Live quality tracking','I built a tool that shows quality misses as they happen, so leaders can coach on them right away.','Amazon'],
   ['Training at a glance','I built a second tool that shows who is trained in each specialized role, so the right person is easy to find.','Amazon'],
   ['A written playbook','I wrote the coaching guide and daily tracker for the people who support my shift.','Amazon'],
   ['A 20-year roadmap','I presented a housing reform plan for New York City with a team of three.','MBA project']],
  skills:['Process design','Tracking and reporting','Browser scripting','Documentation','Cross-functional work','Executive updates']},
 {id:'multi-site', name:'District and multi-team',
  line:'I develop the people who run the teams, and hold every group to the same written standard.',
  proof:[
   ['Training managers','I mentor newly hired managers as they learn to lead teams of their own.','Amazon'],
   ['One clear standard','I put the responsibilities of each role in writing, then hold everyone to them.','Amazon'],
   ['Customer service','I served members of a private club as a server, busser, host and cashier.','Ocean Reef Club'],
   ['Twice a captain','I was team captain at Hofstra and again at New Haven.','Track and field']],
  skills:['Developing managers','Accountability','Customer service','Promotion readiness','Coaching standards']},
 {id:'marketing', name:'Corporate marketing',
  line:'I have worked on go-to-market strategy, paid search and campaigns, and I now bring daily experience with operating data.',
  proof:[
   ['Search campaigns','I led a five-person team on Google Ads for a nonprofit for 14 months.','Google Nonprofit Marketing Program'],
   ['Revenue heat maps','I built maps that showed leaders which accounts to visit first.','UKG'],
   ['A full launch plan','I took two new flavors from segmentation to pricing and distribution.','TruFru project'],
   ['AI for executives','I presented AI use cases to senior leaders in terms of business impact.','Teachers Federal Credit Union']],
  skills:['Go-to-market strategy','Google Ads and SEM','Market research','Segmentation','Email campaigns','A/B testing']}
];

/* The people section. "open" is how many are still in progress and drawn as outlines. */
const PEOPLE = [
 {n:3, open:3, title:'Process guides', text:'Coached to apply and interview for process assistant. The process is still under way.'},
 {n:2, open:0, title:'Process assistants', text:'Trained in the role that supports the area manager and keeps the shift running.'},
 {n:4, open:1, title:'Area managers', text:'Three trained and a fourth under way. Two of them hold a more senior level than mine.'}
];
const AWARDS = [
 {name:'Nile Runs Deep Award', when:'November 2026', text:'Presented for engaging with people on the floor, driving Career Week and supporting desk office hours, so that associates know what is available to them. The certificate thanks me for being “the true embodiment of a people leader.”'},
 {name:'Manager of the Month', when:'October 2026', text:'A site spotlight award, received in my sixth month at Amazon.'}
];

const JOBS = [
 {role:'Area Manager',org:'Amazon, Rochester, New York',from:'2026-05',to:'',note:'I lead a night shift of typically 130 to 190 associates in a fulfillment center.',points:[
  'Coach associates in real time to meet daily productivity, quality and safety goals',
  'Hold the team to clear standards, address performance gaps and recognize strong contributors',
  'Spot high-potential associates and develop them into leadership and specialized roles',
  'Train and mentor newly hired managers to lead their own teams',
  'Use operating data to spot trends, solve problems and keep improving the process',
  'Completed Leadership Liftoff in Seattle in July 2026 and presented for my cohort team']},
 {role:'Strategic Sales Enablement Intern',org:'UKG, Office of the GTM President',from:'2025-05',to:'2025-08',note:'Executive go-to-market strategy at a leading HR software company.',points:[
  'Built recurring revenue heat maps that shaped which customers leaders visited',
  'Aligned messaging and product positioning across teams after an acquisition',
  'Contributed to enterprise customer meetings and executive planning sessions',
  'Selected for the UKG Launch rotational program']},
 {role:'Team Captain, Track and Field',org:'University of New Haven, Division II',from:'2024-08',to:'2025-05',sport:1,note:'Competed while completing the MBA.',points:[
  'NE10 long jump champion, indoors and outdoors','NE10 Men\'s Athlete of the Week, April 2025']},
 {role:'Digital Product Marketing Intern',org:'Teachers Federal Credit Union',from:'2024-06',to:'2024-08',note:'Digital marketing and AI use cases at a regional credit union.',points:[
  'Presented AI use cases to senior leadership in terms of business impact',
  'Ran competitive analysis and market research for digital initiatives',
  'Coordinated campaigns between internal teams and outside agencies','Rebuilt intranet pages for employees']},
 {role:'Marketing Consultant',org:'Google Nonprofit Marketing Program',from:'2023-02',to:'2024-04',note:'Pro bono digital strategy for a nonprofit.',points:[
  'Set priorities and reviewed performance for a team of five','Planned, launched and optimized search campaigns',
  'Improved results through weekly analysis, A/B tests and new keywords and copy']},
 {role:'Omni-Channel Marketing Intern',org:'Zucker School of Medicine at Hofstra/Northwell',from:'2023-01',to:'2024-12',loose:'2023 to 2024',note:'Email, web and press for a medical school.',points:[
  'Ran segmented email campaigns to prospective students','Built and maintained web pages in Drupal','Wrote press releases on medical research']},
 {role:'Team Captain, Track and Field',org:'Hofstra University, Division I',from:'2022-04',to:'2024-05',sport:1,note:'Walk-on to captain, MVP and school record holder.',points:[
  'First Hofstra field athlete to score, and to medal, at a CAA championship',
  'Selected for the Pride Leadership Academy, 2023 to 2024']},
 {role:'Hospitality Staff',org:'Ocean Reef Club, Key Largo, Florida',season:'One season',note:'Server, busser, host and cashier at a private club.',points:[
  'Worked across four front-of-house roles in a high-expectation service environment']}
];

const PROJECTS = [
 {
  "id": "trufru",
  "title": "TruFru launch plan",
  "line": "A go-to-market plan for two new flavors in the $21B US healthy snack market.",
  "by": "Individual project",
  "size": "12 MB",
  "body": "<p>TruFru, owned by Mars Inc., holds a distinctive position as the leader in flash-frozen whole fruit coated in premium chocolate. This marketing plan covers the strategic launch of two new SKUs targeting the fast-growing health-conscious snack category.</p><h3>Market Opportunity</h3><ul><li>US healthy snacks market valued at $21.47B in 2023, growing at 7.5% annually through 2030</li><li>68% of households earning $100K+ prioritize health-conscious food purchasing decisions</li><li>Millennials and Gen Z represent the core demographic with high affinity for clean-label, functional, convenient products</li></ul><h3>Competitive Positioning</h3><ul><li>Brookside leads the exotic fruit-in-chocolate segment but lacks TruFru’s real-fruit flash-frozen advantage</li><li>KIND owns natural snacking and clean labels but has no frozen fruit category presence</li><li>Unreal Snacks strong on non-GMO positioning with no flash-frozen capability, creating clear white space for TruFru</li></ul><h3>Go-to-Market Strategy</h3><ul><li>Premium pricing above Brookside with penetration pricing at launch and subscription discounts through DTC</li><li>Leverage Mars distribution network for placement in Whole Foods, Target, Sprouts, and Kroger</li><li>Enhanced e-commerce with subscription model and partnerships with Amazon, Walmart.com, and Thrive Market</li></ul>"
 },
 {
  "id": "nycha",
  "title": "NYCHA strategic reform plan",
  "line": "A 20-year roadmap for the housing authority behind 400,000+ New Yorkers.",
  "by": "Team of three",
  "size": "24 MB",
  "body": "<p>This plan addresses systemic crises facing NYCHA, responsible for housing over 400,000 New Yorkers, across three interconnected pillars.</p><h3>Economic Sustainability</h3><ul><li>Short-term: Emergency $200-300M funding with digital rent collection and 15% utility reduction</li><li>Long-term: NYCHA Preservation Trust model with mixed-use revenue generation and 10,000-unit maintenance backlog reduction per year</li></ul><h3>Political Restructuring</h3><ul><li>Real-time transparency portal with resident advisory boards holding co-approval authority</li><li>PACT 2.0 expansion with resident input in contractor selection</li></ul><h3>Social Sustainability</h3><ul><li>Emergency repairs prioritized for heating, water, pest, and mold with a 24/7 resident hotline</li><li>Permanent on-site health clinics and federal and state legislative advocacy</li></ul>"
 },
 {
  "id": "ecovision",
  "title": "EcoVision",
  "line": "A venture concept for AI-driven marketing aimed at sustainable brands.",
  "by": "Venture concept",
  "size": "1 MB",
  "body": "<p>EcoVision is a conceptual venture at the intersection of artificial intelligence, marketing technology, and sustainability, designed to help brands create genuinely personalized, impact-oriented campaigns without sacrificing measurable business outcomes.</p><h3>Problem Statement</h3><p>Most sustainable marketing is performative. Brands lack the data infrastructure and creative capability to make sustainability messaging feel personal and relevant at scale.</p><h3>Value Proposition</h3><ul><li>AI-driven consumer segmentation based on sustainability values, not solely demographics</li><li>Personalized campaign creation that speaks to individual environmental priorities</li><li>Clean data integration connecting brand claims to verifiable impact metrics</li><li>Creative strategy layer making sustainability narratives feel human rather than corporate</li></ul><h3>Target Market</h3><ul><li>Mid-to-large consumer brands with sustainability commitments but weak execution capability</li><li>Ideal buyer: CMOs or Sustainability Directors at $500M+ revenue companies</li></ul>"
 },
 {
  "id": "dollar",
  "title": "The 2025 dollar decline",
  "line": "Why the dollar fell 11% in six months, and what it means for trade.",
  "by": "Team of five",
  "size": "10 MB",
  "body": "<p>The US dollar fell 11% in the first half of 2025, its worst performance since 1973. This analysis traces the causes, turning points, and long-term structural implications for global business and finance.</p><h3>Key Turning Points</h3><ul><li>January through June: Tariff tensions, weak jobs data, and slowing growth drove an 11% decline</li><li>September: Fed cut rates 0.25%, confirming an easing cycle and renewed dollar weakness</li></ul><h3>De-Dollarization</h3><ul><li>Global USD reserves fell to approximately 58%, the lowest in 25 years per IMF 2025 data</li><li>BRICS+ and ASEAN nations accelerating local-currency trade settlement systems</li><li>Central banks purchased over 1,000 tons of gold in 2024 as a dollar hedge</li></ul>"
 },
 {
  "id": "km_melissa",
  "title": "How a sprinter learns",
  "line": "Knowledge management explained through Melissa Jefferson-Wooden's 2025 world titles.",
  "by": "Case study",
  "size": "2 MB",
  "body": "<p>Melissa Jefferson-Wooden’s historic double gold at the 2025 World Championships, 10.61s in the 100m and 21.68s in the 200m, offers a real-world case study in how knowledge management frameworks explain peak performance development.</p><h3>KM Framework Applied</h3><ul><li>Tacit to Explicit: Coaching cues and body-feel feedback converted into measurable, replicable technique adjustments</li><li>Continuous Learning Cycle: Each competition creates new knowledge inputs that feed back into preparation</li><li>Knowledge Application Stage: Championship performance represents the deployment of accumulated knowledge under maximum pressure</li></ul>"
 },
 {
  "id": "km_snap",
  "title": "The SNAP crisis",
  "line": "How scattered institutional knowledge disrupted benefits for 40 million Americans.",
  "by": "Case study",
  "size": "1 MB",
  "body": "<p>The 2025 SNAP benefits disruption, triggered by a government shutdown that blocked USDA access to a $4.65B contingency fund until federal court intervention, exposed a critical knowledge management failure.</p><h3>The KM Diagnosis</h3><ul><li>Legal rules, funding procedures, and emergency protocols existed but were siloed across agencies with no integrated activation system</li><li>Institutional memory was scattered across departments with no single actor able to assemble the full picture in real time</li><li>Crisis plans existed on paper but had never been stress-tested against a scenario of this magnitude</li></ul><h3>Recommendations</h3><ul><li>Cross-agency knowledge integration connecting legal, financial, and operational protocols into a single accessible system</li><li>Living crisis playbooks tested through regular simulation exercises</li></ul>"
 }
];

const MARKS = [[6.94,'Dec 2, 2023'],[7.05,'Dec 9, 2023'],[7.33,'Feb 2024'],[7.46,'Apr 2025']];

/* Posters and covers live in img/art, named by the last value in each row. */
const SHELVES = [
 {id:'films', name:'Films', items:[
  ['The Departed',2006,'Martin Scorsese','departed','Perfect crime cinema. Every scene earns it.'],
  ['Good Will Hunting',1997,'Gus Van Sant','goodwill','The conversation with Robin Williams in the park. Nothing else needs to be said.'],
  ['Inglourious Basterds',2009,'Quentin Tarantino','basterds','Tarantino at his most theatrical. The bar scene alone is a masterclass.'],
  ['Princess Mononoke',1997,'Hayao Miyazaki','mononoke','The best Ghibli film. Nature vs civilization told without a villain.'],
  ['The Perks of Being a Wallflower',2012,'Stephen Chbosky','wallflower','Rare film that actually understands what it feels like to be young and lost.'],
  ['Forrest Gump',1994,'Robert Zemeckis','gump','A reminder that showing up and moving forward is its own kind of greatness.'],
  ['Parasite',2019,'Bong Joon-ho','parasite','The most complete film of the last decade. Every rewatch reveals something new.'],
  ['Goodfellas',1990,'Martin Scorsese','goodfellas','Scorsese twice on this list. The Copacabana tracking shot never gets old.']]},
 {id:'anime', name:'Anime', items:[
  ['Attack on Titan',2013,'','aot'],['Code Geass',2006,'','geass'],['Hunter x Hunter',2011,'','hxh'],['Vinland Saga',2019,'','vinland'],
  ['Fullmetal Alchemist: Brotherhood',2009,'','fma'],['Jujutsu Kaisen',2020,'','jjk'],['Death Note',2006,'','deathnote'],['Erased',2016,'','erased']]},
 {id:'shows', name:'Shows', items:[
  ['Game of Thrones',2011,'','got'],['Breaking Bad',2008,'','bb'],['Mr. Robot',2015,'','robot'],['Snowfall',2017,'','snowfall'],['Peaky Blinders',2013,'','peaky'],
  ['Better Call Saul',2015,'','bcs'],['The Sopranos',1999,'','sopranos'],['Cosmos',2014,'','cosmos'],['The Twilight Zone',1959,'','twilight']]},
 {id:'music', name:'Music', square:1, items:[
  ['Yeezus',2013,'Kanye West','yeezus'],['Channel Orange',2012,'Frank Ocean','orange'],['Grace',1994,'Jeff Buckley','buckley'],['Diamond Life',1984,'Sade','sade'],['Bewitched',2023,'Laufey','laufey'],
  ['Apricot Princess',2017,'Rex Orange County','apricot'],['First Light',1981,'Makoto Matsushita','firstlight'],['Off the Wall',1979,'Michael Jackson','mj'],["Let's Stay Together",1972,'Al Green','green'],
  ['Chet Baker Sings',1954,'Chet Baker','chet'],["If You're Reading This It's Too Late",2015,'Drake','reading'],['Freudian',2017,'Daniel Caesar','caesar']]}
];

/* The globe: name, area, longitude, latitude, and a note if there is one.
   A trip with "when" is the spotlight until that month ends, then it joins the places visited. */
const PLACES = [
 {name:'Japan', kind:'country', at:[138.2,36.4], zoom:1.35, when:'2027-02'},
 {name:'Amsterdam', kind:'country', area:'Netherlands', at:[4.9,52.37]},
 {name:'Brussels', kind:'country', area:'Belgium', at:[4.35,50.85]},
 {name:'London', kind:'country', area:'United Kingdom', at:[-.12,51.5]},
 {name:'Canada', kind:'country', at:[-79.4,45.4], zoom:1.5},
 {name:'The Bahamas', kind:'country', at:[-77.35,25.05]},
 {name:'New York', kind:'state', at:[-77.6,43.16], note:'Home base in Rochester, and my Hofstra years on Long Island.'},
 {name:'Connecticut', kind:'state', at:[-72.93,41.31], note:'Where I earned my MBA, at the University of New Haven.'},
 {name:'New Jersey', kind:'state', at:[-74.5,40.2]},
 {name:'Pennsylvania', kind:'state', at:[-77.8,40.9]},
 {name:'Massachusetts', kind:'state', at:[-71.9,42.3]},
 {name:'New Hampshire', kind:'state', at:[-71.6,43.6]},
 {name:'Maine', kind:'state', at:[-69.2,45.2]},
 {name:'North Carolina', kind:'state', at:[-79.2,35.5]},
 {name:'South Carolina', kind:'state', at:[-80.9,33.9]},
 {name:'Florida', kind:'state', at:[-80.45,25.09], note:'A season on staff at Ocean Reef Club in Key Largo.'},
 {name:'Colorado', kind:'state', at:[-105.5,39]},
 {name:'Washington', kind:'state', at:[-122.33,47.6], note:'Seattle, for Amazon’s Leadership Liftoff in July 2026. The furthest west so far.'}
];

/* Shown only when the live ESPN feed can't be reached. */
const KNICKS = {asOf:'Dec 25, 2026', wins:15, losses:16, 
 last:[{"date": "2026-12-25T17:00Z", "home": true, "opp": "Spurs", "us": "91", "them": "93", "won": false}, {"date": "2026-12-24T00:30Z", "home": true, "opp": "Jazz", "us": "114", "them": "127", "won": false}, {"date": "2026-12-22T00:00Z", "home": false, "opp": "Cavaliers", "us": "100", "them": "107", "won": false}, {"date": "2026-12-19T00:00Z", "home": false, "opp": "Wizards", "us": "105", "them": "108", "won": false}, {"date": "2026-12-17T01:00Z", "home": false, "opp": "Pelicans", "us": "114", "them": "113", "won": true}],
 next:[{"date": "2026-12-27T23:00Z", "home": true, "opp": "Nets"}, {"date": "2026-12-31T02:00Z", "home": false, "opp": "Jazz"}, {"date": "2027-01-01T02:00Z", "home": false, "opp": "Suns"}, {"date": "2027-01-02T22:00Z", "home": false, "opp": "Nuggets"}, {"date": "2027-01-05T03:00Z", "home": false, "opp": "Trail Blazers"}]};
