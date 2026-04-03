# Finance Data Processing and Access Control Backend

This repository contains a full MERN implementation for the Zorvyn backend assignment. The assignment focuses on user and role management, financial records CRUD, dashboard summaries, backend access control, validation, and persistence. I implemented those requirements in the `server` and added a lightweight React dashboard in `client` to demonstrate the API end to end.

## Project Structure

```text
.
|-- client
|   |-- src
|   |   |-- api
|   |   |-- app
|   |   |-- components
|   |   |-- pages
|   |   `-- styles
|   |-- .env.example
|   `-- package.json
|-- docs
|-- server
|   |-- src
|   |   |-- config
|   |   |-- constants
|   |   |-- controllers
|   |   |-- db
|   |   |-- middlewares
|   |   |-- models
|   |   |-- routes
|   |   |-- seeds
|   |   |-- services
|   |   |-- utils
|   |   `-- validators
|   |-- tests
|   |-- .env.example
|   `-- package.json
|-- package.json
`-- README.md
```

## Backend Highlights

- JWT authentication with seeded demo accounts
- Role-based access control for `admin`, `analyst`, and `viewer`
- Financial record CRUD with filtering by type, category, dates, and notes
- Dashboard summary APIs for totals, category breakdown, monthly trend, and recent activity
- Input validation with `zod`
- Error handling with consistent JSON responses
- MongoDB persistence through Mongoose
- Seed script for demo users and financial records
- Basic login integration test with `vitest` and `supertest`

## Frontend Highlights

- React + Vite dashboard
- Login flow using the backend JWT API
- Summary cards and chart for trend data
- Financial records listing
- Admin-only create-record and user management experiences

## Setup

1. Install dependencies from the repository root:

```bash
npm install
```

2. Create environment files:

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

3. Make sure MongoDB is running locally, then seed the database:

```bash
npm run seed --workspace server
```

4. Start the backend and frontend together:

```bash
npm run dev
```

5. Open `http://localhost:5173`.

## Demo Credentials

- Admin: `admin@example.com` / `Admin@123`
- Analyst: `analyst@example.com` / `Analyst@123`
- Viewer: `viewer@example.com` / `Viewer@123`

## API Summary

- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/users`
- `POST /api/users`
- `PATCH /api/users/:userId`
- `GET /api/records`
- `POST /api/records`
- `PATCH /api/records/:recordId`
- `DELETE /api/records/:recordId`
- `GET /api/dashboard/summary`
- `GET /api/dashboard/filters`

## Technical Decisions and Trade-offs

- I used a simple layered Express structure with controllers, validators, services, and models to keep the application easy to reason about without overengineering.
- The frontend is intentionally functional rather than visually elaborate because the assignment is backend-centric, but it still proves the APIs and role behavior end to end.
- Soft delete is implemented for financial records using `isDeleted`, which keeps summary logic predictable while still preserving history.
- Analysts and viewers can read summaries and records, while writes are limited to admins to keep authorization unambiguous.

## Assumptions

- The finance dashboard is organization-wide rather than per-tenant, so records are globally visible to authorized users.
- A single JWT-based auth flow is sufficient for the assessment.
- File attachments were not required by the assignment payload, so the submission focuses on structured form data and dashboard behavior.

## Optional Improvements

- Swagger or OpenAPI documentation
- Refresh token support
- Record edit modal on the frontend
- Audit logging for user and record changes
- More extensive test coverage for summaries and RBAC
