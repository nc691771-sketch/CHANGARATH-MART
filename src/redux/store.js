import { configureStore } from "@reduxjs/toolkit";

import productReducer from "./slices/productSlice";
import authReducer from "./slices/authSlice";
import cartReducer from "./slices/cartSlice";

export const store = configureStore({
  reducer: {
    products: productReducer,
    auth: authReducer,
    cart: cartReducer,
  },
});

store.subscribe(() => {
  const { user } = store.getState().auth;
  const identity = user?.id ?? user?.email;
  if (identity == null) return;

  try {
    const key = `cart:${String(identity).trim().toLowerCase()}`;
    localStorage.setItem(key, JSON.stringify(store.getState().cart.items));
  } catch {
    // Keep the in-memory cart usable if browser storage is unavailable.
  }
});
