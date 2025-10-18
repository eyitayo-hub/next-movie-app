import {
    fetchMovieDetails,
    fetchMovies,
    fetchSeries,
    fetchSeriesDetails,
} from "@/services/tmdbService";
import { useQuery } from "@tanstack/react-query";

export const useGetMovies = () => {
    return useQuery({
        queryKey: ["movies"],
        queryFn: fetchMovies,
    });
};

export const useGetMoviesDetails = (id) => {
    return useQuery({
        queryKey: ["movies", id],
        queryFn: () => fetchMovieDetails(id),
    });
};

export const useGetSeries = () => {
    return useQuery({
        queryKey: ["series"],
        queryFn: fetchSeries,
    });
};

export const useGetSeriesDetails = (id) => {
    return useQuery({
        queryKey: ["series", id],
        queryFn: () => fetchSeriesDetails(id),
    });
};
