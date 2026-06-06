import React, { useState } from "react";
import { useParams } from "react-router-dom";
import {
  FiLoader,
  FiPlay,
  FiInfo,
  FiVolume2,
} from "react-icons/fi";

const Player = () => {
  const { playerId } = useParams();
  const [loading, setLoading] = useState(true);

  const url = `https://vidsrc-embed.ru/embed/movie/${playerId}`;

  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-hidden">

      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,0,0,0.15),transparent_40%)] pointer-events-none" />

      {/* Hero Section */}
      <div className="relative w-full">

        {/* Top Fade */}
        <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-black to-transparent z-10" />

        {/* Bottom Fade */}
        <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-[#050505] to-transparent z-10" />

        {/* Content */}
        <div className="relative z-20 px-4 sm:px-8 lg:px-16 pt-8 pb-10">

          {/* Title Area */}
          <div className="mb-8 space-y-4">

            <div className="flex items-center gap-3">
              <span className="bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">
                NETFILX
              </span>

              <span className="text-sm tracking-[0.3em] text-gray-400 uppercase">
                Movie Player
              </span>
            </div>

            <h1
              className="
                text-3xl sm:text-5xl lg:text-6xl
                font-black tracking-tight
                max-w-4xl
                leading-none
              "
            >
              Watch Now
            </h1>

            <p className="max-w-2xl text-sm sm:text-base text-gray-400 leading-relaxed">
              Enjoy cinematic streaming experience with fullscreen playback,
              immersive visuals and premium theatre vibes.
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
                <FiPlay className="text-lg" />
                Play
              </button>

              <button
                className="
                  flex items-center gap-2
                  bg-white/10 backdrop-blur-xl
                  border border-white/10
                  px-6 py-3 rounded-md
                  font-semibold
                  hover:bg-white/20
                  transition-all duration-300
                "
              >
                <FiInfo className="text-lg" />
                More Info
              </button>

            </div>
          </div>

          {/* Player Card */}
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

            {/* Aspect Ratio */}
            <div className="relative w-full aspect-video">

              {/* Loading */}
              {loading && (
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

                  <p className="mt-6 text-sm tracking-wide text-gray-400">
                    Loading cinematic experience...
                  </p>
                </div>
              )}

              {/* Iframe */}
              <iframe
                src={url}
                title="Movie Player"
                allowFullScreen
                loading="lazy"
                className="w-full h-full relative z-20"
                onLoad={() => setLoading(false)}
              />
            </div>
          </div>

          {/* Bottom Info */}
          <div
            className="
              flex flex-col sm:flex-row
              items-start sm:items-center
              justify-between
              gap-4
              pt-6
              px-1
            "
          >

            {/* Left */}
            <div className="flex items-center gap-3 text-gray-400">

              <div className="flex items-center gap-2">
                <FiVolume2 />
                <span className="text-sm">Dolby Audio</span>
              </div>

              <span className="w-1 h-1 rounded-full bg-gray-600" />

              <span className="text-sm">Ultra HD</span>

              <span className="w-1 h-1 rounded-full bg-gray-600" />

              <span className="text-sm">Fullscreen Supported</span>

            </div>

            {/* Right */}
            <div className="text-xs text-gray-500">
              Powered by third-party streaming provider
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Player;