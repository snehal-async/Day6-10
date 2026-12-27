# Roamly Database ER Diagram (`roamly_db`)

This Entity-Relationship diagram shows the four core tables in `roamly_db`, their columns, primary keys (`PK`), foreign keys (`FK`), unique constraints (`UK`), and one-to-many (`||--o{`) relationships.

```mermaid
erDiagram
    CATEGORIES ||--o{ DESTINATIONS : "classifies (1:N)"
    DESTINATIONS ||--o{ ATTRACTIONS : "includes (1:N)"
    DESTINATIONS ||--o{ REVIEWS : "receives (1:N)"

    CATEGORIES {
        SERIAL id PK
        VARCHAR category_name UK "NOT NULL"
        TEXT description
        TIMESTAMPTZ created_at "DEFAULT NOW()"
    }

    DESTINATIONS {
        SERIAL id PK
        VARCHAR name "NOT NULL"
        VARCHAR country "NOT NULL"
        TEXT description
        INTEGER category_id FK "REFERENCES categories(id) ON DELETE RESTRICT"
        VARCHAR best_time_to_visit
        BIGINT population "CHECK >= 0"
        TIMESTAMPTZ created_at "DEFAULT NOW()"
        TIMESTAMPTZ updated_at "DEFAULT NOW()"
    }

    ATTRACTIONS {
        SERIAL id PK
        INTEGER destination_id FK "REFERENCES destinations(id) ON DELETE CASCADE"
        VARCHAR name "NOT NULL"
        TEXT description
        NUMERIC entry_fee "DEFAULT 0.00, CHECK >= 0"
        TIMESTAMPTZ created_at "DEFAULT NOW()"
    }

    REVIEWS {
        SERIAL id PK
        INTEGER destination_id FK "REFERENCES destinations(id) ON DELETE CASCADE"
        VARCHAR reviewer_name "NOT NULL"
        INTEGER rating "NOT NULL, CHECK BETWEEN 1 AND 5"
        TEXT comment
        TIMESTAMPTZ created_at "DEFAULT NOW()"
    }
```

## Relationships Explained

- **`categories` → `destinations` (one-to-many)**  
  One category (e.g., *Mountains*) can contain many destinations (*The Dolomites*, *Lauterbrunnen Valley*), while each destination belongs to one category. Uses `ON DELETE RESTRICT` so a category cannot be deleted while destinations still reference it.
- **`destinations` → `attractions` (one-to-many)**  
  One destination can have many attractions. Uses `ON DELETE CASCADE` so deleting a destination automatically deletes its attractions.
- **`destinations` → `reviews` (one-to-many)**  
  One destination can receive many reviews. Uses `ON DELETE CASCADE` so deleting a destination automatically removes its reviews.
