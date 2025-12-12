'use client';

import { Movie } from '../types/movie';

interface MovieFiltersProps {
  movies: Movie[];
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
}

export interface FilterState {
  searchTitle: string;
  minRating: string;
  maxRating: string;
  minCriticScore: string;
  maxCriticScore: string;
  selectedGenres: string[];
  sortBy: 'releaseDate' | 'rating' | 'title' | 'criticScore';
  sortOrder: 'asc' | 'desc';
}

export default function MovieFilters({ movies, filters, onFiltersChange }: MovieFiltersProps) {
  // Get all unique genres from movies
  const allGenres = Array.from(
    new Set(movies.flatMap(movie => movie.genre))
  ).sort();

  const updateFilter = (key: keyof FilterState, value: any) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const toggleGenre = (genre: string) => {
    const selectedGenres = filters.selectedGenres.includes(genre)
      ? filters.selectedGenres.filter(g => g !== genre)
      : [...filters.selectedGenres, genre];
    updateFilter('selectedGenres', selectedGenres);
  };

  const clearFilters = () => {
    onFiltersChange({
      searchTitle: '',
      minRating: '',
      maxRating: '',
      minCriticScore: '',
      maxCriticScore: '',
      selectedGenres: [],
      sortBy: 'releaseDate',
      sortOrder: 'desc',
    });
  };

  const hasActiveFilters = 
    filters.searchTitle !== '' ||
    filters.minRating !== '' ||
    filters.maxRating !== '' ||
    filters.minCriticScore !== '' ||
    filters.maxCriticScore !== '' ||
    filters.selectedGenres.length > 0;

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-8 border border-gray-200">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">Filter Movies</h2>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="text-sm text-red-600 hover:text-red-700 font-medium"
          >
            Clear All
          </button>
        )}
      </div>

      <div className="space-y-6">
        {/* Search Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Search Title
          </label>
          <input
            type="text"
            value={filters.searchTitle}
            onChange={(e) => updateFilter('searchTitle', e.target.value)}
            placeholder="Enter movie title..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
          />
        </div>

        {/* Rating Range */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Min Rating
            </label>
            <input
              type="number"
              min="0"
              max="10"
              step="0.1"
              value={filters.minRating}
              onChange={(e) => updateFilter('minRating', e.target.value)}
              placeholder="0.0"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Max Rating
            </label>
            <input
              type="number"
              min="0"
              max="10"
              step="0.1"
              value={filters.maxRating}
              onChange={(e) => updateFilter('maxRating', e.target.value)}
              placeholder="10.0"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Critic Score Range */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Min Critic Score (%)
            </label>
            <input
              type="number"
              min="0"
              max="100"
              value={filters.minCriticScore}
              onChange={(e) => updateFilter('minCriticScore', e.target.value)}
              placeholder="0"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Max Critic Score (%)
            </label>
            <input
              type="number"
              min="0"
              max="100"
              value={filters.maxCriticScore}
              onChange={(e) => updateFilter('maxCriticScore', e.target.value)}
              placeholder="100"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Genre Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Genres
          </label>
          <div className="flex flex-wrap gap-2">
            {allGenres.map((genre) => (
              <button
                key={genre}
                onClick={() => toggleGenre(genre)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  filters.selectedGenres.includes(genre)
                    ? 'bg-red-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {genre}
              </button>
            ))}
          </div>
        </div>

        {/* Sort Options */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Sort By
            </label>
            <select
              value={filters.sortBy}
              onChange={(e) => updateFilter('sortBy', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
            >
              <option value="releaseDate">Release Date</option>
              <option value="rating">Rating</option>
              <option value="criticScore">Critic Score</option>
              <option value="title">Title</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Order
            </label>
            <select
              value={filters.sortOrder}
              onChange={(e) => updateFilter('sortOrder', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
            >
              <option value="desc">Descending</option>
              <option value="asc">Ascending</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}

