import express from "express";
import { createElement } from "react";
import { renderToString } from "react-dom/server";

const app = express();
const PORT = 3000;

// [1] Universal Component (공용 컴포넌트)
// 실제 프로젝트에서는 'App.js'라는 별도 파일로 존재하여
// import App from './App.js' 형태로 양쪽에서 불러와 사용합니다.
function App(props) {
  return createElement(
    "div",
    null,
    createElement("h1", null, `Hello, ${props.name}!`),
    createElement(
      "button",
      {
        onClick: () =>
          alert("하이드레이션 완료! 클라이언트 로직이 작동합니다."),
      },
      "클릭해보세요",
    ),
  );
}

// [2] 서버 요청 처리 (SSR)
app.get("/", (req, res) => {
  // 2-1. 서버에서 컴포넌트를 HTML 문자열로 렌더링
  // 이 시점에는 클릭 이벤트 핸들러가 무시되고 태그만 문자열로 바뀝니다.
  const appString = renderToString(
    createElement(App, { name: "World (from Server)" }),
  );

  // 2-2. 완성된 HTML을 브라우저로 전송
  const html = `
    <!DOCTYPE html>
    <html lang="ko">
    <head>
      <meta charset="UTF-8">
      <title>Simple SSR</title>
    </head>
    <body>
      <div id="root">${appString}</div> <script type="importmap">
        {
          "imports": {
            "react": "https://esm.sh/react@18.2.0",
            "react-dom/client": "https://esm.sh/react-dom@18.2.0/client"
          }
        }
      </script>

      <script type="module">
        import { createElement } from 'react';
        import { hydrateRoot } from 'react-dom/client';

        // 서버와 동일한 컴포넌트 정의 (실제로는 import로 공유됨)
        function App(props) {
          return createElement(
            'div', 
            null,
            createElement('h1', null, \`Hello, \${props.name}!\`),
            createElement('button', { 
              onClick: () => alert('하이드레이션 완료! 클라이언트 로직이 작동합니다.') 
            }, '클릭해보세요')
          );
        }

        // 핵심: render()가 아닌 hydrateRoot() 사용
        // "새로 그리지 말고, 기존 HTML에 이벤트만 연결해!"
        const root = document.getElementById('root');
        hydrateRoot(root, createElement(App, { name: 'World (from Server)' }));
        
        console.log("React 하이드레이션이 완료되었습니다.");
      </script>
    </body>
    </html>
  `;

  res.send(html);
});

app.listen(PORT, () => {
  console.log(`서버가 http://localhost:${PORT} 에서 실행 중입니다.`);
});
