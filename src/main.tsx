import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./app/App.tsx";
import "./styles/index.css";

(window as { appReady?: boolean }).appReady = true;
const root = document.getElementById("root")!;

// Production pages are prerendered (see scripts/prerender.mjs); dev is not.
if (root.firstElementChild) {
  hydrateRoot(root, <App />);
} else {
  createRoot(root).render(<App />);
}
