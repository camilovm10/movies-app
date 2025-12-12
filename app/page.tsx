import Navigation from './components/Navigation';
import MovieCard from './components/MovieCard';
import { movies } from './data/movies';

export default function Home() {
  // Get the 4 most recent movies for highlights
  const recentMovies = [...movies]
    .sort((a, b) => new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime())
    .slice(0, 4);

  // Get top rated movies for additional highlights
  const topRated = [...movies]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 6);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <section className="mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Discover the Best Movies
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            Your trusted source for movie reviews and ratings. Find your next favorite film from critics and audiences worldwide.
          </p>
        </section>

        {/* Recent Highlights */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Recent Releases</h2>
            <a href="/movies" className="text-red-600 hover:text-red-700 font-medium text-sm">
              View All →
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recentMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </section>

        {/* Top Rated */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Top Rated</h2>
            <a href="/movies" className="text-red-600 hover:text-red-700 font-medium text-sm">
              View All →
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
            {topRated.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
