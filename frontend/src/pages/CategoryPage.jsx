import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { useGetPopularQuery } from '../redux/tmdbApi';
import { Link } from 'react-router-dom';
import Loader from '../components/Loader';
import { MovieCardSkeleton } from '../components/Skeleton';
import './CategoryPage.css';

const CategoryPage = ({ type, title }) => {
  const [page, setPage] = useState(1);
  const [movies, setMovies] = useState([]);
  const { data, isLoading, isFetching } = useGetPopularQuery({ type, page });
  const observer = useRef();
  
  // Reset when type changes
  const location = useLocation();
  useEffect(() => {
    setMovies([]);
    setPage(1);
  }, [location.pathname]);

  // Append data when page changes
  useEffect(() => {
    if (data?.results && data.page === page) {
      setMovies((prev) => {
        // Filter out duplicates just in case
        const newIds = new Set(prev.map(p => p.id));
        const uniqueNew = data.results.filter(m => !newIds.has(m.id));
        return [...prev, ...uniqueNew];
      });
    }
  }, [data, page]);

  const lastMovieElementRef = useCallback(node => {
    if (isLoading || isFetching) return;
    if (observer.current) observer.current.disconnect();
    
    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && data?.total_pages > page) {
        setPage(prevPage => prevPage + 1);
      }
    });
    
    if (node) observer.current.observe(node);
  }, [isLoading, isFetching, data, page]);

  return (
    <div className="category-page">
      <h1 className="category-title">{title}</h1>
      
      <div className="category-grid">
        {movies.map((item, index) => {
          const itemTitle = item.title || item.name;
          if (movies.length === index + 1) {
            return (
              <Link 
                to={`/details/${type}/${item.id}`} 
                key={`${item.id}-${index}`} 
                ref={lastMovieElementRef} 
                className="category-card"
              >
                <img 
                  src={item.poster_path ? `https://image.tmdb.org/t/p/w500${item.poster_path}` : 'https://via.placeholder.com/500x750?text=No+Poster'} 
                  alt={itemTitle} 
                  loading="lazy"
                />
                <div className="category-card-overlay">
                  <h4>{itemTitle}</h4>
                  <span className="rating">★ {item.vote_average?.toFixed(1) || 'N/A'}</span>
                </div>
              </Link>
            );
          } else {
            return (
              <Link 
                to={`/details/${type}/${item.id}`} 
                key={`${item.id}-${index}`} 
                className="category-card"
              >
                <img 
                  src={item.poster_path ? `https://image.tmdb.org/t/p/w500${item.poster_path}` : 'https://via.placeholder.com/500x750?text=No+Poster'} 
                  alt={itemTitle} 
                  loading="lazy"
                />
                <div className="category-card-overlay">
                  <h4>{itemTitle}</h4>
                  <span className="rating">★ {item.vote_average?.toFixed(1) || 'N/A'}</span>
                </div>
              </Link>
            );
          }
        })}
        
        {(isLoading || isFetching) && [...Array(10)].map((_, i) => <MovieCardSkeleton key={`skel-${i}`} />)}
      </div>
    </div>
  );
};

export default CategoryPage;
