import { Card, CardContent } from "./card";
import { useNavigate } from "react-router-dom";
import { Play } from "lucide-react";
import type { MediaResult } from "../../types/media";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

interface Props {
  tvShowResults: MediaResult;
}

const TvShowCard = ({ tvShowResults }: Props) => {
  const navigate = useNavigate();

  return (
    <Card
      onClick={() => navigate(`/infoPanel/${tvShowResults.id}`)}
      className="
        relative overflow-hidden
        border-0 bg-transparent
        cursor-pointer
        group
        w-full max-w-[220px]
        rounded-2xl
        transition-all duration-500
        hover:-translate-y-3
        hover:scale-[1.03]
      "
    >
      <CardContent className="p-0 relative aspect-[2/3] overflow-hidden rounded-2xl">

        {/* Poster */}
        <img
          src={
            tvShowResults.poster_path
              ? `${IMAGE_BASE_URL}${tvShowResults.poster_path}`
              : `${IMAGE_BASE_URL}${tvShowResults.backdrop_path}`
          }
          alt={tvShowResults.name}
          className="
            w-full h-full object-cover
            transition-all duration-700
            group-hover:scale-110
            group-hover:brightness-75
          "
        />

        {/* Cinematic Gradient */}
        <div
          className="
            absolute inset-0
            bg-gradient-to-t
            from-black via-black/40 to-transparent
            opacity-80
          "
        />

        {/* Glass Shine */}
        <div
          className="
            absolute inset-0
            bg-gradient-to-br
            from-white/10 via-transparent to-transparent
            opacity-0 group-hover:opacity-100
            transition-all duration-500
          "
        />

        {/* Rating Badge */}
        <div
          className="
            absolute top-3 right-3
            px-2 py-1 rounded-full
            bg-black/70 backdrop-blur-md
            border border-white/10
            text-yellow-400
            text-xs font-semibold
            shadow-lg
          "
        >
          ⭐ {tvShowResults.vote_average.toFixed(1)}
        </div>

        {/* Play Button */}
        <div
          className="
            absolute inset-0
            flex items-center justify-center
            opacity-0 group-hover:opacity-100
            transition-all duration-500
          "
        >
          <div
            className="
              w-14 h-14 rounded-full
              bg-white/20 backdrop-blur-xl
              border border-white/20
              flex items-center justify-center
              shadow-2xl
              scale-75 group-hover:scale-100
              transition-all duration-500
            "
          >
            <Play
              className="text-white fill-white ml-1"
              size={24}
            />
          </div>
        </div>

        {/* Content */}
        <div
          className="
            absolute bottom-0 left-0 right-0
            p-4
            translate-y-6
            opacity-0
            group-hover:translate-y-0
            group-hover:opacity-100
            transition-all duration-500
          "
        >
          <h3
            className="
              text-white
              text-sm md:text-base
              font-bold
              line-clamp-1
              drop-shadow-lg
            "
          >
            {tvShowResults.name}
          </h3>

          <div className="flex items-center justify-between mt-2">

            <span
              className="
                text-xs text-gray-300
                font-medium
              "
            >
              {tvShowResults.first_air_date?.slice(0, 4)}
            </span>

            <span
              className="
                px-2 py-1 rounded-full
                bg-red-600/90
                text-[10px]
                font-semibold
                text-white
              "
            >
              SERIES
            </span>

          </div>
        </div>

        {/* Cinematic Shadow */}
        <div
          className="
            absolute inset-0
            rounded-2xl
            shadow-[inset_0_-120px_100px_rgba(0,0,0,0.8)]
            pointer-events-none
          "
        />

      </CardContent>
    </Card>
  );
};

export default TvShowCard;