import express from 'express';
import { 
  getFavorites, addFavorite, removeFavorite, 
  getWatchHistory, addWatchHistory, 
  getUsers, deleteUser, banUser 
} from '../controllers/userController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/favorites')
  .get(protect, getFavorites)
  .post(protect, addFavorite);

router.delete('/favorites/:movieId', protect, removeFavorite);

router.route('/history')
  .get(protect, getWatchHistory)
  .post(protect, addWatchHistory);

// Admin routes
router.route('/')
  .get(protect, admin, getUsers);

router.route('/:id')
  .delete(protect, admin, deleteUser);

router.put('/:id/ban', protect, admin, banUser);

export default router;
