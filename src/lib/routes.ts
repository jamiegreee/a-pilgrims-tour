export interface RouteStage {
  label: string;
  name: string;
  desc: string;
  km: string;
}

export interface RouteInclusions {
  included: string[];
  notIncluded: string[];
}

export interface RouteCTA {
  heading: string;
  body?: string;
  button: string;
}

export interface PilgrimRoute {
  name: string;
  country: string;
  distance: string;
  duration: string;
  difficulty: string;
  bestMonths: string;
  startPoint: string;
  endPoint?: string;
  heroColor: string;
  image: string;
  shortDescription: string;
  intro: string;
  body: string;
  stages: RouteStage[];
  inclusions?: RouteInclusions;
  selfGuidedDesc?: string;
  selfGuidedInclusions?: string[];
  groupDesc?: string;
  groupInclusions?: string[];
  groupMaxWalkers?: number;
  cta?: RouteCTA;
}

export const routes: Record<string, PilgrimRoute> = {
  'camino-de-santiago': {
    name: 'Camino de Santiago',
    country: 'Spain',
    distance: '790 km',
    duration: '30\u201335 days',
    difficulty: 'Moderate',
    bestMonths: 'April \u2013 October',
    startPoint: 'Saint-Jean-Pied-de-Port',
    heroColor: '#D4C9B8',
    image: '/images/routes/camino.jpg',
    shortDescription:
      'The most walked pilgrimage in the world. Cross the Pyrenees, traverse the Meseta, and arrive at the cathedral in Santiago de Compostela.',
    intro:
      'The most walked pilgrimage in the world \u2014 and for good reason. The Camino Franc\u00e9s stretches from the French side of the Pyrenees to the tomb of Saint James in Santiago de Compostela. For over a thousand years, pilgrims have followed this path seeking meaning, solitude, and the simple rhythm of walking.',
    body:
      'The route passes through medieval villages, sweeping vineyards in La Rioja, the vast golden plains of the Meseta, and the green hills of Galicia. Each day brings a new landscape and a new conversation \u2014 with fellow walkers, with locals, and most importantly, with yourself. The infrastructure is unmatched: centuries of hospitality have created a network of welcoming villages, excellent regional cuisine, and accommodation ranging from ancient monasteries to family-run guesthouses.',
    stages: [
      {
        label: 'Week 1',
        name: 'Saint-Jean to Pamplona',
        desc: 'Over the Pyrenees and into Navarra. The crossing at Roncesvalles is one of the most dramatic starts to any walk in the world. Descend into rolling farmland and the ancient streets of Pamplona.',
        km: '~160 km',
      },
      {
        label: 'Week 2',
        name: 'Pamplona to Burgos',
        desc: 'Through the wine country of La Rioja, past the monastery at Irache (with its famous wine fountain), and into the historic city of Burgos with its soaring Gothic cathedral.',
        km: '~180 km',
      },
      {
        label: 'Week 3',
        name: 'Burgos to Le\u00f3n',
        desc: 'The Meseta \u2014 Spain\'s high central plateau. Long, flat days under enormous skies. This is where the Camino strips everything away and the real inner journey begins.',
        km: '~180 km',
      },
      {
        label: 'Week 4',
        name: 'Le\u00f3n to Sarria',
        desc: 'Climb into the mountains of El Bierzo, pass through the hilltop village of O Cebreiro, and enter Galicia. The landscape shifts to green valleys, stone walls, and eucalyptus forests.',
        km: '~160 km',
      },
      {
        label: 'Week 5',
        name: 'Sarria to Santiago de Compostela',
        desc: 'The final stretch. Misty Galician mornings, ancient h\u00f3rreos (grain stores), and the growing anticipation of arrival. The first sight of the cathedral spires is something you will never forget.',
        km: '~115 km',
      },
    ],
    inclusions: {
      included: [
        'All accommodation pre-booked (private rooms in quality guesthouses and small hotels)',
        'Daily luggage transfers between stops',
        'Detailed route notes and offline maps',
        'Pilgrim credential (passport) and guidance on the Compostela certificate',
        'Welcome pack with regional food guide',
        '24/7 local support phone line',
        'Airport transfer on arrival day',
      ],
      notIncluded: [
        'Flights to/from Spain',
        'Daily meals (though breakfast is typically included)',
        'Travel insurance',
        'Personal spending money',
      ],
    },
    cta: {
      heading: 'Walk the Camino your way.',
      button: 'Plan My Camino',
    },
  },

  'via-francigena': {
    name: 'Via Francigena',
    country: 'Italy',
    distance: '1,000 km',
    duration: '40\u201345 days',
    difficulty: 'Moderate to Challenging',
    bestMonths: 'May \u2013 October',
    startPoint: 'Great St Bernard Pass',
    heroColor: '#C8B8A0',
    image: '/images/routes/francigena.jpg',
    shortDescription:
      'From the Alpine passes to the eternal city. Walk through Tuscany\u2019s rolling hills, medieval towns, and arrive at St Peter\u2019s Basilica in Rome.',
    intro:
      'The Via Francigena is the pilgrimage that built Europe. First documented by Archbishop Sigeric of Canterbury in 990 AD, it connected the courts and cathedrals of northern Europe to the seat of Christendom in Rome. Today, it offers an intimate journey through some of Italy\u2019s most beautiful and least touristed landscapes.',
    body:
      'Beginning at the Great St Bernard Pass on the Swiss-Italian border, the route descends through the Aosta Valley and crosses the Po Plain before climbing into the Apennines. The Tuscan stretch is the jewel \u2014 rolling hills, cypress-lined roads, vineyards, and medieval hilltop towns like San Gimignano, Monteriggioni, and Siena. The final days take you through Lazio\u2019s quieter countryside before the dome of St Peter\u2019s appears on the horizon. Unlike the Camino, you will often have the path to yourself.',
    stages: [
      {
        label: 'Week 1\u20132',
        name: 'Great St Bernard Pass to Vercelli',
        desc: 'A dramatic descent from the Alps into the fertile Aosta Valley. Walk through chestnut forests, past Roman ruins, and across the misty rice paddies of the Po Plain.',
        km: '~250 km',
      },
      {
        label: 'Week 3',
        name: 'Vercelli to Fidenza',
        desc: 'Cross the wide, flat Po Valley. The walking is gentle and the stops are rewarding \u2014 Pavia\u2019s Carthusian monastery and the Romanesque cathedral at Fidenza are highlights.',
        km: '~180 km',
      },
      {
        label: 'Week 4',
        name: 'Fidenza to Siena',
        desc: 'Over the Cisa Pass and into Tuscany. The landscape transforms into the iconic rolling hills, olive groves, and vineyards. Arrive in Siena\u2019s magnificent Piazza del Campo.',
        km: '~200 km',
      },
      {
        label: 'Week 5',
        name: 'Siena to Bolsena',
        desc: 'Through the Val d\u2019Orcia \u2014 perhaps the most photographed landscape in Italy. Past thermal springs at Bagno Vignoni and into the volcanic lake country of northern Lazio.',
        km: '~180 km',
      },
      {
        label: 'Week 6',
        name: 'Bolsena to Rome',
        desc: 'The final approach to the Eternal City. Through Viterbo\u2019s medieval quarter, across the Roman campagna, and at last \u2014 St Peter\u2019s Square.',
        km: '~190 km',
      },
    ],
    inclusions: {
      included: [
        'All accommodation pre-booked (agriturismos, family hotels, and historic guesthouses)',
        'Daily luggage transfers between stops',
        'Detailed route notes with GPS waypoints',
        'Testimonium (official Via Francigena certificate)',
        'Welcome pack with regional food and wine guide',
        '24/7 local support phone line',
        'Transfer from Geneva or Milan airport to start point',
      ],
      notIncluded: [
        'Flights to/from Italy or Switzerland',
        'Daily meals (breakfast typically included)',
        'Travel insurance',
        'Personal spending money',
      ],
    },
    cta: {
      heading: 'Walk through the heart of Italy.',
      button: 'Plan My Via Francigena',
    },
  },

  'kumano-kodo': {
    name: 'Kumano Kodo',
    country: 'Japan',
    distance: '70 km',
    duration: '5\u20137 days',
    difficulty: 'Moderate',
    bestMonths: 'March \u2013 May, October \u2013 November',
    startPoint: 'Tanabe',
    heroColor: '#A8B8A0',
    image: '/images/routes/kumano.jpg',
    shortDescription:
      'A sacred trail through Japan\u2019s ancient cedar forests. One of only two pilgrimage routes with UNESCO World Heritage status alongside the Camino.',
    intro:
      'The Kumano Kodo is a network of ancient pilgrimage trails through the mountainous Kii Peninsula of Japan. For over a thousand years, everyone from emperors to peasants has walked these paths to reach the three grand shrines of Kumano \u2014 Nachi, Hayatama, and Hongu. It is one of only two pilgrimage routes in the world designated as a UNESCO World Heritage Site.',
    body:
      'Walking the Kumano Kodo is a profoundly different experience from European pilgrimages. The trails wind through towering cedar forests, past moss-covered stone markers, over mountain passes, and through remote villages where time seems to have stopped. Each evening, you rest in traditional Japanese inns (minshuku or ryokan), soaking in onsen hot springs and eating exquisite multi-course kaiseki meals prepared with local mountain ingredients. The spiritual atmosphere is palpable \u2014 Shinto and Buddhist traditions merge seamlessly, and the forest itself feels sacred.',
    stages: [
      {
        label: 'Day 1',
        name: 'Tanabe to Takijiri-oji',
        desc: 'Arrive in the coastal town of Tanabe, meet your guide for an orientation, and transfer to Takijiri-oji \u2014 the sacred gateway to the Kumano trails.',
        km: 'Transfer day',
      },
      {
        label: 'Day 2',
        name: 'Takijiri-oji to Chikatsuyu',
        desc: 'Your first full day on the trail. Climb through cedar forests past ancient oji (subsidiary shrines) to the village of Chikatsuyu. Soak in the onsen after a rewarding day.',
        km: '~14 km',
      },
      {
        label: 'Day 3',
        name: 'Chikatsuyu to Hongu',
        desc: 'Over the Waroda-ishi pass and down to the great shrine of Kumano Hongu Taisha. Pass through the enormous torii gate of Oyunohara \u2014 the largest in Japan.',
        km: '~21 km',
      },
      {
        label: 'Day 4',
        name: 'Hongu to Koguchi',
        desc: 'A quieter, more remote stretch along river valleys and through deep forest. Stay in a small mountain village with exceptional hospitality.',
        km: '~15 km',
      },
      {
        label: 'Day 5',
        name: 'Koguchi to Nachi',
        desc: 'The final climb to Kumano Nachi Taisha and the spectacular Nachi Falls \u2014 Japan\u2019s tallest single-drop waterfall at 133 metres. A fitting conclusion to a sacred journey.',
        km: '~14 km',
      },
    ],
    inclusions: {
      included: [
        'All accommodation pre-booked (traditional ryokan and minshuku with onsen)',
        'Daily luggage forwarding via Yamato Transport',
        'Detailed bilingual route notes and offline maps',
        'Dual Pilgrim passport (Kumano Kodo and Camino dual-pilgrim registration)',
        'Two kaiseki dinners included',
        'Bus transfers between trail sections where needed',
        '24/7 English-speaking local support',
      ],
      notIncluded: [
        'International flights to Japan',
        'Shinkansen or domestic transport to Tanabe',
        'Travel insurance',
        'Additional meals beyond those specified',
        'Personal expenses and souvenirs',
      ],
    },
    cta: {
      heading: 'Walk the sacred trails of Japan.',
      button: 'Plan My Kumano Kodo',
    },
  },

  'st-olavs-way': {
    name: "St Olav\u2019s Way",
    country: 'Norway',
    distance: '643 km',
    duration: '28\u201332 days',
    difficulty: 'Moderate to Challenging',
    bestMonths: 'June \u2013 September',
    startPoint: 'Oslo',
    heroColor: '#B0BEC5',
    image: '/images/routes/norway.jpg',
    shortDescription:
      'From Oslo to Trondheim through Norway\u2019s wild interior. Follow Viking-age paths to the great Nidaros Cathedral \u2014 the northernmost medieval cathedral in the world.',
    intro:
      'St Olav\u2019s Way follows the route taken by pilgrims since the 11th century to reach the shrine of St Olav at Nidaros Cathedral in Trondheim \u2014 the northernmost medieval cathedral in the world. After centuries of dormancy, the trail was revived in 1997 and has quickly become one of Europe\u2019s most compelling pilgrimages.',
    body:
      'The route from Oslo to Trondheim traverses the full breadth of Norway\u2019s extraordinary landscape: from the gentle farmland of the Mj\u00f8sa lakeside, up through dense boreal forests, across the high mountain plateau of the Dovrefjell (where you may spot musk oxen), and down into the Tr\u00f8ndelag region. In midsummer, you walk in near-constant daylight. The trail is well-marked but often remote \u2014 you will go hours without seeing another person, accompanied only by birdsong and the sound of rivers. The solitude is not loneliness; it is a gift.',
    stages: [
      {
        label: 'Week 1',
        name: 'Oslo to Hamar',
        desc: 'Leave the capital and follow the shores of Lake Mj\u00f8sa, Norway\u2019s largest lake. Through gentle farmland and birch forests to the medieval cathedral ruins at Hamar.',
        km: '~150 km',
      },
      {
        label: 'Week 2',
        name: 'Hamar to Lillehammer and the Gudbrandsdalen',
        desc: 'Past the 1994 Winter Olympics town of Lillehammer and into the long, dramatic Gudbrandsdalen valley. Stave churches, Viking burial mounds, and increasingly wild scenery.',
        km: '~160 km',
      },
      {
        label: 'Week 3',
        name: 'Gudbrandsdalen to Dovrefjell',
        desc: 'Climb to the roof of Norway. Cross the Dovrefjell mountain plateau \u2014 a landscape of tundra, reindeer, and, if you\u2019re lucky, musk oxen. The air is crystalline.',
        km: '~170 km',
      },
      {
        label: 'Week 4',
        name: 'Dovrefjell to Trondheim',
        desc: 'Descend through the fertile Tr\u00f8ndelag region. The final days follow the River Nidelva into Trondheim. Your first sight of the Nidaros Cathedral\u2019s west front is a moment of profound arrival.',
        km: '~163 km',
      },
    ],
    inclusions: {
      included: [
        'All accommodation pre-booked (guesthouses, mountain lodges, and historic inns)',
        'Daily luggage transfers between stops',
        'Detailed route notes with GPS waypoints',
        'Olavspass (official pilgrim credential)',
        'Welcome pack with regional guide',
        '24/7 local support phone line',
        'Transfer from Oslo airport to start point',
      ],
      notIncluded: [
        'Flights to/from Norway',
        'Daily meals (breakfast typically included)',
        'Travel insurance',
        'Personal spending money',
      ],
    },
    cta: {
      heading: 'Walk through Norway\u2019s wild heart.',
      button: "Plan My St Olav\u2019s Way",
    },
  },

  'st-cuthberts-way': {
    name: "St Cuthbert\u2019s Way",
    country: 'Scotland & England',
    distance: '100 km',
    duration: "4\u20136 days",
    difficulty: 'Moderate',
    bestMonths: 'May \u2013 September',
    startPoint: 'Melrose Abbey',
    endPoint: 'Lindisfarne',
    heroColor: '#7A9270',
    image: 'https://images.unsplash.com/photo-1676305488385-75c33a1e2ac3?w=1440&q=80&fit=crop',
    shortDescription:
      'From Melrose Abbey to the tidal island of Lindisfarne \u2014 one of Britain\u2019s most sacred and spectacular walks.',
    intro: "St Cuthbert\u2019s Way follows the life of one of northern Britain\u2019s best-loved saints, from Melrose, where he began his religious life, through the Cheviot foothills to the Holy Island of Lindisfarne, where he was prior and later bishop.",
    body: "The route crosses from Scotland into England over the Border hills, with a tidal crossing to Holy Island at the end. Walk over the sands or along the causeway, but only when the tide allows. Most people take four to six days, and it suits walkers with a reasonable level of fitness. The route is signed in both directions with the St Cuthbert\u2019s cross symbol.",
    stages: [
      {
        label: 'Stage 1',
        name: "Melrose to Maxton",
        desc: "Leave Melrose Abbey and climb over the Eildon Hills to Bowden, then join the River Tweed and follow it past St Boswells to Maxton.",
        km: '~16 km',
      },
      {
        label: 'Stage 2',
        name: "Maxton to Morebattle",
        desc: "Follow the line of Dere Street, a Roman road, to Harestanes, then cross farmland and low hills by Cessford to the village of Morebattle. It is a long day, and it can be split near Jedburgh.",
        km: '~27 km',
      },
      {
        label: 'Stage 3',
        name: "Morebattle to Kirk Yetholm",
        desc: "A short stage with a big climb. Go over Wideopen Hill, the highest point of the route at 368 m, and down to Kirk Yetholm, the northern end of the Pennine Way.",
        km: '~11 km',
      },
      {
        label: 'Stage 4',
        name: "Kirk Yetholm to Wooler",
        desc: "Cross the border into Northumberland and follow grassy hill paths by Hethpool, below ancient hill forts, to the market town of Wooler.",
        km: '~21 km',
      },
      {
        label: 'Stage 5',
        name: "Wooler to Lindisfarne",
        desc: "Cross Weetwood Moor and the River Till to St Cuthbert\u2019s Cave, where by tradition the monks carrying his body rested. Holy Island comes into view from the Kyloe Hills before the tidal crossing. Many walkers split this stage at Fenwick or Beal to fit the tide.",
        km: '~28 km',
      },
    ],
    inclusions: {
      included: [
        'Hand-picked B&Bs, guesthouses and inns (private rooms)',
        'Daily luggage transfers between accommodations',
        'Detailed route notes, OS maps and elevation profiles',
        'Tide tables and Lindisfarne causeway crossing guide',
        '24/7 local support line throughout your walk',
        'Regional food and pub guide for the route',
        'Flexible start dates \u2014 walk when it suits you',
      ],
      notIncluded: [
        'Travel to/from Melrose',
        'Daily meals (dinner and lunch)',
        'Travel insurance',
        'Personal spending money',
      ],
    },
    selfGuidedDesc:
      'Walk at your own pace, on your own schedule. Full logistical support, zero hand-holding.',
    selfGuidedInclusions: [
      'Hand-picked B&Bs, guesthouses and inns (private rooms)',
      'Daily luggage transfers between accommodations',
      'Detailed route notes, OS maps and elevation profiles',
      'Tide tables and Lindisfarne causeway crossing guide',
      '24/7 local support line throughout your walk',
      'Regional food and pub guide for the route',
      'Flexible start dates \u2014 walk when it suits you',
    ],
    groupDesc:
      'Everything in self-guided, plus the companionship of a small group and an expert local guide.',
    groupInclusions: [
      'Everything included in self-guided',
      'Expert Northumbrian guide for the full route',
      'Welcome dinner at Melrose on arrival evening',
      'Farewell dinner on Holy Island on final evening',
      'Historical and spiritual talks each evening',
      'Guided tour of Lindisfarne Priory and Castle',
      'Fixed departures \u2014 great for solo travellers',
    ],
    groupMaxWalkers: 12,
    cta: {
      heading: 'Walk to Holy Island your way.',
      body: 'Tell us your preferred dates, group size and pace. We\u2019ll handle everything from the causeway.',
      button: "Enquire about St Cuthbert\u2019s Way",
    },
  },

  'the-pilgrims-way': {
    name: "The Pilgrims\u2019 Way",
    country: 'England',
    distance: "About 235 km",
    duration: "10\u201314 days",
    difficulty: 'Moderate',
    bestMonths: 'April \u2013 October',
    startPoint: 'Winchester',
    endPoint: 'Canterbury',
    heroColor: '#C8B898',
    image: 'https://images.unsplash.com/photo-1746860071054-10c51804b304?w=1440&q=80&fit=crop',
    shortDescription: "From Winchester\u2019s great cathedral to Canterbury, the city of Thomas Becket\u2019s shrine, along the chalk hills of southern England.",
    intro: "The Pilgrims\u2019 Way links two of England\u2019s great cathedral cities, Winchester and Canterbury. It is named for the pilgrims who travelled to the shrine of Thomas Becket, the archbishop murdered in Canterbury Cathedral in 1170.",
    body: "Today\u2019s walk follows St Swithun\u2019s Way from Winchester to Farnham, then the North Downs Way along the chalk ridge, with wide views across the Weald. You pass village greens, old churches, vineyards, orchards and hop gardens before arriving at Canterbury Cathedral. The walking is rarely remote, but the days add up: allow ten long days or a gentler fortnight.",
    stages: [
      {
        label: 'Stage 1',
        name: "Winchester to Farnham",
        desc: "Follow St Swithun\u2019s Way from Winchester Cathedral through the Itchen Valley to Alresford, then on by Alton and Chawton, home of Jane Austen, to Farnham.",
        km: '~55 km',
      },
      {
        label: 'Stage 2',
        name: "Farnham to Guildford",
        desc: "Join the North Downs Way and walk by Puttenham and Compton, close to the Watts Chapel, to the edge of Guildford.",
        km: '~18 km',
      },
      {
        label: 'Stage 3',
        name: "Guildford to Merstham",
        desc: "Climb to St Martha\u2019s Church on its hilltop, follow the downs to the stepping stones below Box Hill, and continue along the ridge above Reigate.",
        km: '~36 km',
      },
      {
        label: 'Stage 4',
        name: "Merstham to Otford",
        desc: "Follow the edge of the downs out of Surrey and into Kent, then drop into the Darent Valley at Otford.",
        km: '~34 km',
      },
      {
        label: 'Stage 5',
        name: "Otford to Harrietsham",
        desc: "Return to the ridge by Wrotham, cross the Medway near Rochester, and pass the ancient stones of Kit\u2019s Coty House on the way to the villages below the downs.",
        km: '~55 km',
      },
      {
        label: 'Stage 6',
        name: "Harrietsham to Canterbury",
        desc: "Walk by Lenham and Wye, then through Chilham and the Kent orchards for the final approach to Canterbury Cathedral.",
        km: '~40 km',
      },
    ],
    inclusions: {
      included: [
        'Hand-picked hotels, inns and B&Bs with private rooms throughout',
        'Daily luggage transfers',
        'Detailed route notes with OS maps and waypoints',
        'Welcome pack with guide to Canterbury Cathedral and Becket\u2019s shrine',
        '24/7 local support line',
        'Regional food and pub guide for the Downs',
        'Flexible start dates',
      ],
      notIncluded: [
        'Travel to/from Winchester or Canterbury',
        'Daily meals (breakfast typically included)',
        'Travel insurance',
        'Personal spending money',
      ],
    },
    selfGuidedDesc:
      'Walk the ancient road at your own pace, with every detail arranged ahead of your arrival.',
    selfGuidedInclusions: [
      'Hand-picked hotels, inns and B&Bs with private rooms throughout',
      'Daily luggage transfers',
      'Detailed route notes with OS maps and waypoints',
      'Welcome pack with guide to Canterbury Cathedral and Becket\u2019s shrine',
      '24/7 local support line',
      'Regional food and pub guide for the Downs',
      'Flexible start dates',
    ],
    groupDesc:
      'Everything in self-guided, plus an expert guide and the fellowship of fellow pilgrims.',
    groupInclusions: [
      'Everything included in self-guided',
      'Expert guide for the full route',
      'Welcome dinner in Winchester on arrival evening',
      'Farewell dinner in Canterbury on final evening',
      'Evening talks on Becket, medieval pilgrimage, and the Crusades',
      'Guided tour of Canterbury Cathedral including the crypt',
      'Fixed departures in May, June, and September',
    ],
    groupMaxWalkers: 12,
    cta: {
      heading: 'Follow the ancient road to Canterbury.',
      body: "Two thousand years of pilgrims have walked this way before you. We\u2019ll make sure every step is taken care of.",
      button: "Enquire about the Pilgrims\u2019 Way",
    },
  },

  'st-michaels-way': {
    name: "St Michael\u2019s Way",
    country: 'Cornwall, England',
    distance: '20 km',
    duration: '1\u20132 days',
    difficulty: 'Easy',
    bestMonths: 'April \u2013 October',
    startPoint: 'Lelant, Cornwall',
    endPoint: "St Michael\u2019s Mount",
    heroColor: '#5A8A96',
    image: 'https://images.unsplash.com/photo-1558131715-eb53be23a0e6?w=1440&q=80&fit=crop',
    shortDescription:
      "A short, spectacular crossing of west Cornwall, ending at the island fortress of St Michael\u2019s Mount rising from the sea.",
    intro: "St Michael\u2019s Way crosses the far west of Cornwall from Lelant, near St Ives, to St Michael\u2019s Mount. The waymarked route was created in 1994, along the line thought to have been taken by missionaries and pilgrims from Ireland and Wales who chose to cross on foot rather than sail around Land\u2019s End.",
    body: "At about 20 kilometres, this is our shortest route. Walk it in one full day or take two gentler ones. You finish by crossing the cobbled causeway to the Mount, which is only open at low tide. The paths are straightforward, with one good climb over Trencrom Hill. The route is signed in both directions with a stylised scallop shell, as part of the wider network of paths to Santiago de Compostela.",
    stages: [
      {
        label: 'Part 1',
        name: 'Lelant to Ludgvan',
        desc: "Start at St Uny\u2019s Church in Lelant and follow the coast path above the Hayle estuary to Carbis Bay, then turn inland past Knill\u2019s Steeple. Climb over Trencrom Hill with its Iron Age hillfort and sweeping views from both coasts, then descend through farmland to the village of Ludgvan.",
        km: '~13 km',
      },
      {
        label: 'Part 2',
        name: "Ludgvan to St Michael\u2019s Mount",
        desc: "West to Gulval church, then back along the shore of Mount\u2019s Bay to the ancient town of Marazion \u2014 one of the oldest chartered towns in Britain. Cross the tidal cobblestone causeway to St Michael\u2019s Mount when the tide is low, and finish at the island.",
        km: '~7 km',
      },
    ],
    inclusions: {
      included: [
        'Accommodation in Penzance or Marazion (private rooms)',
        'Luggage transfer if staying overnight',
        'Detailed route notes with OS maps',
        "Tide tables for the St Michael\u2019s Mount causeway",
        '24/7 local support line throughout',
        'Cornish food and restaurant guide',
        'Train connections guide (Lelant Saltings station)',
      ],
      notIncluded: [
        'Travel to/from Cornwall',
        'Meals (beyond those listed)',
        'Travel insurance',
        "Entry fee to St Michael\u2019s Mount castle",
      ],
    },
    selfGuidedDesc:
      'Walk at your own pace with all logistics arranged. Perfect for a long weekend.',
    selfGuidedInclusions: [
      'Accommodation in Penzance or Marazion (private rooms)',
      'Luggage transfer if staying overnight',
      'Detailed route notes with OS maps',
      "Tide tables for the St Michael\u2019s Mount causeway",
      '24/7 local support line throughout',
      'Cornish food and restaurant guide',
      'Train connections guide (Lelant Saltings station)',
    ],
    groupDesc:
      'Everything in self-guided, plus a Cornish guide bringing this ancient crossing to life.',
    groupInclusions: [
      'Everything included in self-guided',
      'Expert Cornish guide for the full crossing',
      'Welcome dinner in Penzance on arrival evening',
      "Guided tour of St Michael\u2019s Mount castle and gardens",
      'Stories of Celtic saints and Cornish pilgrimage history',
      'Farewell cream tea on the island',
      'Weekend departures throughout the season',
    ],
    groupMaxWalkers: 12,
    cta: {
      heading: 'Cross Cornwall to the island.',
      body: 'A long weekend, a meaningful walk, an unforgettable finish. Let us arrange every detail.',
      button: "Enquire about St Michael\u2019s Way",
    },
  },

  'north-wales-pilgrims-way': {
    name: "North Wales Pilgrim\u2019s Way",
    country: 'Wales',
    distance: "About 215 km",
    duration: "12\u201314 days",
    difficulty: 'Moderate\u2013Challenging',
    bestMonths: 'May \u2013 September',
    startPoint: 'Holywell',
    endPoint: 'Bardsey Island',
    heroColor: '#7A8E88',
    image: 'https://images.unsplash.com/photo-1557316655-8715fdecd2d1?w=1440&q=80&fit=crop',
    shortDescription:
      "From Holywell\u2019s sacred spring to Bardsey Island \u2014 the Island of 20,000 Saints \u2014 across the full breadth of North Wales.",
    intro: "Medieval tradition held that three journeys to Bardsey Island, Ynys Enlli in Welsh, equalled one to Rome. This route crosses North Wales from Holywell, where pilgrims still visit St Winefride\u2019s Well, to the tip of the Ll\u0177n Peninsula and the island beyond.",
    body: "The route is strikingly varied: small stone churches, the northern edge of Snowdonia, the Ll\u0177n coast and, when the sea allows, a boat to the island itself. It passes through Welsh-speaking communities for much of the way. This is the most demanding of our British routes, and needs good fitness, hill-walking clothing and a flexible plan for the Bardsey crossing.",
    stages: [
      {
        label: 'Stage 1',
        name: "Holywell to St Asaph",
        desc: "Begin at Basingwerk Abbey and St Winefride\u2019s Well, then walk by Pantasaph, Whitford, Trelawnyd and Tremeirchion to the small cathedral at St Asaph.",
        km: '~33 km',
      },
      {
        label: 'Stage 2',
        name: "St Asaph to Llangernyw",
        desc: "Head into quiet hill country through Llannefydd, Llansannan and Gwytherin, a village closely linked with St Winefride, to Llangernyw and its ancient churchyard yew.",
        km: '~38 km',
      },
      {
        label: 'Stage 3',
        name: "Llangernyw to Abergwyngregyn",
        desc: "Cross the Conwy Valley by Eglwysbach and Rowen, then climb to the prehistoric stone circles above Penmaenmawr before descending to the coast.",
        km: '~36 km',
      },
      {
        label: 'Stage 4',
        name: "Abergwyngregyn to Llanberis",
        desc: "Walk to Bangor and its cathedral, then turn inland to Llanberis, below Snowdon (Yr Wyddfa).",
        km: '~37 km',
      },
      {
        label: 'Stage 5',
        name: "Llanberis to Clynnog Fawr",
        desc: "Cross the hills by Waunfawr and Penygroes to the great church of St Beuno at Clynnog Fawr, a long-established gathering place for Bardsey pilgrims.",
        km: '~29 km',
      },
      {
        label: 'Stage 6',
        name: "Clynnog Fawr to Aberdaron",
        desc: "Follow the Ll\u0177n coast by Trefor, Nefyn, Tudweiliog and Porth Oer to Aberdaron, the last village before the island.",
        km: '~45 km',
      },
      {
        label: 'Stage 7',
        name: "Bardsey Island",
        desc: "Take the boat from Porth Meudwy to the Island of 20,000 Saints and visit the ruined abbey. Sailings depend on the weather, so allow spare time.",
        km: 'Boat trip',
      },
    ],
    inclusions: {
      included: [
        'Full logistical support across North Wales, with the Bardsey crossing handled for you',
        'Hand-picked Welsh B&Bs, inns and farmhouses',
        'Daily luggage transfers throughout',
        'Detailed bilingual route notes (English & Welsh)',
        'Bardsey Sound boat crossing arranged and confirmed',
        '24/7 local support line throughout',
        'Guide to Welsh-language place names and culture',
        'Flexible start dates to suit Bardsey crossing schedule',
      ],
      notIncluded: [
        'Travel to/from Holywell or North Wales',
        'Daily meals (breakfast typically included)',
        'Travel insurance',
        'Personal spending money',
      ],
    },
    selfGuidedDesc:
      'Full logistical support across North Wales, with all the complexity of the Bardsey crossing handled for you.',
    selfGuidedInclusions: [
      'Full logistical support across North Wales, with the Bardsey crossing handled for you',
      'Hand-picked Welsh B&Bs, inns and farmhouses',
      'Daily luggage transfers throughout',
      'Detailed bilingual route notes (English & Welsh)',
      'Bardsey Sound boat crossing arranged and confirmed',
      '24/7 local support line throughout',
      'Guide to Welsh-language place names and culture',
      'Flexible start dates to suit Bardsey crossing schedule',
    ],
    groupDesc:
      'Everything in self-guided, plus a Welsh-speaking guide steeped in the culture and history of this remarkable route.',
    groupInclusions: [
      'Everything included in self-guided',
      'Welsh-speaking expert guide for the full route',
      'Welcome dinner at Holywell on arrival evening',
      'Evening talks on Celtic Christianity and Welsh saints',
      'Overnight stay on Bardsey Island (limited availability)',
      'Guided tour of Bardsey Abbey and the island',
      'Two departures per year \u2014 May and September',
    ],
    groupMaxWalkers: 12,
    cta: {
      heading: 'Walk to the Island of 20,000 Saints.',
      body: "One of Britain\u2019s most extraordinary pilgrimage journeys. We\u2019ll handle every detail across North Wales and beyond.",
      button: "Enquire about the North Wales Pilgrim\u2019s Way",
    },
  },

  'st-hildas-way': {
    name: "St Hilda\u2019s Way",
    country: 'North Yorkshire, England',
    distance: '69 km',
    duration: '4 days',
    difficulty: 'Moderate',
    bestMonths: 'April \u2013 October',
    startPoint: 'Hinderwell',
    endPoint: 'Whitby Abbey',
    heroColor: '#7A7870',
    image: 'https://images.unsplash.com/photo-1757788754774-e702993383b0?w=1440&q=80&fit=crop',
    shortDescription: "From the holy well at Hinderwell, through the North York Moors and the Esk valley, to the clifftop ruins of Whitby Abbey.",
    intro:
      'St Hilda of Whitby was one of the most influential figures of early English Christianity \u2014 an abbess, scholar and diplomat who presided over the Synod of Whitby in 664 AD, where the course of English Christian practice was decided. This route, opened in 2015, links churches dedicated to her across the North York Moors, from the holy well at Hinderwell to the clifftop ruins of her great monastery.',
    body:
      'The walking is varied: field paths and woods inland from the coast, the edge of the moors at Scaling Dam, and then the green Esk valley, past the packhorse bridge at Glaisdale, down to the sea at Whitby. The route links churches dedicated to St Hilda at Hinderwell, Danby, Egton and Sneaton before the final climb up the 199 steps to the Abbey. Four days of moderate walking, with some climbs.',
    stages: [
      {
        label: 'Day 1',
        name: 'Hinderwell to Danby',
        desc: "Begin at St Hilda\u2019s Church in Hinderwell, whose holy well is linked to Hilda herself. Field paths and woods lead inland past Scaling Dam reservoir and over the edge of the North York Moors to Danby, and its church of St Hilda in the dale.",
        km: '~24 km',
      },
      {
        label: 'Day 2',
        name: 'Danby to Egton Bridge',
        desc: "Follow the River Esk down its valley through Lealholm and Glaisdale, crossing Beggar\u2019s Bridge, a packhorse bridge of 1619, to the village of Egton Bridge.",
        km: '~15 km',
      },
      {
        label: 'Day 3',
        name: 'Egton Bridge to Sleights',
        desc: "Climb to St Hilda\u2019s Church at Egton, then follow woods and field paths along the valley side to Sleights.",
        km: '~13 km',
      },
      {
        label: 'Day 4',
        name: 'Sleights to Whitby Abbey',
        desc: "Pass St Hilda\u2019s Church at Sneaton and cross the Esk on the old railway viaduct at Larpool into Whitby. Cross the swing bridge and climb the famous 199 steps to the clifftop, where Whitby Abbey\u2019s Gothic ruins mark the end of the pilgrimage.",
        km: '~8.5 km',
      },
    ],
    inclusions: {
      included: [
        'Hand-picked B&Bs and inns in moorland and valley villages (private rooms)',
        'Daily luggage transfers between accommodations',
        'Detailed route notes with OS maps',
        "Guide to St Hilda\u2019s life and the Synod of Whitby",
        '24/7 local support line throughout',
        'Yorkshire seafood and restaurant guide',
        'Train and transport connections to Hinderwell and from Whitby',
      ],
      notIncluded: [
        'Travel to/from North Yorkshire',
        'Daily meals (beyond those listed)',
        'Travel insurance',
        'Entry to Whitby Abbey (English Heritage)',
      ],
    },
    selfGuidedDesc:
      'Walk at your own pace through the North York Moors and the Esk valley. Start any day that suits.',
    selfGuidedInclusions: [
      'Hand-picked B&Bs and inns in moorland and valley villages (private rooms)',
      'Daily luggage transfers between accommodations',
      'Detailed route notes with OS maps',
      "Guide to St Hilda\u2019s life and the Synod of Whitby",
      '24/7 local support line throughout',
      'Yorkshire seafood and restaurant guide',
      'Train and transport connections to Hinderwell and from Whitby',
    ],
    groupDesc:
      'Everything in self-guided, plus a historian guide bringing early medieval Yorkshire to life at every step.',
    groupInclusions: [
      'Everything included in self-guided',
      'Expert guide \u2014 early medieval historian',
      'Welcome dinner at Hinderwell on arrival evening',
      'Farewell dinner in Whitby \u2014 fish and chips on the harbour',
      'Guided tour of Whitby Abbey with English Heritage',
      'Evening talks on St Hilda, Caedmon and the early church',
      'Monthly departures April through October',
    ],
    groupMaxWalkers: 12,
    cta: {
      heading: 'Walk to Whitby Abbey your way.',
      body: "Four days from Hinderwell through the Esk valley to Whitby. We\u2019ll handle everything from the holy well to the 199 steps.",
      button: "Enquire about St Hilda\u2019s Way",
    },
  },

  'the-saints-way': {
    name: "The Saints\u2019 Way",
    country: 'Cornwall, England',
    distance: "About 47 km",
    duration: "3 days",
    difficulty: "Moderate",
    bestMonths: 'April \u2013 October',
    startPoint: 'Padstow',
    endPoint: 'Fowey',
    heroColor: '#5A8878',
    image: 'https://images.unsplash.com/photo-1630270746324-26fc8c3d421b?w=1440&q=80&fit=crop',
    shortDescription:
      'A Cornish crossing from Padstow on the north coast to Fowey on the south \u2014 linking two of Cornwall\u2019s most beautiful harbour towns.',
    intro: "The Saints\u2019 Way crosses Cornwall from the north coast to the south. The waymarked trail opened in 1986, along a line thought to have been used by early traders and by Christian travellers from Ireland and Wales who crossed the peninsula instead of sailing around Land\u2019s End.",
    body: "The route links two harbour towns, Padstow and Fowey. Between them lie St Breock Downs, small Cornish churches, holy wells and old stone crosses. After Lanivet the trail divides: one branch goes by Helman Tor and Lanlivery, the other by Luxulyan and Tywardreath. Allow three days. There are some steep climbs, so do not be misled by the short distance.",
    stages: [
      {
        label: 'Stage 1',
        name: "Padstow to Lanivet",
        desc: "Start at St Petroc\u2019s Church in Padstow. Follow the creek to Little Petherick, climb onto St Breock Downs, with its Bronze Age standing stone, and continue by Withiel to Lanivet.",
        km: '~23 km',
      },
      {
        label: 'Stage 2',
        name: "Lanivet to Luxulyan",
        desc: "Cross the high ground towards Helman Tor, where the trail divides, and take the western branch to the granite village of Luxulyan and its holy well.",
        km: '~11 km',
      },
      {
        label: 'Stage 3',
        name: "Luxulyan to Fowey",
        desc: "Walk south by St Blazey and Tywardreath, once the site of a medieval priory, and over the last hills to the church of St Fimbarrus in Fowey.",
        km: '~14 km',
      },
    ],
    inclusions: {
      included: [
        'Hand-picked accommodation in Cornish B&Bs and inns',
        'Daily luggage transfers throughout',
        'Detailed route notes with OS maps and waypoint guide',
        'Guide to Celtic saints and ancient crosses along the route',
        '24/7 local support line throughout',
        'Cornish food and restaurant guide (Padstow to Fowey)',
        'Fowey ferry crossing arranged',
      ],
      notIncluded: [
        'Travel to/from Cornwall',
        'Daily meals (beyond those listed)',
        'Travel insurance',
        'Fowey passenger ferry fare',
      ],
    },
    selfGuidedDesc:
      'Walk Padstow to Fowey at your own pace, with all logistics handled.',
    selfGuidedInclusions: [
      'Hand-picked accommodation in Cornish B&Bs and inns',
      'Daily luggage transfers throughout',
      'Detailed route notes with OS maps and waypoint guide',
      'Guide to Celtic saints and ancient crosses along the route',
      '24/7 local support line throughout',
      'Cornish food and restaurant guide (Padstow to Fowey)',
      'Fowey ferry crossing arranged',
    ],
    groupDesc:
      'Everything in self-guided, plus an expert Cornish guide steeped in the stories of the Celtic saints who walked this way before you.',
    groupInclusions: [
      'Everything included in self-guided',
      'Expert Cornish guide \u2014 specialising in Celtic Christianity',
      'Welcome dinner in Padstow on arrival evening',
      'Farewell dinner in Fowey on final evening',
      'Evening storytelling: the Celtic saints and their journeys',
      "Option to combine with St Michael\u2019s Way (5-day package)",
      'Weekend departures throughout the walking season',
    ],
    groupMaxWalkers: 12,
    cta: {
      heading: 'Follow the Celtic saints across Cornwall.',
      body: 'From Padstow harbour to the Fowey estuary. A long weekend that feels like a world away.',
      button: "Enquire about the Saints\u2019 Way",
    },
  },

  'st-oswalds-way': {
    name: 'St Oswald’s Way',
    country: 'Northumberland, England',
    distance: 'About 156 km',
    duration: '7–8 days',
    difficulty: 'Moderate',
    bestMonths: 'May – September',
    startPoint: 'Heavenfield, near Hexham',
    endPoint: 'Lindisfarne',
    heroColor: '#8A8468',
    image: 'https://images.unsplash.com/photo-1785911012948-076baae78e4a?w=1440&q=80&fit=crop',
    shortDescription:
      'From a battlefield beside Hadrian’s Wall, over the Simonside Hills and up the Northumberland coast to Holy Island.',
    intro:
      'St Oswald was king of Northumbria in the seventh century. He is said to have raised a wooden cross at Heavenfield before the battle that won him his kingdom in 634, and he later invited St Aidan to found a monastery on Lindisfarne. This route links the places tied to his story.',
    body:
      'The first half is quiet and inland: Hadrian’s Wall, rolling farmland, the Simonside Hills and the valley of the River Coquet. The second half follows the coast past castles and long beaches, by Warkworth, Craster and Bamburgh, once Oswald’s royal seat. The route is often described from north to south. We walk it towards Holy Island, so the journey ends at the monastery he helped to found.',
    stages: [
      {
        label: 'Stage 1',
        name: 'Heavenfield to Kirkwhelpington',
        desc: 'Start at St Oswald’s Church, by the site of the battle. Follow Hadrian’s Wall Path east, then turn north by Great Whittington, Hallington and Great Bavington through remote farmland.',
        km: '~28.5 km',
      },
      {
        label: 'Stage 2',
        name: 'Kirkwhelpington to Rothbury',
        desc: 'Cross Harwood Forest and the Simonside Hills in Northumberland National Park, near the rock art and Iron Age hillfort at Lordenshaws, then go down to Rothbury.',
        km: '~24 km',
      },
      {
        label: 'Stage 3',
        name: 'Rothbury to Warkworth',
        desc: 'Follow the River Coquet towards the sea, by Brinkburn Priory and Felton, to Warkworth and its castle.',
        km: '~29 km',
      },
      {
        label: 'Stage 4',
        name: 'Warkworth to Craster',
        desc: 'Join the coast and walk north by Alnmouth, Boulmer and Howick to the fishing village of Craster, known for its smoked kippers.',
        km: '~21.5 km',
      },
      {
        label: 'Stage 5',
        name: 'Craster to Bamburgh',
        desc: 'Pass the ruins of Dunstanburgh Castle and continue by Beadnell and Seahouses to Bamburgh, where the castle stands above the beach.',
        km: '~22 km',
      },
      {
        label: 'Stage 6',
        name: 'Bamburgh to Lindisfarne',
        desc: 'Turn inland by Belford, cross the higher ground at Buckton Moor and come down to the shore for the tidal crossing to Holy Island. Many walkers will want to split this long stage and fit the last part to the tide.',
        km: '~31 km',
      },
    ],
  },

  'the-way-of-st-david': {
    name: 'The Way of St David',
    country: 'Pembrokeshire, Wales',
    distance: 'About 97 km',
    duration: '5–6 days',
    difficulty: 'Moderate',
    bestMonths: 'April – September',
    startPoint: 'Pembroke Dock',
    endPoint: 'St Davids Cathedral',
    heroColor: '#6E8A92',
    image: 'https://images.unsplash.com/photo-1683296211977-334b71cd25bc?w=1440&q=80&fit=crop',
    shortDescription:
      'Along the cliffs and beaches of the Pembrokeshire coast to the cathedral of the patron saint of Wales.',
    intro:
      'St Davids has drawn pilgrims for centuries. By tradition, Pope Callixtus II declared in 1123 that two pilgrimages here were equal to one to Rome. This southern route follows the Pembrokeshire Coast Path from Pembroke Dock to the cathedral.',
    body:
      'You begin beside the wide waterway of Milford Haven, then round the headlands at St Ann’s Head and Marloes and follow St Brides Bay north. The last morning passes St Non’s, a ruined chapel and holy well at the place where tradition says David was born. The path climbs and drops often, so the days feel longer than the distance suggests.',
    stages: [
      {
        label: 'Stage 1',
        name: 'Pembroke Dock to Milford Haven',
        desc: 'Cross the Cleddau Bridge to Neyland and follow the waterway west to Milford Haven. This is the most built-up part of the walk.',
        km: '~18 km',
      },
      {
        label: 'Stage 2',
        name: 'Milford Haven to Dale',
        desc: 'Leave the town behind and walk by Sandy Haven and the Gann estuary to the village of Dale. Both crossings are tidal, so plan the day around low water.',
        km: '~15 km',
      },
      {
        label: 'Stage 3',
        name: 'Dale to Marloes',
        desc: 'Round St Ann’s Head and walk above Marloes Sands to Martin’s Haven, where boats leave for Skomer. Continue to Musselwick Sands and turn inland to Marloes village.',
        km: '~20 km',
      },
      {
        label: 'Stage 4',
        name: 'Marloes to Broad Haven',
        desc: 'Walk by the cove at St Brides and along high cliffs to Little Haven, then on to the beach at Broad Haven.',
        km: '~15 km',
      },
      {
        label: 'Stage 5',
        name: 'Broad Haven to Solva',
        desc: 'Pass Druidston and Nolton Haven to the long beach at Newgale. Steep climbs follow before you reach the harbour at Solva.',
        km: '~18 km',
      },
      {
        label: 'Stage 6',
        name: 'Solva to St Davids',
        desc: 'Follow the cliffs by Caerfai to the chapel and well at St Non’s, then walk inland to the cathedral in its hollow below the city.',
        km: '~10 km',
      },
    ],
  },

  'the-walsingham-way': {
    name: 'The Walsingham Way',
    country: 'Norfolk, England',
    distance: 'About 60 km',
    duration: '3–4 days',
    difficulty: 'Easy',
    bestMonths: 'April – October',
    startPoint: 'Norwich',
    endPoint: 'Little Walsingham',
    heroColor: '#A89F78',
    image: 'https://images.unsplash.com/photo-1772969737694-871675200a59?w=1440&q=80&fit=crop',
    shortDescription:
      'A gentle walk through the Norfolk countryside, from the two cathedrals of Norwich to the shrines at Walsingham.',
    intro:
      'By tradition, the shrine at Walsingham began in 1061 and became one of the great pilgrim destinations of medieval England. Henry VIII walked among its pilgrims, then had it destroyed. Pilgrims returned in modern times, and today there are both Anglican and Roman Catholic shrines.',
    body:
      'The Walsingham Way is a modern waymarked route, inspired by the older roads that brought pilgrims across Norfolk. It starts at either of Norwich’s cathedrals and follows river valleys, field paths, old railway lines and quiet lanes between villages with medieval churches. There are no big hills. Three days is comfortable for regular walkers, and four leaves more time for the churches.',
    stages: [
      {
        label: 'Stage 1',
        name: 'Norwich to Ringland',
        desc: 'Leave the city on Marriott’s Way, a path along an old railway line, and cross into the Wensum valley. St Peter’s Church at Ringland has a fine 15th-century roof.',
        km: '~16 km',
      },
      {
        label: 'Stage 2',
        name: 'Ringland to Swanton Morley',
        desc: 'Follow lanes and field paths through the Wensum valley to Elsing, where the church holds a notable 14th-century brass, and on to Swanton Morley.',
        km: '~15 km',
      },
      {
        label: 'Stage 3',
        name: 'Swanton Morley to Great Ryburgh',
        desc: 'Walk north by North Elmham, with its ruined medieval chapel on the site of a Saxon cathedral, to Great Ryburgh and its round-towered church.',
        km: '~16 km',
      },
      {
        label: 'Stage 4',
        name: 'Great Ryburgh to Walsingham',
        desc: 'Continue by the Snorings and the valley of the River Stiffkey to Little Walsingham, with its shrine and the ruins of the medieval priory. The Slipper Chapel, now the Catholic shrine, stands about a mile outside the village.',
        km: '~15 km',
      },
    ],
  },

  'st-james-way': {
    name: 'St James’ Way',
    country: 'Berkshire & Hampshire, England',
    distance: 'About 110 km',
    duration: '5–7 days',
    difficulty: 'Easy–Moderate',
    bestMonths: 'April – October',
    startPoint: 'Reading',
    endPoint: 'Southampton',
    heroColor: '#8C9A7C',
    image: 'https://images.unsplash.com/photo-1598629518134-96c619441392?w=1440&q=80&fit=crop',
    shortDescription:
      'The English Camino, from Reading’s ruined abbey through Winchester to the port where pilgrims sailed for Spain.',
    intro:
      'Medieval Reading Abbey held a relic believed to be the hand of St James, and pilgrims came to honour it. Others travelled on to Southampton to sail for Spain and walk to his shrine at Santiago de Compostela. Today’s route joins the two places and is waymarked with the scallop shell of St James.',
    body:
      'This is lowland walking, along the River Kennet, past the Roman walls of Silchester, over quiet downland and beside the clear chalk streams around Alresford and Winchester. At the Hospital of St Cross, just outside Winchester, travellers can still ask for the Wayfarer’s Dole of bread and beer. Some stretches near Basingstoke, Eastleigh and Southampton are built up.',
    stages: [
      {
        label: 'Stage 1',
        name: 'Reading to Mortimer',
        desc: 'Start by the abbey ruins and St James’ Church in Reading. Follow the River Kennet west, then turn south by the church at Sulhamstead Abbots.',
        km: '~19 km',
      },
      {
        label: 'Stage 2',
        name: 'Mortimer to Basingstoke',
        desc: 'Walk through woods to the Roman town walls at Silchester, then by Pamber End to the western edge of Basingstoke.',
        km: '~25 km',
      },
      {
        label: 'Stage 3',
        name: 'Basingstoke to Alresford',
        desc: 'Go under the M3 to Dummer and over open downland by Preston Candover and the Ox Drove. Villages are few until you reach the watercress town of New Alresford.',
        km: '~25 km',
      },
      {
        label: 'Stage 4',
        name: 'Alresford to Winchester',
        desc: 'Follow the Itchen valley by Itchen Stoke and Itchen Abbas to Winchester and its cathedral.',
        km: '~16 km',
      },
      {
        label: 'Stage 5',
        name: 'Winchester to Southampton',
        desc: 'Pass the Hospital of St Cross and follow the River Itchen by Eastleigh into Southampton. Finish at God’s House Tower, by the medieval town walls.',
        km: '~25 km',
      },
    ],
  },
};

export const routeSlugs = Object.keys(routes);

// The initial offer focuses on Britain. Overseas route articles remain accessible.
export const ukRouteSlugs = [
  'st-cuthberts-way',
  'the-pilgrims-way',
  'st-michaels-way',
  'north-wales-pilgrims-way',
  'st-hildas-way',
  'the-saints-way',
  'st-oswalds-way',
  'the-way-of-st-david',
  'the-walsingham-way',
  'st-james-way',
];
