import logError from "./logger.utils.js";
import HttpStatus from "../constants/http-status.constant.js";
import Toasty from "../constants/toasty.constant.js";

const handleError = (res, filepath, functionName, error, meta = {}) => {
  logError(`${filepath} -> ${functionName}`, error, meta);

  return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
    success: false,
    message: Toasty.COMMON.INTERNAL_SERVER_ERROR || "Internal server error.",
  });
};

export default handleError;
