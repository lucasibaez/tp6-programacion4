import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import "./index.css";
import Home from "./Home";

import { ParticipantesProvider } from "./context/ParticipantesContext";

createRoot(document.getElementById("root")!).render(
  <StrictMode>

    <BrowserRouter>

      <ParticipantesProvider>

        <Home />

      </ParticipantesProvider>

    </BrowserRouter>

  </StrictMode>
);