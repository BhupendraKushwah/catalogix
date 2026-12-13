process.env.TZ = "0";
import "dotenv/config";

import express from "express";
import cors from "cors";
import morgan from "morgan";
import requestIp from "request-ip";
import userAgent from "express-useragent";
import cookieParser from "cookie-parser";

import "./configs/environment.config.js";
import "./configs/database.config.js";

import Route from "./routes/index.js";
import logError from "./utils/logger.utils.js";
import { globalLimiter } from "./middlewares/rateLimit.middleware.js";

const PORT = process.env.PORT;
const app = express();

const filepath = "server/server.js";

const allowedOrigins = ["http://localhost:5173"];

app.disable("etag");
app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
    exposedHeaders: [
      "Authorization",
      "content-disposition",
      "retry-after",
      "ratelimit",
      "ratelimit-policy",
    ],
  }),
);
app.use(express.json({ limit: "10mb" }));
app.use(cookieParser());
app.use(express.urlencoded({ limit: "10mb", extended: true }));
app.use(userAgent.express());
app.use(requestIp.mw());

if (["development", "test"].includes(process.env.NODE_ENV))
  app.use(morgan("dev"));

app.set("trust proxy", 1);

app.use(globalLimiter);
app.use("/api", Route);

app.use((req, res) => {
  const isDev = process.env.NODE_ENV === "development";

  res.status(404).json({
    success: false,
    message: isDev
      ? `Route not found: ${req.method} ${req.originalUrl}`
      : "The requested resource was not found.",
    ...(isDev && {
      path: req.originalUrl,
      method: req.method,
    }),
  });
});

// Error handler — after other middleware/routes
app.use((err, req, res, next) => {
  console.error(err.stack);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal server error",
  });
});

/* -------- Start the server on the specified port -------- */
app.listen(PORT, () => console.log(`Server running on ${PORT}`));

/* -------- Global Error Handling -------- */
process.on("uncaughtException", function (error, name) {
  logError(`${filepath} -> uncaughtException`, error, { name });
});
