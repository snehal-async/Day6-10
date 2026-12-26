const initialDestinations = [
  {
    id: 'kyoto-japan',
    name: 'Kyoto',
    country: 'Japan',
    category: 'Historical Places',
    description:
      'Japan’s cultural heart blends wooden machiya lanes, moss-covered temple gardens, tea houses, and tranquil bamboo groves.',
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
      'Jagged rose-tinted limestone peaks, emerald alpine meadows, and scenic high-altitude passes across northern Italy.',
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
      'Pastel cliffside villages, terraced lemon groves, hidden Mediterranean coves, and scenic ferry routes.',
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
      'Black basalt sand beaches, thundering waterfalls, mossy lava plains, and drifting icebergs along Iceland’s Ring Road.',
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
      'Sun-drenched Atlantic capital built across seven hills, known for tiled facades, vintage trams, and hillside viewpoints.',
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
      'Glacial turquoise lakes framed by towering Canadian Rockies, evergreen valleys, and peaceful wildlife corridors.',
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
      'Ochre medina walls, serene tiled riads, fragrant spice souks, and views reaching toward the High Atlas Mountains.',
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
      'Untamed Patagonian wilderness featuring granite spires, sweeping steppe grasslands, sapphire glaciers, and coastal winds.',
    bestTimeToVisit: 'November – March',
    image:
      'https://images.unsplash.com/photo-1518182170546-07661fd94144?auto=format&fit=crop&w=1400&q=85',
  },
  {
    id: 'el-nido-philippines',
    name: 'El Nido, Palawan',
    country: 'Philippines',
    category: 'Beaches',
    description:
      'Emerald lagoons tucked inside towering limestone cliffs, calm island-hopping routes, and clear coral reefs.',
    bestTimeToVisit: 'December – May',
    image:
      'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1400&q=85',
  },
  {
    id: 'lauterbrunnen-switzerland',
    name: 'Lauterbrunnen Valley',
    country: 'Switzerland',
    category: 'Mountains',
    description:
      'Glacial valley lined with timber chalets, seventy-two waterfalls, and panoramic Swiss alpine rail routes.',
    bestTimeToVisit: 'May – October',
    image:
      'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1400&q=85',
  },
];

// Clone objects into a mutable in-memory array so restarts always restore the initial dataset
const destinations = initialDestinations.map((destination) => ({ ...destination }));

module.exports = destinations;
