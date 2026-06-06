import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import logo from "../../assets/ChatGPT_Image_Jan_12__2026__06_44_47_AM-removebg-preview.png";

interface SplashScreenProps {
  redirectTo?: string;
  delay?: number;
}

const SplashScreen: React.FC<SplashScreenProps> = ({
  redirectTo = "/",
  delay = 2500,
}) => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate(redirectTo);
    }, delay);

    return () => clearTimeout(timer);
  }, [navigate, redirectTo, delay]);

  return (
    <div
      className="
        relative min-h-screen
        flex items-center justify-center
        overflow-hidden
        bg-[#050505]
      "
    >

      {/* Cinematic Background */}
      <div
        className="
          absolute inset-0
          bg-[radial-gradient(circle_at_top,rgba(255,0,0,0.18),transparent_40%)]
        "
      />

      {/* Floating Glow */}
      <div
        className="
          absolute top-[-10%] left-1/2
          -translate-x-1/2
          w-[700px] h-[700px]
          bg-red-600/10
          blur-3xl
          rounded-full
          animate-pulse
        "
      />

      {/* Grid Overlay */}
      <div
        className="
          absolute inset-0
          opacity-[0.03]
          bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)]
          bg-[size:70px_70px]
        "
      />

      {/* Content */}
      <div
        className="
          relative z-10
          flex flex-col items-center
          px-6
        "
      >

        {/* Logo Container */}
        <div
          className="
            relative
            flex items-center justify-center
          "
        >

          {/* Glow Ring */}
          <div
            className="
              absolute
              w-72 h-72 md:w-96 md:h-96
              rounded-full
              border border-red-500/20
              animate-pulse
            "
          />

          {/* Secondary Glow */}
          <div
            className="
              absolute
              w-56 h-56 md:w-72 md:h-72
              rounded-full
              bg-red-500/10
              blur-3xl
            "
          />

          {/* Logo */}
          <img
            src={logo}
            alt="Betaflix Logo"
            className="
              relative z-10

              w-52 md:w-72

              object-contain

              drop-shadow-[0_0_40px_rgba(255,0,0,0.4)]

              animate-[pulse_4s_ease-in-out_infinite]
            "
          />
        </div>

        {/* Brand Name */}
        <h1
          className="
            mt-8

            text-4xl md:text-6xl
            font-black

            tracking-[0.25em]

            text-white

            uppercase
          "
        >
          BETAFLEX
        </h1>

        {/* Tagline */}
        <p
          className="
            mt-4

            text-xs md:text-sm

            tracking-[0.4em]

            uppercase

            text-gray-400

            text-center
          "
        >
          Cinematic Streaming Experience
        </p>

        {/* Loader */}
        <div className="mt-12 relative flex items-center justify-center">

          {/* Outer Ring */}
          <div
            className="
              w-16 h-16
              rounded-full

              border border-white/10
            "
          />

          {/* Spinner */}
          <div
            className="
              absolute

              w-16 h-16

              rounded-full

              border-[3px]
              border-transparent
              border-t-red-500
              border-r-red-700

              animate-spin
            "
          />

          {/* Inner Dot */}
          <div
            className="
              absolute
              w-2 h-2
              rounded-full
              bg-red-500
            "
          />
        </div>

        {/* Loading Text */}
        <p
          className="
            mt-6

            text-sm

            text-gray-500

            tracking-[0.25em]

            uppercase

            animate-pulse
          "
        >
          Loading Experience
        </p>
      </div>

      {/* Bottom Gradient */}
      <div
        className="
          absolute bottom-0 left-0
          w-full h-40

          bg-gradient-to-t
          from-black
          to-transparent
        "
      />
    </div>
  );
};

export default SplashScreen;