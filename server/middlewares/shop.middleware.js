import HttpStatus from "../constants/http-status.constant.js";
import Toasty from "../constants/toasty.constant.js";

const validateShop = (req, res, next) => {
  if (!req.user?.isActive) {
    return res.status(HttpStatus.FORBIDDEN).json({
      success: false,
      message: Toasty.USER.NOT_ACTIVE,
    });
  }

  if (!req.shop?._id || !req.shop?.isActive) {
    return res.status(HttpStatus.FORBIDDEN).json({
      success: false,
      message: Toasty.SHOP.NOT_ACTIVE,
    });
  }

  next();
};

export default validateShop;
