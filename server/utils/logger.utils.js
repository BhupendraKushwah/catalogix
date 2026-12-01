import fs from "node:fs";
import path from "node:path";
import moment from "moment";
import util from "node:util";
import winston from "winston";
import DailyRotateFile from "winston-daily-rotate-file";

const logDir = path.resolve("logs");

fs.mkdirSync(logDir, { recursive: true });

const { createLogger, format, transports } = winston;

const isDevelopment = process.env.NODE_ENV === "development";

const cleanError = (error) => {
  if (!error) return { message: "Unknown error" };

  return {
    name: error.name || "Error",
    message: error.message || String(error),
    ...(error.code && { code: error.code }),
  };
};

const logger = createLogger({
  level: isDevelopment ? "debug" : "info",

  transports: [
    new transports.Console({
      level: "debug",
      format: format.printf(({ message }) => {
        return typeof message === "object"
          ? util.inspect(message, {
              depth: 5,
              colors: isDevelopment,
              compact: false,
            })
          : message;
      }),
    }),

    new DailyRotateFile({
      filename: path.join(logDir, "error-%DATE%.log"),
      datePattern: "DD-MM-YYYY",
      maxSize: "20m",
      maxFiles: "31d",
      level: "error",
      format: format.printf(({ message }) =>
        typeof message === "object"
          ? JSON.stringify(message, null, 2)
          : message,
      ),
    }),
  ],
});

/**
 * @param {string} location - File and function location
 * @param {Error} error - Mongoose error
 * @param {Object} info - Additional request information
 */
const logError = (location, error, info = {}) => {
  try {
    logger.error({
      Time: moment().format("DD MMM YYYY HH:mm:ss x"),
      location,
      level: "error",
      error: cleanError(error),
      info,
    });
  } catch (loggingError) {
    console.error("Logger failed:", loggingError.message);
  }
};

export default logError;
