import mongoose from 'mongoose';

const movieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  posterUrl: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  releaseDate: {
    type: String,
    required: true,
  },
  trailerUrl: {
    type: String,
    required: true,
  },
  genre: {
    type: String,
    required: true,
  },
  category: {
    type: String, // e.g. 'movie' or 'tv'
    required: true,
  },
  tmdbId: {
    type: String, // Optional, if linking to TMDB
  }
}, { timestamps: true });

const Movie = mongoose.model('Movie', movieSchema);
export default Movie;
