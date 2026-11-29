import rateLimit from "express-rate-limit";
import httpCode from "../constants/https-status.constant.js";
import { RATE_LIMITS } from "../configs/rateLimit.config.js";
import Toasty from "../constants/Toasty.constant.js";

const make = ({ windowMs, limit, message, ...rest }) =>
  rateLimit({
    windowMs,
    limit,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    handler: (req, res) => {
      res.status(httpCode.TOO_MANY_REQUESTS).json({
        success: false,
        code: "TOO_MANY_REQUESTS",
        message,
      });
    },
    ...rest,
  });

export const globalLimiter = make({
  ...RATE_LIMITS.global,
  message: Toasty.RATE_LIMIT.GLOBAL_LIMIT_EXCEED,
});

export const authLimiter = make({
  ...RATE_LIMITS.auth,
  message: Toasty.RATE_LIMIT.AUTH_LIMIT_EXCEED,
  skipSuccessfulRequests: true,
});

export const publicLimiter = make({
  ...RATE_LIMITS.public,
  message: Toasty.RATE_LIMIT.PUBLIC_LIMIT_EXCEED,
});
