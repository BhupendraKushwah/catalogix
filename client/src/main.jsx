import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./assets/styles/phosphor-icons/index.css";
import "./assets/styles/_global.scss";
import "./assets/styles/tailwind.css";

import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  // <StrictMode>
  <App />,
  // </StrictMode>,
);
