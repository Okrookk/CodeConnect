import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles/global.css";

const root = document.getElementById("root");
if (!root) {
  const el = document.createElement("pre");
  el.textContent = '[boot] Missing <div id="root"></div> in index.html';
  document.body.appendChild(el);
} else {
  ReactDOM.createRoot(root as HTMLElement).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
