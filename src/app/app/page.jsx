"use client";
import { ErrorState } from "@/components/common/ErrorState";
import { LoadingState } from "@/components/common/LoadingState";
import { GeneralLayout } from "@/components/layouts/GeneralLayout";
import { MovieCard } from "@/components/movies/MovieCard";
import { useGetMovies } from "@/hooks/useTMDB";
import Link from "next/link";
export default function Home() {
  const { data, isLoading, error, refetch } = useGetMovies();
  return (
    <GeneralLayout>
      {isLoading ? (
        <LoadingState />
      ) : !isLoading && error ? (
        <ErrorState message={error.message} refetch={refetch} />
      ) : (
        <div className="max-w-7xl mx-auto">
          <div className="space-y-6 px-5 sm:px-8">
            <p className="font-bold text-4xl">Trending Movies</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-3">
              {data.results?.map((movie, index) => (
                <MovieCard key={index} movie={movie} />
              ))}
            </div>
          </div>
          <div className="text-center fixed bottom-4 left-0 right-0">
            <Link
              href="/faq"
              className="box-border size-32 border-4 p-4 bg-gray-800 rounded-full border-blue-900 "
            >
              FAQ
            </Link>
          </div>
        </div>
      )}
    </GeneralLayout>
  );
}
