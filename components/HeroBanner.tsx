import { Movie } from "@/types/movie";
import Image from "next/image";
import Link from "next/link";

export default function HeroBanner({ movie }: { movie: Movie }) {
  const img = `${process.env.NEXT_PUBLIC_TMDB_IMAGE_BASE}${movie.backdrop_path || movie.poster_path}`;

  return (
    <div className="relative h-[85vh] w-full overflow-hidden">
      <Image
        src={img}
        alt={movie.title}
        fill
        priority
        className="object-cover scale-105 brightness-[0.75]"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-black/90" />
      <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-black/80 to-transparent" />

      <div className="absolute bottom-16 left-10 max-w-2xl">
        <h1 className="text-5xl font-extrabold tracking-wide drop-shadow-2xl mb-4">
          {movie.title}
        </h1>

        <p className="line-clamp-4 text-gray-200 text-lg leading-relaxed drop-shadow-xl">
          {movie.overview}
        </p>

        <Link
          href={`/movie/${movie.id}`}
          className="
            inline-block mt-6 px-6 py-3 rounded-lg
            bg-purple-600 hover:bg-purple-700
            text-white font-semibold text-lg
            shadow-lg hover:shadow-purple-500/40
            transition-all duration-300
          "
        >
          View Details →
        </Link>
      </div>
    </div>
  );
}
