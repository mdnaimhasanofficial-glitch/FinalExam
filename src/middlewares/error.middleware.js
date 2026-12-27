// Express 5 e async function er error nije theke ekhane chole ase, try/catch lagbe na
import ApiError from "../utils/ApiError.js";

export const notFound = (req, res, next) =>
  next(new ApiError(404, `Route not found: ${req.originalUrl}`));

export const errorHandler = (err, req, res, next) => {
  let status = err.statusCode || 500;
  let message = err.message;

  if (err.name === "ValidationError") {
    status = 400;
    message = Object.values(err.errors).map((e) => e.message).join(", ");
  } else if (err.name === "CastError") {
    status = 400;
    message = `Invalid ${err.path}`;
  } else if (err.code === 11000) {
    status = 409;
    message = `${Object.keys(err.keyValue)[0]} already exists`;
  }

  if (status >= 500) {
    console.error(err);
    message = "Internal server error";
  }

  res.status(status).json({ success: false, message });
};
