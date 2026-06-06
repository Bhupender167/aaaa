import React from "react";

import useTvShowList from "../../Hooks/UseTvShowList";

import TvShowCard from "./TvShowCard";

import { FiTv } from "react-icons/fi";

const TvShowsList = () => {
  const { tvShow } =
    useTvShowList();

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
              Stream
            </span>

            <FiTv className="text-red-500" />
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
            TV Shows
          </h1>

          {/* Subtitle */}
          <p
            className="
              mt-2
              text-sm text-gray-400
            "
          >
            Binge-worthy series from around the world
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

      {/* TV Show Grid */}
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

        {tvShow?.map((show) => (
          <div
            key={show.id}
            className="
              transition-all duration-300
              hover:z-10
            "
          >
            <TvShowCard
              tvShowResults={show}
            />
          </div>
        ))}
      </div>

      {/* Loading */}
      {!tvShow?.length && (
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
            Loading TV shows...
          </p>
        </div>
      )}
    </section>
  );
};

export default TvShowsList;