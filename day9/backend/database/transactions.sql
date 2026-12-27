-- ============================================================================
-- Roamly PostgreSQL Transactions (roamly_db)
--
-- ACID Properties in Simple English:
--   A - Atomicity   : All steps succeed together, or NONE are saved.
--   C - Consistency : Database rules (keys, CHECK, UNIQUE) are always valid.
--   I - Isolation   : Concurrent transactions do not corrupt each other.
--   D - Durability  : Once COMMIT finishes, data is safely saved on disk.
-- ============================================================================

-- ----------------------------------------------------------------------------
-- EXAMPLE 1: Successful Transaction (BEGIN -> INSERT destination -> INSERT
--            attractions -> COMMIT)
-- ----------------------------------------------------------------------------
BEGIN;

WITH new_dest AS (
  INSERT INTO destinations (
    name,
    country,
    description,
    category_id,
    best_time_to_visit,
    population
  )
  VALUES (
    'Queenstown',
    'New Zealand',
    'Alpine resort town framed by Lake Wakatipu and the Remarkables range.',
    (SELECT id FROM categories WHERE category_name = 'Adventure'),
    'December - February & June - August',
    16000
  )
  RETURNING id
)
INSERT INTO attractions (destination_id, name, description, entry_fee)
SELECT id, 'Lake Wakatipu Cruise', 'Scenic lake cruise beneath alpine peaks.', 35.00 FROM new_dest
UNION ALL
SELECT id, 'Skyline Gondola', 'Panoramic lookout high above Queenstown.', 42.00 FROM new_dest;

COMMIT;

-- Verify the destination and its attractions were saved together:
SELECT d.name, d.country, a.name AS attraction_name, a.entry_fee
FROM destinations d
INNER JOIN attractions a ON a.destination_id = d.id
WHERE d.name = 'Queenstown';

-- ----------------------------------------------------------------------------
-- EXAMPLE 2: Explicit ROLLBACK (demonstrates Atomicity)
-- Because ROLLBACK runs instead of COMMIT, neither the destination nor
-- its attraction is saved.
-- ----------------------------------------------------------------------------
BEGIN;

WITH temp_dest AS (
  INSERT INTO destinations (
    name,
    country,
    description,
    category_id,
    best_time_to_visit,
    population
  )
  VALUES (
    'Temporary Test City',
    'Testland',
    'This row should NEVER remain after ROLLBACK.',
    (SELECT id FROM categories WHERE category_name = 'Cities'),
    'Year-round',
    1000
  )
  RETURNING id
)
INSERT INTO attractions (destination_id, name, description, entry_fee)
SELECT id, 'Temp Lookout', 'Will be undone by ROLLBACK.', 0.00 FROM temp_dest;

-- Undo everything executed since BEGIN:
ROLLBACK;

-- Confirm 0 rows exist for 'Temporary Test City':
SELECT * FROM destinations WHERE name = 'Temporary Test City';
