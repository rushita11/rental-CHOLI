// src/constant/permissions.js

export const ROLE_PERMISSIONS = {
  admin: {
    routes: [
      "/",
      "/outfit",
      "/rental",
      "/profile",
      "/employee",
      "/delivery",
      "/return",
      "/customers",
      "/history",
      "/employee-salary",
      "/expenses",
    ],
    actions: {
      outfit: ["create", "edit", "delete", "view"],
      rental: ["create", "edit", "delete", "view"],
      employee: ["create", "edit", "delete", "view"],
      salary: ["create", "edit", "delete", "view"],
      expenses: ["create", "edit", "delete", "view"],
    },
  },

  manager: {
    routes: [
      "/",
      "/outfit",
      "/rental",
      "/profile",
      "/delivery",
      "/return",
      "/customers",
      "/history",
      "/expenses",
    ],
    actions: {
      outfit: ["create", "edit", "view"],
      rental: ["create", "edit", "view"],
      employee: ["view"],
      expenses: ["create", "edit", "view"],
    },
  },

  employee: {
    routes: [
      "/",
      "/rental",
      "/profile",
      "/delivery",
      "/return",
      "/customers",
      "/history",
    ],
    actions: {
      rental: ["create", "view"],
      delivery: ["edit", "view"],
      return: ["edit", "view"],
      customers: ["create", "view"],
    },
  },
};
