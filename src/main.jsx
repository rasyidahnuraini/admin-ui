import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx"
import "./index.css";
import Form from "./latihan/Form.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Form />
  </StrictMode>,
);