const requiredEnv = [
  "NODE_ENV",
  "MONGO_URI",
  "DB_NAME",
  "ACCESS_TOKEN_SECRET",
  "MAIL_HOST",
  "MAIL_PORT",
  "MAIL_USER",
  "MAIL_PASS",
  "MAIL_FROM",
  "CLOUDINARY_CLOUD_NAME",
  "CLOUDINARY_API_KEY",
  "CLOUDINARY_API_SECRET",
];

const missingEnv = requiredEnv.filter((key) => !process.env[key]?.trim());

if (missingEnv.length) {
  throw new Error(
    `Missing required environment variables: ${missingEnv.join(", ")}`,
  );
}

const NODE_ENV = process.env.NODE_ENV.trim();

const allowedEnvironments = ["development", "production", "test"];

if (!allowedEnvironments.includes(NODE_ENV)) {
  throw new Error(`Invalid NODE_ENV: ${NODE_ENV}`);
}

const PORT = Number(process.env.PORT);
if (!Number.isInteger(PORT) || PORT < 1 || PORT > 65535) {
  throw new Error(`Invalid PORT: ${process.env.PORT}`);
}

const isProduction = process.env.NODE_ENV == "production";
const isTest = process.env.NODE_ENV == "test";

const missingRateLimitEnvs = ["RL_GLOBAL", "RL_AUTH", "RL_PUBLIC"].filter(
  (key) => !process.env[key]?.trim(),
);

if (missingRateLimitEnvs.length && isProduction) {
  throw new Error(
    `Missing required rate limit environment variables: ${missingRateLimitEnvs.join(", ")}`,
  );
}
