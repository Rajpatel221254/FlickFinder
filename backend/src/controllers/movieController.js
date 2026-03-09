import Movie from '../models/Movie.js';

// @desc    Get all custom movies
// @route   GET /api/movies
// @access  Public
export const getMovies = async (req, res) => {
  try {
    const movies = await Movie.find({});
    res.json(movies);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Create a new movie
// @route   POST /api/movies
// @access  Private/Admin
export const createMovie = async (req, res) => {
  const { title, posterUrl, description, releaseDate, trailerUrl, genre, category, tmdbId } = req.body;

  try {
    const movie = new Movie({
      title,
      posterUrl,
      description,
      releaseDate,
      trailerUrl,
      genre,
      category,
      tmdbId
    });

    const createdMovie = await movie.save();
    res.status(201).json(createdMovie);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Update a movie
// @route   PUT /api/movies/:id
// @access  Private/Admin
export const updateMovie = async (req, res) => {
  const { title, posterUrl, description, releaseDate, trailerUrl, genre, category, tmdbId } = req.body;

  try {
    const movie = await Movie.findById(req.params.id);

    if (movie) {
      movie.title = title || movie.title;
      movie.posterUrl = posterUrl || movie.posterUrl;
      movie.description = description || movie.description;
      movie.releaseDate = releaseDate || movie.releaseDate;
      movie.trailerUrl = trailerUrl || movie.trailerUrl;
      movie.genre = genre || movie.genre;
      movie.category = category || movie.category;
      movie.tmdbId = tmdbId || movie.tmdbId;

      const updatedMovie = await movie.save();
      res.json(updatedMovie);
    } else {
      res.status(404).json({ message: 'Movie not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Delete a movie
// @route   DELETE /api/movies/:id
// @access  Private/Admin
export const deleteMovie = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (movie) {
      await Movie.deleteOne({ _id: movie._id });
      res.json({ message: 'Movie removed' });
    } else {
      res.status(404).json({ message: 'Movie not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
