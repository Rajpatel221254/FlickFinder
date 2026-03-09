import React, { useMemo } from 'react';
import { useGetTrendingQuery, useGetPopularQuery } from '../redux/tmdbApi';
import MovieRow from '../components/MovieRow';
import './Home.css';
import { Link } from 'react-router-dom';

const Home = () => {
  const { data: trendingMovies, isLoading: isTrendingLoading } = useGetTrendingQuery('movie', 'day');
  const { data: popularMovies, isLoading: isPopularLoading } = useGetPopularQuery({ type: 'movie', page: 1 });
  const { data: popularTv, isLoading: isTvLoading } = useGetPopularQuery({ type: 'tv', page: 1 });

  // Get a stable random trending movie for the Hero section
  const heroMovie = useMemo(() => {
    if (!trendingMovies?.results?.length) return null;
    return trendingMovies.results[Math.floor(Math.random() * Math.min(10, trendingMovies.results.length))];
  }, [trendingMovies]);

  return (
    <div className="home-page">
      {/* Hero Section */}
      {isTrendingLoading ? (
        <div className="hero-skeleton"></div>
      ) : heroMovie ? (
        <div 
          className="hero-section"
          style={{
            backgroundImage: `url(https://image.tmdb.org/t/p/original${heroMovie.backdrop_path})`
          }}
        >
          <div className="hero-overlay">
            <div className="hero-content">
              <h1 className="hero-title">{heroMovie.title || heroMovie.name}</h1>
              <p className="hero-overview">{heroMovie.overview}</p>
              <div className="hero-actions">
                <Link to={`/details/movie/${heroMovie.id}`} className="btn-play">
                  More Info
                </Link>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* Content Rows */}
      <div className="home-content">
        <MovieRow 
          title="Trending Today" 
          data={trendingMovies} 
          isLoading={isTrendingLoading} 
          type="movie"
        />
        <MovieRow 
          title="Popular Movies" 
          data={popularMovies} 
          isLoading={isPopularLoading} 
          type="movie"
        />
        <MovieRow 
          title="Popular TV Shows" 
          data={popularTv} 
          isLoading={isTvLoading} 
          type="tv"
        />
      </div>
    </div>
  );
};

export default Home;
