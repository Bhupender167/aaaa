# BetaFlix

A final year B.Tech project built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**.

BetaFlix is a movie and TV discovery application that integrates with the **TMDB API** to provide trending content, genre filtering, search, detail pages, and an immersive player experience.

---

## ?? Project Overview

- Dynamic movie and TV show discovery
- Search across movies and TV shows using TMDB multi-search
- Genre-based browsing for movies
- Trending movies and trending TV shows
- Detailed content pages with trailers and overview metadata
- Responsive UI with smooth transitions and modern dark styling
- Clerk authentication integration for user sign in/sign up

---

## ?? Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Axios
- React Router DOM
- Clerk for user authentication
- TMDB API for movie/TV metadata
- Radix UI for dropdown menus
- Lucide icons

---

## ?? Key Project Structure

- `src/App.tsx` - App shell with splash screen and routes
- `src/main.tsx` - Application entry point with `ClerkProvider` and router
- `src/routes/AllRoute.tsx` - All application routes
- `src/services/api-client.tsx` - TMDB Axios client
- `src/context/genreContext.tsx` - Genre selection context
- `src/context/searchResultContext.tsx` - Search state context
- `src/Hooks` - Custom hooks for movies, TV shows, trending, search, and trailers
- `src/components` - Core UI components and pages

---

## ? Features

1. Search movies and TV shows in real time.
2. Browse top movies by genre.
3. View trending movies and popular TV series.
4. Navigate to detail pages for full metadata and trailer playback.
5. Responsive user interface for mobile and desktop.
6. User authentication with Clerk.

---

## ?? Setup Instructions

1. Install dependencies:

```bash
npm install
```

2. Create an environment file:

```bash
copy .env.example .env
```

3. Add your keys to `.env`:

```env
VITE_TMDB_API_KEY=your_tmdb_api_key
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
```

4. Start the development server:

```bash
npm run dev
```

5. Build for production:

```bash
npm run build
```

---

## ?? Environment Variables

- `VITE_TMDB_API_KEY` - TMDB API key for movie and TV data.
- `VITE_CLERK_PUBLISHABLE_KEY` - Clerk publishable key for authentication.

---

## ?? Why This Works for a B.Tech Project

- Real external API integration
- Strong component-based React architecture
- TypeScript-driven development
- Responsive design and UI transitions
- Authentication and route management
- Production-ready Vite build

---

## ?? Additional Documentation

See `PROJECT_CODE_DOCUMENTATION.md` for deeper code-level documentation and architecture details.

---

## ?? Future Enhancements

- Add a backend to store favorites and watch history
- Improve player integration with real streaming sources
- Add user profile and history tracking
- Implement offline caching and PWA support
