import React, { useState } from "react";

import {
  useParams,
  useNavigate,
} from "react-router-dom";

import {
  FiPlay,
  FiStar,
  FiCalendar,
  FiClock,
  FiFilm,
  FiX,
} from "react-icons/fi";

import useMovieDetails from "../../Hooks/UseMovieDetails";
import useTrailer from "../../Hooks/UseTrailer";

const IMAGE_POSTER =
  "https://image.tmdb.org/t/p/w500";

const IMAGE_BACKDROP =
  "https://image.tmdb.org/t/p/w1280";

/* ---------- Trailer Modal ---------- */

const TrailerModal = ({
  trailerKey,
  onClose,
}: {
  trailerKey: string;
  onClose: () => void;
}) => {
  return (
    <>
      {/* Overlay */}
      <div
        className="
          fixed inset-0 z-50
          bg-black/80 backdrop-blur-sm
        "
        onClick={onClose}
      />

      {/* Modal */}
      <div
        className="
          fixed z-50
          top-1/2 left-1/2
          -translate-x-1/2 -translate-y-1/2

          w-[92%] max-w-5xl
          aspect-video

          rounded-3xl
          overflow-hidden

          border border-white/10

          bg-black

          shadow-[0_0_80px_rgba(255,0,0,0.15)]
        "
      >

        {/* Close */}
        <button
          onClick={onClose}
          className="
            absolute top-4 right-4 z-20

            w-10 h-10 rounded-full

            bg-black/60
            backdrop-blur-xl

            border border-white/10

            flex items-center justify-center

            text-white

            hover:bg-red-600

            transition-all duration-300
          "
        >
          <FiX size={20} />
        </button>

        <iframe
          src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1`}
          title="Trailer"
          allow="autoplay; encrypted-media"
          allowFullScreen
          className="w-full h-full"
        />
      </div>
    </>
  );
};

/* ---------- Component ---------- */

const MovieInfoPanel = () => {
  const { infoId } = useParams();

  const navigate = useNavigate();

  const { info, loading } =
    useMovieDetails(infoId);

  const trailerKey = useTrailer(
    infoId,
    "movie"
  );

  const [showTrailer, setShowTrailer] =
    useState(false);

  /* Loading */
  if (loading || !info) {
    return (
      <div
        className="
          min-h-screen
          flex items-center justify-center
          bg-[#050505]
        "
      >
        <div className="flex flex-col items-center">

          <div className="relative">

            <div
              className="
                w-20 h-20 rounded-full
                border border-red-500/20
              "
            />

            <div
              className="
                absolute inset-0

                w-20 h-20 rounded-full

                border-[3px]
                border-transparent
                border-t-red-500
                border-r-red-700

                animate-spin
              "
            />
          </div>

          <p className="mt-6 text-gray-400 tracking-wide">
            Loading cinematic details...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-hidden">

      {/* Background Glow */}
      <div
        className="
          absolute inset-0
          bg-[radial-gradient(circle_at_top,rgba(255,0,0,0.15),transparent_40%)]
          pointer-events-none
        "
      />

      {/* HERO */}
      <div
        className="
          relative
          h-[78vh]
          overflow-hidden
        "
      >

        {/* Backdrop */}
        <img
          src={
            info.backdrop_path
              ? `${IMAGE_BACKDROP}${info.backdrop_path}`
              : `${IMAGE_POSTER}${info.poster_path}`
          }
          alt={info.title}
          className="
            w-full h-full
            object-cover
            scale-105
          "
        />

        {/* Overlay */}
        <div
          className="
            absolute inset-0

            bg-gradient-to-t
            from-[#050505]
            via-black/70
            to-black/20
          "
        />

        {/* Side Gradient */}
        <div
          className="
            absolute inset-0

            bg-gradient-to-r
            from-black/90
            via-black/50
            to-transparent
          "
        />

        {/* Content */}
        <div
          className="
            absolute bottom-0 left-0
            z-20

            w-full

            px-5 md:px-12
            pb-14
          "
        >

          <div className="flex flex-col md:flex-row gap-8">

            {/* Poster */}
            <div
              className="
                w-44 md:w-64
                shrink-0
              "
            >
              <img
                src={`${IMAGE_POSTER}${info.poster_path}`}
                alt={info.title}
                className="
                  rounded-3xl

                  border border-white/10

                  shadow-[0_0_50px_rgba(0,0,0,0.8)]

                  hover:scale-[1.02]

                  transition-all duration-500
                "
              />
            </div>

            {/* Info */}
            <div
              className="
                flex flex-col justify-end
                space-y-6
              "
            >

              {/* Label */}
              <div className="flex items-center gap-3">

                <span
                  className="
                    bg-red-600

                    text-white
                    text-xs
                    font-bold

                    px-2 py-1
                    rounded
                  "
                >
                  NETFLIX
                </span>

                <span
                  className="
                    uppercase
                    tracking-[0.3em]

                    text-xs
                    text-gray-400
                  "
                >
                  Movie
                </span>
              </div>

              {/* Title */}
              <h1
                className="
                  text-4xl md:text-6xl

                  font-black
                  tracking-tight

                  leading-none

                  max-w-4xl
                "
              >
                {info.title}
              </h1>

              {/* Tagline */}
              {info.tagline && (
                <p
                  className="
                    text-lg
                    italic
                    text-gray-300
                  "
                >
                  "{info.tagline}"
                </p>
              )}

              {/* Buttons */}
              <div className="flex flex-wrap gap-4">

                {/* Watch */}
                <button
                  onClick={() =>
                    navigate(`/player/${info.id}`)
                  }
                  className="
                    flex items-center gap-2

                    px-7 py-3

                    rounded-xl

                    bg-white
                    text-black

                    font-semibold

                    hover:bg-gray-200
                    hover:scale-105

                    transition-all duration-300
                  "
                >
                  <FiPlay className="text-lg" />
                  Watch Now
                </button>

                {/* Trailer */}
                {trailerKey && (
                  <button
                    onClick={() =>
                      setShowTrailer(true)
                    }
                    className="
                      flex items-center gap-2

                      px-7 py-3

                      rounded-xl

                      bg-white/10
                      backdrop-blur-xl

                      border border-white/10

                      font-semibold

                      hover:bg-white/20

                      transition-all duration-300
                    "
                  >
                    <FiFilm />
                    Trailer
                  </button>
                )}
              </div>

              {/* Stats */}
              <div
                className="
                  flex flex-wrap gap-5
                  text-sm text-gray-300
                "
              >

                <div className="flex items-center gap-2">
                  <FiStar className="text-yellow-400" />
                  <span>
                    {info.vote_average.toFixed(1)}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <FiCalendar />
                  <span>
                    {info.release_date}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <FiClock />
                  <span>
                    {info.runtime} min
                  </span>
                </div>
              </div>

              {/* Genres */}
              <div className="flex flex-wrap gap-3">

                {info.genres.map((genre: any) => (
                  <span
                    key={genre.id}
                    className="
                      px-4 py-2

                      rounded-full

                      bg-white/5
                      backdrop-blur-xl

                      border border-white/10

                      text-sm text-gray-300

                      hover:bg-white/10

                      transition-all duration-300
                    "
                  >
                    {genre.name}
                  </span>
                ))}
              </div>

              {/* Overview */}
              <p
                className="
                  leading-relaxed
                  max-w-3xl

                  text-gray-300
                "
              >
                {info.overview}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* EXTRA DETAILS */}
      <div className="px-5 md:px-12 pb-16">

        {/* Heading */}
        <div className="mb-8">

          <h2
            className="
              text-3xl font-bold
              tracking-tight
            "
          >
            Movie Details
          </h2>

          <p className="text-gray-400 mt-2">
            Additional production and release information
          </p>
        </div>

        {/* Stats Grid */}
        <div
          className="
            grid
            grid-cols-1 sm:grid-cols-2 lg:grid-cols-4
            gap-6
          "
        >

          <div
            className="
              p-6

              rounded-3xl

              bg-white/5
              backdrop-blur-xl

              border border-white/10
            "
          >
            <p className="text-gray-400 text-sm">
              Budget
            </p>

            <h3 className="mt-2 text-xl font-bold">
              $
              {info.budget.toLocaleString()}
            </h3>
          </div>

          <div
            className="
              p-6

              rounded-3xl

              bg-white/5
              backdrop-blur-xl

              border border-white/10
            "
          >
            <p className="text-gray-400 text-sm">
              Revenue
            </p>

            <h3 className="mt-2 text-xl font-bold">
              $
              {info.revenue.toLocaleString()}
            </h3>
          </div>

          <div
            className="
              p-6

              rounded-3xl

              bg-white/5
              backdrop-blur-xl

              border border-white/10
            "
          >
            <p className="text-gray-400 text-sm">
              Vote Count
            </p>

            <h3 className="mt-2 text-xl font-bold">
              {info.vote_count}
            </h3>
          </div>

          <div
            className="
              p-6

              rounded-3xl

              bg-white/5
              backdrop-blur-xl

              border border-white/10
            "
          >
            <p className="text-gray-400 text-sm">
              Status
            </p>

            <h3 className="mt-2 text-xl font-bold">
              {info.status}
            </h3>
          </div>
        </div>

        {/* Companies */}
        <div className="mt-14">

          <h2
            className="
              text-3xl font-bold
              tracking-tight
              mb-8
            "
          >
            Production Companies
          </h2>

          <div
            className="
              grid
              grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
              gap-6
            "
          >

            {info.production_companies.map(
              (company: any) => (
                <div
                  key={company.id}
                  className="
                    flex items-center gap-4

                    p-5

                    rounded-3xl

                    bg-white/5
                    backdrop-blur-xl

                    border border-white/10

                    hover:bg-white/10

                    transition-all duration-300
                  "
                >

                  {company.logo_path && (
                    <img
                      src={`${IMAGE_POSTER}${company.logo_path}`}
                      alt={company.name}
                      className="
                        h-10 object-contain
                      "
                    />
                  )}

                  <div>
                    <h3 className="font-semibold">
                      {company.name}
                    </h3>

                    <p className="text-sm text-gray-400">
                      {company.origin_country}
                    </p>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </div>

      {/* Trailer Modal */}
      {showTrailer && trailerKey && (
        <TrailerModal
          trailerKey={trailerKey}
          onClose={() =>
            setShowTrailer(false)
          }
        />
      )}
    </div>
  );
};

export default MovieInfoPanel;