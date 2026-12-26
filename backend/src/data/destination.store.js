// In-memory destination store.
// All CRUD changes persist only while the server is running and reset on restart.

const initialDestinations = [
  {
    id: '1',
    name: 'Bali',
    country: 'Indonesia',
    region: 'Asia',
    capital: 'Denpasar',
    description:
      'A tropical island celebrated for terraced rice fields, volcanic beaches, surf towns, and deeply rooted temple culture.',
    bestTimeToVisit: 'April to October',
    popularity: 95,
  },
  {
    id: '2',
    name: 'Kyoto',
    country: 'Japan',
    region: 'Asia',
    capital: 'Tokyo',
    description:
      'Japan’s historic cultural capital featuring wooden machiya streets, moss gardens, vermilion shrine gates, and quiet tea houses.',
    bestTimeToVisit: 'March to May & October to November',
    popularity: 96,
  },
  {
    id: '3',
    name: 'The Dolomites',
    country: 'Italy',
    region: 'Europe',
    capital: 'Rome',
    description:
      'Towering limestone peaks, alpine lakes, and welcoming mountain rifugios across northern Italy’s South Tyrol and Veneto.',
    bestTimeToVisit: 'June to September',
    popularity: 91,
  },
  {
    id: '4',
    name: 'Lisbon',
    country: 'Portugal',
    region: 'Europe',
    capital: 'Lisbon',
    description:
      'A breezy coastal city built across seven hills, known for tiled facades, vintage trams, soulful Fado music, and golden viewpoints.',
    bestTimeToVisit: 'April to June & September to October',
    popularity: 89,
  },
  {
    id: '5',
    name: 'Banff National Park',
    country: 'Canada',
    region: 'Americas',
    capital: 'Ottawa',
    description:
      'Turquoise glacial lakes framed by jagged Rocky Mountain peaks, pine forests, and scenic wildlife corridors.',
    bestTimeToVisit: 'June to September',
    popularity: 92,
  },
  {
    id: '6',
    name: 'Marrakech',
    country: 'Morocco',
    region: 'Africa',
    capital: 'Rabat',
    description:
      'Ochre medina walls, serene courtyard riads, fragrant spice souks, and Atlas Mountain horizons.',
    bestTimeToVisit: 'March to May & October to November',
    popularity: 86,
  },
  {
    id: '7',
    name: 'Torres del Paine',
    country: 'Chile',
    region: 'Americas',
    capital: 'Santiago',
    description:
      'Windswept Patagonian steppe, sapphire glaciers, and iconic granite towers at the southern edge of South America.',
    bestTimeToVisit: 'November to March',
    popularity: 88,
  },
  {
    id: '8',
    name: 'Queenstown',
    country: 'New Zealand',
    region: 'Oceania',
    capital: 'Wellington',
    description:
      'An alpine adventure hub nestled along Lake Wakatipu and surrounded by the dramatic Remarkables mountain range.',
    bestTimeToVisit: 'December to February & June to August',
    popularity: 87,
  },
  {
    id: '9',
    name: 'Reykjavik & South Coast',
    country: 'Iceland',
    region: 'Europe',
    capital: 'Reykjavik',
    description:
      'Volcanic black-sand beaches, roaring coastal waterfalls, drifting icebergs, and subarctic aurora skies.',
    bestTimeToVisit: 'June to August & September to March',
    popularity: 93,
  },
  {
    id: '10',
    name: 'Munnar & Alleppey',
    country: 'India',
    region: 'Asia',
    capital: 'New Delhi',
    description:
      'Mist-covered emerald tea estates in the Western Ghats paired with tranquil palm-lined backwater lagoons in Kerala.',
    bestTimeToVisit: 'October to March',
    popularity: 84,
  },
];

// Clone initial records so the in-memory store is mutable and independent
let destinations = initialDestinations.map((item) => ({ ...item }));
let nextId = destinations.length + 1;

export function getStore() {
  return destinations;
}

export function generateId() {
  const id = String(nextId);
  nextId += 1;
  return id;
}

export function addToStore(destination) {
  destinations.push(destination);
  return destination;
}

export function updateInStore(index, updatedDestination) {
  destinations[index] = updatedDestination;
  return destinations[index];
}

export function removeFromStore(index) {
  const [removed] = destinations.splice(index, 1);
  return removed;
}
