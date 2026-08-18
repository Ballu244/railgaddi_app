import { sendSuccess, sendError } from '../utils/response.js';

// In-memory store for favorites
const favoritesStore = new Map();

export const getFavorites = async (req, res, next) => {
  try {
    const userId = req.user ? req.user._id : 'guest_user';
    const userFavs = favoritesStore.get(userId) || [];
    return sendSuccess(res, 'Favorites retrieved', userFavs);
  } catch (err) {
    next(err);
  }
};

export const addFavoriteTrain = async (req, res, next) => {
  try {
    const { trainNumber } = req.params;
    const userId = req.user ? req.user._id : 'guest_user';
    const userFavs = favoritesStore.get(userId) || [];

    const existingIndex = userFavs.findIndex(
      (f) => f.itemType === 'train' && f.trainNumber === trainNumber
    );

    if (existingIndex > -1) {
      userFavs.splice(existingIndex, 1);
      favoritesStore.set(userId, userFavs);
      return sendSuccess(res, 'Train removed from favorites', { isFavorite: false });
    }

    const newFav = {
      _id: 'fav_' + Date.now(),
      userId,
      itemType: 'train',
      trainNumber: trainNumber,
      trainName: `Train ${trainNumber}`,
      createdAt: new Date().toISOString(),
    };

    userFavs.push(newFav);
    favoritesStore.set(userId, userFavs);

    return sendSuccess(res, 'Train added to favorites', { isFavorite: true, favorite: newFav });
  } catch (err) {
    next(err);
  }
};

export const addFavoriteStation = async (req, res, next) => {
  try {
    const { stationCode } = req.params;
    const userId = req.user ? req.user._id : 'guest_user';
    const userFavs = favoritesStore.get(userId) || [];

    const existingIndex = userFavs.findIndex(
      (f) => f.itemType === 'station' && f.stationCode === stationCode.toUpperCase()
    );

    if (existingIndex > -1) {
      userFavs.splice(existingIndex, 1);
      favoritesStore.set(userId, userFavs);
      return sendSuccess(res, 'Station removed from favorites', { isFavorite: false });
    }

    const newFav = {
      _id: 'fav_' + Date.now(),
      userId,
      itemType: 'station',
      stationCode: stationCode.toUpperCase(),
      stationName: `Station ${stationCode.toUpperCase()}`,
      createdAt: new Date().toISOString(),
    };

    userFavs.push(newFav);
    favoritesStore.set(userId, userFavs);

    return sendSuccess(res, 'Station added to favorites', { isFavorite: true, favorite: newFav });
  } catch (err) {
    next(err);
  }
};
