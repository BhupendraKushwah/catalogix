const filepath = "server/controllers/shop.controller.js";
import logError from "../utils/logger.utils.js";
import Toasty from "../constants/toasty.constant.js";
import HttpStatus from "../constants/http-status.constant.js";
import { shopDAO, userDAO } from "../dao/index.js";
import { hashPassword } from "../utils/password.utils.js";

const createShop = async (req, res) => {
  const { body } = req;
  let user;
  let shop;

  try {
    const {
      ownerName,
      shopName,
      shopType,
      shopAddress,
      city,
      pincode,
      mobile,
      email,
      password,
    } = body;

    const requiredFields = [
      "ownerName",
      "shopName",
      "shopType",
      "shopAddress",
      "city",
      "pincode",
      "mobile",
      "email",
      "password",
    ];

    const missingFields = requiredFields.filter(
      (field) => !req.body?.[field]?.toString().trim(),
    );

    if (missingFields.length) {
      return res.status(HttpStatus.BAD_REQUEST).json({
        success: false,
        message: Toasty.SHOP.REQUIRED_FIELDS_MISSING,
      });
    }

    const isEmailExists = await userDAO.emailExists(String(email));

    if (isEmailExists) {
      return res.status(HttpStatus.BAD_REQUEST).json({
        success: false,
        message: Toasty.SHOP.EMAIL_ALREADY_EXISTS,
      });
    }
    const isMobileExists = await userDAO.exists(
      {
        contact: String(mobile),
      },
      { _id: 1 },
    );

    if (isMobileExists) {
      return res.status(HttpStatus.BAD_REQUEST).json({
        success: false,
        message: Toasty.SHOP.MOBILE_ALREADY_EXISTS,
      });
    }

    const allowedShopType = ["RESTAURANT", "RETAIL", "SERVICE", "OTHER"];

    const isValidShopType = allowedShopType.includes(shopType);

    if (!isValidShopType) {
      return res.status(HttpStatus.BAD_REQUEST).json({
        success: false,
        message: Toasty.SHOP.INVALID_SHOP_TYPE,
      });
    }

    // Password hashing
    const hashedPassword = await hashPassword(password);

    // Owner name
    const nameParts = ownerName.trim().split(/\s+/);

    const shopObj = {
      shopName: shopName.trim(),
      shopType,
      address: shopAddress.trim(),
      city: city.trim(),
      pincode: String(pincode).trim(),
      mobile: String(mobile).trim(),
      isActive: true,
    };

    const userObj = {
      firstName: nameParts[0],
      lastName: nameParts.slice(1).join(" "),
      fullName: ownerName.trim(),
      email: email.trim().toLowerCase(),
      password: hashedPassword,
      contact: String(mobile).trim(),
      role: "OWNER",
      isActive: true,
    };

    shop = await shopDAO.create(shopObj);

    user = await userDAO.create({ ...userObj, shopId: shop._id });

    const userResponse = user.toObject();
    delete userResponse.password;

    res.status(HttpStatus.CREATED).send({
      success: true,
      message: Toasty.SHOP.CREATED_SUCCESS,
      data: {
        shop: shop,
        user: userResponse,
      },
    });
  } catch (error) {
    if (shop?._id) await shopDAO.deleteById(shop._id);
    if (user?._id) await userDAO.deleteById(user._id);

    logError(`${filepath} -> createShop`, error, { body });

    return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: Toasty.INTERNAL_SERVER_ERROR || "Internal server error.",
    });
  }
};

export default { createShop };
