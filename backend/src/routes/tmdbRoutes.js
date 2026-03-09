import express from 'express';
import axios from 'axios';
import Movie from '../models/Movie.js';

const router = express.Router();
const TMDB_BASE_URL = 'https://api.tmdb.org/3';

// Helper to construct the TMDB url and forward the request
const fetchFromTMDB = async (url, res) => {
  try {
    const response = await axios.get(url);
    res.json(response.data);
  } catch (error) {
    res.status(error.response?.status || 500).json({
      message: 'Error fetching from TMDB',
      data: error.response?.data || error.message
    });
  }
};

// @desc    Proxy trending
// @route   GET /api/tmdb/trending/:mediaType/:timeWindow
router.get('/trending/:mediaType/:timeWindow', async (req, res) => {
  const { mediaType, timeWindow } = req.params;
  const url = `${TMDB_BASE_URL}/trending/${mediaType}/${timeWindow}?api_key=${process.env.TMDB_API_KEY}`;
  await fetchFromTMDB(url, res);
});

// @desc    Proxy popular
// @route   GET /api/tmdb/:type/popular
router.get('/:type/popular', async (req, res) => {
  const { type } = req.params;
  const { page } = req.query;
  const url = `${TMDB_BASE_URL}/${type}/popular?api_key=${process.env.TMDB_API_KEY}&page=${page || 1}`;
  await fetchFromTMDB(url, res);
});

// @desc    Proxy search (Mixed Local & TMDB)
// @route   GET /api/tmdb/search/multi
router.get('/search/multi', async (req, res) => {
  const { query, page } = req.query;
  const pageNum = parseInt(page || 1);

  let localMovies = [];
  if (pageNum === 1) { // Only inject on page 1
    try {
      const dbMovies = await Movie.find({ title: { $regex: query, $options: 'i' } });
      localMovies = dbMovies.map(m => ({
        id: m._id.toString(),
        title: m.title,
        overview: m.description,
        poster_path: null,
        customPosterUrl: m.posterUrl,
        media_type: m.category || 'movie',
        isCustom: true,
        vote_average: 10.0,
      }));
    } catch (err) {
      console.error("Local search error", err);
    }
  }

  const url = `${TMDB_BASE_URL}/search/multi?api_key=${process.env.TMDB_API_KEY}&query=${encodeURIComponent(query)}&page=${pageNum}`;
  
  try {
    const response = await axios.get(url);
    const tmdbData = response.data;
    
    // Inject local movies at the top
    if (localMovies.length > 0) {
      tmdbData.results = [...localMovies, ...tmdbData.results];
    }
    
    res.json(tmdbData);
  } catch (error) {
    res.status(error.response?.status || 500).json({
      message: 'Error fetching from TMDB',
      data: error.response?.data || error.message
    });
  }
});

// @desc    Proxy details (Mixed Local & TMDB)
// @route   GET /api/tmdb/:type/:id
router.get('/:type/:id', async (req, res) => {
  const { type, id } = req.params;
  
  // Exclude proxy root routes to avoid conflict
  if (type === 'search' || type === 'trending') return;

  // Check if ID is a 24-char hex MongoDB string
  if (id && id.length === 24) {
    try {
      const localMovie = await Movie.findById(id);
      if (localMovie) {
        return res.json({
          id: localMovie._id.toString(),
          title: localMovie.title,
          overview: localMovie.description,
          release_date: localMovie.releaseDate,
          poster_path: null,
          customPosterUrl: localMovie.posterUrl,
          vote_average: 10.0,
          genres: [{ id: 1, name: localMovie.genre }],
          videos: {
            results: [{
              key: localMovie.trailerUrl.split('v=')[1] || localMovie.trailerUrl.split('/').pop(),
              site: 'YouTube',
              type: 'Trailer'
            }]
          }
        });
      }
    } catch (err) {
      console.error("Local movie detail error", err);
    }
  }

  const url = `${TMDB_BASE_URL}/${type}/${id}?api_key=${process.env.TMDB_API_KEY}&append_to_response=videos,credits`;
  await fetchFromTMDB(url, res);
});

export default router;
