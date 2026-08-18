import railwayService from '../services/railway.service.js';
import { sendSuccess, sendError } from '../utils/response.js';

export const searchTrains = async (req, res, next) => {
  try {
    const query = req.query.q || req.query.query || '';
    const trains = await railwayService.searchTrains(query);
    return sendSuccess(res, `Found ${trains.length} trains`, trains);
  } catch (err) {
    next(err);
  }
};

export const getTrainsBetween = async (req, res, next) => {
  try {
    const from = req.query.from || req.query.source;
    const to = req.query.to || req.query.destination;

    if (!from || !to) {
      return sendError(res, 'Both "from" and "to" station codes are required', 400);
    }

    const trains = await railwayService.getTrainsBetweenStations(from, to);
    return sendSuccess(res, `Found ${trains.length} trains between ${from} and ${to}`, trains);
  } catch (err) {
    next(err);
  }
};

export const getTrainByNumber = async (req, res, next) => {
  try {
    const { trainNumber } = req.params;
    const train = await railwayService.getTrainByNumber(trainNumber);

    if (!train) {
      return sendError(res, `Train with number ${trainNumber} not found`, 404);
    }

    return sendSuccess(res, 'Train details fetched successfully', train);
  } catch (err) {
    next(err);
  }
};

export const getLiveStatus = async (req, res, next) => {
  try {
    const { trainNumber } = req.params;
    const liveData = await railwayService.getLiveStatus(trainNumber);
    return sendSuccess(res, 'Live status fetched successfully', liveData);
  } catch (err) {
    if (err.message && err.message.includes('not found')) {
      return sendError(res, err.message, 404);
    }
    return sendError(res, err.message || 'Unable to fetch train status', 500);
  }
};

export const getTrainRoute = async (req, res, next) => {
  try {
    const { trainNumber } = req.params;
    const train = await railwayService.getTrainByNumber(trainNumber);

    if (!train) {
      return sendError(res, `Train ${trainNumber} not found`, 404);
    }

    return sendSuccess(res, 'Train route retrieved', {
      trainNumber: train.trainNumber,
      trainName: train.trainName,
      route: train.route,
    });
  } catch (err) {
    next(err);
  }
};
