import { createElement, useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { HomePage } from "./pages/home.js";
import { AboutPage } from "./pages/about.js";
import { NotFound } from "./pages/not-found.js";
import { Link } from "./components/link.js";

function App() {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const onLocationChange = () => {
      setPath(window.location.pathname);
      console.log(`라우팅 감지: ${window.location.pathname}`);
    };
    window.addEventListener("popstate", onLocationChange);
    return () => window.removeEventListener("popstate", onLocationChange);
  }, []);

  // ★ 라우팅 테이블 (Switch-Case)
  // 현재 path 상태에 따라 보여줄 컴포넌트를 갈아끼웁니다.
  let Page;
  switch (path) {
    case "/":
      Page = HomePage;
      break;
    case "/about":
      Page = AboutPage;
      break;
    default:
      Page = NotFound;
  }

  return createElement(
    "div",
    { style: { padding: "20px" } },
    // 네비게이션 바
    createElement(
      "nav",
      {
        style: {
          marginBottom: "20px",
          borderBottom: "1px solid #ccc",
          paddingBottom: "10px",
        },
      },
      createElement(Link, { to: "/" }, "Home"),
      createElement(Link, { to: "/about" }, "About"),
      createElement(Link, { to: "/nothing" }, "없는 페이지"),
    ),
    // 실제 페이지 렌더링
    createElement(Page, null),
  );
}

const root = createRoot(document.getElementById("root"));
root.render(createElement(App));
