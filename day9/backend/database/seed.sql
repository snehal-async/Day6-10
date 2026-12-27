-- ============================================================================
-- Roamly Seed Data (roamly_db)
-- Run AFTER all 5 migration files (001 through 005).
-- Safe to run on a freshly migrated database.
-- ============================================================================

-- 1. Seed Categories (6 records)
INSERT INTO categories (category_name, description) VALUES
  ('Beaches', 'Hidden coves, limestone cliffs, and slow coastal towns.'),
  ('Mountains', 'High passes, alpine lakes, and quiet ridgelines.'),
  ('Historical Places', 'Centuries of craft, stone architecture, and living heritage.'),
  ('Adventure', 'Wild terrain, desert skies, and journeys off the main route.'),
  ('Nature', 'Ancient forests, mirror lakes, and tranquil wildlife reserves.'),
  ('Cities', 'Layered neighborhoods, independent cafes, and design heritage.')
ON CONFLICT (category_name) DO NOTHING;

-- 2. Seed Destinations (12 records)
INSERT INTO destinations (name, country, description, category_id, best_time_to_visit, population)
VALUES
  (
    'Kyoto',
    'Japan',
    'Japan''s cultural heart blends wooden machiya lanes, moss gardens, and quiet temple bells.',
    (SELECT id FROM categories WHERE category_name = 'Historical Places'),
    'March - May & October - November',
    1465000
  ),
  (
    'The Dolomites',
    'Italy',
    'Jagged rose-tinted limestone peaks, emerald alpine meadows, and welcoming mountain rifugios.',
    (SELECT id FROM categories WHERE category_name = 'Mountains'),
    'June - September',
    115000
  ),
  (
    'Amalfi Coast',
    'Italy',
    'Pastel cliffside villages, terraced lemon groves, and scenic Mediterranean ferry routes.',
    (SELECT id FROM categories WHERE category_name = 'Beaches'),
    'May - June & September - October',
    40000
  ),
  (
    'South Coast & Vik',
    'Iceland',
    'Black basalt beaches, thundering waterfalls, mossy lava fields, and drifting glacial icebergs.',
    (SELECT id FROM categories WHERE category_name = 'Adventure'),
    'June - August & September - March',
    750
  ),
  (
    'Lisbon',
    'Portugal',
    'Sun-drenched Atlantic capital built across seven hills with tiled facades and vintage trams.',
    (SELECT id FROM categories WHERE category_name = 'Cities'),
    'April - June & September - October',
    545000
  ),
  (
    'Banff National Park',
    'Canada',
    'Glacial turquoise lakes framed by towering Canadian Rockies and evergreen wildlife corridors.',
    (SELECT id FROM categories WHERE category_name = 'Nature'),
    'June - September',
    8300
  ),
  (
    'Marrakech',
    'Morocco',
    'Ochre medina walls, serene tiled riads, spice souks, and views toward the High Atlas Mountains.',
    (SELECT id FROM categories WHERE category_name = 'Historical Places'),
    'March - May & October - November',
    928000
  ),
  (
    'Torres del Paine',
    'Chile',
    'Untamed Patagonian wilderness with granite spires, sweeping steppe grasslands, and glaciers.',
    (SELECT id FROM categories WHERE category_name = 'Adventure'),
    'November - March',
    1500
  ),
  (
    'El Nido, Palawan',
    'Philippines',
    'Emerald lagoons tucked inside towering limestone cliffs with calm island-hopping routes.',
    (SELECT id FROM categories WHERE category_name = 'Beaches'),
    'December - May',
    50000
  ),
  (
    'Lauterbrunnen Valley',
    'Switzerland',
    'Glacial valley lined with timber chalets, seventy-two waterfalls, and alpine rail routes.',
    (SELECT id FROM categories WHERE category_name = 'Mountains'),
    'May - October',
    2300
  ),
  (
    'Copenhagen',
    'Denmark',
    'Canal-side cycling, minimalist Nordic design, waterfront bakeries, and clean harbor baths.',
    (SELECT id FROM categories WHERE category_name = 'Cities'),
    'May - September',
    653000
  ),
  (
    'Munnar & Alleppey',
    'India',
    'Mist-draped tea estates in the Western Ghats paired with palm-lined coastal backwaters.',
    (SELECT id FROM categories WHERE category_name = 'Nature'),
    'October - March',
    210000
  )
ON CONFLICT (name, country) DO NOTHING;

-- 3. Seed Attractions (24 records across destinations)
INSERT INTO attractions (destination_id, name, description, entry_fee)
VALUES
  ((SELECT id FROM destinations WHERE name = 'Kyoto' AND country = 'Japan'), 'Fushimi Inari Taisha', 'Thousands of vermilion torii gates winding up Mount Inari.', 0.00),
  ((SELECT id FROM destinations WHERE name = 'Kyoto' AND country = 'Japan'), 'Arashiyama Bamboo Grove', 'Towering bamboo forest paths and nearby Tenryu-ji garden.', 5.00),
  ((SELECT id FROM destinations WHERE name = 'Kyoto' AND country = 'Japan'), 'Nishiki Market', 'Historic covered street market featuring Kyoto specialties.', 0.00),
  ((SELECT id FROM destinations WHERE name = 'The Dolomites' AND country = 'Italy'), 'Seceda Ridgeline', 'Dramatic sweeping mountain ridge reached by cable car.', 42.00),
  ((SELECT id FROM destinations WHERE name = 'The Dolomites' AND country = 'Italy'), 'Lago di Braies', 'Emerald alpine lake reflecting pale limestone walls.', 0.00),
  ((SELECT id FROM destinations WHERE name = 'The Dolomites' AND country = 'Italy'), 'Tre Cime di Lavaredo', 'Iconic three-peak hiking loop with panoramic views.', 30.00),
  ((SELECT id FROM destinations WHERE name = 'Amalfi Coast' AND country = 'Italy'), 'Path of the Gods', 'Cliffside walking trail overlooking the Tyrrhenian Sea.', 0.00),
  ((SELECT id FROM destinations WHERE name = 'Amalfi Coast' AND country = 'Italy'), 'Villa Cimbrone Gardens', 'Hilltop gardens in Ravello with the Terrace of Infinity.', 10.00),
  ((SELECT id FROM destinations WHERE name = 'South Coast & Vik' AND country = 'Iceland'), 'Reynisfjara Beach', 'Black volcanic sand beach framed by basalt sea stacks.', 0.00),
  ((SELECT id FROM destinations WHERE name = 'South Coast & Vik' AND country = 'Iceland'), 'Jokulsarlon Glacier Lagoon', 'Calm coastal lagoon filled with drifting blue icebergs.', 0.00),
  ((SELECT id FROM destinations WHERE name = 'Lisbon' AND country = 'Portugal'), 'Alfama District', 'Winding medieval alleys, tiled facades, and river viewpoints.', 0.00),
  ((SELECT id FROM destinations WHERE name = 'Lisbon' AND country = 'Portugal'), 'Belem Tower', '16th-century limestone fortress guarding the Tagus River.', 8.00),
  ((SELECT id FROM destinations WHERE name = 'Banff National Park' AND country = 'Canada'), 'Moraine Lake', 'Glacier-fed turquoise lake nestled in the Valley of the Ten Peaks.', 0.00),
  ((SELECT id FROM destinations WHERE name = 'Banff National Park' AND country = 'Canada'), 'Johnston Canyon', 'Walkways clinging to limestone walls past two waterfalls.', 0.00),
  ((SELECT id FROM destinations WHERE name = 'Marrakech' AND country = 'Morocco'), 'Ben Youssef Madrasa', 'Masterpiece of cedar carving and intricate zellij tilework.', 5.00),
  ((SELECT id FROM destinations WHERE name = 'Marrakech' AND country = 'Morocco'), 'Jardin Majorelle', 'Cobalt-blue villa gardens filled with desert botanicals.', 16.00),
  ((SELECT id FROM destinations WHERE name = 'Torres del Paine' AND country = 'Chile'), 'Mirador Las Torres', 'Steep alpine day trek ending beneath three granite towers.', 35.00),
  ((SELECT id FROM destinations WHERE name = 'Torres del Paine' AND country = 'Chile'), 'Grey Glacier', 'Vast ice field feeding iceberg-dotted Lake Grey.', 0.00),
  ((SELECT id FROM destinations WHERE name = 'El Nido, Palawan' AND country = 'Philippines'), 'Big Lagoon', 'Crystal-clear lagoon ideal for morning kayaking.', 4.00),
  ((SELECT id FROM destinations WHERE name = 'El Nido, Palawan' AND country = 'Philippines'), 'Nacpan Beach', 'Four-kilometer stretch of golden sand and gentle surf.', 0.00),
  ((SELECT id FROM destinations WHERE name = 'Lauterbrunnen Valley' AND country = 'Switzerland'), 'Staubbach Falls', 'Free-falling cliffside waterfall plunging 297 meters.', 0.00),
  ((SELECT id FROM destinations WHERE name = 'Lauterbrunnen Valley' AND country = 'Switzerland'), 'Trummelbach Falls', 'Subterranean glacial waterfalls carved inside the mountain.', 15.00),
  ((SELECT id FROM destinations WHERE name = 'Copenhagen' AND country = 'Denmark'), 'Louisiana Museum of Modern Art', 'Seaside contemporary art museum with sculpture gardens.', 22.00),
  ((SELECT id FROM destinations WHERE name = 'Munnar & Alleppey' AND country = 'India'), 'Alleppey Backwaters', 'Quiet sunrise canoe journey through palm-fringed canals.', 18.00);

-- 4. Seed Reviews (18 realistic records with ratings 1-5)
INSERT INTO reviews (destination_id, reviewer_name, rating, comment)
VALUES
  ((SELECT id FROM destinations WHERE name = 'Kyoto' AND country = 'Japan'), 'Maya Lin', 5, 'Arriving at Fushimi Inari before 7 AM made the entire trip unforgettable.'),
  ((SELECT id FROM destinations WHERE name = 'Kyoto' AND country = 'Japan'), 'Rohan Kulkarni', 5, 'Every side street along the Kamo River feels calm and thoughtfully preserved.'),
  ((SELECT id FROM destinations WHERE name = 'The Dolomites' AND country = 'Italy'), 'Daniel Weber', 5, 'Sunset light on the limestone peaks is unlike anything else in Europe.'),
  ((SELECT id FROM destinations WHERE name = 'The Dolomites' AND country = 'Italy'), 'Claire Martin', 4, 'Breathtaking hikes; start early to beat afternoon cloud cover.'),
  ((SELECT id FROM destinations WHERE name = 'Amalfi Coast' AND country = 'Italy'), 'Elena Conti', 5, 'Taking coastal ferries instead of driving made the whole coast effortless.'),
  ((SELECT id FROM destinations WHERE name = 'Amalfi Coast' AND country = 'Italy'), 'Samir Patel', 4, 'Stunning views in September when the summer crowds calm down.'),
  ((SELECT id FROM destinations WHERE name = 'South Coast & Vik' AND country = 'Iceland'), 'Hannah Berg', 5, 'Wild landscapes every ten minutes along the highway.'),
  ((SELECT id FROM destinations WHERE name = 'Lisbon' AND country = 'Portugal'), 'Tomasz Kowalski', 5, 'Warm light, tiled corners, and wonderful neighborhood bakeries.'),
  ((SELECT id FROM destinations WHERE name = 'Lisbon' AND country = 'Portugal'), 'Ananya Deshmukh', 4, 'Bring comfortable shoes for the steep cobbled hills.'),
  ((SELECT id FROM destinations WHERE name = 'Banff National Park' AND country = 'Canada'), 'Lucas Meyer', 5, 'Moraine Lake at sunrise felt completely surreal.'),
  ((SELECT id FROM destinations WHERE name = 'Marrakech' AND country = 'Morocco'), 'Nadia Benali', 4, 'Staying inside a quiet riad makes exploring the lively medina wonderful.'),
  ((SELECT id FROM destinations WHERE name = 'Torres del Paine' AND country = 'Chile'), 'Diego Silva', 5, 'Fierce southern wind, dramatic peaks, and pure wilderness.'),
  ((SELECT id FROM destinations WHERE name = 'El Nido, Palawan' AND country = 'Philippines'), 'Chloe Tan', 5, 'Kayaking into Big Lagoon early in the morning was peaceful and clear.'),
  ((SELECT id FROM destinations WHERE name = 'Lauterbrunnen Valley' AND country = 'Switzerland'), 'Noah Fischer', 5, 'Waterfalls around every turn and super easy train connections.'),
  ((SELECT id FROM destinations WHERE name = 'Copenhagen' AND country = 'Denmark'), 'Freja Lind', 4, 'Loved cycling between bakeries and swimming right in the harbor.'),
  ((SELECT id FROM destinations WHERE name = 'Munnar & Alleppey' AND country = 'India'), 'Priya Nair', 5, 'A slow morning canoe in Alleppey followed by misty tea hills in Munnar.'),
  ((SELECT id FROM destinations WHERE name = 'Munnar & Alleppey' AND country = 'India'), 'Arjun Mehta', 4, 'Cool evenings and warm cardamom tea make Munnar very relaxing.'),
  ((SELECT id FROM destinations WHERE name = 'Kyoto' AND country = 'Japan'), 'Sofia Gomez', 4, 'Crowded midday at popular spots, but peaceful in northern temple gardens.');
