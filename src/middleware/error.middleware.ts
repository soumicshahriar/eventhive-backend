import type { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError";

export const globalErrorHandler = (
  error: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  // Avoid sending another response if headers were already sent
  if (res.headersSent) {
    return next(error);
  }

  // Handle custom application errors
  if (error instanceof AppError) {
    return res.status(error.statusCode).json({
      success: false,
      message: error.message,
    });
  }

  // Handle unexpected server errors
  console.error("unexpected Error:", error);

  return res.status(500).json({
    success: false,
    message: "Internal Server Error",
  });
};
