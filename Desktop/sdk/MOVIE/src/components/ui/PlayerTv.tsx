import React, { useState } from "react";
import { useParams } from "react-router-dom";
import useNumberAndSeasons from "../../Hooks/useNumberAndSeasons";

import {
  FiLoader,
  FiPlay,
  FiTv,
  FiFilm,
} from "react-icons/fi";

const PlayerTv = () => {
  const { playerId } = useParams();

  const { info, loading: infoLoading } =
    useNumberAndSeasons(playerId);

  const [season, setSeason] = useState(1);
  const [episode, setEpisode] = useState(1);
  const [playerLoading, setPlayerLoading] =
    useState(true);

  if (infoLoading || !info) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center text-white">

        <div className="flex flex-col items-center">

          <div className="relative">

            <div className="w-20 h-20 rounded-full border border-red-500/20" />

            <FiLoader
              className="
                absolute inset-0 m-auto
                text-red-500 animate-spin
                w-8 h-8
              "
            />
          </div>

          <p className="mt-6 text-gray-400 tracking-wide">
            Loading cinematic experience...
          </p>
        </div>
      </div>
    );
  }

  const currentSeason = info.seasons.find(
    (s) => s.season_number === season
  );

  const url = `https://vidsrc-embed.ru/embed/tv/${playerId}/${season}/${episode}`;

  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-hidden">

      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,0,0,0.15),transparent_40%)] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-8 space-y-10">

        {/* Hero */}
        <div className="space-y-5">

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

            <span className="uppercase tracking-[0.3em] text-xs text-gray-400">
              Tv Streaming
            </span>
          </div>

          <h1
            className="
              text-4xl sm:text-5xl lg:text-6xl
              font-black tracking-tight
              leading-none
            "
          >
            Watch Episodes
          </h1>

          <p className="max-w-2xl text-gray-400 leading-relaxed">
            Stream your favorite seasons with immersive cinematic
            playback experience inspired by modern OTT platforms.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">

            <button
              className="
                flex items-center gap-2
                bg-white text-black
                px-6 py-3 rounded-md
                font-semibold
                hover:bg-gray-200
                transition-all duration-300
              "
            >
              <FiPlay />
              Continue Watching
            </button>

            <button
              className="
                flex items-center gap-2
                bg-white/10
                border border-white/10
                backdrop-blur-xl
                px-6 py-3 rounded-md
                font-semibold
                hover:bg-white/20
                transition-all duration-300
              "
            >
              <FiFilm />
              Series Info
            </button>

          </div>
        </div>

        {/* Player */}
        <div
          className="
            relative overflow-hidden rounded-3xl
            border border-white/10
            bg-black/60 backdrop-blur-2xl
            shadow-[0_0_120px_rgba(255,0,0,0.12)]
          "
        >

          {/* Ambient Glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 via-transparent to-transparent pointer-events-none z-10" />

          <div className="relative w-full aspect-video">

            {/* Loading */}
            {playerLoading && (
              <div
                className="
                  absolute inset-0 z-30
                  flex flex-col items-center justify-center
                  bg-black
                "
              >
                <div className="relative">

                  <div className="w-20 h-20 rounded-full border border-red-500/30" />

                  <FiLoader
                    className="
                      absolute inset-0 m-auto
                      w-8 h-8 animate-spin
                      text-red-500
                    "
                  />
                </div>

                <p className="mt-6 text-sm text-gray-400 tracking-wide">
                  Loading Season {season} • Episode {episode}
                </p>
              </div>
            )}

            {/* Iframe */}
            <iframe
              key={`${season}-${episode}`}
              src={url}
              allowFullScreen
              className="w-full h-full relative z-20"
              onLoad={() => setPlayerLoading(false)}
            />
          </div>
        </div>

        {/* Seasons */}
        <div className="space-y-5">

          <div className="flex items-center gap-2">
            <FiTv className="text-red-500" />

            <h2 className="text-2xl font-bold">
              Seasons
            </h2>
          </div>

          <div className="flex gap-3 flex-wrap">

            {info.seasons.map((s) => (
              <button
                key={s.season_number}
                onClick={() => {
                  setSeason(s.season_number);
                  setEpisode(1);
                  setPlayerLoading(true);
                }}
                className={`
                  px-5 py-3 rounded-xl
                  text-sm font-semibold
                  transition-all duration-300
                  border
                  ${
                    season === s.season_number
                      ? `
                        bg-red-600
                        border-red-500
                        text-white
                        shadow-[0_0_30px_rgba(239,68,68,0.4)]
                      `
                      : `
                        bg-white/5
                        border-white/10
                        text-gray-300
                        hover:bg-white/10
                      `
                  }
                `}
              >
                Season {s.season_number}
              </button>
            ))}
          </div>
        </div>

        {/* Episodes */}
        <div className="space-y-5">

          <div className="flex items-center gap-2">

            <FiFilm className="text-red-500" />

            <h2 className="text-2xl font-bold">
              Episodes • Season {season}
            </h2>
          </div>

          <div
            className="
              grid grid-cols-2 sm:grid-cols-3
              md:grid-cols-5 lg:grid-cols-7
              gap-4
            "
          >
            {Array.from({
              length: currentSeason?.episode_count || 0,
            }).map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setEpisode(i + 1);
                  setPlayerLoading(true);
                }}
                className={`
                  relative overflow-hidden
                  rounded-2xl aspect-video
                  border transition-all duration-300
                  flex flex-col items-center justify-center
                  group
                  ${
                    episode === i + 1
                      ? `
                        bg-red-600
                        border-red-500
                        shadow-[0_0_25px_rgba(239,68,68,0.35)]
                      `
                      : `
                        bg-white/5
                        border-white/10
                        hover:bg-white/10
                      `
                  }
                `}
              >

                <span className="text-xs text-gray-300">
                  Episode
                </span>

                <span className="text-lg font-bold">
                  {i + 1}
                </span>

              </button>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div
          className="
            flex flex-col sm:flex-row
            items-start sm:items-center
            justify-between
            gap-4
            pt-2
            text-gray-500 text-sm
          "
        >

          <span>
            Streaming powered by third-party provider
          </span>

          <div className="flex items-center gap-3">

            <span>Ultra HD</span>

            <span className="w-1 h-1 rounded-full bg-gray-600" />

            <span>Fullscreen Supported</span>

            <span className="w-1 h-1 rounded-full bg-gray-600" />

            <span>Dolby Audio</span>

          </div>
        </div>
      </div>
    </div>
  );
};

export default PlayerTv;