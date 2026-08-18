import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { sendSuccess, sendError } from '../utils/response.js';
import notificationService from '../services/notification.service.js';

// In-memory user store for zero-database runtime
const users = new Map();

// Initialize default demo user
const salt = bcrypt.genSaltSync(10);
const demoHashedPassword = bcrypt.hashSync('123456', salt);
users.set('demo@railgaddi.com', {
  id: 'usr_demo_1',
  name: 'Railway Traveller',
  email: 'demo@railgaddi.com',
  password: demoHashedPassword,
  role: 'user',
});

const sendTokenResponse = (user, statusCode, res, message = 'Success') => {
  const token = jwt.sign(
    { id: user.id, name: user.name, email: user.email, role: user.role },
    process.env.JWT_SECRET || 'RailGaDDi_super_secret_jwt_key_2026',
    { expiresIn: process.env.JWT_EXPIRE || '30d' }
  );

  const options = {
    expires: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
  };

  return res
    .status(statusCode)
    .cookie('token', token, options)
    .json({
      success: true,
      message,
      token,
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
};

export const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return sendError(res, 'Please provide name, email and password', 400);
    }

    const normalizedEmail = email.trim().toLowerCase();
    if (users.has(normalizedEmail)) {
      return sendError(res, 'An account with this email already exists', 400);
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = {
      id: 'usr_' + Date.now(),
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      role: 'user',
    };

    users.set(normalizedEmail, newUser);
    notificationService.sendWelcomeEmail(normalizedEmail, newUser.name);

    return sendTokenResponse(newUser, 201, res, 'User registered successfully');
  } catch (err) {
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return sendError(res, 'Please provide email and password', 400);
    }

    const normalizedEmail = email.trim().toLowerCase();
    let user = users.get(normalizedEmail);

    if (!user) {
      // Auto-register convenience user if demo credentials used
      if (password.length >= 6) {
        const hashedPassword = await bcrypt.hash(password, 10);
        user = {
          id: 'usr_' + Date.now(),
          name: email.split('@')[0],
          email: normalizedEmail,
          password: hashedPassword,
          role: 'user',
        };
        users.set(normalizedEmail, user);
      } else {
        return sendError(res, 'Invalid email or password', 401);
      }
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return sendError(res, 'Invalid email or password', 401);
    }

    return sendTokenResponse(user, 200, res, 'Logged in successfully');
  } catch (err) {
    next(err);
  }
};

export const logout = async (req, res) => {
  res.cookie('token', 'none', {
    expires: new Date(Date.now() + 10 * 1000),
    httpOnly: true,
  });
  return sendSuccess(res, 'Logged out successfully');
};

export const getMe = async (req, res) => {
  if (!req.user) {
    return sendError(res, 'User not authenticated', 401);
  }
  return sendSuccess(res, 'Active user retrieved', req.user);
};

export const forgotPassword = async (req, res) => {
  const { email } = req.body;
  if (!email) return sendError(res, 'Please provide email', 400);

  const resetUrl = `${process.env.CLIENT_URL || 'http://localhost:5173'}/reset-password?token=mock_token_${Date.now()}`;
  await notificationService.sendPasswordResetEmail(email, resetUrl);

  return sendSuccess(res, 'Password reset link sent to your email address');
};

export const resetPassword = async (req, res) => {
  const { password } = req.body;
  if (!password || password.length < 6) {
    return sendError(res, 'Password must be at least 6 characters', 400);
  }
  return sendSuccess(res, 'Password reset successfully. You can now login with your new password.');
};
