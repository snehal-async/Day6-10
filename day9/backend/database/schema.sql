-- ============================================================================
-- Roamly Database Schema (roamly_db)
-- PostgreSQL schema overview referencing the ordered migration files.
--
-- For clean, incremental setup, execute the migration files in order:
--   1. migrations/001_create_categories.sql
--   2. migrations/002_create_destinations.sql
--   3. migrations/003_create_attractions.sql
--   4. migrations/004_create_reviews.sql
--   5. migrations/005_create_indexes.sql
--
-- To run via psql from day9/backend/database/:
--   \i schema.sql
--
-- Note: schema.sql includes those exact migration files so there are
-- NO duplicate table definitions to maintain in two places.
-- ============================================================================

\i migrations/001_create_categories.sql
\i migrations/002_create_destinations.sql
\i migrations/003_create_attractions.sql
\i migrations/004_create_reviews.sql
\i migrations/005_create_indexes.sql
