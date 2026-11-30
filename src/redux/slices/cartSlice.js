import { createSlice } from "@reduxjs/toolkit";
import { loginUser, logoutUser } from "./authSlice";

const getCartStorageKey = (user) => {
  const identity = user?.id ?? user?.email;
  return identity == null ? null : `cart:${String(identity).trim().toLowerCase()}`;
};

const readCart = (user) => {
  const key = getCartStorageKey(user);
  if (!key) return [];

  try {
    const savedItems = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(savedItems) ? savedItems : [];
  } catch {
    return [];
  }
};

const savedUser = (() => {
  try {
    return JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    return null;
  }
})();

const cartSlice = createSlice({
  name: "cart",

  initialState: {
    items: readCart(savedUser),
  },

  reducers: {
    // Add product to cart
    addToCart: (state, action) => {
      const product = action.payload;

      const existingProduct = state.items.find(
        (item) => item.id === product.id
      );

      if (existingProduct) {
        if (existingProduct.quantity < product.stock) {
          existingProduct.quantity += 1;
        }
      } else {
        if (product.stock > 0) {
          state.items.push({
            ...product,
            quantity: 1,
          });
        }
      }
    },

    // Increase quantity
    incrementQuantity: (state, action) => {
      const product = state.items.find(
        (item) => item.id === action.payload
      );

      if (product && product.quantity < product.stock) {
        product.quantity += 1;
      }
    },

    // Decrease quantity
    decrementQuantity: (state, action) => {
      const product = state.items.find(
        (item) => item.id === action.payload
      );

      if (product && product.quantity > 1) {
        product.quantity -= 1;
      }
    },

    // Remove individual product
    removeFromCart: (state, action) => {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );
    },

    // Clear entire cart
    clearCart: (state) => {
      state.items = [];
    },

  },
  extraReducers: (builder) => {
    builder.addCase(loginUser, (state, action) => {
      state.items = readCart(action.payload);
    }).addCase(logoutUser, (state) => {
      state.items = [];
    });
  },
});

export const {
  addToCart,
  incrementQuantity,
  decrementQuantity,
  removeFromCart,
  clearCart,
} = cartSlice.actions;

export const increaseQuantity = incrementQuantity;
export const decreaseQuantity = decrementQuantity;

export default cartSlice.reducer;
