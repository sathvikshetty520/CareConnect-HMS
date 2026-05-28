const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;

  if (err.name === "ValidationError") {
    return res.status(400).json({
      status: "fail",
      message: Object.values(err.errors).map((item) => item.message).join(", ")
    });
  }

  if (err.code === 11000) {
    return res.status(409).json({
      status: "fail",
      message: "A record with that value already exists."
    });
  }

  if (err.name === "JsonWebTokenError" || err.name === "TokenExpiredError") {
    return res.status(401).json({
      status: "fail",
      message: "Invalid or expired token."
    });
  }

  res.status(statusCode).json({
    status: err.status || "error",
    message: err.message || "Something went wrong.",
    stack: process.env.NODE_ENV === "production" ? undefined : err.stack
  });
};

module.exports = errorHandler;
