import { loginTokenDAO } from "../dao/index.js";
import { generateRandomString } from "./password.utils.js";
import JWT, { decode } from "jsonwebtoken";

const { ACCESS_TOKEN_SECRET } = process.env;

export const generateAccessToken = async (
  userId,
  useragent,
  rememberMe = false,
) => {
  const accessToken = generateRandomString(32);
  const refreshToken = generateRandomString(32);

  let signedRefreshToken = null;

  const signedAccessToken = JWT.sign(
    { token: accessToken },
    ACCESS_TOKEN_SECRET,
    { expiresIn: "1h" },
  );

  if (rememberMe) {
    signedRefreshToken = JWT.sign({ token: refreshToken }, ACCESS_TOKEN_SECRET);
  }

  const loginTokenPayload = {
    userId: userId,
    accessToken: accessToken,
    refreshToken: rememberMe ? refreshToken : null,
    browser: useragent.browser,
    version: useragent.version,
    os: useragent.os,
    platform: useragent.platform,
    ipAddress: useragent.clientIp,
    source: useragent.source,
  };

  const loginToken = await loginTokenDAO.create(loginTokenPayload);

  return {
    createdLogintoken: loginToken,
    accessToken: signedAccessToken,
    refreshToken: signedRefreshToken,
  };
};

export const verifyToken = (token) => {
  try {
    const decoded = JWT.verify(token, ACCESS_TOKEN_SECRET);
    return {
      isTokenValid: true,
      decoded,
    };
  } catch (error) {
    const decoded = JWT.decode(token);
    return {
      isTokenValid: false,
      error: error,
      decoded,
    };
  }
};

export const generateEmailVerificationToken = (email) =>
  JWT.sign({ email, purpose: "EMAIL_VERIFICATION" }, process.env.ACCESS_TOKEN_SECRET, {
    expiresIn: "10m",
  });

export const verifyEmailVerificationToken = (token) =>
  JWT.verify(token, process.env.ACCESS_TOKEN_SECRET);
