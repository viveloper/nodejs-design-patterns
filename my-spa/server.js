import express from "express";
import path from "path";
import fs from "fs";
import { renderToString } from "react-dom/server";
import { fileURLToPath } from "url";
import { createElement } from "react";
import { App } from "./public/app.js";
import { getAbout } from "./services/about-service.js";

// ESM 환경에서 __dirname 구현하기
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const templatePath = path.join(__dirname, "public", "index.html");

// SSR을 위한 html 템플릿을 메모리에 미리 로드.
const template = fs.readFileSync(templatePath, "utf8");

const SSR_PLACEHOLDER = `<!--SSR_APP-->`;
const INITIAL_DATA_PLACEHOLDER = `/* __INITIAL_DATA__ */`;

const app = express();

// [추가] 가짜 데이터 API 엔드포인트
app.get("/api/about-data", async (req, res) => {
  const data = await getAbout();
  res.json(data);
});

// about 화면 SSR을 위해 서버 라우트 생성
app.get("/about", async (req, res) => {
  const initialData = {
    data: null,
    error: null,
  };

  try {
    initialData.data = await getAbout();
  } catch (err) {
    initialData.error = err.message;
  }

  // App 컴포넌트는 Universal JS
  const appHtml = renderToString(
    createElement(App, {
      initPath: "/about",
      serverSideProps: initialData,
    }),
  );
  // template의 placeholder를 App 컴포넌트 HTML로 대체
  const html = template
    .replace(SSR_PLACEHOLDER, appHtml)
    .replace(INITIAL_DATA_PLACEHOLDER, `window.__INITIAL_DATA__ = ${JSON.stringify(initialData)}`);

  res.setHeader("Content-Type", "text/html");
  res.send(html);
});

// 홈 화면 SSR을 위해 서버 라우트 생성
app.get("/", (req, res) => {
  // App 컴포넌트는 Universal JS
  const appHtml = renderToString(createElement(App, { initPath: "/" }));
  // template의 placeholder를 App 컴포넌트 HTML로 대체
  const html = template.replace(SSR_PLACEHOLDER, appHtml);

  res.setHeader("Content-Type", "text/html");
  res.send(html);
});

// 정적 파일(JS, CSS) 제공
app.use(express.static(path.join(__dirname, "public")));

// ★ SPA의 핵심 패턴: Catch-All Route
// /about, /dashboard 등 어떤 경로로 들어와도 index.html을 반환합니다.
// 라우팅 처리는 브라우저(React)에게 떠넘깁니다.
app.get(/.*/, (req, res) => {
  const html = template.replace(SSR_PLACEHOLDER, "");
  res.setHeader("Content-Type", "text/html");
  res.send(html);
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
