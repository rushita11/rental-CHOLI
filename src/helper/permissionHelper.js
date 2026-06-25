// src/utils/checkPermission.js

import { ROLE_PERMISSIONS } from "@/component";

// import { ROLE_PERMISSIONS } from "@/constant/permissions";

export const canAccessRoute = (role, path) => {
  return ROLE_PERMISSIONS[role]?.routes?.includes(path);
};

export const canAccessAction = (role, module, action) => {
  return ROLE_PERMISSIONS[role]?.actions?.[module]?.includes(action);
};