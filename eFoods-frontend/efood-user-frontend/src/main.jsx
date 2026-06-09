import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";

import router from "./router"; // OR combined router
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import { RestaurantProvider } from "./context/RestaurantContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <CartProvider>
        <RestaurantProvider>
          <RouterProvider router={router} />
        </RestaurantProvider>
      </CartProvider>
    </AuthProvider>
  </React.StrictMode>
);