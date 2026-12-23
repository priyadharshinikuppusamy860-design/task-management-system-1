// Runs when no route matches the request
const notFound = (req, res) => {
  res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.originalUrl}` });
};

// Central error handler. Express 5 sends errors from async functions here automatically.
const errorHandler = (err, req, res, next) => {
  let statusCode = err.status || 500;
  let message = err.message;

  if (err.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((e) => (e.name === "CastError" ? `Invalid value for ${e.path}` : e.message))
      .join(", ");
  } else if (err.type === "entity.parse.failed") {
    statusCode = 400;
    message = "Invalid JSON in request body";
  } else if (statusCode === 500) {
    console.error(err);
    message = "Internal server error";
  }

  res.status(statusCode).json({ success: false, message });
};

module.exports = { notFound, errorHandler };
