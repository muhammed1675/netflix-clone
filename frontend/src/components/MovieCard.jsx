import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, Plus, ThumbsUp, ChevronDown } from 'lucide-react';

const MovieCard = ({ movie, size = 'normal' }) => {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/watch/${movie.id}`);
  };

  const sizeClasses = {
    small: 'w-40 h-24',
    normal: 'w-60 h-36',
    large: 'w-80 h-48'
  };

  return (
    <div
      className={`relative ${sizeClasses[size]} flex-shrink-0 cursor-pointer group transition-all duration-300 ease-in-out`}
      onClick={handleCardClick}
    >
      {/* Movie Image */}
      <div className="w-full h-full overflow-hidden rounded-md">
        <img
          src={movie.image}
          alt={movie.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
      </div>

      {/* Hover Overlay */}
      <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-md p-4 flex flex-col justify-between">
        <div>
          <h3 className="text-white font-semibold text-sm mb-2 line-clamp-1">
            {movie.title}
          </h3>
          <p className="text-gray-300 text-xs line-clamp-2 mb-3">
            {movie.description}
          </p>
        </div>

        <div className="space-y-3">
          {/* Action Buttons */}
          <div className="flex items-center space-x-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/watch/${movie.id}`);
              }}
              className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors"
            >
              <Play className="w-4 h-4 text-black fill-black" />
            </button>
            <button
              onClick={(e) => e.stopPropagation()}
              className="w-8 h-8 border-2 border-gray-400 rounded-full flex items-center justify-center hover:border-white transition-colors"
            >
              <Plus className="w-4 h-4 text-white" />
            </button>
            <button
              onClick={(e) => e.stopPropagation()}
              className="w-8 h-8 border-2 border-gray-400 rounded-full flex items-center justify-center hover:border-white transition-colors"
            >
              <ThumbsUp className="w-4 h-4 text-white" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/watch/${movie.id}`);
              }}
              className="w-8 h-8 border-2 border-gray-400 rounded-full flex items-center justify-center hover:border-white transition-colors ml-auto"
            >
              <ChevronDown className="w-4 h-4 text-white" />
            </button>
          </div>

          {/* Movie Info */}
          <div className="flex items-center space-x-2 text-xs">
            <span className="text-green-400 font-semibold">{movie.rating}</span>
            <span className="text-gray-400">{movie.year}</span>
            <span className="border border-gray-400 px-1 text-gray-400 text-[10px]">
              {movie.maturity}
            </span>
          </div>

          {/* Genre */}
          <div className="flex items-center space-x-1 text-xs text-gray-400">
            <span>{movie.genre}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;