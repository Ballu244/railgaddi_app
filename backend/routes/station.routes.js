import express from 'express';
import { searchStations, getStationByCode } from '../controllers/station.controller.js';
import { validateStationCode } from '../middleware/validation.js';

const router = express.Router();

router.get('/search', searchStations);
router.get('/:stationCode', validateStationCode, getStationByCode);

export default router;
