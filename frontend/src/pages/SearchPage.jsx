import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { searchMovies } from '../mock';
import { Play, Plus } from 'lucide-react';

const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const query = searchParams.get('q') || '';
  const [results, setResults] = useState([]);

  useEffect(() => {
    if (query) {
      const searchResults = searchMovies(query);
      setResults(searchResults);
    }
  }, [query]);

  return (
    <div className="min-h-screen bg-[#141414]">
      <Navbar />

      <div className="pt-24 px-12 pb-20">
        {/* Search Header */}
        <div className="mb-8">
          <h1 className="text-white text-3xl font-semibold mb-2">
            {results.length > 0
              ? `Search results for "${query}"`
              : `No results found for "${query}"`}
          </h1>
          {results.length > 0 && (
            <p className="text-gray-400">{results.length} titles found</p>
          )}
        </div>

        {/* Results Grid */}
        {results.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {results.map((movie) => (
              <div
                key={movie.id}
                className="group cursor-pointer"
                onClick={() => navigate(`/watch/${movie.id}`)}
              >
                <div className="relative rounded-md overflow-hidden">
                  <img
                    src={movie.image}
                    alt={movie.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4">
                    <div>
                      <h3 className="text-white font-semibold text-sm mb-2">
                        {movie.title}
                      </h3>
                      <p className="text-gray-300 text-xs line-clamp-3">
                        {movie.description}
                      </p>
                    </div>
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
                    </div>
                  </div>
                </div>
                <div className="mt-2">
                  <h3 className="text-white font-medium text-sm line-clamp-1">
                    {movie.title}
                  </h3>
                  <div className="flex items-center space-x-2 text-xs mt-1">
                    <span className="text-green-400">{movie.rating}</span>
                    <span className="text-gray-400">{movie.year}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">
              Your search did not have any matches.
            </p>
            <p className="text-gray-500 mt-2">Suggestions:</p>
            <ul className="text-gray-500 mt-2 space-y-1">
              <li>Try different keywords</li>
              <li>Looking for a movie or TV show?</li>
              <li>Try using a movie, TV show title, or genre</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;