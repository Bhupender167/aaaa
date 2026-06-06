import React, { useContext } from "react";

import useMovieList from "../Hooks/UseMovie";

import MovieCard from "./ui/MovieCard";

import { GenreContext } from "../context/genreContext";

import { FiFilm } from "react-icons/fi";

const MovieList = () => {
  const { genre } =
    useContext(GenreContext);

  const { movieList } =
    useMovieList(genre);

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
              Explore
            </span>

            <FiFilm className="text-red-500" />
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
            Movies
          </h1>

          {/* Subtitle */}
          <p
            className="
              mt-2
              text-sm text-gray-400
            "
          >
            Browse movies by genre
          </p>
        </div>

        {/* Accent */}
        <div
          className="
            hidden md:block

            h-[2px]
            w-28

            bg-gradient-to-r
            from-red-600
            to-transparent
          "
        />
      </div>

      {/* Movies Grid */}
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

          place-items-center
        "
      >

        {movieList?.map((movie) => (
          <div
            key={movie.id}
            className="
              transition-all duration-300
              hover:z-10
            "
          >
            <MovieCard
              movieResults={movie}
            />
          </div>
        ))}
      </div>

      {/* Loading */}
      {!movieList?.length && (
        <div
          className="
            flex flex-col
            items-center justify-center

            py-24
          "
        >

          {/* Spinner */}
          <div className="relative">

            <div
              className="
                w-16 h-16
                rounded-full

                border border-red-500/20
              "
            />

            <div
              className="
                absolute inset-0

                w-16 h-16
                rounded-full

                border-[3px]
                border-transparent
                border-t-red-500
                border-r-red-700

                animate-spin
              "
            />
          </div>

          {/* Text */}
          <p
            className="
              mt-5

              text-sm
              text-gray-500

              tracking-wide
            "
          >
            Loading movies...
          </p>
        </div>
      )}
    </section>
  );
};

export default MovieList;