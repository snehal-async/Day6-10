# Day 10 Database Notes

Day 10 **reuses** the PostgreSQL schema, migrations, and seed data created in **Day 9**:

- `day9/backend/database/migrations/001_create_categories.sql`
- `day9/backend/database/migrations/002_create_destinations.sql`
- `day9/backend/database/migrations/003_create_attractions.sql`
- `day9/backend/database/migrations/004_create_reviews.sql`
- `day9/backend/database/migrations/005_create_indexes.sql`
- `day9/backend/database/seed.sql`

No duplicate tables or new migrations are needed for Day 10 because `destinations` and `categories` already contain all required columns (`id`, `name`, `country`, `description`, `category_id`, `best_time_to_visit`, `population`, `created_at`, `updated_at`) and constraints (`PRIMARY KEY`, `FOREIGN KEY`, `UNIQUE (name, country)`, `CHECK (population >= 0)`).
