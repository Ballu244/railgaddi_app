import { sendError } from '../utils/response.js';

export const validateTrainNumber = (req, res, next) => {
  const trainNumber = req.params.trainNumber || req.query.trainNumber;
  if (!trainNumber || !/^\d{5}$/.test(trainNumber.trim())) {
    return sendError(res, 'Invalid train number. Indian train numbers must be 5 digits (e.g., 12345)', 400);
  }
  next();
};

export const validateStationCode = (req, res, next) => {
  const stationCode = req.params.stationCode || req.query.stationCode;
  if (!stationCode || stationCode.trim().length < 2) {
    return sendError(res, 'Invalid station code provided', 400);
  }
  next();
};
