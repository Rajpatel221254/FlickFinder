import React, { useState, useEffect } from 'react';
import { useGetSearchQuery } from '../redux/tmdbApi';
import { Link } from 'react-router-dom';
import Loader from '../components/Loader';
import { Search as SearchIcon } from 'lucide-react';
import './Search.css';

// Debounce hook
function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debouncedValue;
}

const Search = () => {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 500); // 500ms debounce
  const { data, isLoading } = useGetSearchQuery({ query: debouncedQuery, page: 1 }, { skip: !debouncedQuery });

  return (
    <div className="search-page">
      <div className="search-header">
        <h1>Search Movies, TV Shows, and People</h1>
        <div className="search-input-container">
          <SearchIcon className="search-icon-input" size={24} />
          <input
            type="text"
            className="search-input"
            placeholder="Type to search..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
        </div>
      </div>

      <div className="search-results-container">
        {isLoading && <Loader />}
        
        {!isLoading && debouncedQuery && data?.results?.length === 0 && (
          <div className="no-results">
            <h2>No results found for "{debouncedQuery}"</h2>
          </div>
        )}

        {!isLoading && data?.results?.length > 0 && (
          <div className="search-grid">
            {data.results.map((item) => {
              if (item.media_type === 'person') return null; // Can render person optionally
              
              const title = item.title || item.name;
              const type = item.media_type || (item.title ? 'movie' : 'tv');

              return (
                <Link to={`/details/${type}/${item.id}`} key={item.id} className="search-card">
                  <div className="search-poster-wrap">
                    <img 
                      src={item.customPosterUrl ? item.customPosterUrl : (item.poster_path ? `https://image.tmdb.org/t/p/w500${item.poster_path}` : 'https://via.placeholder.com/500x750?text=No+Image')} 
                      alt={title} 
                      className="search-poster"
                    />
                    <div className="search-card-overlay">
                      <span className="search-rating">★ {item.vote_average?.toFixed(1) || 'N/A'}</span>
                    </div>
                  </div>
                  <h3 className="search-title">{title}</h3>
                  <p className="search-type">{type.toUpperCase()}</p>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Search;
