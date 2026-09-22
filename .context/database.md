# Database Schema & Data Flow

## 1. Relational Schema Structure
The primary database is managed in Supabase (PostgreSQL 15+).

```mermaid
erDiagram
    IMAGES ||--o{ IMAGE_TAGS : "has"
    TAGS ||--o{ IMAGE_TAGS : "belongs to"
    CATEGORIES ||--o{ IMAGES : "classifies"
    MODELS ||--o{ IMAGES : "features"
    USERS ||--o{ FAVORITES : "bookmarks"
    IMAGES ||--o{ FAVORITES : "bookmarked by"

    IMAGES {
        uuid id PK
        string title
        string cloudinary_public_id
        string secure_url
        int width
        int height
        string format
        uuid category_id FK
        uuid model_id FK
        int favorites_count
        boolean is_published
        timestamp created_at
    }

    TAGS {
        uuid id PK
        string name
        string slug UK
    }

    IMAGE_TAGS {
        uuid image_id PK,FK
        uuid tag_id PK,FK
    }

    CATEGORIES {
        uuid id PK
        string name
        string slug UK
        string description
    }

    MODELS {
        uuid id PK
        string name
        string slug UK
        int rank
        string avatar_url
    }

    FAVORITES {
        uuid user_id PK,FK
        uuid image_id PK,FK
        timestamp created_at
    }
```

---

## 2. Key Stored Procedures & Triggers

### `toggle_favorite(p_user_id, p_image_id)`
Atomically inserts or deletes a row in `public.favorites`.
Returns boolean indicating whether the image is now favorited.

### `sync_favorites_count()`
Trigger attached to `public.favorites`:
- Fires `AFTER INSERT OR DELETE FOR EACH ROW`.
- Automatically increments or decrements `images.favorites_count` via `SECURITY DEFINER` function to maintain consistent counts without race conditions.

---

## 3. Row Level Security (RLS) Policies

| Table | Operation | Allowed Role | Policy Predicate |
| :--- | :--- | :--- | :--- |
| `images` | `SELECT` | `anon`, `authenticated` | `is_published = true` |
| `images` | `ALL` | `service_role` | Bypassed (admin operations) |
| `favorites` | `SELECT` | `authenticated` | `auth.uid() = user_id` |
| `favorites` | `INSERT / DELETE` | `authenticated` | `auth.uid() = user_id` |
| `tags` | `SELECT` | `anon`, `authenticated` | `true` (public metadata) |
| `categories` | `SELECT` | `anon`, `authenticated` | `true` (public metadata) |
| `models` | `SELECT` | `anon`, `authenticated` | `true` (public metadata) |
