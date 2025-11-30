import { createElement } from "react";
import { hydrateRoot } from "react-dom/client";
import { App } from "./app.js";

// SSR된 HTML이 이미 존재하므로, createRoot 대신 hydrateRoot 사용
// hydrateRoot(컨테이너, 리액트_엘리먼트)
hydrateRoot(
  document.getElementById("root"),
  createElement(App, { initPath: window.location.pathname }),
);
