<p align="center">
  <img src="public/favicon.svg" width="72" height="72" alt="Frameline logo" />
</p>

<h1 align="center">Frameline</h1>

<p align="center">
  A dark, cinematic movie app: discover what's trending, keep your own movie collection and save favourites to a wishlist.
</p>

<p align="center">
  <a href="https://frameline.ulvii.dev"><strong>Live demo →</strong></a>
  <br />
  <sub>Use <strong>Try the demo account</strong> on the login page to sign in without registering.</sub>
</p>

---

## Features

- **Trending movies**: a weekly trending hero banner and carousel from [TMDB](https://www.themoviedb.org/), with details, cast, runtime, rating and a trailer link.
- **Your collection**: browse, search, add and edit movies stored in your own API.
- **Wishlist**: save movies with one click; it is kept in the browser.
- **Accounts**: sign up and sign in; after signing in you return to the page you came from.
- **Roles**: only admins can delete movies.
- **Open browsing**: anyone can browse movies. Signing in is required only to add or edit movies and to use the wishlist.
- **Responsive UI**: a mobile drawer menu, skeleton loaders, toasts and confirmation dialogs.

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | React 19, TypeScript, Vite |
| UI | Mantine 9 (core, hooks, carousel), CSS Modules, lucide-react icons |
| Data fetching | TanStack Query, Axios |
| Forms & validation | React Hook Form, Zod |
| Routing | React Router 7 |
| Notifications | Sonner |
| APIs | TMDB API, a json-server REST API for movies and users |

## Getting started

### Requirements

- Node.js **20.19+** or **22.12+**
- A free TMDB API key (optional, but needed for trending movies)

### Install and run

```bash
git clone https://github.com/ulvi05/Movies-App-from-ReactJS.git
cd Movies-App-from-ReactJS
npm install
cp .env.example .env   # then fill in the values
npm run dev
```

The app runs at http://localhost:5173.

### Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `VITE_TMDB_API_KEY` | No | A TMDB v3 API key **or** a v4 Read Access Token ([get one here](https://www.themoviedb.org/settings/api)). Without it, the TMDB sections are hidden and the rest of the app still works. |
| `VITE_API_URL` | No | Base URL of the movies/users API. Defaults to the hosted json-server instance. |
| `VITE_DEMO_EMAIL` | No | Email of a regular (non-admin) user that exists in the API. Together with `VITE_DEMO_PASSWORD`, it shows a **Try the demo account** button on the login page. |
| `VITE_DEMO_PASSWORD` | No | Password of the demo user. If either demo variable is empty, the button is hidden. |

> Vite inlines `VITE_*` variables into the client bundle, so the TMDB key is visible in the browser. Use a read-only key.

### Running the API locally

The seed data lives in `src/db/index.json`. To use a local API instead of the hosted one:

```bash
npx json-server src/db/index.json --port 3000
```

Then set `VITE_API_URL=http://localhost:3000` in `.env`.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the dev server |
| `npm run build` | Type-checks the code, then builds for production into `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run typecheck` | Runs the TypeScript compiler without emitting files |
| `npm run lint` | Runs ESLint |

## Project structure

```
src/
├── components/      # Header, Logo, MainLayout, PosterCard, MovieForm, ConfirmModal, ...
├── pages/           # Home, Movies, MoviesDetail, TmdbDetail, Add/EditMovies, Wishlist, Login, Register
├── services/
│   ├── api/         # Axios clients for the movies API and TMDB
│   ├── context/     # Auth and wishlist providers
│   └── queries.ts   # TanStack Query hooks (queries and mutations)
├── hooks/           # useRequireAuth
├── validation/      # Zod schemas for the movie and auth forms
├── routers/         # Route definitions (public and private)
├── db/index.json    # json-server seed data
├── theme.ts         # Mantine theme (dark, red accent)
└── types.ts         # Shared TypeScript types
```

## API

The app expects a json-server style REST API with two resources:

| Resource | Fields |
| --- | --- |
| `/movies` | `id`, `title`, `artist` (director), `year`, `genre`, `coverImg` |
| `/users` | `id`, `username`, `email`, `password`, `role` (`admin` or `client`) |

## Limitations

This is a learning project, and authentication is for demo use only:

- Passwords are stored in plain text in json-server.
- Credentials are checked in the browser, and there are no tokens or sessions.
- The API itself has no access control, so anyone can call it directly.

Do not use real passwords. A production version needs a real backend with hashed passwords and server-side authorization.

## Deployment

The app is set up for [Vercel](https://vercel.com/). `vercel.json` rewrites all routes to `index.html` so client-side routing works. Add `VITE_TMDB_API_KEY`, `VITE_DEMO_EMAIL`, `VITE_DEMO_PASSWORD` (and `VITE_API_URL` if you need it) under **Project → Settings → Environment Variables**.

## Credits

This product uses the TMDB API but is not endorsed or certified by TMDB.
