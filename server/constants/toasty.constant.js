const Toasty = {
  DAO: {
    COLLECTION_NOT_FOUND: "Collection is required for BaseDAO",
  },
  COMMON: {
    INVALID_ID: "Invalid ID.",
    INTERNAL_SERVER_ERROR: "Internal server error.",
    REQUIRED_FIELDS: "All required fields must be provided.",
    INVALID_REQUEST: "Invalid request.",
  },

  RATE_LIMIT: {
    GLOBAL_LIMIT_EXCEEDED: "Too many requests. Try again later.",
    AUTH_LIMIT_EXCEEDED: "Too many attempts. Try again in 15 minutes.",
    PUBLIC_LIMIT_EXCEEDED: "Too many requests. Please slow down.",
  },

  AUTH: {
    ALL_FIELDS_REQUIRED: "All fields are required.",
    INVALID_CREDENTIALS: "Invalid email or password.",
    ACCESS_TOKEN_MISSING: "Access token is required.",
    INVALID_ACCESS_TOKEN: "Invalid access token.",
    TOKEN_EXPIRED: "Session expired. Please login again.",
    INVALID_REFRESH_TOKEN: "Invalid or expired session. Please login again.",
    USER_NOT_FOUND: "User not found.",
    USER_FETCHED: "User session fetched successfully.",
    USER_NOT_ACTIVE: "Your account is inactive. Please contact the shop owner.",
    OWNER_NOT_ACTIVE:
      "Your account is inactive. Please contact the administrator.",
    SHOP_NOT_ACTIVE: "This shop is inactive. Please contact the administrator.",
  },

  SHOP: {
    ACCESS_DENIED: "You do not have access to this shop.",
    REQUIRED_FIELDS_MISSING: "All required shop fields must be provided.",
    EMAIL_ALREADY_EXISTS: "Email address is already registered.",
    MOBILE_ALREADY_EXISTS: "Mobile number is already registered.",
    INVALID_SHOP_TYPE: "Invalid shop type.",
    NOT_FOUND: "Shop not found.",
    NOT_ACTIVE: "This shop is inactive. Please contact the administrator.",
    CREATED_SUCCESS: "Shop created successfully.",
    UPDATE_SUCCESS: "Shop updated successfully.",
  },

  USER: {
    FORBIDDEN: "You do not have permission to perform this action.",
    NOT_OWNER: "Only the shop owner can perform this action.",
    NOT_ACTIVE: "This user is inactive.",
    NOT_FOUND: "User not found.",
  },

  CATEGORIES: {
    REQUIRED_FIELDS_MISSING: "At least one valid category is required.",
    INVALID_NAME: "Category name must be at least 2 characters.",
    NAME_ALREADY_EXISTS: "Category name already exists.",
    INVALID_ACTIVE_STATUS: "Invalid category active status.",
    UPDATE_FIELDS_REQUIRED: "At least one field is required to update.",
    INVALID_IDS: "Invalid category IDs.",
    INVALID_CATEGORY_IDS: "One or more categories are invalid.",
    NOT_FOUND: "Category not found.",
    HAS_ITEMS: "Cannot delete a category that contains items.",

    CREATED_SUCCESS: "Categories created successfully.",
    UPDATE_SUCCESS: "Category updated successfully.",
    DELETE_SUCCESS: "Category deleted successfully.",
    ORDER_UPDATE_SUCCESS: "Category order updated successfully.",
  },

  ITEMS: {
    REQUIRED_FIELDS_MISSING: "All required item fields must be provided.",
    NOT_FOUND: "Item not found.",
    CREATED_SUCCESS: "Items created successfully.",
    UPDATE_SUCCESS: "Item updated successfully.",
    DELETE_SUCCESS: "Item deleted successfully.",
    ORDER_UPDATE_SUCCESS: "Item order updated successfully.",
  },
};

export default Toasty;
