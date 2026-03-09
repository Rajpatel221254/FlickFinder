import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../utils/axios';
import Loader from '../components/Loader';
import { Trash2, Edit, Ban } from 'lucide-react';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('movies');
  const [users, setUsers] = useState([]);
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Form states for new movie
  const [movieForm, setMovieForm] = useState({
    title: '', posterUrl: '', description: '', releaseDate: '',
    trailerUrl: '', genre: '', category: 'movie', tmdbId: ''
  });

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
      return;
    }

    const fetchData = async () => {
      try {
        setIsLoading(true);
        const [usersRes, moviesRes] = await Promise.all([
          axiosInstance.get('/users'),
          axiosInstance.get('/movies')
        ]);
        setUsers(usersRes.data);
        setMovies(moviesRes.data);
      } catch (error) {
        console.error("Error fetching admin data", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [user, navigate]);

  const handleDeleteUser = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await axiosInstance.delete(`/users/${id}`);
        setUsers(users.filter(u => u._id !== id));
      } catch (err) { alert(err.message); }
    }
  };

  const handleBanUser = async (id) => {
    try {
      await axiosInstance.put(`/users/${id}/ban`);
      setUsers(users.map(u => 
        u._id === id ? { ...u, role: u.role === 'banned' ? 'user' : 'banned' } : u
      ));
    } catch (err) { alert(err.message); }
  };

  const handleAddMovie = async (e) => {
    e.preventDefault();
    try {
      const res = await axiosInstance.post('/movies', movieForm);
      setMovies([...movies, res.data]);
      setMovieForm({
        title: '', posterUrl: '', description: '', releaseDate: '',
        trailerUrl: '', genre: '', category: 'movie', tmdbId: ''
      });
      alert('Movie added successfully');
    } catch (err) { alert(err.message); }
  };

  const handleDeleteMovie = async (id) => {
    if (window.confirm("Are you sure you want to delete this movie?")) {
      try {
        await axiosInstance.delete(`/movies/${id}`);
        setMovies(movies.filter(m => m._id !== id));
      } catch (err) { alert(err.message); }
    }
  };

  if (isLoading) return <Loader fullScreen />;

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
      </div>

      <div className="admin-tabs">
        <button className={`tab-btn ${activeTab === 'movies' ? 'active' : ''}`} onClick={() => setActiveTab('movies')}>
          Manage Movies
        </button>
        <button className={`tab-btn ${activeTab === 'users' ? 'active' : ''}`} onClick={() => setActiveTab('users')}>
          Manage Users
        </button>
      </div>

      <div className="admin-content">
        {activeTab === 'movies' && (
          <div className="admin-movies-section">
            <div className="admin-form-container glass-panel">
              <h2>Add New Movie</h2>
              <form onSubmit={handleAddMovie} className="admin-form">
                <div className="form-row">
                  <input type="text" placeholder="Title" required value={movieForm.title} onChange={e => setMovieForm({...movieForm, title: e.target.value})} />
                  <input type="text" placeholder="Poster URL" required value={movieForm.posterUrl} onChange={e => setMovieForm({...movieForm, posterUrl: e.target.value})} />
                </div>
                <input type="text" placeholder="Description" required value={movieForm.description} onChange={e => setMovieForm({...movieForm, description: e.target.value})} />
                <div className="form-row">
                  <input type="date" required value={movieForm.releaseDate} onChange={e => setMovieForm({...movieForm, releaseDate: e.target.value})} />
                  <input type="text" placeholder="Trailer YouTube URL" required value={movieForm.trailerUrl} onChange={e => setMovieForm({...movieForm, trailerUrl: e.target.value})} />
                </div>
                <div className="form-row">
                  <input type="text" placeholder="Genre" required value={movieForm.genre} onChange={e => setMovieForm({...movieForm, genre: e.target.value})} />
                  <select value={movieForm.category} onChange={e => setMovieForm({...movieForm, category: e.target.value})}>
                    <option value="movie">Movie</option>
                    <option value="tv">TV Show</option>
                  </select>
                </div>
                <button type="submit" className="btn-admin-submit">Add Content</button>
              </form>
            </div>

            <div className="data-table-container glass-panel">
              <h2>Custom Movie Library</h2>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Category</th>
                    <th>Genre</th>
                    <th>Release Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {movies.map(movie => (
                    <tr key={movie._id}>
                      <td data-label="Title">{movie.title}</td>
                      <td data-label="Category">{movie.category}</td>
                      <td data-label="Genre">{movie.genre}</td>
                      <td data-label="Release Date">{movie.releaseDate}</td>
                      <td className="actions-cell" data-label="Actions">
                        <button className="btn-action edit"><Edit size={16} /></button>
                        <button className="btn-action delete" onClick={() => handleDeleteMovie(movie._id)}><Trash2 size={16} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="data-table-container glass-panel">
            <h2>User Management</h2>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Username</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Joined</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u._id}>
                    <td data-label="Username">{u.username}</td>
                    <td data-label="Email">{u.email}</td>
                    <td data-label="Role">
                      <span className={`role-badge ${u.role}`}>{u.role}</span>
                    </td>
                    <td data-label="Joined">{new Date(u.createdAt).toLocaleDateString()}</td>
                    <td className="actions-cell" data-label="Actions">
                      {u.role !== 'admin' && (
                        <>
                          <button className="btn-action warn" onClick={() => handleBanUser(u._id)} title="Ban/Unban User">
                            <Ban size={16} />
                          </button>
                          <button className="btn-action delete" onClick={() => handleDeleteUser(u._id)} title="Delete User">
                            <Trash2 size={16} />
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
