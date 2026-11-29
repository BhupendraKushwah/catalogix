export const HTTP_STATUS = Object.freeze({
  // 2xx Success
  OK: 200, // GET, PUT, PATCH successful
  CREATED: 201, // POST se naya resource bana (shop, item, user)
  ACCEPTED: 202, // request le li, processing baad me hogi
  NO_CONTENT: 204, // DELETE successful, body nahi

  // 3xx Redirection
  MOVED_PERMANENTLY: 301, // purana slug -> naya slug redirect
  FOUND: 302,
  NOT_MODIFIED: 304, // cache valid hai

  // 4xx Client errors
  BAD_REQUEST: 400, // galat ya incomplete request
  UNAUTHORIZED: 401, // login nahi hai / token invalid ya expired
  PAYMENT_REQUIRED: 402, // plan expire (future: subscription)
  FORBIDDEN: 403, // login hai par permission nahi (doosre ka shop)
  NOT_FOUND: 404, // shop / item / slug nahi mila
  METHOD_NOT_ALLOWED: 405,
  CONFLICT: 409, // duplicate: slug, mobile, email pehle se hai
  GONE: 410, // delete ya expire ho chuka resource
  PAYLOAD_TOO_LARGE: 413, // image size limit se zyada
  UNSUPPORTED_MEDIA_TYPE: 415, // jpg/png/webp ke alawa file
  UNPROCESSABLE_ENTITY: 422, // validation fail (Zod errors)
  TOO_MANY_REQUESTS: 429, // rate limit cross

  // 5xx Server errors
  INTERNAL_SERVER_ERROR: 500,
  NOT_IMPLEMENTED: 501,
  BAD_GATEWAY: 502,
  SERVICE_UNAVAILABLE: 503, // DB ya external service down
  GATEWAY_TIMEOUT: 504,
});

export default HTTP_STATUS;
