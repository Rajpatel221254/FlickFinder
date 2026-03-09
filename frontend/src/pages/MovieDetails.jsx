import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useGetDetailsQuery } from '../redux/tmdbApi';
import axiosInstance from '../utils/axios';
import Loader from '../components/Loader';
import TrailerModal from '../components/TrailerModal';
import { Play, Heart, Plus } from 'lucide-react';
import './MovieDetails.css';

const MovieDetails = () => {
  const { type, id } = useParams();
  const { data: item, isLoading, isError } = useGetDetailsQuery({ type, id });
  const { user } = useSelector((state) => state.auth);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    if (user) {
      axiosInstance.get('/users/favorites')
        .then(res => setFavorites(res.data))
        .catch(err => console.error('Failed to load favorites'));
    }
  }, [user]);

  useEffect(() => {
    // Add to watch history when opened
    if (user && item) {
      axiosInstance.post('/users/history', { movieId: `${type}_${id}` })
        .catch(err => console.error('Failed to log watch history'));
    }
  }, [user, item, type, id]);

  const movieIdStr = `${type}_${id}`;
  const isFavorite = favorites.includes(movieIdStr);

  const handleToggleFavorite = async () => {
    if (!user) {
      alert("Please login to add to favorites");
      return;
    }
    
    try {
      if (isFavorite) {
        await axiosInstance.delete(`/users/favorites/${movieIdStr}`);
        setFavorites(favorites.filter(fid => fid !== movieIdStr));
      } else {
        await axiosInstance.post('/users/favorites', { movieId: movieIdStr });
        setFavorites([...favorites, movieIdStr]);
      }
    } catch(e) {
       console.error(e);
       alert("Failed to update favorites");
    }
  };

  if (isLoading) return <Loader fullScreen />;
  if (isError || !item) return <div className="error-msg">Error loading details.</div>;

  const title = item.title || item.name;
  const releaseDate = item.release_date || item.first_air_date;
  const runtime = item.runtime || (item.episode_run_time ? item.episode_run_time[0] : null);
  
  // Find trailer
  const trailer = item.videos?.results?.find(vid => vid.type === 'Trailer' && vid.site === 'YouTube');
  
  return (
    <>
      <div 
        className="details-hero"
        style={{
          backgroundImage: `url(${item.customPosterUrl ? item.customPosterUrl : `https://image.tmdb.org/t/p/original${item.backdrop_path}`})`
        }}
      >
        <div className="details-overlay">
          <div className="details-content-container">
            <div className="details-poster-wrap">
              <img 
                src={item.customPosterUrl ? item.customPosterUrl : (item.poster_path ? `https://image.tmdb.org/t/p/w500${item.poster_path}` : 'https://via.placeholder.com/500x750?text=No+Poster')} 
                alt={title} 
                className="details-poster" 
              />
            </div>
            
            <div className="details-info">
              <h1 className="details-title">
                {title} <span className="details-year">({releaseDate?.substring(0,4)})</span>
              </h1>
              
              <div className="details-meta">
                <span className="details-rating">★ {item.vote_average?.toFixed(1)}</span>
                {runtime && <span>{runtime} min</span>}
                <div className="details-genres">
                  {item.genres?.map(genre => (
                    <span key={genre.id} className="genre-tag">{genre.name}</span>
                  ))}
                </div>
              </div>
              
              <p className="details-tagline">{item.tagline}</p>
              
              <div className="details-overview-section">
                <h3>Overview</h3>
                <p>{item.overview || "Description not available"}</p>
              </div>
              
              <div className="details-actions">
                <button 
                  className="btn-trailer" 
                  onClick={() => setIsModalOpen(true)}
                >
                  <Play size={20} fill="currentColor" /> Watch Trailer
                </button>
                <button className="btn-icon" onClick={handleToggleFavorite}>
                  <Heart size={24} color={isFavorite ? "var(--primary)" : "currentColor"} fill={isFavorite ? "var(--primary)" : "none"} />
                </button>
                <button className="btn-icon">
                  <Plus size={24} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <TrailerModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        videoKey={trailer?.key} 
      />
    </>
  );
};

export default MovieDetails;
