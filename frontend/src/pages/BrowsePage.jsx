import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import MovieCard from '../components/MovieCard';
import { categories, getMoviesByCategory, movies } from '../mock';
import { Play, Info, ChevronLeft, ChevronRight } from 'lucide-react';

const BrowsePage = () => {
  const navigate = useNavigate();
  const heroMovie = movies[0]; // Use first movie as hero

  const scrollRow = (direction, rowId) => {
    const row = document.getElementById(rowId);
    if (row) {
      const scrollAmount = direction === 'left' ? -600 : 600;
      row.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#141414]">
      <Navbar />

      {/* Hero Section */}
      <div className="relative h-[80vh] w-full">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={heroMovie.backdrop}
            alt={heroMovie.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent" />
        </div>

        {/* Hero Content */}
        <div className="relative h-full flex items-center px-12 max-w-4xl">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold text-white drop-shadow-lg">
              {heroMovie.title}
            </h1>
            <p className="text-lg md:text-xl text-white max-w-xl leading-relaxed">
              {heroMovie.description}
            </p>
            <div className="flex items-center space-x-3 pt-4">
              <button
                onClick={() => navigate(`/watch/${heroMovie.id}`)}
                className="flex items-center space-x-2 bg-white hover:bg-gray-200 text-black px-8 py-3 rounded font-semibold text-lg transition-colors"
              >
                <Play className="w-6 h-6 fill-black" />
                <span>Play</span>
              </button>
              <button
                onClick={() => navigate(`/watch/${heroMovie.id}`)}
                className="flex items-center space-x-2 bg-gray-500/70 hover:bg-gray-500/50 text-white px-8 py-3 rounded font-semibold text-lg transition-colors"
              >
                <Info className="w-6 h-6" />
                <span>More Info</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Content Rows */}
      <div className="relative -mt-32 space-y-12 pb-20">
        {categories.map((category) => {
          const categoryMovies = getMoviesByCategory(category.id);
          if (categoryMovies.length === 0) return null;

          return (
            <div key={category.id} className="px-12">
              <h2 className="text-white text-2xl font-semibold mb-4">
                {category.name}
              </h2>
              <div className="relative group">
                {/* Scroll Left Button */}
                <button
                  onClick={() => scrollRow('left', `row-${category.id}`)}
                  className="absolute left-0 top-0 bottom-0 z-10 w-12 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center hover:bg-black/70"
                >
                  <ChevronLeft className="w-8 h-8 text-white" />
                </button>

                {/* Movies Row */}
                <div
                  id={`row-${category.id}`}
                  className="flex space-x-2 overflow-x-scroll scrollbar-hide scroll-smooth"
                >
                  {categoryMovies.map((movie) => (
                    <MovieCard key={movie.id} movie={movie} />
                  ))}
                </div>

                {/* Scroll Right Button */}
                <button
                  onClick={() => scrollRow('right', `row-${category.id}`)}
                  className="absolute right-0 top-0 bottom-0 z-10 w-12 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center hover:bg-black/70"
                >
                  <ChevronRight className="w-8 h-8 text-white" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <footer className="bg-black text-gray-400 px-12 py-12">
        <div className="max-w-5xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <a href="#" className="hover:underline">FAQ</a>
            <a href="#" className="hover:underline">Help Center</a>
            <a href="#" className="hover:underline">Account</a>
            <a href="#" className="hover:underline">Media Center</a>
            <a href="#" className="hover:underline">Investor Relations</a>
            <a href="#" className="hover:underline">Jobs</a>
            <a href="#" className="hover:underline">Ways to Watch</a>
            <a href="#" className="hover:underline">Terms of Use</a>
            <a href="#" className="hover:underline">Privacy</a>
            <a href="#" className="hover:underline">Cookie Preferences</a>
            <a href="#" className="hover:underline">Corporate Information</a>
            <a href="#" className="hover:underline">Contact Us</a>
          </div>
          <p className="text-sm mt-6">© 2025 Netflix Clone</p>
        </div>
      </footer>
    </div>
  );
};

export default BrowsePage;