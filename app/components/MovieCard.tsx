import Image from 'next/image';
import Link from 'next/link';
import { Movie } from '../types/movie';

interface MovieCardProps {
  movie: Movie;
  featured?: boolean;
}

export default function MovieCard({ movie, featured = false }: MovieCardProps) {
  const getRatingColor = (score: number) => {
    if (score >= 70) return 'text-green-600 bg-green-50';
    if (score >= 50) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  return (
    <Link href={`/movies/${movie.id}`} className="group">
      <div className={`relative overflow-hidden rounded-xl bg-white shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${featured ? 'h-full' : ''}`}>
        <div className={`relative ${featured ? 'h-96' : 'h-64'} w-full overflow-hidden`}>
          <Image
            src={movie.thumbnail}
            alt={movie.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-110"
            sizes={featured ? '(max-width: 768px) 100vw, 50vw' : '(max-width: 640px) 50vw, 25vw'}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0" />
          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex items-center gap-2 mb-2">
              <div className={`px-2 py-1 rounded-md text-xs font-bold ${getRatingColor(movie.criticScore)}`}>
                {movie.criticScore}%
              </div>
              <div className={`px-2 py-1 rounded-md text-xs font-bold ${getRatingColor(movie.audienceScore)}`}>
                {movie.audienceScore}%
              </div>
            </div>
          </div>
        </div>
        <div className="p-4">
          <h3 className={`font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-red-600 transition-colors ${featured ? 'text-xl' : 'text-lg'}`}>
            {movie.title}
          </h3>
          <p className={`text-gray-600 line-clamp-2 ${featured ? 'text-sm' : 'text-xs'}`}>
            {movie.description}
          </p>
          <div className="mt-3 flex items-center justify-between">
            <div className="flex items-center gap-1">
              <svg className="w-4 h-4 text-yellow-500 fill-current" viewBox="0 0 20 20">
                <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
              </svg>
              <span className="text-sm font-semibold text-gray-700">{movie.rating.toFixed(1)}</span>
            </div>
            <span className="text-xs text-gray-500">{movie.releaseDate.split('-')[0]}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

