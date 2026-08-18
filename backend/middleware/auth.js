import jwt from 'jsonwebtoken';
import { sendError } from '../utils/response.js';

export const protect = async (req, res, next) => {
  let token;

  if (req.cookies && req.cookies.token) {
    token = req.cookies.token;
  } else if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return sendError(res, 'Not authorized to access this route', 401);
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'RailGaDDi_super_secret_jwt_key_2026');
    req.user = {
      _id: decoded.id,
      name: decoded.name || 'User',
      email: decoded.email || '',
      role: decoded.role || 'user'
    };
    next();
  } catch (err) {
    return sendError(res, 'Not authorized, invalid or expired session token', 401);
  }
};

export const optionalAuth = async (req, res, next) => {
  let token;
  if (req.cookies && req.cookies.token) {
    token = req.cookies.token;
  } else if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'RailGaDDi_super_secret_jwt_key_2026');
      req.user = {
        _id: decoded.id,
        name: decoded.name || 'User',
        email: decoded.email || '',
        role: decoded.role || 'user'
      };
    } catch (e) {
      req.user = null;
    }
  }
  next();
};

export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return sendError(res, `User role ${req.user ? req.user.role : 'guest'} is not authorized`, 403);
    }
    next();
  };
};
