# Day 13 — Laravel Fundamentals: Project Resource CRUD

A clean, responsive **Resource Management CRUD** application built with **Laravel 13**, **PHP 8.3**, **Eloquent ORM**, **Blade Templates**, and **PostgreSQL**.

---

## 1. Laravel Request Lifecycle & MVC Flow

```text
Browser Request (GET /projects or POST /projects)
   │
   ▼
public/index.php  ──►  Web Middleware (Sessions, Cookies, CSRF Check)
   │
   ▼
routes/web.php    ──►  Matches URL + HTTP method to ProjectController
   │
   ▼
ProjectController ──►  Validates input, calls Eloquent Model (Project)
   │
   ▼
Project (Model)   ──►  Reads/Writes `projects` table in PostgreSQL
   │
   ▼
Blade View        ──►  Renders HTML (index.blade.php / create / edit)
   │
   ▼
HTTP Response returned to Browser
```

---

## 2. Web Middleware & CSRF Protection

- **Web Middleware Group**: Automatically applied to every route in `routes/web.php`. It handles encrypted cookies, session state (used for `session('success')` flash messages and `old()` form inputs), and **CSRF protection**.
- **CSRF (`@csrf`)**: Every `POST` and `PUT` form includes `@csrf`, which embeds a secret session token. Laravel rejects any form submission missing a valid token (`419 Page Expired`), protecting users from Cross-Site Request Forgery attacks.

---

## 3. Routes Implemented

| Method | URI | Name | Controller Action |
| --- | --- | --- | --- |
| `GET` | `/projects` | `projects.index` | `ProjectController@index` |
| `GET` | `/projects/create` | `projects.create` | `ProjectController@create` |
| `POST` | `/projects` | `projects.store` | `ProjectController@store` |
| `GET` | `/projects/{project}/edit` | `projects.edit` | `ProjectController@edit` |
| `PUT` | `/projects/{project}` | `projects.update` | `ProjectController@update` |

> **Route Model Binding**: Using `Project $project` in `edit()` and `update()` automatically fetches the matching row from PostgreSQL—and returns **404 Not Found** if the ID does not exist.

---

## 4. PostgreSQL Configuration & Migrations

1. Copy `.env.example` to `.env` (if not already present) and set your PostgreSQL credentials:
   ```env
   DB_CONNECTION=pgsql
   DB_HOST=127.0.0.1
   DB_PORT=5432
   DB_DATABASE=roamly_db
   DB_USERNAME=postgres
   DB_PASSWORD=your_password
   ```
2. Run the migration (creates only the `projects` table without touching Day 9–12 tables):
   ```bash
   cd day13/laravel-app
   php artisan migrate
   ```

---

## 5. Useful Artisan Commands

```bash
php artisan serve                        # Start local server at http://127.0.0.1:8000
php artisan make:model Project -m        # Create Eloquent model + migration
php artisan make:controller ProjectController
php artisan migrate                      # Run pending migrations
php artisan migrate:status               # Check which migrations have run
php artisan route:list                   # View all registered routes
php artisan test                         # Run PHPUnit feature tests
```
