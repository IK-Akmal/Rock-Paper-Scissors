import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./app/App.tsx";

import "@/shared/i18n";

import "@fontsource/space-grotesk/latin-400.css";
import "@fontsource/space-grotesk/latin-700.css";
import "@fontsource/bebas-neue/latin-400.css";
import "bootstrap/dist/css/bootstrap-grid.min.css";
import "@/app/styles/index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
