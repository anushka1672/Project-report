import { createContext, StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import PageLayout from "./Components/PageLayout.jsx";
import App from "./App.jsx";
import Box from "./Components/Box.jsx";


createRoot(document.getElementById("root")).render(
  // <BrowserRouter>
  <StrictMode>
    <App />
  </StrictMode>,
);

// https://mr.eshank.tech/api/amazon


