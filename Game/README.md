# Bored Board

## What This Is

Bored Board is a public message board where anyone can post a short message. When messages arrive, they float around the screen at random positions in random pastel colors — think sticky notes scattered across a wall. A fixed panel in the bottom-right corner lets you type a name and message and hit Submit (or Enter) to post.

---

## Tech Stack

- **Next.js** (App Router)
- **React**
- **TypeScript**
- **Tailwind CSS**
- **PostgreSQL** (via the `postgres` npm package)

---

## Setup

1. Clone or open this project.
2. Install dependencies:
   ```bash
   pnpm install
   # or: npm install
   ```
3. Create a `.env` file in the `Game/` directory with your database URL:
   ```
   POSTGRES_URL=<your-postgres-connection-string>
   ```
4. Make sure a `messages` table exists in your database:
   ```sql
   CREATE TABLE messages (
     id         SERIAL PRIMARY KEY,
     created_at TIMESTAMP,
     name       VARCHAR,
     text       VARCHAR
   );
   ```
5. Start the dev server:
   ```bash
   pnpm dev
   # or: npm run dev
   ```
   Then visit [http://localhost:3000](http://localhost:3000).

---

## Your Task

The app skeleton is ready, but two files are missing their key logic. Your job is to fill them in!

### `app/query/route.ts`

This file defines the API route that the frontend talks to. Two functions need SQL:

- **`getMessages()`** — Write a SQL `SELECT` that fetches the last 30 messages, newest first.
  - Hint: order by `created_at` descending and add a `LIMIT`.

- **`addMessage(name, text)`** — Write a SQL `INSERT` that saves a new message with `created_at`, `name`, and `text`.
  - Hint: the `sql` client is already set up — use tagged template literals:
    ```ts
    const data = await sql`SELECT ...`;
    ```

### `app/page.tsx`

This file is the main React page. Several pieces are missing:

- **`randomName`** — Generate a fun random name using `uniqueNamesGenerator` (already imported).
  Use `adjectives`, `colors`, and `animals` as dictionaries, `-` as the separator, and `lowerCase` as the style.

- **`useEffect`** — When the page first loads, fetch `GET /query` and store the result in the `messages` state.

- **`sendMessage`** — When the form is submitted, `POST` the `{ name, text }` object as JSON to `/query`. After the post succeeds, fetch `GET /query` again to refresh the message list.

- **Message render** — Loop over `messages` and render each one as an absolutely positioned `<div>`. Use `Math.random()` with `window.innerWidth` and `window.innerHeight` to pick a random `left`/`top` position, and pick a random pastel Tailwind color class (e.g. `bg-yellow-100`).

- **Form inputs** — Add two `<input>` elements inside the form:
  - One for `name`, styled with a purple background, wired to `setName`.
  - One for `text` (the message), styled with a blue background, wired to `setText`.

---

## Hints

- The `/query` route handles both `GET` (fetch messages) and `POST` (add a message) — you don't need to create any new routes.
- `fetch('/query')` returns a JSON array of objects with `name` and `text` fields.
- For absolute positioning, set `style={{ left: x, top: y }}` on the message `<div>`.
- `window.innerWidth` and `window.innerHeight` give you the browser window's dimensions.
- Don't forget to call `e.preventDefault()` in your submit handler so the page doesn't reload.

Good luck and have fun — it's your board, so make it yours!
