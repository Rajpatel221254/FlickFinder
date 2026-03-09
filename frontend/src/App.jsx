import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import MovieDetails from './pages/MovieDetails';
import Dashboard from './pages/Dashboard';
import Search from './pages/Search';
import AdminDashboard from './pages/AdminDashboard';
import CategoryPage from './pages/CategoryPage';

function App() {
  return (
    <div className="app-container" style={{ padding: 0 }}>
      <Navbar />
      <main className="main-content" style={{ width: '100%' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movies" element={<CategoryPage type="movie" title="Discover Movies" />} />
          <Route path="/tvshows" element={<CategoryPage type="tv" title="Popular TV Shows" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/details/:type/:id" element={<MovieDetails />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/search" element={<Search />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
