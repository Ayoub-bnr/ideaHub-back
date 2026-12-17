# IdeaHub Backend

The backend API for **IdeaHub**, a student platform where members can share ideas, vote on proposals, and participate in discussions. Administrators can review and moderate submitted ideas and comments.

## Tech Stack

- **Runtime:** Node.js
- **Backend:** Express 5
- **Database:** PostgreSQL
- **ORM:** Prisma 7
- **Authentication:** Better Auth (session-based authentication)
- **Validation:** Zod
- **Logging:** Pino
- **Security:** Helmet and CORS
- **Package Manager:** pnpm

## Features

### Authentication and Authorization

- User registration and login.
- Session-based authentication.
- Member and Admin roles.
- Protected routes and role-based access control.

### Ideas Management

- Submit new ideas.
- View approved ideas.
- View personal submissions.
- Update and delete your own ideas.
- Approve or reject pending ideas (Admin).
- Archive approved ideas (Admin).
- Feature and unfeature approved ideas (Admin).
- Search ideas by title or description.
- Filter ideas by category.
- Sort ideas by recent or popular.
- Display vote and comment counts.

### Voting

- Vote on approved ideas.
- Withdraw votes.
- Prevent duplicate votes.
- View vote counts.

### Comments

- Add comments to ideas.
- View comments.
- Edit your own comments.
- Delete your own comments.
- Administrators can delete any comment.

### User Profiles

- View your profile.
- Update your name, username, full name, and bio.

## Project Setup

### Prerequisites

Make sure you have installed:

- Node.js
- PostgreSQL
- pnpm

### 1. Clone the repository

```bash
git clone <repository-url>
cd idea-back
```

### 2. Install dependencies

```bash
pnpm install
```

### 3. Configure environment variables

Create a `.env` file from the example:

**Windows PowerShell:**

```powershell
Copy-Item .env.example .env
```

Configure the values in `.env`:

```env
PORT=3000
NODE_ENV=development
LOG_LEVEL=debug
BETTER_AUTH_URL="http://localhost:3000"
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/ideahub_db"
```

Replace `USER` and `PASSWORD` with your PostgreSQL credentials.

### 4. Set up the database

Create a PostgreSQL database named `ideahub_db`, or update the database name in your connection string.

Apply the existing database migrations:

```bash
pnpm exec prisma migrate deploy
```

Generate the Prisma Client:

```bash
pnpm exec prisma generate
```

### 5. Run the server

Start the development server:

```bash
pnpm dev
```

Or start the server normally:

```bash
pnpm start
```

The API will be available at:

```text
http://localhost:3000
```

Check whether the server is running:

```http
GET /api/health
```

## API Documentation

All API endpoints use the following base URL:

```text
http://localhost:3000/api
```

### Authentication

Authentication and session management are handled by Better Auth.

| Method | Endpoint              | Description             |
| ------ | --------------------- | ----------------------- |
| POST   | `/auth/sign-up/email` | Register a user         |
| POST   | `/auth/sign-in/email` | Sign in                 |
| POST   | `/auth/sign-out`      | Sign out                |
| GET    | `/auth/get-session`   | Get the current session |

### Ideas

| Method | Endpoint             | Access        | Description                  |
| ------ | -------------------- | ------------- | ---------------------------- |
| GET    | `/ideas`             | Public        | Get approved ideas           |
| GET    | `/ideas/:id`         | Public        | Get an approved idea         |
| GET    | `/ideas/mine`        | Authenticated | Get your ideas               |
| GET    | `/ideas/pending`     | Admin         | Get pending ideas            |
| POST   | `/ideas`             | Authenticated | Submit an idea               |
| PUT    | `/ideas/:id`         | Owner         | Update an idea               |
| DELETE | `/ideas/:id`         | Owner         | Delete an idea               |
| PATCH  | `/ideas/:id/approve` | Admin         | Approve an idea              |
| PATCH  | `/ideas/:id/reject`  | Admin         | Reject an idea               |
| PATCH  | `/ideas/:id/archive` | Admin         | Archive an idea              |
| PATCH  | `/ideas/:id/feature` | Admin         | Feature or unfeature an idea |

The ideas feed supports these query parameters:

- `search`: Search by title or description.
- `category`: Filter by category.
- `sort`: Sort by `recent` or `popular`.

Example:

```http
GET /api/ideas?search=campus&category=Technology&sort=popular
```

### Voting

| Method | Endpoint           | Access        | Description          |
| ------ | ------------------ | ------------- | -------------------- |
| POST   | `/ideas/:id/vote`  | Authenticated | Vote for an idea     |
| DELETE | `/ideas/:id/vote`  | Authenticated | Withdraw your vote   |
| GET    | `/ideas/:id/votes` | Public        | Get vote information |

### Comments

| Method | Endpoint                  | Access         | Description      |
| ------ | ------------------------- | -------------- | ---------------- |
| POST   | `/ideas/:ideaId/comments` | Authenticated  | Add a comment    |
| GET    | `/ideas/:ideaId/comments` | Public         | Get comments     |
| PUT    | `/comments/:id`           | Owner          | Update a comment |
| DELETE | `/comments/:id`           | Owner or Admin | Delete a comment |

### User Profiles

| Method | Endpoint    | Access        | Description         |
| ------ | ----------- | ------------- | ------------------- |
| GET    | `/users/me` | Authenticated | Get your profile    |
| PATCH  | `/users/me` | Authenticated | Update your profile |

## Authentication and Access Control

- Public endpoints can be accessed without authentication.
- Protected endpoints require a valid authentication session.
- Members can manage their own ideas and comments.
- Administrators have additional moderation permissions.
- Newly submitted ideas have the `Pending` status.
- Only approved ideas are visible in the public feed.
- Each user can vote only once per idea.

Authentication is managed by Better Auth using session cookies.

## Project Structure

```text
idea-back/
├── prisma/
│   └── migrations/
├── src/
│   ├── config/
│   │   ├── auth.js
│   │   ├── env.js
│   │   ├── logger.js
│   │   └── prisma.js
│   ├── generated/
│   ├── middlewares/
│   ├── modules/
│   │   ├── auth/
│   │   ├── comments/
│   │   ├── ideas/
│   │   ├── users/
│   │   └── votes/
│   ├── routes/
│   ├── utils/
│   ├── app.js
│   └── server.js
├── .env
├── .env.example
├── .gitignore
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── prisma7.config.ts
└── README.md
```

## Development

Run the development server:

```bash
pnpm dev
```

The server uses Node.js watch mode to restart automatically when source files change.

---

**IdeaHub Backend** — Built for the CSCC student community.
