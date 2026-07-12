// middlewares/errorHandler.js — Global error handler
// Any error passed to next(error) in a controller ends up here.
// This prevents the app from crashing and always returns a clean JSON response.

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  // Log the error stack for debugging (only visible in the server terminal)
  console.error('💥 Error:', err.stack || err.message);

  // Use the status code set on the error, or default to 500
  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
};

module.exports = errorHandler;
