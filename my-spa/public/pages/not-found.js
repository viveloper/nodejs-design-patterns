import { createElement } from "react";

export function NotFound() {
  return createElement(
    "div",
    null,
    createElement("h1", null, "404"),
    createElement("p", null, "페이지를 찾을 수 없습니다."),
  );
}
