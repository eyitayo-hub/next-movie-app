"use client";

import { ErrorState } from "@/components/common/ErrorState";
import { LoadingState } from "@/components/common/LoadingState";
import { GeneralLayout } from "@/components/layouts/GeneralLayout";
import { useGetSeries } from "@/hooks/useTMDB";
import Link from "next/link";

export default function SeriesPage() {
    const { data, isLoading, error, refetch } = useGetSeries();

    return (
        <GeneralLayout>
            {isLoading ? (
                <LoadingState />
            ) : !isLoading && error ? (
                <ErrorState message={error.message} refetch={refetch} />
            ) : (
                <div className="max-w-7xl mx-auto">
                    <div className="space-y-6 p-5 sm:p-8">
                        <p className="font-bold text-4xl">Trending TV Series</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-3">
                            {data.results?.map((movie, index) => (
                                <Link key={index} href={`/series/${movie.id}`}>
                                    {movie.original_name}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </GeneralLayout>
    );
}
