-- ============================================================================
-- Roamly Sample SQL Queries (roamly_db)
-- Demonstrates list, detail, summary, filtering, sorting, JOINs, and checks.
-- ============================================================================

-- ----------------------------------------------------------------------------
-- QUERY 1: List View (All destinations with their category names using JOIN)
-- ----------------------------------------------------------------------------
SELECT
  d.id,
  d.name,
  d.country,
  c.category_name,
  d.best_time_to_visit,
  d.population
FROM destinations d
INNER JOIN categories c
  ON d.category_id = c.id
ORDER BY d.name ASC;

-- ----------------------------------------------------------------------------
-- QUERY 2: Detail View (One destination by ID with category, attractions,
--          and average review rating)
-- Replace 1 with any destination ID you want to inspect.
-- ----------------------------------------------------------------------------
SELECT
  d.id,
  d.name,
  d.country,
  d.description,
  c.category_name,
  d.best_time_to_visit,
  d.population,
  ROUND(AVG(r.rating), 2) AS avg_rating,
  COUNT(DISTINCT r.id) AS review_count,
  COALESCE(
    ARRAY_AGG(DISTINCT a.name ORDER BY a.name) FILTER (WHERE a.id IS NOT NULL),
    ARRAY[]::VARCHAR[]
  ) AS attractions
FROM destinations d
INNER JOIN categories c
  ON d.category_id = c.id
LEFT JOIN attractions a
  ON a.destination_id = d.id
LEFT JOIN reviews r
  ON r.destination_id = d.id
WHERE d.id = 1
GROUP BY d.id, c.category_name;

-- Separate query to list full attraction details for destination ID = 1:
SELECT
  id,
  name,
  description,
  entry_fee
FROM attractions
WHERE destination_id = 1
ORDER BY entry_fee ASC, name ASC;

-- ----------------------------------------------------------------------------
-- QUERY 3: Summary View (Overall totals + destinations grouped by category)
-- ----------------------------------------------------------------------------
SELECT
  (SELECT COUNT(*) FROM destinations) AS total_destinations,
  (SELECT COUNT(*) FROM categories) AS total_categories,
  (SELECT COUNT(*) FROM attractions) AS total_attractions,
  (SELECT ROUND(AVG(rating), 2) FROM reviews) AS average_destination_rating;

SELECT
  c.category_name,
  COUNT(d.id) AS destination_count
FROM categories c
LEFT JOIN destinations d
  ON d.category_id = c.id
GROUP BY c.id, c.category_name
ORDER BY destination_count DESC, c.category_name ASC;

-- ----------------------------------------------------------------------------
-- QUERY 4: Filtering (by country, by category, and by minimum average rating)
-- ----------------------------------------------------------------------------
-- 4a. Filter by country
SELECT d.id, d.name, d.country, c.category_name
FROM destinations d
INNER JOIN categories c ON d.category_id = c.id
WHERE d.country = 'Italy'
ORDER BY d.name ASC;

-- 4b. Filter by category
SELECT d.id, d.name, d.country, c.category_name
FROM destinations d
INNER JOIN categories c ON d.category_id = c.id
WHERE c.category_name = 'Mountains'
ORDER BY d.name ASC;

-- 4c. Filter by minimum average rating (>= 4.5)
SELECT
  d.id,
  d.name,
  d.country,
  ROUND(AVG(r.rating), 2) AS avg_rating,
  COUNT(r.id) AS review_count
FROM destinations d
LEFT JOIN reviews r ON r.destination_id = d.id
GROUP BY d.id
HAVING AVG(r.rating) >= 4.5
ORDER BY avg_rating DESC, d.name ASC;

-- ----------------------------------------------------------------------------
-- QUERY 5: Sorting (by name, latest added date, and average rating)
-- ----------------------------------------------------------------------------
-- 5a. Alphabetical by name
SELECT id, name, country FROM destinations ORDER BY name ASC;

-- 5b. Latest added date first
SELECT id, name, country, created_at FROM destinations ORDER BY created_at DESC;

-- 5c. Highest average rating first (NULLS LAST puts unrated destinations at the end)
SELECT
  d.id,
  d.name,
  d.country,
  ROUND(AVG(r.rating), 2) AS avg_rating
FROM destinations d
LEFT JOIN reviews r ON r.destination_id = d.id
GROUP BY d.id
ORDER BY avg_rating DESC NULLS LAST, d.name ASC;

-- ----------------------------------------------------------------------------
-- JOIN OPERATIONS: INNER JOIN vs LEFT JOIN
-- ----------------------------------------------------------------------------
-- INNER JOIN returns ONLY destinations that have at least one matching review.
-- Destinations with 0 reviews are EXCLUDED from the result.
SELECT
  d.name AS destination_name,
  r.reviewer_name,
  r.rating
FROM destinations d
INNER JOIN reviews r
  ON r.destination_id = d.id
ORDER BY d.name ASC;

-- LEFT JOIN returns ALL destinations, even if they have NO reviews yet.
-- For destinations without reviews, reviewer_name and rating appear as NULL.
SELECT
  d.name AS destination_name,
  r.reviewer_name,
  r.rating
FROM destinations d
LEFT JOIN reviews r
  ON r.destination_id = d.id
ORDER BY d.name ASC;

-- ----------------------------------------------------------------------------
-- CONSTRAINT VERIFICATION TESTS (Uncomment ONE at a time to test errors)
-- ----------------------------------------------------------------------------
-- Test 1: Invalid foreign key (category_id 9999 does not exist) -> FAILS
-- INSERT INTO destinations (name, country, category_id) VALUES ('Fake Place', 'Nowhere', 9999);

-- Test 2: CHECK constraint violation (rating must be 1..5) -> FAILS
-- INSERT INTO reviews (destination_id, reviewer_name, rating, comment) VALUES (1, 'Test User', 9, 'Invalid rating!');

-- Test 3: NOT NULL violation (name cannot be NULL) -> FAILS
-- INSERT INTO destinations (name, country, category_id) VALUES (NULL, 'France', 1);

-- Test 4: UNIQUE constraint violation (duplicate category_name) -> FAILS
-- INSERT INTO categories (category_name) VALUES ('Beaches');
