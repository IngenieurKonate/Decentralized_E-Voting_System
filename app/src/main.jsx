import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/mona-sans/wdth.css";
import "@fontsource/monaspace-neon/latin-400.css";
import "./styles/marque.css";
import "./styles/site.css";
import App from "./App";
import { reprendre } from "./services/compte";

reprendre();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
