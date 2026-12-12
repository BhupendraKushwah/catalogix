const filepath = "server/controllers/auth.controller.js";

import handleError from "../utils/error.utils.js";
import Toasty from "../constants/toasty.constant.js";
import HttpStatus from "../constants/http-status.constant.js";
import { loginTokenDAO, shopDAO, userDAO, otpDAO } from "../dao/index.js";
import {
  comparePassword,
  generateOTP,
  hashOTP,
} from "../utils/password.utils.js";
import {
  generateAccessToken,
  generateEmailVerificationToken,
} from "../utils/token.utils.js";
import sendEmail from "../utils/email.utils.js";
import otpTemplate from "../templates/otp.template.js";

const MAX_RESENDS = 3;
const MAX_ATTEMPTS = 5;
const OTP_EXPIRY = 5 * 60 * 1000;
const RESEND_COOLDOWN = 30 * 1000;

const login = async (req, res) => {
  const { body, useragent, clientIp } = req;
  let loginToken;

  try {
    useragent.clientIp = clientIp;

    const { emailId, password, rememberMe } = body;
    const normalizedEmailId = emailId?.trim()?.toLowerCase();

    if (!normalizedEmailId || !password) {
      return res.status(HttpStatus.BAD_REQUEST).json({
        success: false,
        message: Toasty.AUTH.ALL_FIELDS_REQUIRED,
      });
    }

    const shopUser = await userDAO.findByEmail(normalizedEmailId, {
      select: "+password",
    });

    if (!shopUser) {
      return res.status(HttpStatus.UNAUTHORIZED).json({
        success: false,
        message: Toasty.AUTH.INVALID_CREDENTIALS,
      });
    }

    if (!shopUser.isActive) {
      return res.status(HttpStatus.FORBIDDEN).json({
        success: false,
        message:
          shopUser.role === "OWNER"
            ? Toasty.AUTH.OWNER_NOT_ACTIVE
            : Toasty.AUTH.USER_NOT_ACTIVE,
      });
    }

    const isPasswordMatch = await comparePassword(password, shopUser.password);

    if (!isPasswordMatch) {
      return res.status(HttpStatus.UNAUTHORIZED).json({
        success: false,
        message: Toasty.AUTH.INVALID_CREDENTIALS,
      });
    }

    const shop = await shopDAO.findById(shopUser.shopId);

    if (!shop || !shop.isActive) {
      return res.status(HttpStatus.FORBIDDEN).json({
        success: false,
        message: Toasty.AUTH.SHOP_NOT_ACTIVE,
      });
    }

    const { createdLogintoken, accessToken, refreshToken } =
      await generateAccessToken(shopUser._id, useragent, rememberMe);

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

    return res.status(HttpStatus.OK).json({
      success: true,
      user: shopUser,
      shop,
      token: accessToken,
      message: Toasty.AUTH.LOGIN_SUCCESS,
    });
  } catch (error) {
    if (loginToken?._id) {
      await loginTokenDAO.deleteById(loginToken._id);
    }

    handleError(res, filepath, "login", error, {
      body: { emailId: body.emailId },
    });
  }
};

const getSession = async (req, res) => {
  try {
    const user = await userDAO.findById(req.userId);

    if (!user || !user.isActive) {
      return res.status(HttpStatus.UNAUTHORIZED).json({
        success: false,
        message: Toasty.AUTH.USER_NOT_FOUND,
      });
    }

    const shop = await shopDAO.findById(user.shopId);

    if (!shop || !shop.isActive) {
      return res.status(HttpStatus.UNAUTHORIZED).json({
        success: false,
        message: Toasty.SHOP.NOT_ACTIVE,
      });
    }

    return res.status(HttpStatus.OK).json({
      success: true,
      message: Toasty.AUTH.USER_FETCHED,
      user,
      shop,
    });
  } catch (error) {
    handleError(res, filepath, "getSession", error, {
      query: req.query,
    });
  }
};

const sendOTP = async (req, res) => {
  try {
    const email = req.body.email?.trim().toLowerCase();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(HttpStatus.BAD_REQUEST).json({
        success: false,
        message: Toasty.EMAIL.INVALID,
      });
    }

    const isEmailExists = await userDAO.emailExists(email);

    if (isEmailExists) {
      return res.status(HttpStatus.CONFLICT).json({
        success: false,
        message: Toasty.EMAIL.ALREADY_EXISTS,
      });
    }

    const now = new Date();
    const existingOTP = await otpDAO.findOne({ email });

    if (existingOTP) {
      if (existingOTP.resendAttempts >= MAX_RESENDS) {
        return res.status(HttpStatus.TOO_MANY_REQUESTS).json({
          success: false,
          message: Toasty.OTP.RESEND_LIMIT_EXCEEDED,
        });
      }

      if (now - existingOTP.lastSentAt < RESEND_COOLDOWN) {
        return res.status(HttpStatus.TOO_MANY_REQUESTS).json({
          success: false,
          message: Toasty.OTP.RESEND_WAIT,
        });
      }
    }

    const otp = generateOTP();
    const otpHash = hashOTP(otp);

    if (existingOTP) {
      await otpDAO.updateOne(
        { email },
        {
          $set: {
            otpHash,
            lastSentAt: now,
            expiresAt: new Date(now.getTime() + OTP_EXPIRY),
          },
          $inc: {
            resendAttempts: 1,
          },
        },
      );
    } else {
      await otpDAO.create({
        email,
        otpHash,
        attempts: 0,
        resendAttempts: 0,
        lastSentAt: now,
        expiresAt: new Date(now.getTime() + OTP_EXPIRY),
      });
    }

    await sendEmail({
      to: email,
      ...otpTemplate(otp),
    });

    if (process.env.NODE_ENV === "development") {
      console.log("Signup OTP:", otp);
    }

    return res.status(HttpStatus.OK).json({
      success: true,
      message: Toasty.OTP.SENT_SUCCESS,
    });
  } catch (error) {
    handleError(res, filepath, "sendOTP", error);
  }
};

const verifyOTP = async (req, res) => {
  try {
    const email = req.body.email?.trim().toLowerCase();
    const otp = req.body.otp?.trim();

    if (!email || !otp) {
      return res.status(HttpStatus.BAD_REQUEST).json({
        success: false,
        message: Toasty.OTP.REQUIRED,
      });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(HttpStatus.BAD_REQUEST).json({
        success: false,
        message: Toasty.EMAIL.INVALID,
      });
    }

    if (!/^\d{6}$/.test(otp)) {
      return res.status(HttpStatus.BAD_REQUEST).json({
        success: false,
        message: Toasty.OTP.INVALID,
      });
    }

    const otpRecord = await otpDAO.findOne({ email });

    if (!otpRecord || otpRecord.expiresAt <= new Date()) {
      if (otpRecord) {
        await otpDAO.deleteOne({ _id: otpRecord._id });
      }

      return res.status(HttpStatus.BAD_REQUEST).json({
        success: false,
        message: Toasty.OTP.EXPIRED,
      });
    }

    if (otpRecord.attempts >= MAX_ATTEMPTS) {
      await otpDAO.deleteOne({ _id: otpRecord._id });

      return res.status(HttpStatus.TOO_MANY_REQUESTS).json({
        success: false,
        message: Toasty.OTP.ATTEMPTS_EXCEEDED,
      });
    }

    if (otpRecord.otpHash !== hashOTP(otp)) {
      const attempts = otpRecord.attempts + 1;

      if (attempts >= MAX_ATTEMPTS) {
        await otpDAO.deleteOne({ _id: otpRecord._id });
      } else {
        await otpDAO.updateById(otpRecord._id, { attempts });
      }

      return res.status(HttpStatus.BAD_REQUEST).json({
        success: false,
        message:
          attempts >= MAX_ATTEMPTS
            ? Toasty.OTP.ATTEMPTS_EXCEEDED
            : Toasty.OTP.INVALID,
      });
    }

    await otpDAO.deleteOne({ _id: otpRecord._id });

    const verificationToken = generateEmailVerificationToken(email);

    return res.status(HttpStatus.OK).json({
      success: true,
      message: Toasty.OTP.VERIFIED_SUCCESS,
      verificationToken,
    });
  } catch (error) {
    handleError(res, filepath, "verifyOTP", error);
  }
};

export default {
  login,
  getSession,
  sendOTP,
  verifyOTP,
};
