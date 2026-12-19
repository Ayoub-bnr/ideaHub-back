import { ZodError } from "zod";
import logger from "../config/logger.js";

// Map known Prisma errors to HTTP responses.
const prismaErrors = {
  P2002: {
    status: 409,
    message: "A record with this value already exists",
  },
  P2025: {
    status: 404,
    message: "Record not found",
  },
};

const errorHandler = (err, req, res, next) => {
  // 1. Zod validation errors
  if (err instanceof ZodError) {
    return res.status(400).json({
      status: "error",
      message: "Validation failed",
      errors: err.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    });
  }

  // 2. Malformed JSON body
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({
      status: "error",
      message: "Invalid JSON in request body",
    });
  }

  // 3. Known Prisma errors
  const prismaError = prismaErrors[err.code];

  if (prismaError) {
    logger.warn({ err }, "Database request error");

    return res.status(prismaError.status).json({
      status: "error",
      message: prismaError.message,
    });
  }

  // 4. Determine the HTTP status code
  // Only accept expected client error status codes.
  const statusCode =
    Number.isInteger(err.statusCode) &&
    err.statusCode >= 400 &&
    err.statusCode < 500
      ? err.statusCode
      : 500;

  // 5. Log the error
  if (statusCode >= 500) {
    logger.error({ err }, "Unhandled server error");
  } else {
    logger.warn({ err }, "Request error");
  }

  // 6. Prepare the response
  const message =
    statusCode >= 500
      ? "Internal Server Error"
      : err.message || "Request failed";

  return res.status(statusCode).json({
    status: "error",
    message,
  });
};

export default errorHandler;
