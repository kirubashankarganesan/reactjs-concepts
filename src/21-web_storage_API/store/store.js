
import { configureStore } from "@reduxjs/toolkit";

import cartSliceReducer from "./cartSlice";

export const store = configureStore({
  reducer: {
    cart: cartSliceReducer,
  },
});

// Save Redux state to localStorage whenever Redux changes
store.subscribe(() => {
  let cartState = store.getState().cart;

  localStorage.setItem("cart", JSON.stringify(cartState));
});
// to create the store configure store 