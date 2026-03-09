import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import axiosInstance from '../utils/axios';
import Loader from '../components/Loader';
import { Play } from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('favorites');
  const [favorites, setFavorites] = useState([]);
  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Helper to fetch TMDB details for an array of "type_id" strings
  const fetchDetailedItems = async (itemStrings) => {
    const promises = itemStrings.map(async (itemStr) => {
      const [type, id] = itemStr.split('_');
      try {
        // We use the proxy route directly since RTK Query hooks can't be called inside loops easily
        const res = await axiosInstance.get(`/tmdb/${type}/${id}`);
        return { ...res.data, __mediaType: type, __originalIdStr: itemStr };
      } catch (err) {
        console.error("Failed to fetch detailed item", itemStr);
        return null; // Ignore failed fetches
      }
    });
    
    const results = await Promise.all(promises);
    return results.filter(item => item !== null);
  };

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchUserData = async () => {
      try {
        setIsLoading(true);
        const favRes = await axiosInstance.get('/users/favorites');
        const histRes = await axiosInstance.get('/users/history');
        
        // Fetch full TMDB data for these IDs
        const detailedFavorites = await fetchDetailedItems(favRes.data);
        const detailedHistory = await fetchDetailedItems(histRes.data);

        setFavorites(detailedFavorites);
        setHistory(detailedHistory);
      } catch (error) {
        console.error("Error fetching user data", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserData();
  }, [user, navigate]);

  const renderItems = (items) => {
    if (items.length === 0) {
      return <div className="empty-state">No items found in this list.</div>;
    }

    return (
      <div className="dashboard-grid">
        {items.map((item) => {
          const type = item.__mediaType;
          const title = item.title || item.name;
          return (
            <Link to={`/details/${type}/${item.id}`} key={item.__originalIdStr} className="dash-card">
              <div className="dash-poster-wrap">
                <img 
                  src={item.poster_path ? `https://image.tmdb.org/t/p/w500${item.poster_path}` : 'https://via.placeholder.com/500x750?text=No+Poster'} 
                  alt={title} 
                  className="dash-poster-img"
                />
                <div className="dash-overlay">
                  <Play size={40} className="dash-play-icon" fill="currentColor" />
                </div>
              </div>
              <h3 className="dash-title">{title}</h3>
              <p className="dash-type">{type.toUpperCase()}</p>
            </Link>
          );
        })}
      </div>
    );
  };

  if (isLoading) return <Loader fullScreen />;

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Welcome, {user?.username}</h1>
        <p>Manage your favorites and watch history</p>
      </div>

      <div className="dashboard-tabs">
        <button 
          className={`tab-btn ${activeTab === 'favorites' ? 'active' : ''}`}
          onClick={() => setActiveTab('favorites')}
        >
          My Favorites ({favorites.length})
        </button>
        <button 
          className={`tab-btn ${activeTab === 'history' ? 'active' : ''}`}
          onClick={() => setActiveTab('history')}
        >
          Watch History ({history.length})
        </button>
      </div>

      <div className="dashboard-content">
        {activeTab === 'favorites' ? renderItems(favorites) : renderItems(history)}
      </div>
    </div>
  );
};

export default Dashboard;
