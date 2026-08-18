import express from 'express';
import { getHistory, clearHistory } from '../controllers/history.controller.js';
import { optionalAuth } from '../middleware/auth.js';

const router = express.Router();

router.get('/', optionalAuth, getHistory);
router.delete('/', optionalAuth, clearHistory);

export default router;
