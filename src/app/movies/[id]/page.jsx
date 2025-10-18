"use client";

import { ErrorState } from "@/components/common/ErrorState";
import { LoadingState } from "@/components/common/LoadingState";
import { CastList } from "@/components/movies/CastList";
import { CrewList } from "@/components/movies/CrewList";
import { MovieDetailsHeader } from "@/components/movies/MovieDetailsHeader";
import { useGetMoviesDetails } from "@/hooks/useTMDB";
import { useParams } from "next/navigation";

export default function MovieDetailsPage() {
    const { id } = useParams();
    const { data: movie, isLoading, error, refetch } = useGetMoviesDetails(id);

    return (
        <div>
            {isLoading ? (
                <LoadingState />
            ) : !isLoading && error ? (
                <ErrorState message={error.message} refetch={refetch} />
            ) : (
                <>
                    <MovieDetailsHeader movie={movie} />
                    <div className="p-5 mx-auto max-w-7xl space-y-6">
                        <CastList casts={movie?.credits?.cast ?? []} />
                        <CrewList crews={movie?.credits?.crew ?? []} />
                    </div>
                </>
            )}
        </div>
    );
}
