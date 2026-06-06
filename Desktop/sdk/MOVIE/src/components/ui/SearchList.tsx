import React, { useContext } from "react";

import { SearchResultContext } from "../../context/searchResultContext";

import useMultiSearch from "../../Hooks/useMultiSearch";

import MovieCard from "./MovieCard";
import TvShowCard from "./TvShowCard";

import {
  FiSearch,
  FiFilm,
  FiTv,
} from "react-icons/fi";

const SearchList = () => {
  const {
    searchData,
    searchText,
  } = useContext(SearchResultContext);

  useMultiSearch(searchText);

  /* Empty Search */
  if (!searchText) {
    return (
      <div
        className="
          min-h-[70vh]

          flex flex-col
          items-center justify-center

          bg-[#050505]

          px-6
          text-center
        "
      >

        {/* Icon */}
        <div
          className="
            flex items-center justify-center

            w-24 h-24

            rounded-full

            bg-white/5
            border border-white/10

            backdrop-blur-xl
          "
        >
          <FiSearch
            className="
              text-4xl
              text-red-500
            "
          />
        </div>

        {/* Title */}
        <h2
          className="
            mt-8

            text-3xl md:text-4xl

            font-black
            tracking-tight

            text-white
          "
        >
          Search Movies & TV Shows
        </h2>

        {/* Subtitle */}
        <p
          className="
            mt-4

            max-w-md

            text-gray-400
            leading-relaxed
          "
        >
          Start typing to discover trending
          movies, binge-worthy series and
          cinematic experiences.
        </p>
      </div>
    );
  }

  /* No Results */
  if (
    !searchData ||
    searchData.length === 0
  ) {
    return (
      <div
        className="
          min-h-screen

          flex flex-col
          items-center justify-center

          bg-[#050505]

          px-6
          text-center
        "
      >

        {/* Icon */}
        <div
          className="
            flex items-center justify-center

            w-24 h-24

            rounded-full

            bg-red-500/10
            border border-red-500/20

            backdrop-blur-xl
          "
        >
          <FiSearch
            className="
              text-4xl
              text-red-500
            "
          />
        </div>

        {/* Title */}
        <h2
          className="
            mt-8

            text-3xl md:text-4xl

            font-black
            tracking-tight

            text-white
          "
        >
          No Results Found
        </h2>

        {/* Subtitle */}
        <p
          className="
            mt-4

            max-w-md

            text-gray-400
            leading-relaxed
          "
        >
          We couldn’t find anything matching
          “{searchText}”.
          Try another keyword or title.
        </p>
      </div>
    );
  }

  return (
    <section
      className="
        relative

        px-5 md:px-10
        py-12

        bg-[#050505]
      "
    >

      {/* Header */}
      <div
        className="
          flex items-center justify-between

          mb-10
        "
      >

        {/* Left */}
        <div>

          {/* Small Label */}
          <div
            className="
              flex items-center gap-2
            "
          >

            <span
              className="
                text-red-500
                text-xs
                font-semibold
                tracking-[0.3em]
                uppercase
              "
            >
              Search
            </span>

            <FiSearch className="text-red-500" />
          </div>

          {/* Title */}
          <h1
            className="
              mt-2

              text-3xl md:text-4xl

              font-black
              tracking-tight

              text-white
            "
          >
            Search Results
          </h1>

          {/* Subtitle */}
          <p
            className="
              mt-2
              text-sm text-gray-400
            "
          >
            Results for "{searchText}"
          </p>
        </div>

        {/* Result Count */}
        <div
          className="
            hidden md:flex
            items-center gap-2

            px-4 py-2

            rounded-full

            bg-white/5
            border border-white/10

            text-sm text-gray-300
          "
        >
          <span>
            {searchData.length}
          </span>

          <span className="text-gray-500">
            Results
          </span>
        </div>
      </div>

      {/* Accent */}
      <div
        className="
          h-[2px]
          w-28
          mb-10

          bg-gradient-to-r
          from-red-600
          to-transparent
        "
      />

      {/* Grid */}
      <div
        className="
          grid
          grid-cols-2
          sm:grid-cols-3
          md:grid-cols-4
          lg:grid-cols-5
          xl:grid-cols-6

          gap-x-5
          gap-y-8
        "
      >

        {searchData.map((data) => {
          if (
            data.media_type === "movie"
          ) {
            return (
              <div
                key={data.id}
                className="
                  transition-all duration-300
                  hover:z-10
                "
              >

                {/* Media Badge */}
                <div
                  className="
                    flex items-center gap-2

                    mb-3
                    ml-1

                    text-xs text-gray-400
                  "
                >
                  <FiFilm className="text-red-500" />

                  <span>MOVIE</span>
                </div>

                <MovieCard
                  movieResults={data}
                />
              </div>
            );
          }

          if (
            data.media_type === "tv"
          ) {
            return (
              <div
                key={data.id}
                className="
                  transition-all duration-300
                  hover:z-10
                "
              >

                {/* Media Badge */}
                <div
                  className="
                    flex items-center gap-2

                    mb-3
                    ml-1

                    text-xs text-gray-400
                  "
                >
                  <FiTv className="text-red-500" />

                  <span>TV SHOW</span>
                </div>

                <TvShowCard
                  tvShowResults={data}
                />
              </div>
            );
          }

          return null;
        })}
      </div>
    </section>
  );
};

export default SearchList;