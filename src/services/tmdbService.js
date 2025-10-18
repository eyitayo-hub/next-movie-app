import { axiosInstance } from "@/lib/axios";

export const fetchMovies = async () => {
    const response = await axiosInstance("discover/movie");

    return response.data;
};

export const fetchMovieDetails = async (id) => {
    const response = await axiosInstance(
        `movie/${id}?append_to_response=credits,keywords,videos`
    );

    return response.data;
};

export const fetchSeries = async () => {
    const response = await axiosInstance(`discover/tv`);

    return response.data;
};

export const fetchSeriesDetails = async (id) => {
    const response = await axiosInstance(
        `tv/${id}?append_to_response=credits,keywords,videos`
    );

    return response.data;
};
