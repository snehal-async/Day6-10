-- Migration 003: Create attractions table
-- Run order: 3 of 5 (depends on: destinations)

CREATE TABLE IF NOT EXISTS attractions (
  id SERIAL PRIMARY KEY,
  destination_id INTEGER NOT NULL REFERENCES destinations(id) ON DELETE CASCADE,
  name VARCHAR(150) NOT NULL,
  description TEXT,
  entry_fee NUMERIC(10, 2) NOT NULL DEFAULT 0.00 CHECK (entry_fee >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
