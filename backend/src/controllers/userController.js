import User from '../models/User.js';

// @desc    Get user favorites
// @route   GET /api/users/favorites
// @access  Private
export const getFavorites = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (user) {
      res.json(user.favorites);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Add movie to favorites
// @route   POST /api/users/favorites
// @access  Private
export const addFavorite = async (req, res) => {
  const { movieId } = req.body;
  try {
    const user = await User.findById(req.user.id);
    if (!user.favorites.includes(movieId)) {
      user.favorites.push(movieId);
      await user.save();
    }
    res.json(user.favorites);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Remove movie from favorites
// @route   DELETE /api/users/favorites/:movieId
// @access  Private
export const removeFavorite = async (req, res) => {
  const { movieId } = req.params;
  try {
    const user = await User.findById(req.user.id);
    user.favorites = user.favorites.filter((id) => id !== movieId);
    await user.save();
    res.json(user.favorites);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get user watch history
// @route   GET /api/users/history
// @access  Private
export const getWatchHistory = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (user) {
      res.json(user.watchHistory);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Add movie to watch history
// @route   POST /api/users/history
// @access  Private
export const addWatchHistory = async (req, res) => {
  const { movieId } = req.body;
  try {
    const user = await User.findById(req.user.id);
    
    // Remove if already exists to move to top, or just add if unique
    user.watchHistory.pull(movieId);
    user.watchHistory.unshift(movieId);
    
    // Keep only last 50 watched
    if (user.watchHistory.length > 50) {
      user.watchHistory.pop();
    }
    
    await user.save();
    res.json(user.watchHistory);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get all users (admin)
// @route   GET /api/users
// @access  Private/Admin
export const getUsers = async (req, res) => {
  try {
    const users = await User.find({}).select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Delete user
// @route   DELETE /api/users/:id
// @access  Private/Admin
export const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (user) {
      await User.deleteOne({ _id: user._id });
      res.json({ message: 'User removed' });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Ban user (toggle role or status - we can just switch role to banned if we want, or add isBanned field)
// @route   PUT /api/users/:id/ban
// @access  Private/Admin
export const banUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (user) {
      // For simplicity, let's just add an isBanned field or change role to 'banned'
      user.role = user.role === 'banned' ? 'user' : 'banned';
      await user.save();
      res.json({ message: `User status updated to ${user.role}` });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
