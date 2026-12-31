const authService = require('../services/authService');

async function register(req, res, next) {
  try {
    const data = await authService.register(req.validatedBody);
    res.status(201).json({
      success: true,
      message: 'User registered successfully.',
      data,
    });
  } catch (error) {
    next(error);
  }
}

async function login(req, res, next) {
  try {
    const data = await authService.login(req.validatedBody);
    res.status(200).json({
      success: true,
      message: 'Login successful.',
      data,
    });
  } catch (error) {
    next(error);
  }
}

async function getMe(req, res, next) {
  try {
    const user = await authService.getProfile(req.user.id);
    res.status(200).json({
      success: true,
      message: 'User profile fetched successfully.',
      data: user,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  register,
  login,
  getMe,
};
