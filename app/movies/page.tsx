'use client';

import { useState, useMemo } from 'react';
import Navigation from '../components/Navigation';
import MovieCard from '../components/MovieCard';
import MovieFilters, { FilterState } from '../components/MovieFilters';
import { movies } from '../data/movies';

export default function MoviesPage() {
  const [filters, setFilters] = useState<FilterState>({
    searchTitle: '',
    minRating: '',
    maxRating: '',
    minCriticScore: '',
    maxCriticScore: '',
    selectedGenres: [],
    sortBy: 'releaseDate',
    sortOrder: 'desc',
  });

  const filteredAndSortedMovies = useMemo(() => {
    let result = [...movies];

    // Filter by title
    if (filters.searchTitle) {
      const searchLower = filters.searchTitle.toLowerCase();
      result = result.filter(movie =>
        movie.title.toLowerCase().includes(searchLower)
      );
    }

    // Filter by rating range
    if (filters.minRating) {
      const minRating = parseFloat(filters.minRating);
      result = result.filter(movie => movie.rating >= minRating);
    }
    if (filters.maxRating) {
      const maxRating = parseFloat(filters.maxRating);
      result = result.filter(movie => movie.rating <= maxRating);
    }

    // Filter by critic score range
    if (filters.minCriticScore) {
      const minScore = parseInt(filters.minCriticScore);
      result = result.filter(movie => movie.criticScore >= minScore);
    }
    if (filters.maxCriticScore) {
      const maxScore = parseInt(filters.maxCriticScore);
      result = result.filter(movie => movie.criticScore <= maxScore);
    }

    // Filter by genres
    if (filters.selectedGenres.length > 0) {
      result = result.filter(movie =>
        filters.selectedGenres.some(genre => movie.genre.includes(genre))
      );
    }

    // Sort
    result.sort((a, b) => {
      let aValue: any;
      let bValue: any;

      switch (filters.sortBy) {
        case 'title':
          aValue = a.title.toLowerCase();
          bValue = b.title.toLowerCase();
          break;
        case 'rating':
          aValue = a.rating;
          bValue = b.rating;
          break;
        case 'criticScore':
          aValue = a.criticScore;
          bValue = b.criticScore;
          break;
        case 'releaseDate':
        default:
          aValue = new Date(a.releaseDate).getTime();
          bValue = new Date(b.releaseDate).getTime();
          break;
      }

      if (filters.sortOrder === 'asc') {
        return aValue > bValue ? 1 : aValue < bValue ? -1 : 0;
      } else {
        return aValue < bValue ? 1 : aValue > bValue ? -1 : 0;
      }
    });

    return result;
  }, [filters]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            All Movies
          </h1>
          <p className="text-lg text-gray-600">
            Browse our complete collection of movie reviews and ratings
          </p>
        </div>

        <MovieFilters
          movies={movies}
          filters={filters}
          onFiltersChange={setFilters}
        />

        <div className="mb-4 text-sm text-gray-600">
          Showing {filteredAndSortedMovies.length} of {movies.length} movies
        </div>

        {filteredAndSortedMovies.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredAndSortedMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No movies found matching your filters.</p>
            <p className="text-gray-400 text-sm mt-2">Try adjusting your search criteria.</p>
          </div>
        )}
      </main>
    </div>
  );
}
