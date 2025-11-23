import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import MovieCard from '../components/MovieCard';
import { getMovieById, movies } from '../mock';
import { Play, Plus, ThumbsUp, VolumeX, Volume2, X } from 'lucide-react';
import VideoPlayer from '../components/VideoPlayer';

const DetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const movie = getMovieById(id);
  const [isMuted, setIsMuted] = useState(true);
  const [showPlayer, setShowPlayer] = useState(false);

  if (!movie) {
    return (
      <div className="min-h-screen bg-[#141414] flex items-center justify-center">
        <div className="text-white text-2xl">Movie not found</div>
      </div>
    );
  }

  // Get similar movies (same genre)
  const similarMovies = movies.filter(
    (m) => m.genre === movie.genre && m.id !== movie.id
  ).slice(0, 6);

  return (
    <div className="min-h-screen bg-[#141414]">
      <Navbar />

      {/* Hero Section */}
      <div className="relative h-[90vh] w-full">
        {/* Background Image/Video */}
        <div className="absolute inset-0">
          <img
            src={movie.backdrop}
            alt={movie.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent" />
        </div>

        {/* Close Button */}
        <button
          onClick={() => navigate('/browse')}
          className="absolute top-24 right-8 z-20 w-10 h-10 bg-black/50 rounded-full flex items-center justify-center hover:bg-black/70 transition-colors"
        >
          <X className="w-6 h-6 text-white" />
        </button>

        {/* Content */}
        <div className="relative h-full flex items-center px-12 max-w-4xl">
          <div className="space-y-6">
            <h1 className="text-6xl md:text-8xl font-bold text-white drop-shadow-lg">
              {movie.title}
            </h1>

            {/* Actions */}
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowPlayer(true)}
                className="flex items-center space-x-3 bg-white hover:bg-gray-200 text-black px-10 py-4 rounded font-semibold text-xl transition-colors"
              >
                <Play className="w-7 h-7 fill-black" />
                <span>Play</span>
              </button>
              <button className="w-12 h-12 border-2 border-gray-400 rounded-full flex items-center justify-center hover:border-white transition-colors">
                <Plus className="w-6 h-6 text-white" />
              </button>
              <button className="w-12 h-12 border-2 border-gray-400 rounded-full flex items-center justify-center hover:border-white transition-colors">
                <ThumbsUp className="w-6 h-6 text-white" />
              </button>
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="w-12 h-12 border-2 border-gray-400 rounded-full flex items-center justify-center hover:border-white transition-colors ml-auto"
              >
                {isMuted ? (
                  <VolumeX className="w-6 h-6 text-white" />
                ) : (
                  <Volume2 className="w-6 h-6 text-white" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Details Section */}
      <div className="relative px-12 pb-20 -mt-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Left Column - Main Info */}
          <div className="md:col-span-2 space-y-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-4 text-white">
                <span className="text-green-400 font-semibold text-lg">{movie.rating}</span>
                <span className="text-lg">{movie.year}</span>
                <span className="border border-gray-400 px-2 py-1 text-sm">{movie.maturity}</span>
                <span className="text-lg">{movie.duration}</span>
              </div>

              <p className="text-white text-lg leading-relaxed">
                {movie.description}
              </p>
            </div>

            {/* Similar Content */}
            <div className="pt-12">
              <h2 className="text-white text-2xl font-semibold mb-4">More Like This</h2>
              <div className="grid grid-cols-3 gap-4">
                {similarMovies.map((similar) => (
                  <div
                    key={similar.id}
                    onClick={() => navigate(`/watch/${similar.id}`)}
                    className="cursor-pointer group"
                  >
                    <div className="relative rounded-md overflow-hidden">
                      <img
                        src={similar.image}
                        alt={similar.title}
                        className="w-full h-40 object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    <div className="mt-2">
                      <h3 className="text-white font-medium">{similar.title}</h3>
                      <div className="flex items-center space-x-2 text-sm mt-1">
                        <span className="text-green-400">{similar.rating}</span>
                        <span className="text-gray-400">{similar.year}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Additional Info */}
          <div className="space-y-4 text-sm">
            <div>
              <span className="text-gray-400">Genre: </span>
              <span className="text-white">{movie.genre}</span>
            </div>
            <div>
              <span className="text-gray-400">Maturity Rating: </span>
              <span className="text-white">{movie.maturity}</span>
            </div>
            <div>
              <span className="text-gray-400">Duration: </span>
              <span className="text-white">{movie.duration}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Video Player Modal */}
      {showPlayer && (
        <VideoPlayer movie={movie} onClose={() => setShowPlayer(false)} />
      )}
    </div>
  );
};

export default DetailPage;