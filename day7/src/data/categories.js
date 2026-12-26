export const categories = [
  {
    id: 'mountains',
    slug: 'mountains',
    name: 'Mountains',
    tagline: 'High passes, alpine lakes, and quiet ridgelines.',
    description:
      'From glacier-carved valleys in the Alps to misty ridges in the Andes, mountain regions reward travelers who prefer altitude, crisp air, and unhurried mornings.',
    image:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85',
    highlights: ['Scenic rail journeys', 'High-altitude day hikes', 'Historic alpine refuges'],
    bestSeason: 'May – September',
  },
  {
    id: 'beaches',
    slug: 'beaches',
    name: 'Beaches',
    tagline: 'Hidden coves, limestone cliffs, and slow coastal towns.',
    description:
      'Coastal escapes built around salt air, local seafood markets, and golden-hour swims—far beyond crowded resort strips.',
    image:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85',
    highlights: ['Cliffside coastal trails', 'Sheltered swimming coves', 'Sunrise harbors'],
    bestSeason: 'April – October',
  },
  {
    id: 'historical',
    slug: 'historical',
    name: 'Historical Places',
    tagline: 'Centuries of craft, stone architecture, and living heritage.',
    description:
      'Walk through lantern-lit old quarters, ancient citadels, and timeless sanctuaries where everyday life still unfolds beside millennia of history.',
    image:
      'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1200&q=85',
    highlights: ['Ancient stone quarters', 'Local artisan workshops', 'UNESCO landmarks'],
    bestSeason: 'March – May & Sep – Nov',
  },
  {
    id: 'adventure',
    slug: 'adventure',
    name: 'Adventure',
    tagline: 'Wild terrain, desert skies, and journeys off the main route.',
    description:
      'For travelers drawn to raw landscapes—black-sand coasts, sweeping desert canyons, and remote fjords shaped by wind, ice, and fire.',
    image:
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=85',
    highlights: ['Multi-day treks', 'Stargazing expeditions', 'Backcountry scenic drives'],
    bestSeason: 'Year-round (region dependent)',
  },
  {
    id: 'nature',
    slug: 'nature',
    name: 'Nature',
    tagline: 'Ancient forests, mirror lakes, and tranquil wildlife reserves.',
    description:
      'Slow down among mossy cedar groves, emerald lagoons, and geothermal valleys where the landscape itself sets the rhythm of each day.',
    image:
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=85',
    highlights: ['Old-growth forest walks', 'Wildlife sanctuaries', 'Geothermal springs'],
    bestSeason: 'April – October',
  },
  {
    id: 'cities',
    slug: 'cities',
    name: 'Cities',
    tagline: 'Layered neighborhoods, independent cafés, and design heritage.',
    description:
      'Explore cities with unmistakable character—places made for wandering on foot between bookshops, morning markets, and architectural landmarks.',
    image:
      'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=85',
    highlights: ['Walkable historic districts', 'Independent cafés & dining', 'Contemporary museums'],
    bestSeason: 'Spring & Autumn',
  },
];

export function getCategoryBySlug(slug) {
  return categories.find((category) => category.slug === slug);
}
