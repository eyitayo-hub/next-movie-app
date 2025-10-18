"use client";

import { ErrorState } from "@/components/common/ErrorState";
import { LoadingState } from "@/components/common/LoadingState";
import { useGetSeriesDetails } from "@/hooks/useTMDB";
import { useParams } from "next/navigation";

export default function SeriesDetailsPage() {
    const { id } = useParams();
    const { data, isLoading, error, refetch } = useGetSeriesDetails(id);

    return (
        <div>
            {isLoading ? (
                <LoadingState />
            ) : !isLoading && error ? (
                <ErrorState message={error.message} refetch={refetch} />
            ) : (
                <p>{data.original_name}</p>
            )}
        </div>
    );
}
