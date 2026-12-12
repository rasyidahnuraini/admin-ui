import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { ThemeContextProvider } from "./context/themeContext.jsx";
import Parent from "./latihan/Parent.jsx";
import { CounterContextProvider } from "./context latihan/counterContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <ThemeContextProvider>
      <App />
  </ThemeContextProvider>,
);