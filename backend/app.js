import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import swaggerUi from 'swagger-ui-express';
import fs from 'fs';

import authRoutes from './routes/auth.routes.js';
import trainRoutes from './routes/train.routes.js';
import stationRoutes from './routes/station.routes.js';
import weatherRoutes from './routes/weather.routes.js';
import favoriteRoutes from './routes/favorite.routes.js';
import historyRoutes from './routes/history.routes.js';
import adminRoutes from './routes/admin.routes.js';

import errorHandler from './middleware/errorHandler.js';
import { apiLimiter } from './middleware/rateLimiter.js';

const swaggerDocument = JSON.parse(fs.readFileSync(new URL('./swagger.json', import.meta.url)));

const app = express();

// Security Middlewares
app.use(helmet({
  contentSecurityPolicy: false,
}));
app.use(cors({
  origin: (origin, callback) => {
    // Allow mobile apps, local network origins, and configured CLIENT_URL
    callback(null, true);
  },
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(morgan('dev'));

// Rate limiting
app.use('/api', apiLimiter);

// API Documentation Endpoint
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'RailGADDi API (ES Modules) is running smoothly',
    timestamp: new Date().toISOString(),
  });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/trains', trainRoutes);
app.use('/api/stations', stationRoutes);
app.use('/api/weather', weatherRoutes);
app.use('/api/favorites', favoriteRoutes);
app.use('/api/search-history', historyRoutes);
app.use('/api/admin', adminRoutes);

// Centralized error handler
app.use(errorHandler);

export default app;
