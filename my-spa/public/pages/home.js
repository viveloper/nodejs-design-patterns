import { createElement } from "react";
import { Count } from "../components/count.js";

export function HomePage() {
  return createElement(
    "div",
    null,
    createElement("h1", null, "🏠 홈 페이지"),
    createElement("p", null, "여기는 메인 화면입니다."),
    createElement(Count, null),
  );
}
