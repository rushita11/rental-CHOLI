import { STORAGE_KEYS } from "@/component";

export const getLoggedInUser = () => {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.LOGIN_USER));
};

export const getLoggedInUserRole = () => {
  console.log(getLoggedInUser(), "fffffffffffffffffff");
  
  return getLoggedInUser().role;
};
