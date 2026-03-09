import React from 'react';
import { Link } from 'react-router-dom';
import { MovieRowSkeleton } from './Skeleton';
import './MovieRow.css';

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

const MovieRow = ({ title, data, isLoading, type = 'movie' }) => {
  if (isLoading) return <MovieRowSkeleton />;
  if (!data || !data.results || data.results.length === 0) return null;

  return (
    <div className="movie-row-container">
      <h2 className="movie-row-title">{title}</h2>
      <div className="movie-row">
        {data.results.map((item) => (
          <Link to={`/details/${type}/${item.id}`} key={item.id} className="movie-card">
            <div className="movie-poster-wrap">
              <img 
                src={item.poster_path ? `${IMAGE_BASE_URL}${item.poster_path}` : 'https://via.placeholder.com/500x750?text=No+Poster'} 
                alt={item.title || item.name} 
                className="movie-poster"
                loading="lazy"
              />
              <div className="movie-card-overlay">
                <span className="movie-rating">★ {item.vote_average?.toFixed(1) || 'N/A'}</span>
              </div>
            </div>
            <h3 className="movie-title">{item.title || item.name}</h3>
            <p className="movie-year">
              {(item.release_date || item.first_air_date || '').substring(0, 4)}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default MovieRow;
