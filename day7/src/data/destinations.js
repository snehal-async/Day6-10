export const destinations = [
  {
    id: 'kyoto-japan',
    cca3: 'JPN',
    name: 'Kyoto',
    country: 'Japan',
    region: 'Kansai Region',
    category: 'historical',
    tagline: 'Wooden machiya lanes, moss gardens, and quiet temple bells.',
    shortDescription:
      'Japan’s cultural heart blends centuries-old wooden districts with tranquil bamboo groves, tea ceremonies, and seasonal foliage.',
    description:
      'Kyoto rewards slow mornings and curious detours. Beyond its celebrated golden pavilions and vermilion torii gates lie quiet neighborhood shrines, tucked-away kissaten coffee houses, and stone-paved alleys along the Kamo River. Visit in spring for cherry blossoms drifting over Philosopher’s Path, or in late autumn when temple courtyards glow deep crimson.',
    image:
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1478436127897-769e1b3f0f36?auto=format&fit=crop&w=1000&q=80',
    ],
    bestTimeToVisit: 'March – May & October – November',
    recommendedDays: 5,
    rating: 4.9,
    featured: true,
    trending: true,
    priceLevel: 'Moderate',
    coordinates: '35.0116° N, 135.7681° E',
    attractions: [
      'Fushimi Inari Taisha at sunrise',
      'Arashiyama Bamboo Grove & Tenryu-ji',
      'Higashiyama & Ninenzaka historic lanes',
      'Nishiki Market culinary stroll',
      'Philosopher’s Path & Ginkaku-ji',
    ],
    travelTips: [
      'Arrive at major temples before 7:30 AM to enjoy them in calm morning light.',
      'Rent a bicycle to explore flat riverfront paths between central neighborhoods.',
      'Carry a small amount of cash for temple entrance fees and neighborhood tea houses.',
    ],
  },
  {
    id: 'dolomites-italy',
    cca3: 'ITA',
    name: 'The Dolomites',
    country: 'Italy',
    region: 'South Tyrol & Veneto',
    category: 'mountains',
    tagline: 'Pale limestone spires meeting emerald meadows and alpine lakes.',
    shortDescription:
      'Dramatic jagged peaks, scenic mountain passes, and welcoming rifugios make northern Italy’s Dolomites an unforgettable alpine escape.',
    description:
      'In the Dolomites, Austrian warmth meets Italian culinary heritage beneath towering rose-tinted limestone walls. Known as the "enrosadira," the peaks ignite in shades of coral and amber at sunset. Whether hiking beneath Tre Cime di Lavaredo or drifting across the glassy waters of Lago di Braies, every valley feels curated by nature.',
    image:
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80',
    ],
    bestTimeToVisit: 'June – September (hiking) & Dec – March (ski)',
    recommendedDays: 6,
    rating: 4.9,
    featured: true,
    trending: true,
    priceLevel: 'Upscale',
    coordinates: '46.4102° N, 11.8440° E',
    attractions: [
      'Seceda ridgeline panoramic trail',
      'Tre Cime di Lavaredo loop hike',
      'Lago di Braies at dawn',
      'Alpe di Siusi highland meadows',
      'Passo Gardena scenic drive',
    ],
    travelTips: [
      'Afternoon mountain storms are common—start hikes early in the morning.',
      'Check seasonal cable car operating dates before locking in late-spring itineraries.',
      'Reserve popular mountain rifugios several weeks ahead during July and August.',
    ],
  },
  {
    id: 'amalfi-coast-italy',
    cca3: 'ITA',
    name: 'Amalfi Coast',
    country: 'Italy',
    region: 'Campania',
    category: 'beaches',
    tagline: 'Pastel cliffside villages, lemon groves, and Tyrrhenian blues.',
    shortDescription:
      'Suspended above shimmering Mediterranean water, the Amalfi Coast weaves terraced vineyards, hidden coves, and timeless seaside charm.',
    description:
      'Winding along southern Italy’s dramatic limestone cliffs, the Amalfi Coast invites unhurried coastal living. Walk the panoramic Sentiero degli Dei high above the sea, sip espresso in Ravello’s hilltop gardens, and take wooden boats to quiet swimming coves reachable only from the water.',
    image:
      'https://images.unsplash.com/photo-1533587851505-d119e13fa0d7?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80',
    ],
    bestTimeToVisit: 'May – June & September – October',
    recommendedDays: 4,
    rating: 4.8,
    featured: true,
    trending: false,
    priceLevel: 'Upscale',
    coordinates: '40.6333° N, 14.6029° E',
    attractions: [
      'Path of the Gods coastal hike',
      'Villa Cimbrone gardens in Ravello',
      'Boat excursion around Capri sea caves',
      'Atrani’s quiet piazza & beach',
      'Amalfi Cathedral & paper mill museum',
    ],
    travelTips: [
      'Use coastal ferries instead of driving to avoid narrow traffic and parking stress.',
      'Shoulder months offer warm water for swimming with significantly fewer crowds.',
      'Pack supportive walking shoes—villages are linked by hundreds of stone steps.',
    ],
  },
  {
    id: 'reykjavik-south-coast-iceland',
    cca3: 'ISL',
    name: 'South Coast & Vik',
    country: 'Iceland',
    region: 'Southern Region',
    category: 'adventure',
    tagline: 'Black basalt beaches, thundering waterfalls, and glacial horizons.',
    shortDescription:
      'A cinematic stretch of volcanic plains, sea stacks, drifting icebergs, and ever-shifting subarctic light along Iceland’s Ring Road.',
    description:
      'Few drives rival the raw geological drama of Iceland’s South Coast. Over just a few hundred kilometers, mossy lava fields give way to roaring waterfalls you can walk behind, obsidian sand beaches pounded by Atlantic surf, and the electric-blue icebergs of Jökulsárlón Glacier Lagoon.',
    image:
      'https://images.unsplash.com/photo-1504893524553-b855bce32c67?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80',
    ],
    bestTimeToVisit: 'June – August (midnight sun) & Sep – Mar (aurora)',
    recommendedDays: 5,
    rating: 4.9,
    featured: true,
    trending: true,
    priceLevel: 'Upscale',
    coordinates: '63.4186° N, 19.0060° W',
    attractions: [
      'Reynisfjara black-sand beach & sea stacks',
      'Skógafoss and Seljalandsfoss waterfalls',
      'Jökulsárlón Glacier Lagoon',
      'Skaftafell glacier hiking trails',
      'Fjaðrárgljúfur moss-covered canyon',
    ],
    travelTips: [
      'Layer waterproof outerwear regardless of the season—coastal winds shift quickly.',
      'Check road conditions daily on road.is before heading between coastal towns.',
      'Keep a generous distance from the surf at Reynisfjara due to strong sneaker waves.',
    ],
  },
  {
    id: 'lisbon-portugal',
    cca3: 'PRT',
    name: 'Lisbon',
    country: 'Portugal',
    region: 'Estremadura',
    category: 'cities',
    tagline: 'Sun-bleached tiles, hillside trams, and Atlantic light.',
    shortDescription:
      'Built across seven breezy hills, Lisbon charms with terracotta rooftops, tiled facades, soulful Fado nights, and effortless café culture.',
    description:
      'Lisbon feels both timeless and vibrantly creative. Spend mornings riding vintage trams through Alfama’s winding alleys, afternoons browsing independent bookshops and design studios in Chiado, and evenings watching golden light spill across the Tagus River from quiet miradouro viewpoints.',
    image:
      'https://images.unsplash.com/photo-1513735492246-483525079686?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1548707309-dcebeab9ea9b?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1000&q=80',
    ],
    bestTimeToVisit: 'April – June & September – October',
    recommendedDays: 4,
    rating: 4.8,
    featured: false,
    trending: true,
    priceLevel: 'Moderate',
    coordinates: '38.7223° N, 9.1393° W',
    attractions: [
      'Alfama alleyways & Miradouro de Santa Luzia',
      'LX Factory studios and cafés',
      'Day trip to Sintra’s forested palaces',
      'Belém Tower & historic riverfront',
      'Príncipe Real botanical gardens',
    ],
    travelTips: [
      'Wear shoes with good grip—patterned calçada cobblestones can get slick.',
      'Pair classic neighborhoods with an early morning train out to Sintra.',
      'Dinner starts late in Lisbon; most local tascas fill up after 8:30 PM.',
    ],
  },
  {
    id: 'banff-canada',
    cca3: 'CAN',
    name: 'Banff National Park',
    country: 'Canada',
    region: 'Alberta',
    category: 'nature',
    tagline: 'Glacial turquoise lakes framed by towering Canadian Rockies.',
    shortDescription:
      'Vast evergreen valleys, mirror-still alpine lakes, and crisp wilderness air make Banff one of North America’s premier nature sanctuaries.',
    description:
      'Set deep within the Canadian Rockies, Banff combines accessible trails with untamed mountain scale. Canoe across Lake Louise beneath Victoria Glacier, drive the sweeping Icefields Parkway past hanging glaciers, and watch dusk settle quietly over Vermilion Lakes as elk graze nearby.',
    image:
      'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1000&q=80',
    ],
    bestTimeToVisit: 'June – September',
    recommendedDays: 5,
    rating: 4.9,
    featured: false,
    trending: false,
    priceLevel: 'Moderate',
    coordinates: '51.4968° N, 115.9281° W',
    attractions: [
      'Moraine Lake & Rockpile Trail',
      'Icefields Parkway scenic corridor',
      'Johnston Canyon lower and upper falls',
      'Lake Louise shoreline & tea house hike',
      'Bow Valley Parkway wildlife drive',
    ],
    travelTips: [
      'Book Parks Canada shuttles early to visit Moraine Lake without parking stress.',
      'Even summer mornings drop near freezing at elevation—pack a warm fleece.',
      'Carry bear spray on backcountry trails and learn how to use it beforehand.',
    ],
  },
  {
    id: 'marrakech-morocco',
    cca3: 'MAR',
    name: 'Marrakech',
    country: 'Morocco',
    region: 'Marrakesh-Safi',
    category: 'historical',
    tagline: 'Ochre walls, cedar courtyards, and lantern-lit medina alleys.',
    shortDescription:
      'A sensory crossroads of North African craft, fragrant spice souks, peaceful tiled riads, and Atlas Mountain horizons.',
    description:
      'Behind unassuming terracotta doors in Marrakech’s old medina hide serene courtyard riads scented with orange blossom and cedarwood. Wander through centuries-old artisan guilds, admire intricate zellij tilework at Ben Youssef Madrasa, and escape into the foothills of the High Atlas for crisp mountain air.',
    image:
      'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?auto=format&fit=crop&w=1000&q=80',
    ],
    bestTimeToVisit: 'March – May & October – November',
    recommendedDays: 4,
    rating: 4.7,
    featured: false,
    trending: false,
    priceLevel: 'Value',
    coordinates: '31.6295° N, 7.9811° W',
    attractions: [
      'Ben Youssef Madrasa courtyard',
      'Bahia Palace tiled salons',
      'Jardin Majorelle & Yves Saint Laurent Museum',
      'Traditional artisan souks',
      'Agafay Desert sunset dinner',
    ],
    travelTips: [
      'Stay in a restored riad inside the medina for calm mornings away from busy streets.',
      'Explore the souks early before midday heat arrives.',
      'Save offline maps before navigating the medina’s winding pedestrian lanes.',
    ],
  },
  {
    id: 'patagonia-chile',
    cca3: 'CHL',
    name: 'Torres del Paine',
    country: 'Chile',
    region: 'Magallanes',
    category: 'adventure',
    tagline: 'Granite towers, sweeping steppe, and untamed southern wind.',
    shortDescription:
      'At the edge of South America lies a wilderness of windswept lakes, sapphire glaciers, and iconic granite spires.',
    description:
      'Torres del Paine is Patagonia distilled into its purest form. Watch guanacos roam golden grasslands beneath sheer granite walls, hike toward the glowing base of the three towers at dawn, and feel the shifting moods of southern weather transform the horizon every hour.',
    image:
      'https://images.unsplash.com/photo-1518182170546-07661fd94144?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80',
    ],
    bestTimeToVisit: 'November – March',
    recommendedDays: 6,
    rating: 4.9,
    featured: false,
    trending: false,
    priceLevel: 'Upscale',
    coordinates: '50.9423° S, 73.4068° W',
    attractions: [
      'Mirador Las Torres day trek',
      'Grey Glacier boat excursion',
      'French Valley panoramic lookout',
      'Lago Pehoé wooden boardwalk',
      'Salto Grande turquoise cascade',
    ],
    travelTips: [
      'Reserve campsites and park refugios months ahead for the Austral summer.',
      'Expect four seasons in a single afternoon—windproof shells are essential.',
      'Pack trekking poles to protect knees on steep granite descents.',
    ],
  },
  {
    id: 'palawan-philippines',
    cca3: 'PHL',
    name: 'El Nido, Palawan',
    country: 'Philippines',
    region: 'Mimaropa',
    category: 'beaches',
    tagline: 'Emerald lagoons tucked inside towering karst limestone cliffs.',
    shortDescription:
      'Crystal-clear island-hopping routes, powdery coves, and tranquil sunsets make northern Palawan a sanctuary for sea lovers.',
    description:
      'El Nido opens onto the Bacuit Archipelago—a scattering of 45 islands rising dramatically from glassy turquoise water. Paddle quiet kayaks through narrow limestone openings into hidden lagoons, snorkel untouched coral reefs, and unwind on barefoot beaches framed by swaying palms.',
    image:
      'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1000&q=80',
    ],
    bestTimeToVisit: 'December – May',
    recommendedDays: 5,
    rating: 4.8,
    featured: false,
    trending: false,
    priceLevel: 'Value',
    coordinates: '11.1790° N, 119.3910° E',
    attractions: [
      'Big Lagoon kayaking at high tide',
      'Small Lagoon limestone passages',
      'Nacpan Beach four-kilometer shoreline',
      'Secret Beach cove swim',
      'Las Cabañas sunset overlook',
    ],
    travelTips: [
      'Bring reef-safe sunscreen and a dry bag for island-hopping boats.',
      'Start lagoon tours earlier than standard departures for serene water.',
      'Keep extra cash handy since ATMs in town can occasionally run low.',
    ],
  },
  {
    id: 'swiss-alps-lauterbrunnen',
    cca3: 'CHE',
    name: 'Lauterbrunnen Valley',
    country: 'Switzerland',
    region: 'Bernese Oberland',
    category: 'mountains',
    tagline: 'Seventy-two waterfalls plunging between sheer alpine cliffs.',
    shortDescription:
      'A storybook glacial valley framed by timber chalets, snowy Jungfrau peaks, and effortless Swiss panoramic rail routes.',
    description:
      'Carved deep between vertical rock walls, Lauterbrunnen feels like stepping into a classic travel postcard. Follow quiet meadow trails past misting waterfalls like Staubbach Falls, ride cogwheel trains up to car-free villages like Wengen and Mürren, and savor slow alpine afternoons above the clouds.',
    image:
      'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1000&q=80',
    ],
    bestTimeToVisit: 'May – October',
    recommendedDays: 4,
    rating: 4.9,
    featured: false,
    trending: false,
    priceLevel: 'Upscale',
    coordinates: '46.5935° N, 7.9091° E',
    attractions: [
      'Staubbach Falls cliff walk',
      'Car-free village of Mürren',
      'Trümmelbach glacial cavern falls',
      'Schynige Platte alpine ridge trail',
      'Grindelwald First cliff overlook',
    ],
    travelTips: [
      'A regional rail pass often pays for itself within just two mountain trips.',
      'Stay overnight in the valley to enjoy peaceful evenings after day-trippers leave.',
      'Refill bottles at village fountains—the alpine spring water is crystal clear.',
    ],
  },
  {
    id: 'copenhagen-denmark',
    cca3: 'DNK',
    name: 'Copenhagen',
    country: 'Denmark',
    region: 'Capital Region',
    category: 'cities',
    tagline: 'Canal-side cycling, thoughtful design, and harbor swims.',
    shortDescription:
      'A calm, human-scaled Nordic capital defined by bakeries, minimalist architecture, sunlit waterfronts, and bicycle culture.',
    description:
      'Copenhagen proves that great cities prioritize livability over noise. Start the day with a warm cardamom bun along Nyhavn before the crowds wake, cycle effortlessly across harbor bridges to Refshaleøen, and discover independent galleries, gardens, and candlelit neighborhood bistros.',
    image:
      'https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1486299267070-83823f5448dd?auto=format&fit=crop&w=1000&q=80',
    ],
    bestTimeToVisit: 'May – September',
    recommendedDays: 3,
    rating: 4.8,
    featured: false,
    trending: false,
    priceLevel: 'Upscale',
    coordinates: '55.6761° N, 12.5683° E',
    attractions: [
      'Christianshavn canals & harbor baths',
      'Louisiana Museum of Modern Art',
      'Designmuseum Danmark',
      'Torvehallerne food market',
      'Rosenborg Castle gardens',
    ],
    travelTips: [
      'Learn basic bike lane etiquette—signal stops clearly with a raised hand.',
      'Use contactless payment everywhere; Denmark is largely cashless.',
      'In summer, pack a swimsuit for clean public swimming decks right in the harbor.',
    ],
  },
  {
    id: 'kerala-backwaters-india',
    cca3: 'IND',
    name: 'Munnar & Alleppey',
    country: 'India',
    region: 'Kerala',
    category: 'nature',
    tagline: 'Emerald tea hills meeting palm-lined coastal backwaters.',
    shortDescription:
      'Glide silently through shaded lagoons in Kerala before climbing into mist-draped tea estates along the Western Ghats.',
    description:
      'Kerala’s landscape unfolds at a restorative pace. In Alleppey, narrow waterways wind past rice paddies, lotus ponds, and quiet riverside villages best explored by wooden canoe or slow houseboat. Inland, the rolling hills of Munnar glow soft jade with spice gardens, eucalyptus woods, and cool mountain fog.',
    image:
      'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1000&q=80',
    ],
    bestTimeToVisit: 'October – March',
    recommendedDays: 6,
    rating: 4.8,
    featured: false,
    trending: false,
    priceLevel: 'Value',
    coordinates: '9.4981° N, 76.3388° E',
    attractions: [
      'Alleppey sunrise canoe excursion',
      'Kolukkumalai tea plantation ridge',
      'Eravikulam National Park viewpoints',
      'Fort Kochi heritage waterfront',
      'Kumarakom bird sanctuary',
    ],
    travelTips: [
      'Combine a quiet homestay in the backwaters with a small wooden shikara ride.',
      'Bring a light sweater for Munnar evenings—elevation keeps nights refreshingly cool.',
      'Sample regional dishes like appam with vegetable stew and freshly brewed cardamom tea.',
    ],
  },
];

export function getDestinationById(id) {
  return destinations.find((destination) => destination.id === id);
}

export function getRelatedDestinations(destination, limit = 3) {
  const sameCategory = destinations.filter(
    (item) => item.id !== destination.id && item.category === destination.category
  );
  const others = destinations.filter(
    (item) => item.id !== destination.id && item.category !== destination.category
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function getFeaturedDestinations() {
  return destinations.filter((destination) => destination.featured);
}

export function getTrendingDestinations() {
  return destinations.filter((destination) => destination.trending);
}
