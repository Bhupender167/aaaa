import React, { useState } from "react";

import useTrendingList from "../../Hooks/useTrendingList";

import { IoMdArrowDropdown } from "react-icons/io";

import TvShowCard from "../ui/TvShowCard";

const TrendingTv = () => {
  const { trendingData } =
    useTrendingList("tv");

  const [expand, setExpand] =
    useState(false);

  const visibleShows = expand
    ? trendingData
    : trendingData?.slice(0, 10);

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
          mb-8
          cursor-pointer
        "
        onClick={() =>
          setExpand((prev) => !prev)
        }
      >

        {/* Left */}
        <div>

          {/* Small Label */}
          <span
            className="
              text-red-500
              text-xs
              font-semibold
              tracking-[0.3em]
              uppercase
            "
          >
            Binge Worthy
          </span>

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
            Trending TV Shows
          </h1>

          {/* Subtitle */}
          <p
            className="
              mt-2
              text-sm text-gray-400
            "
          >
            Series people can’t stop watching
          </p>
        </div>

        {/* Dropdown */}
        <button
          className="
            flex items-center justify-center

            w-11 h-11

            rounded-full

            bg-white/5
            border border-white/10

            hover:bg-white/10

            transition-all duration-300
          "
        >
          <IoMdArrowDropdown
            className={`
              text-3xl text-white
              transition-transform duration-300

              ${
                expand
                  ? "rotate-180"
                  : ""
              }
            `}
          />
        </button>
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

        {visibleShows?.map((show) => (
          <div
            key={show.id}
            className="
              transition-all duration-300
              hover:z-10
            "
          >
            <TvShowCard tvShowResults={show} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default TrendingTv;