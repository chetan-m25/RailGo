export const errorHandler = (err, req, res, next) => {
  console.error("ERROR:", err.message);

  // DEFAULT STATUS CODE
  let statusCode =
    res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;

  // HANDLE MONGOOSE DUPLICATE KEY ERROR
  if (err.code === 11000) {
    statusCode = 400;
    err.message = "Email already exists";
  }

  // HANDLE INVALID JWT
  if (err.name === "JsonWebTokenError") {
    statusCode = 401;
    err.message = "Invalid token";
  }

  // HANDLE EXPIRED JWT
  if (err.name === "TokenExpiredError") {
    statusCode = 401;
    err.message = "Token expired";
  }

  const response = {
    success: false,
    message:
      process.env.NODE_ENV === "production"
        ? "Something went wrong"
        : err.message,
  };

  // SHOW STACK ONLY IN DEVELOPMENT
  if (process.env.NODE_ENV === "development") {
    response.stack = err.stack;
  }

  res.status(statusCode).json(response);
};
