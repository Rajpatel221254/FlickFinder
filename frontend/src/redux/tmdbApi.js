import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// Using our local backend as a proxy to bypass ISP blocks on TMDB
const BASE_URL = 'http://127.0.0.1:5000/api/tmdb';

// Fisher-Yates shuffle algorithm to randomize array
const shuffleArray = (array) => {
  const newArr = [...array];
  for (let i = newArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
  }
  return newArr;
};

export const tmdbApi = createApi({
  reducerPath: 'tmdbApi',
  baseQuery: fetchBaseQuery({ baseUrl: BASE_URL }),
  endpoints: (builder) => ({
    getTrending: builder.query({
      query: (mediaType = 'all', timeWindow = 'week') => 
        `/trending/${mediaType}/${timeWindow}`,
      transformResponse: (response) => {
        // Shuffle the results array so the hero image and rows change on reload
        return {
          ...response,
          results: shuffleArray(response.results || [])
        };
      }
    }),
    getPopular: builder.query({
      query: ({ type = 'movie', page = 1 }) => 
        `/${type}/popular?page=${page}`,
      transformResponse: (response) => {
        // Shuffle the popular results too
        return {
          ...response,
          results: shuffleArray(response.results || [])
        };
      }
    }),
    getSearch: builder.query({
      query: ({ query, page = 1 }) => 
        `/search/multi?query=${query}&page=${page}`,
    }),
    getDetails: builder.query({
      query: ({ type, id }) => 
        `/${type}/${id}`,
    }),
  }),
});

export const {
  useGetTrendingQuery,
  useGetPopularQuery,
  useGetSearchQuery,
  useGetDetailsQuery,
} = tmdbApi;
