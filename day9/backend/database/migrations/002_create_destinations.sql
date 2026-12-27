-- Migration 002: Create destinations table
-- Run order: 2 of 5 (depends on: categories)

CREATE TABLE IF NOT EXISTS destinations (
  id SERIAL PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  country VARCHAR(100) NOT NULL,
  description TEXT,
  category_id INTEGER NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
  best_time_to_visit VARCHAR(120),
  population BIGINT CHECK (population IS NULL OR population >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT uq_destination_name_country UNIQUE (name, country)
);
