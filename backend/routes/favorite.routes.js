import express from 'express';
import { getFavorites, addFavoriteTrain, addFavoriteStation } from '../controllers/favorite.controller.js';
import { optionalAuth } from '../middleware/auth.js';

const router = express.Router();

router.get('/', optionalAuth, getFavorites);
router.post('/train/:trainNumber', optionalAuth, addFavoriteTrain);
router.delete('/train/:trainNumber', optionalAuth, addFavoriteTrain);
router.post('/station/:stationCode', optionalAuth, addFavoriteStation);
router.delete('/station/:stationCode', optionalAuth, addFavoriteStation);

export default router;
