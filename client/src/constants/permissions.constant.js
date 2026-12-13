// src/constants/permissions.js
import { ROLES } from "./roles";

export const PERMISSIONS = {
  "item:create": [ROLES.OWNER, ROLES.MANAGER],
  "item:delete": [ROLES.OWNER],
  "user:manage": [ROLES.OWNER],
  "report:view": [ROLES.OWNER, ROLES.MANAGER],
};

export const can = (role, permission) =>
  PERMISSIONS[permission]?.includes(role) ?? false;
