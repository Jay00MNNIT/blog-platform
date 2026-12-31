# Blog Platform

A full-stack blog application built with React, Node.js, Express and MongoDB.

**Live demo:** https://blog-platform-six-bice.vercel.app

The free backend may take about a minute to wake up on the first visit.

## Features

- Signup and login with JWT and hashed passwords
- Create, edit and delete posts, with publish or draft status
- Ownership check: only the author or an admin can change a post
- Comments on published posts
- Pagination (10 posts per page)
- Light and dark mode, following the system setting
- "My posts" page for drafts and published posts
- Search by title or tag
- Login rate limiting (5 failed attempts per 15 minutes)
- API test for post ownership

## Tech stack

- **Frontend:** React, Vite, React Router
- **Backend:** Node.js, Express, Mongoose
- **Database:** MongoDB

## Run locally

You need Node.js and a running MongoDB server.

### Backend

```bash
cd server 
npm install
cp .env.example .env

```
### Tests

Start the server with a local database, then run `npm test` in a second terminal.

Add a long random secret to `.env`:

```
JWT_SECRET=your_long_random_secret
```

Then start the server:

```bash
npm run dev
```

## Frontend

In a second terminal:

```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173.

## Main API routes

| Method | Route | Login needed |
|---|---|---|
| POST | `/api/auth/signup`, `/api/posts/:slug` | No |
|GET | `/api/posts` | Yes |
| POST | `/api/posts` | Yes |
| PUT, DELETE | `/api/posts/:id` | Yes |
| GET | `/api/comments/post/:postId` | No |
| POST | `/api/comments/post/:postId` | yes |
| DELETE | `/api/comments/:id` | Yes |

## Planned improvements

- Image upload
- httpOnly cookies for the login token
- More API tests
