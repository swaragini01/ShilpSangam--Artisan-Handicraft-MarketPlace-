const USER_KEY = "shilp_sangam_user";
const CART_KEY = "shilp_sangam_cart";

export const getStoredUser = () => {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY));
  } catch {
    return null;
  }
};

export const storeUser = (user) => {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  window.dispatchEvent(new Event("storage"));
};

export const clearStoredUser = () => {
  localStorage.removeItem(USER_KEY);
  window.dispatchEvent(new Event("storage"));
};

export const getStoredCart = () => {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
};

export const storeCart = (cart) => {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  window.dispatchEvent(new Event("storage"));
};
