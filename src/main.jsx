import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

import { Provider } from "react-redux";
import { store } from "./20-redux-toolkit/store/store.js";

store.subscribe(() => {
  let cart = store.getState().cart;

  localStorage.setItem("cart", JSON.stringify(cart));
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>
);