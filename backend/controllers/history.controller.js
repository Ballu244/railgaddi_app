import { sendSuccess } from '../utils/response.js';

const searchHistoryStore = new Map();

export const getHistory = async (req, res, next) => {
  try {
    const userId = req.user ? req.user._id : 'guest_user';
    const history = searchHistoryStore.get(userId) || [];
    return sendSuccess(res, 'Search history fetched', history);
  } catch (err) {
    next(err);
  }
};

export const clearHistory = async (req, res, next) => {
  try {
    const userId = req.user ? req.user._id : 'guest_user';
    searchHistoryStore.set(userId, []);
    return sendSuccess(res, 'Search history cleared successfully');
  } catch (err) {
    next(err);
  }
};
