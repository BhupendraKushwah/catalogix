process.env.TZ = "0";
import "dotenv/config";

import express from "express";
import cors from "cors";
import morgan from "morgan";
import requestIp from "request-ip";
import userAgent from "express-useragent";
import "./configs/database.config.js";

const PORT = process.env.PORT;
const app = express();

const filePath = "server/server.js";

app.disable("etag");
app.use(
  cors({
    exposedHeaders: ["vault", "content-disposition"],
  }),
);
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));
app.use(userAgent.express());
app.use(requestIp.mw());

if (["development", "test"].includes(process.env.NODE_ENV))
  app.use(morgan("dev"));

app.get("/api", (req, res) => {
  res.json({ message: "API is running" });
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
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
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));

/* -------- Global Error Handling -------- */
process.on("uncaughtException", function (error, name) {
  log(`${filePath} -> uncaughtException`, error, { name });
});
