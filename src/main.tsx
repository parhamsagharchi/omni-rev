import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ConfigProvider, theme } from "antd";
import { palette } from "./assets/theme";

import App from "./App";

import "./i18n";
import "./index.css";
import "./app.scss";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ConfigProvider theme={palette}>
      <App />
    </ConfigProvider>
  </StrictMode>
);
