import { createElement, useState, useEffect } from "react";
import { HomePage } from "./pages/home.js";
import { AboutPage } from "./pages/about.js";
import { NotFound } from "./pages/not-found.js";
import { Link } from "./components/link.js";

export function App({ initPath, serverSideProps }) {
  // Universal JS를 위해 window.location.pathname를 상태 초기값으로 사용하지 않고 props로 전달
  const [path, setPath] = useState(initPath);

  // [수정 1] 서버 데이터를 상태(State)로 관리
  const [ssrData, setSsrData] = useState(serverSideProps);

  useEffect(() => {
    const onLocationChange = () => {
      setPath(window.location.pathname);
      console.log(`라우팅 감지: ${window.location.pathname}`);

      // [수정 2] ★ 핵심: 페이지가 이동되면 서버에서 가져온 '초기 데이터'는 폐기
      // 이제부터는 클라이언트가 직접 최신 데이터를 가져와야 하기 때문
      setSsrData(null);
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
    createElement(Page, { serverSideProps: ssrData }),
  );
}
