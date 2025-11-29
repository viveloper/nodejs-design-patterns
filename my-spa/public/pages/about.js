import { createElement } from "react";

export function AboutPage() {
  return createElement(
    "div",
    null,
    createElement("h1", null, "ℹ️ 소개 페이지"),
    createElement("p", null, "React로 직접 만든 SPA입니다."),
  );
}
