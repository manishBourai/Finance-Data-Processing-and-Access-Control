import mongoose from "mongoose";
import { ApiError } from "../utils/ApiError.js";

export function notFoundHandler(_req, _res, next) {
  next(new ApiError(404, "Route not found"));
}

export function errorHandler(error, _req, res, _next) {
  if (error instanceof mongoose.Error.CastError) {
    return res.status(400).json({ message: "Invalid resource identifier" });
  }

  if (error instanceof ApiError) {
    return res.status(error.statusCode).json({
      message: error.message,
      details: error.details
    });
  }

  return res.status(500).json({
    message: "Internal server error"
  });
}
