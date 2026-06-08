import React from "react";
import { createRoot } from "react-dom/client";
import MainPage from "../pages/main";
import "./index.css";

const root = document.getElementById("root");
if (root) {
  createRoot(root).render(
    <React.StrictMode>
      <MainPage />
    </React.StrictMode>
  );
}
