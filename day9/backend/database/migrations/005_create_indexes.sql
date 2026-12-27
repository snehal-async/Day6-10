-- Migration 005: Create performance indexes
-- Run order: 5 of 5 (depends on: destinations, attractions, reviews)

-- Speeds up JOINs and filtering destinations by category
CREATE INDEX IF NOT EXISTS idx_destinations_category_id
  ON destinations(category_id);

-- Speeds up WHERE country = ... and country-based searches
CREATE INDEX IF NOT EXISTS idx_destinations_country
  ON destinations(country);

-- Speeds up fetching attractions for a destination detail view
CREATE INDEX IF NOT EXISTS idx_attractions_destination_id
  ON attractions(destination_id);

-- Speeds up joining reviews and calculating AVG(rating) per destination
CREATE INDEX IF NOT EXISTS idx_reviews_destination_id
  ON reviews(destination_id);
