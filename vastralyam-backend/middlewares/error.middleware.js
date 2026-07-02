// Catch-all 404 handler
const notFound = (req, res, next) => {
  const error = new Error(`Route not found - ${req.originalUrl}`);
  res.status(404);
  next(error);
};

// Central error handler — must be registered LAST in app.js
const errorHandler = (err, req, res, next) => {
  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  let message = err.message || "Internal Server Error";

  // Supabase/Postgres unique violation
  if (err.code === "23505") {
    statusCode = 409;
    message = "Duplicate value violates a unique constraint";
  }

  // Foreign key violation
  if (err.code === "23503") {
    statusCode = 400;
    message = "Related record not found (foreign key violation)";
  }

  res.status(statusCode).json({
    success: false,
    message,
    stack: process.env.NODE_ENV === "production" ? undefined : err.stack,
  });
};

module.exports = { notFound, errorHandler };
