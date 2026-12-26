// Initial in-memory seed data for Roamly destinations.
// Any changes made via POST, PUT, PATCH, or DELETE exist only while the server runs.
const initialDestinations = [
  {
    id: 'kyoto-japan',
    name: 'Kyoto',
    country: 'Japan',
    category: 'Historical Places',
    description:
      'Wooden machiya lanes, quiet moss gardens, bamboo groves, and centuries-old temples along the Kamo River.',
    bestTimeToVisit: 'March – May & October – November',
    image:
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1400&q=85',
  },
  {
    id: 'dolomites-italy',
    name: 'The Dolomites',
    country: 'Italy',
    category: 'Mountains',
    description:
      'Jagged limestone spires, scenic mountain passes, emerald meadows, and welcoming alpine rifugios in northern Italy.',
    bestTimeToVisit: 'June – September',
    image:
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1400&q=85',
  },
  {
    id: 'amalfi-coast-italy',
    name: 'Amalfi Coast',
    country: 'Italy',
    category: 'Beaches',
    description:
      'Pastel cliffside villages, terraced lemon groves, hidden coves, and shimmering Mediterranean waters.',
    bestTimeToVisit: 'May – June & September – October',
    image:
      'https://images.unsplash.com/photo-1533587851505-d119e13fa0d7?auto=format&fit=crop&w=1400&q=85',
  },
  {
    id: 'south-coast-iceland',
    name: 'South Coast & Vik',
    country: 'Iceland',
    category: 'Adventure',
    description:
      'Black basalt beaches, thundering waterfalls, mossy lava fields, and drifting icebergs along the Ring Road.',
    bestTimeToVisit: 'June – August & September – March',
    image:
      'https://images.unsplash.com/photo-1504893524553-b855bce32c67?auto=format&fit=crop&w=1400&q=85',
  },
  {
    id: 'lisbon-portugal',
    name: 'Lisbon',
    country: 'Portugal',
    category: 'Cities',
    description:
      'Sun-bleached azulejo tiles, vintage hillside trams, lively Fado nights, and Tagus River viewpoints.',
    bestTimeToVisit: 'April – June & September – October',
    image:
      'https://images.unsplash.com/photo-1513735492246-483525079686?auto=format&fit=crop&w=1400&q=85',
  },
  {
    id: 'banff-canada',
    name: 'Banff National Park',
    country: 'Canada',
    category: 'Nature',
    description:
      'Glacial turquoise lakes, evergreen valleys, and sweeping mountain drives deep inside the Canadian Rockies.',
    bestTimeToVisit: 'June – September',
    image:
      'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&w=1400&q=85',
  },
  {
    id: 'marrakech-morocco',
    name: 'Marrakech',
    country: 'Morocco',
    category: 'Historical Places',
    description:
      'Ochre medina walls, fragrant spice souks, peaceful tiled riads, and Atlas Mountain horizons.',
    bestTimeToVisit: 'March – May & October – November',
    image:
      'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=1400&q=85',
  },
  {
    id: 'torres-del-paine-chile',
    name: 'Torres del Paine',
    country: 'Chile',
    category: 'Adventure',
    description:
      'Granite towers, windswept Patagonian steppe, sapphire glaciers, and unforgettable southern skies.',
    bestTimeToVisit: 'November – March',
    image:
      'https://images.unsplash.com/photo-1518182170546-07661fd94144?auto=format&fit=crop&w=1400&q=85',
  },
  {
    id: 'palawan-philippines',
    name: 'El Nido, Palawan',
    country: 'Philippines',
    category: 'Beaches',
    description:
      'Emerald lagoons tucked inside towering karst limestone cliffs, coral reefs, and quiet island coves.',
    bestTimeToVisit: 'December – May',
    image:
      'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1400&q=85',
  },
  {
    id: 'kerala-india',
    name: 'Munnar & Alleppey',
    country: 'India',
    category: 'Nature',
    description:
      'Palm-lined coastal backwaters and mist-draped emerald tea plantations across the Western Ghats.',
    bestTimeToVisit: 'October – March',
    image:
      'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1400&q=85',
  },
];

// Clone the seed array into the mutable in-memory store
const destinations = initialDestinations.map((item) => ({ ...item }));

module.exports = destinations;
