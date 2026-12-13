
export const ROLES = Object.freeze({
  OWNER: "OWNER",
  MANAGER: "MANAGER",
  STAFF: "STAFF",
});

export const ROLE_HOME = Object.freeze({
  [ROLES.OWNER]: "/owner/dashboard",
  [ROLES.MANAGER]: "/manager/dashboard",
  [ROLES.STAFF]: "/staff/dashboard",
});
