const filepath = "server/controllers/auth.controller.js";
import handleError from "../utils/error.utils.js";
import Toasty from "../constants/toasty.constant.js";
import HttpStatus from "../constants/http-status.constant.js";
import { loginTokenDAO, shopDAO, userDAO } from "../dao/index.js";
import { comparePassword } from "../utils/password.utils.js";
import { generateAccessToken } from "../utils/token.utils.js";

const login = async (req, res) => {
  const { body, useragent, clientIp } = req;
  let loginToken;
  try {
    useragent["clientIp"] = clientIp;

    const { emailId, password, rememberMe } = body;

    const normalizedEmailId = emailId?.trim()?.toLowerCase();

    if (!normalizedEmailId || !password) {
      return res.status(HttpStatus.FORBIDDEN).send({
        success: false,
        message: Toasty.AUTH.ALL_FIELDS_REQUIRED,
      });
    }

    const shopUser = await userDAO.findByEmail(String(normalizedEmailId), {
      select: "+password",
    });

    if (!shopUser) {
      return res.status(HttpStatus.FORBIDDEN).send({
        success: false,
        message: Toasty.AUTH.INVALID_CREDENTIALS,
      });
    }

    if (!shopUser.isActive) {
      return res.status(HttpStatus.FORBIDDEN).send({
        success: false,
        message:
          shopUser.role === "OWNER"
            ? Toasty.AUTH.USER_NOT_ACTIVE_OWNER
            : Toasty.AUTH.USER_NOT_ACTIVE,
      });
    }

    const isPasswordMatch = await comparePassword(password, shopUser.password);

    if (!isPasswordMatch) {
      return res.status(HttpStatus.FORBIDDEN).send({
        success: false,
        message: Toasty.AUTH.INVALID_CREDENTIALS,
      });
    }

    const shop = await shopDAO.findOne({ _id: shopUser.shopId });

    if (!shop.isActive) {
      return res.status(HttpStatus.FORBIDDEN).send({
        success: false,
        mmessage: Toasty.AUTH.SHOP_NOT_ACTIVE,
      });
    }

    const { createdLogintoken, accessToken, refreshToken } =
      await generateAccessToken(shopUser?._id, useragent, rememberMe);

    loginToken = createdLogintoken;
    if (refreshToken) {
      res.cookie("refresh_token", refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "Strict",
        maxAge: 365 * 24 * 60 * 60 * 1000, // 365 days
      });
    } else {
      res.clearCookie("refresh_token", { path: "/" });
    }

    delete shopUser.password;

    return res.status(HttpStatus.OK).send({
      STATUS: "OK",
      user: shopUser,
      shop,
      token: accessToken,
    });
  } catch (error) {
    if (loginToken?._id) await loginTokenDAO.deleteById(loginToken?._id);
    handleError(res, filepath, "login", error, {
      body: req.body,
    });
  }
};

export default { login };
