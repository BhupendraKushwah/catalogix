const Toasty = {
  DAO: {
    COLLECTION_NOT_FOUND: "Collection is required for BaseDAO",
  },
  INTERNAL_SERVER_ERROR: "Internal server error.",
  RATE_LIMIT: {
    GLOBAL_LIMIT_EXCEED: "Too many requests. Try again later.",
    AUTH_LIMIT_EXCEED: "Too many attempts. Try again in 15 minutes.",
    PUBLIC_LIMIT_EXCEED: "Too many requests. Slow down.",
  },
  AUTH: {
    ALL_FIELDS_REQUIRED: "All fields are required.",
    INVALID_CREDENTIALS: "Invalid email or password.",
    USER_NOT_ACTIVE_OWNER:
      "Your account is inactive. Please contact the administrator.",
    USER_NOT_ACTIVE: "Your account is inactive. Please contact the shop owner.",
    SHOP_NOT_ACTIVE: "This shop is inactive. Please contact the administrator.",
  },
  TOKEN: {
    ACCESS_TOKEN_MISSING: "Access token is required.",
    INVALID_ACCESS_TOKEN: "Invalid access token.",
    TOKEN_EXPIRED: "Session expired. Please login again.",
    INVALID_REFRESH_TOKEN: "Invalid or expired session. Please login again.",
  },
  SHOP: {
    REQUIRED_FIELDS_MISSING: "All required fields must be provided.",
    EMAIL_ALREADY_EXISTS: "Email address is already registered.",
    MOBILE_ALREADY_EXISTS: "Mobile number is already registered.",
    INVALID_SHOP_TYPE: "Invalid shop type.",
    CREATED_SUCCESS: "Shop created successfully.",
  },
};

export default Toasty;
