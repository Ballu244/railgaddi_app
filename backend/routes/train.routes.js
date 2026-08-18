import express from 'express';
import {
  searchTrains,
  getTrainsBetween,
  getTrainByNumber,
  getLiveStatus,
  getTrainRoute,
} from '../controllers/train.controller.js';
import { validateTrainNumber } from '../middleware/validation.js';

const router = express.Router();

router.get('/search', searchTrains);
router.get('/between', getTrainsBetween);
router.get('/:trainNumber/status', validateTrainNumber, getLiveStatus);
router.get('/:trainNumber/route', validateTrainNumber, getTrainRoute);
router.get('/:trainNumber', validateTrainNumber, getTrainByNumber);

export default router;
