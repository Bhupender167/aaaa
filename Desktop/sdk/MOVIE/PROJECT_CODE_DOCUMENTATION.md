# 🎬 MOVIE PROJECT - Complete Code Documentation

## 📋 Project Overview

A modern **React + TypeScript + Vite** movie discovery application with streaming capabilities, featuring trending content, genre filtering, and a responsive UI built with Tailwind CSS.

---

## 📦 Dependencies & Configuration

### **package.json**
```json
{
  "name": "package.json",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  },
  "dependencies": {
    "@radix-ui/react-dropdown-menu": "^2.1.16",
    "@radix-ui/react-slot": "^1.2.4",
    "@tailwindcss/vite": "^4.1.18",
    "axios": "^1.13.2",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "lucide-react": "^0.562.0",
    "react": "^19.2.0",
    "react-dom": "^19.2.0",
    "react-icon": "^1.0.0",
    "react-icons": "^5.5.0",
    "react-router-dom": "^7.12.0",
    "tailwind-merge": "^3.4.0",
    "tailwindcss": "^4.1.18"
  },
  "devDependencies": {
    "@eslint/js": "^9.39.1",
    "@types/node": "^24.10.7",
    "@types/react": "^19.2.5",
    "@types/react-dom": "^19.2.3",
    "@vitejs/plugin-react": "^5.1.1",
    "eslint": "^9.39.1",
    "eslint-plugin-react-hooks": "^7.0.1",
    "eslint-plugin-react-refresh": "^0.4.24",
    "globals": "^16.5.0",
    "tw-animate-css": "^1.4.0",
    "typescript": "~5.9.3",
    "typescript-eslint": "^8.46.4",
    "vite": "^7.2.4"
  }
}
```

### **vite.config.ts**
```typescript
import path from "path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
```

### **tsconfig.json**
```json
{
  "files": [],
  "references": [
    { "path": "./tsconfig.app.json" },
    { "path": "./tsconfig.node.json" }
  ],
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

---

## 🔧 Core Configuration Files

### **services/api-client.tsx**
```typescript
import axios from "axios";

export default axios.create({
    baseURL:'https://api.themoviedb.org/3/',
    params:{
        api_key:import.meta.env.VITE_API_URL,
    }
})
```

### **lib/utils.ts**
```typescript
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

---

## 📱 Context Management

### **context/genreContext.tsx**
```typescript
import { createContext, useState } from "react";

type GenreContextType = {
  genre: number | null;
  setGenre: (data: number) => void;
};

export const GenreContext = createContext<GenreContextType>({
  genre: null,
  setGenre: () => {},
});

export const GenresProvider = ({ children }: { children: React.ReactNode }) => {
  const [genre, setGenre] = useState<number | null>(null);

  return (
    <GenreContext.Provider value={{ genre, setGenre }}>
      {children}
    </GenreContext.Provider>
  );
};
```

### **context/searchResultContext.tsx**
```typescript
import { createContext, useState } from "react";

export const SearchResultContext = createContext({})

export const SearchProvider = ({children}: {children: React.ReactNode}) => {
    const [searchText,setSearchText] = useState("");
    const [searchData,setSearchData] = useState()

    const value = {searchText,searchData,setSearchText,setSearchData};

    return (
        <SearchResultContext.Provider value={value}>
            {children}
        </SearchResultContext.Provider>
    )
}
```

---

## 🪝 Custom Hooks

### **Hooks/UseMovie.tsx**
```typescript
import { useEffect, useState } from "react";
import apiClient from "../services/api-client";

export interface MovieResults {
    adult:boolean,
    original_language:string,
    original_title:string,
    title:string,
    backdrop_path:string,
    poster_path:string,
    overview:string,
    name?:string,
}

const useMovieList = (genre?: number|null)=> {

    const [movieList,setMovieList] = useState<MovieResults[]>()

    const fetchMovieList = async () => {
        try{
           const res = await apiClient.get('/discover/movie',{
             params:{
                with_genres: genre,
            }
           })

           setMovieList(res.data.results)
           console.log(res.data.results)
        }
        catch(error){

        }
    }
    useEffect(()=>{
        fetchMovieList()
    },[genre])

    return{
        movieList
    }

}

export default useMovieList;
```

### **Hooks/UseMovieDetails.tsx**
```typescript
import { useEffect, useState } from "react";
import apiClient from "../services/api-client";

const useMovieDetails = (id?: string) => {
  const [info, setInfo] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const fetchMovie = async () => {
      try {
        const res = await apiClient.get(`/movie/${id}`);
        setInfo(res.data);
      } catch (err) {
        console.error("Movie fetch error", err);
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [id]);

  return { info, loading };
};

export default useMovieDetails;
```

---

## 🛣️ Routing

### **routes/AllRoute.tsx**
```typescript
import { Routes,Route } from "react-router-dom"
import MovieList from "../components/MovieList"
import TvShowsList from "../components/ui/TvShowsList"
import NewAndPop from "../components/ui/NewAndPop"
import SearchList from "../components/ui/SearchList"
import Trending from "../components/Trending/Trending"
import Player from "../components/ui/Player"
import PlayerTv from "../components/ui/PlayerTv"
import InfoPanel from "../components/extras/InfoPanel"
import MovieInfoPanel from "../components/extras/MovieInfoPanel"
import Login from "../components/ui/login"

const AllRoute = () => {
  return(
    <Routes>
        <Route path="/" element={<Trending/>} />
        <Route path="/credentials" element={<Login/>}  />
        <Route path="/movies" element={<MovieList/>} />
        <Route path="/tvshows" element={<TvShowsList/>} />
        <Route path="/latest" element={<NewAndPop/>} />
         <Route path="/search/:searchName/" element={<SearchList/>} />
         <Route path="/player/:playerId" element={<Player/>}  />
         <Route path="/playerTv/:playerId" element={<PlayerTv/>}  />
          <Route path="/infoPanel/:infoId" element={<InfoPanel/>}  />
          <Route path="/infoPanelMovie/:infoId" element={<MovieInfoPanel/>}  />
    </Routes>
  )
}

export default AllRoute
```

---

## 🎨 Main Application Component

### **App.tsx**
```typescript
import React, { useEffect, useState } from "react";
import Navbar from "./components/ui/Navbar";
import AllRoute from "./routes/AllRoute";
import SplashScreen from "./components/extras/SplashScreen";

const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (showSplash) {
    return <SplashScreen />;
  }

  return (
    <div>
      <Navbar />
      <AllRoute />
    </div>
  );
};

export default App;
```

### **main.tsx**
```typescript
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter } from 'react-router-dom'
import { GenresProvider } from './context/genreContext.tsx'
import { SearchProvider } from './context/searchResultContext.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
    <SearchProvider>
    <GenresProvider>
    <App />
    </GenresProvider>
    </SearchProvider>
    </BrowserRouter>
  </StrictMode>,
)
```

---

## 🎬 Components

### **components/MovieList.tsx**
```typescript
import React, { useContext } from "react";
import useMovieList from "../Hooks/UseMovie";
import MovieCard from "./ui/MovieCard";
import { GenreContext } from "../context/genreContext";

const MovieList = () => {
  const { genre } = useContext(GenreContext);
  const { movieList } = useMovieList(genre);

  return (
    <section className="relative px-5 md:px-10 py-10">

      {/* 🎬 Section Header */}
      <div className="flex items-center justify-between mb-8 px-2">
        <div>
          <h1 className="text-2xl md:text-3xl font-semibold text-white tracking-wide">
            Movies
          </h1>
          <p className="text-sm text-gray-400 mt-1">
            Browse movies by genre
          </p>
        </div>

        {/* Optional accent line */}
        <div className="hidden md:block h-[2px] w-24 bg-gradient-to-r from-red-600 to-transparent" />
      </div>

      {/* 🎞 Movie Grid */}
      <div
        className="
          grid
          grid-cols-2
          sm:grid-cols-3
          md:grid-cols-4
          lg:grid-cols-5
          gap-x-4
          gap-y-8
          place-items-center
        "
      >
        {movieList?.map((movie) => (
          <div
            key={movie.id}
            className="transform transition duration-300 hover:scale-[1.04]"
          >
            <MovieCard movieResults={movie} />
          </div>
        ))}
      </div>

      {/* ⏳ Empty / Loading State */}
      {!movieList?.length && (
        <div className="flex items-center justify-center py-20 text-gray-500 text-sm">
             <div className="w-10 h-10 border-2 border-gray-600 border-t-white rounded-full animate-spin" />
        </div>
      )}
    </section>
  );
};

export default MovieList;
```

### **components/Trending/Trending.tsx**
```typescript
import React from "react";
import TrendingMovie from "./TrendingMovie";
import TrendingTv from "./TrendingTv";

const Trending = () => {
  return (
    <div className="space-y-14">
      <TrendingMovie />
      <TrendingTv />
    </div>
  );
};

export default Trending;
```

### **components/ui/MovieCard.tsx**
```typescript
import React from "react";
import { Card, CardContent } from "./card";
import type { MovieResults } from "../../Hooks/UseMovie";

import { useNavigate } from "react-router-dom";

interface Props {
  movieResults: MovieResults;
}

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

const MovieCard = ({ movieResults }: Props) => {
  const navigate = useNavigate()
  return (
    <Card className="border-0 bg-transparent group cursor-pointer w-full max-w-[180px]" onClick={()=>navigate(`/player/${movieResults.id}`)}>
      <CardContent className="p-0 relative overflow-hidden rounded-lg aspect-[2/3]">

        {/* Poster Image */}
        <img
          src={`${IMAGE_BASE_URL}${movieResults.poster_path ?? movieResults.backdrop_path}`}
          alt={movieResults.title}
          className="w-full h-full object-cover
                     transition-transform duration-300
                     group-hover:scale-110"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent
                        opacity-0 group-hover:opacity-100 transition duration-300" />

        {/* Movie Info */}
        <div className="absolute bottom-2 left-2 right-2
                        opacity-0 group-hover:opacity-100 transition duration-300">
          <h3 className="text-white text-xs font-semibold truncate">
            {movieResults.title}
          </h3>

          <div className="flex justify-between items-center text-[10px] text-gray-300 mt-1">
            <span>{movieResults.release_date?.slice(0, 4)}</span>
            <span className="text-green-400 font-semibold">
              ⭐ {movieResults.vote_average.toFixed(1)}
            </span>
          </div>
        </div>

      </CardContent>
    </Card>
  );
};

export default MovieCard;
```

### **components/ui/Player.tsx**
```typescript
import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { FiLoader } from "react-icons/fi";

const Player = () => {
  const { playerId } = useParams();
  const [loading, setLoading] = useState(true);

  const url = `https://vidsrc-embed.ru/embed/movie/${playerId}`;

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-[#0b0b0b] to-black flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-6xl space-y-6">

        {/* 🎬 Player Card */}
        <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-black/60 backdrop-blur-xl
          shadow-[0_0_80px_rgba(255,255,255,0.06)] hover:shadow-[0_0_120px_rgba(255,255,255,0.1)]
          transition-all duration-500">

          {/* Aspect Ratio */}
          <div className="relative w-full aspect-video">

            {/* ⏳ Loading Overlay */}
            {loading && (
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black">
                <FiLoader className="w-8 h-8 animate-spin text-gray-300 mb-3" />
                <p className="text-sm text-gray-400 tracking-wide">
                  Preparing movie player...
                </p>
              </div>
            )}

            {/* ▶️ Iframe */}
            <iframe
              src={url}
              title="Movie Player"
              allowFullScreen
              loading="lazy"
              className="w-full h-full"
              onLoad={() => setLoading(false)}
            />
          </div>
        </div>

        {/* 🎥 Footer */}
        <div className="flex items-center justify-between text-xs text-gray-500 px-1">
          <span>Powered by third-party streaming provider</span>
          <span className="opacity-60">HD • Fullscreen Supported</span>
        </div>
      </div>
    </div>
  );
};

export default Player;
```

### **components/ui/Navbar.tsx** (Partial - First 200 lines)
```typescript
import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, Menu, X } from "lucide-react";
import logo from "../../assets/ChatGPT_Image_Jan_12__2026__06_44_47_AM-removebg-preview.png";
import { Input } from "../../components/ui/input";
import Genre from "./Genre";
import { SearchResultContext } from "../../context/searchResultContext";

/* Nav Item */
const NavItem = ({ to = "#", children, onClick }: any) => (
  <Link
    to={to}
    onClick={onClick}
    className="
      relative block text-sm md:text-base font-medium text-gray-800
      transition-all duration-300
      hover:translate-y-[-1px]
      after:absolute after:left-0 after:-bottom-1 after:h-[2px]
      after:w-0 after:bg-red-600 after:transition-all after:duration-300
      hover:after:w-full
    "
  >
    {children}
  </Link>
);

const Navbar = () => {
  const [focused, setFocused] = useState(false);
  const [open, setOpen] = useState(false);
  const { searchText, setSearchText } = useContext(SearchResultContext);
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchText(value);

    if (value.length === 0) {
      navigate("/movies");
    } else {
      navigate(`/search/${value}`);
    }
  };

  return (
    <>
      {/* Navbar */}
      <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md shadow-sm">
        <div className="flex items-center justify-between px-4 sm:px-6 md:px-12 py-3">

          {/* Logo */}
          <img
            src={logo}
            alt="logo"
            className="h-8 sm:h-10 md:h-12 cursor-pointer transition-transform duration-300 hover:scale-105"
            onClick={() => navigate("/")}
          />

          {/* Right Side */}
          <div className="flex items-center gap-3 sm:gap-5">

            {/* Search (Desktop only) */}
            <div
              className={`
                hidden md:flex items-center gap-2 rounded-full px-3 py-1.5
                transition-all duration-300 shadow-sm
                ${focused
                  ? "bg-gray-200 ring-1 ring-gray-400"
                  : "bg-gray-100"}
              `}
            >
              <Search size={16} className="text-gray-500" />
              <Input
                type="text"
                value={searchText}
                onChange={handleChange}
                placeholder="Search..."
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                className="
                  bg-transparent border-none text-black placeholder:text-gray-500
                  focus-visible:ring-0 focus-visible:ring-offset-0
                  w-24 lg:w-40 transition-all text-sm
                "
              />
            </div>

            {/* Desktop Menu */}
            <nav className="hidden lg:flex items-center gap-6">
              <NavItem><Genre /></NavItem>
              <NavItem to="/movies">Movies</NavItem>
              <NavItem to="/tvshows">TV Shows</NavItem>
              <NavItem to="/latest">New</NavItem>

              {/* Login */}
              <Link
                to="/credentials"
                className="
                  bg-red-600 text-white px-3 py-1.5 text-sm rounded-md
                  hover:bg-red-700 transition
                "
              >
                Login
              </Link>
            </nav>

            {/* Hamburger (Tablet + Mobile) */}
            <button
              onClick={() => setOpen(true)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-200 transition"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Drawer */}
      <aside
        className={`
          fixed top-0 right-0 h-full w-[80%] sm:w-[60%] max-w-sm bg-white z-50
          transform transition-transform duration-300 ease-out
          shadow-2xl
          ${open ? "translate-x-0" : "translate-x-full"}
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b">
          <span className="text-lg font-semibold">Menu</span>
          <button
            onClick={() => setOpen(false)}
            className="p-1 rounded hover:bg-gray-100"
          >
            <X size={22} />
          </button>
        </div>

        {/* Content */}
        <div className="px-5 py-6 space-y-5">

          <NavItem to="/" onClick={() => setOpen(false)}>
            <Genre />
          </NavItem>
        </div>
      </aside>
    </>
  );
};

export default Navbar;
```

---

## 📊 Project Statistics

| Metric | Value |
|--------|-------|
| **Framework** | React 19.2.0 + TypeScript 5.9.3 |
| **Build Tool** | Vite 7.2.4 |
| **Styling** | Tailwind CSS 4.1.18 |
| **HTTP Client** | Axios 1.13.2 |
| **Routing** | React Router DOM 7.12.0 |
| **API** | TheMovieDB.org (TMDB) |
| **UI Components** | Radix UI + Lucide React |

---

## 🌟 Key Features

✅ **Movie Discovery** - Browse and discover movies  
✅ **Genre Filtering** - Filter by movie genres  
✅ **Trending Content** - Trending movies & TV shows  
✅ **Search Functionality** - Full-text search  
✅ **Video Player** - Embedded streaming player  
✅ **Responsive Design** - Mobile, tablet, desktop  
✅ **Context API** - State management  
✅ **Custom Hooks** - Reusable logic  
✅ **API Integration** - TMDB API  

---

## 🚀 Development Commands

```bash
# Development Server
npm run dev

# Production Build
npm run build

# Preview Build
npm run preview

# Lint Code
npm run lint
```

---

## 📁 Directory Structure

```
MOVIE/
├── src/
│   ├── components/
│   │   ├── MovieList.tsx
│   │   ├── Trending/
│   │   ├── extras/
│   │   └── ui/
│   ├── context/
│   ├── Hooks/
│   ├── routes/
│   ├── services/
│   ├── lib/
│   ├── assets/
│   ├── App.tsx
│   └── main.tsx
├── public/
├── package.json
├── vite.config.ts
└── tsconfig.json
```

---

**Generated:** April 23, 2026  
**Project Type:** React + TypeScript Movie Streaming App  
**Status:** ✅ Active Development
