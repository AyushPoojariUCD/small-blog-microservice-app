import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

// Global CSS (your custom styles)
import "./index.css";

// Bootstrap CSS (must come **after** your custom CSS if you want overrides)
import "bootstrap/dist/css/bootstrap.min.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
