import HttpStatus from "../constants/http-status.constant.js";
import Toasty from "../constants/toasty.constant.js";

const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user?.role)) {
      return res.status(HttpStatus.FORBIDDEN).json({
        success: false,
        message: Toasty.USER.NOT_OWNER,
      });
    }

    next();
  };
};

export default authorizeRoles;
