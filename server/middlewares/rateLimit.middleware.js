import rateLimit from "express-rate-limit";
import HttpStatus from "../constants/http-status.constant.js";
import { RATE_LIMITS } from "../configs/rateLimit.config.js";
import Toasty from "../constants/toasty.constant.js";

const make = ({ windowMs, limit, message, ...rest }) =>
  rateLimit({
    windowMs,
    limit,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    handler: (req, res) => {
      res.status(HttpStatus.TOO_MANY_REQUESTS).json({
        success: false,
        code: "TOO_MANY_REQUESTS",
        message,
      });
    },
    ...rest,
  });

export const globalLimiter = make({
  ...RATE_LIMITS.global,
  message: Toasty.RATE_LIMIT.GLOBAL_LIMIT_EXCEEDED,
});

export const authLimiter = make({
  ...RATE_LIMITS.auth,
  message: Toasty.RATE_LIMIT.AUTH_LIMIT_EXCEEDED,
  skipSuccessfulRequests: true,
});

export const publicLimiter = make({
  ...RATE_LIMITS.public,
  message: Toasty.RATE_LIMIT.PUBLIC_LIMIT_EXCEEDED,
});
