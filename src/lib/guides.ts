export interface RouteGuide {
  summary: string;
  whenToGo: string;
  gettingThere: string;
  gettingAway: string;
  terrain: string;
  navigation: string;
  planAhead: { title: string; body: string };
  links: { label: string; href: string }[];
}

// Practical notes for planning each British route. Timetables, tides and opening times
// change, so the text points to the official source instead of quoting them.
export const guides: Record<string, RouteGuide> = {
  'st-cuthberts-way': {
    summary: 'How to plan a walk from Melrose to Holy Island, including the stages, the transport and the tide at the end.',
    whenToGo: 'May to September gives the longest days and the best chance of dry hill paths. In spring and autumn it is quieter, but the hills can be wet and windy. Pick your dates with the tide tables open, because the last day depends on them.',
    gettingThere: 'Take the Borders Railway from Edinburgh Waverley to Tweedbank, the nearest station to Melrose, and continue by bus, by taxi or on foot. Buses also run to Melrose from Edinburgh, Kelso and Berwick-upon-Tweed.',
    gettingAway: 'Buses link Holy Island with Berwick-upon-Tweed, which is on the East Coast Main Line. They run around the tide and may not run every day, so check the timetable before you book your train.',
    terrain: 'Expect a mix of riverside paths, farm tracks and open grassy hills, with stiles and uneven ground. The biggest climbs are over the Eildon Hills, Wideopen Hill and the border ridge. Two stages are longer than 25 km if you walk the route in five days, so add a night if you prefer shorter days.',
    navigation: 'The route is signed in both directions with the St Cuthbert’s cross. Carry a map as well, especially for the hills between Morebattle and Wooler.',
    planAhead: {
      title: 'Crossing to Holy Island',
      body: 'The sea cuts the island off twice a day. You can walk along the road causeway or follow the marked poles over the sands. The published safe crossing times are for the road only. The sands need a shorter window: cross in daylight on a falling tide, and never when the tide is rising. If you are unsure, take local advice or use the road.',
    },
    links: [
      { label: 'Holy Island safe crossing times', href: 'https://holyislandcrossingtimes.northumberland.gov.uk' },
      { label: 'St Cuthbert’s Way leaflet, Scottish Borders Council', href: 'https://www.scotborders.gov.uk/downloads/file/1675/st-cuthbert-s-way' },
    ],
  },
  'the-pilgrims-way': {
    summary: 'How to plan a walk from Winchester to Canterbury, including the stages, the trains and how many days to allow.',
    whenToGo: 'April to October is the most comfortable time. You can walk in winter, but expect mud on the chalk, short days and fewer places to stay.',
    gettingThere: 'Winchester has direct trains from London Waterloo, which take about an hour. The cathedral is a short walk from the station.',
    gettingAway: 'Canterbury has regular trains to London and the rest of the South East.',
    terrain: 'You walk on chalk ridges, woodland paths, field paths and some quiet lanes. No single climb is long, but there are many short, steep ones where the path leaves and rejoins the ridge. Ten days means averaging more than 23 km a day. Two weeks is gentler.',
    navigation: 'Follow St Swithun’s Way to Farnham, then the North Downs Way, a National Trail marked with an acorn. At Boughton Lees, near Wye, the trail divides: take the northern branch through Chilham to Canterbury.',
    planAhead: {
      title: 'Splitting the walk',
      body: 'Railway stations lie close to the route for much of the way, including at Farnham, Guildford, Merstham, Otford and Wye. That makes it easy to walk the route in sections over several weekends, or to shorten a long day.',
    },
    links: [
      { label: 'North Downs Way National Trail', href: 'https://www.nationaltrail.co.uk/en_GB/trails/north-downs-way/' },
      { label: 'St Swithun’s Way, Hampshire County Council', href: 'https://www.hants.gov.uk/thingstodo/countryside/walking/stswithunsway' },
    ],
  },
  'st-michaels-way': {
    summary: 'How to plan the coast-to-coast walk from Lelant to St Michael’s Mount, including the trains and the causeway.',
    whenToGo: 'April to October brings longer days and the best choice of places to stay. The Mount’s opening days and hours change with the season, so check them before you choose a date.',
    gettingThere: 'Take a main line train to St Erth, then the St Ives branch line to Lelant. St Uny’s Church, where the walk starts, is close by.',
    gettingAway: 'From Marazion, travel by bus or taxi to Penzance, the end of the main line.',
    terrain: 'You walk on coast path, field paths, lanes and a rocky hilltop at Trencrom. There are stiles, and the fields can be muddy after rain. Most fit walkers can finish in a day. Two days leaves time for the churches and the Mount.',
    navigation: 'The route is signed in both directions with a stylised scallop shell. It is marked on the Ordnance Survey 1:25,000 map. A shorter line from Ludgvan to Marazion crosses two main roads without pedestrian crossings, so take the longer waymarked route by Gulval.',
    planAhead: {
      title: 'Crossing to the Mount',
      body: 'The causeway is only open around low tide, and the walk over takes about 15 minutes. Boats run in the summer season when the tide is in and the sea is calm. The Mount normally closes to visitors on Saturdays, and the castle and garden need a ticket.',
    },
    links: [
      { label: 'St Michael’s Mount: plan your visit', href: 'https://www.stmichaelsmount.co.uk/plan-your-visit' },
      { label: 'St Michael’s Way, Cornwall Council', href: 'https://www.cornwall.gov.uk/environment/countryside/cycle-routes-and-trails/st-michaels-way/' },
    ],
  },
  'north-wales-pilgrims-way': {
    summary: 'How to plan a walk from Holywell to Aberdaron, including the stages, the transport and the boat to Bardsey.',
    whenToGo: 'May to September is best. The days are long enough for the bigger stages, and it is your best chance of a calm sea for the Bardsey boat.',
    gettingThere: 'Travel by train to Flint, then by local bus or taxi to Holywell. The route starts at Basingwerk Abbey in Greenfield, just below the town.',
    gettingAway: 'A bus runs from Aberdaron to Pwllheli, which has a railway station. It may not run on Sundays, so check before you travel.',
    terrain: 'You walk on lanes, field paths, open hillside and coast path. The high ground above the Conwy Valley and Penmaenmawr is exposed, and the weather can change quickly. This route suits people used to walking for several days in a row.',
    navigation: 'The route is marked with waymark discs and shares some sections with the Wales Coast Path. Do not rely on the discs alone in the hills. Carry a map and know how to use it.',
    planAhead: {
      title: 'Taking the boat to Bardsey',
      body: 'Boats leave from Porth Meudwy, near Aberdaron. The crossing depends on wind and sea, and trips are often moved or cancelled. Book with the boat operator, keep a spare day at the end, and treat Aberdaron as your destination if the boat cannot sail.',
    },
    links: [
      { label: 'North Wales Pilgrim’s Way, official site', href: 'https://pilgrims-way-north-wales.org/about.html' },
      { label: 'Bardsey Island Trust: day trips', href: 'https://enlli.org/visit/day-trips/' },
    ],
  },
  'st-hildas-way': {
    summary: 'How to plan a walk from Hinderwell to Whitby Abbey, including the stages, the bus and the Esk Valley railway.',
    whenToGo: 'April to October works well. Some fields and woodland paths stay boggy after rain, so allow extra time early and late in the season.',
    gettingThere: 'Buses between Saltburn and Whitby stop at Hinderwell. Saltburn has trains from Darlington and Middlesbrough. Many walkers spend the night before in nearby Staithes.',
    gettingAway: 'Whitby is the end of the Esk Valley railway line to Middlesbrough. Buses run to Scarborough for trains to York.',
    terrain: 'You walk on field edges, woods, farm tracks and the edge of the moors, then along the valley of the River Esk. The first day, from Hinderwell to Danby, is the longest. The total of 69 km includes the optional loop by the churches around Egton.',
    navigation: 'Do not expect waymarks for this route. Take a map and a GPX file, and check your position at path junctions. Parts of the walk follow the signed Esk Valley Walk.',
    planAhead: {
      title: 'Finding a bed in the valley',
      body: 'Villages along the Esk are small. Rooms at Egton Bridge are hard to find on Friday and Saturday nights, so start midweek or stay in Glaisdale instead. The Esk Valley railway stops at several villages on the route, which helps if you need to stay elsewhere.',
    },
    links: [
      { label: 'St Hilda’s Way, British Pilgrimage Trust', href: 'https://britishpilgrimage.org/portfolio/st-hildas-way-to-whitby-abbey' },
      { label: 'Whitby Abbey, English Heritage', href: 'https://www.english-heritage.org.uk/visit/places/whitby-abbey/' },
    ],
  },
  'the-saints-way': {
    summary: 'How to plan a walk from Padstow to Fowey, including the stages, the buses and which branch of the trail to take.',
    whenToGo: 'April to October is best. Padstow and Fowey are busy in the school holidays, so book early for July and August or walk in late spring or September.',
    gettingThere: 'Travel by train to Bodmin Parkway, then by bus to Padstow. St Petroc’s Church, where the walk starts, is above the harbour.',
    gettingAway: 'A bus runs from Fowey to Par station, on the main line through Cornwall.',
    terrain: 'You walk through valleys, woods, pasture and moorland, with some lanes. There are large stiles and steep climbs, and more than 1,000 metres of ascent in total. The first day, over St Breock Downs, is the hardest.',
    navigation: 'The trail is well marked. After Lanivet it divides. The eastern branch goes by Helman Tor, Lanlivery and Golant. The western branch goes by Luxulyan, St Blazey and Tywardreath. Both end in Fowey, so decide before you book your second night.',
    planAhead: {
      title: 'Booking the middle nights',
      body: 'There is plenty of choice in Padstow and Fowey but much less between them. Book your stays around Lanivet and either Lanlivery or Luxulyan first, then fit the rest of the trip around them.',
    },
    links: [
      { label: 'The Saints’ Way, Visit Cornwall', href: 'https://visitcornwall.com/things-to-do/walking/the-saint-s-way' },
      { label: 'Transport for Cornwall: buses', href: 'https://www.transportforcornwall.co.uk' },
    ],
  },
};
