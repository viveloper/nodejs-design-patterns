import express from "express";
import { createElement } from "react";
import { renderToString } from "react-dom/server";

const app = express();
const PORT = 3000;

function App(props) {
  return createElement(
    "div",
    null,
    createElement("h1", null, `Hello, ${props.name}!`),
    createElement("p", null, `이 데이터는 ${props.source}에서 왔습니다.`),
  );
}

app.get("/", (req, res) => {
  // [1] 서버에서 데이터 생성 (보통은 DB에서 가져옴)
  const initialData = {
    name: "Universal User",
    source: "Server Side",
  };

  // [2] 데이터를 사용하여 HTML 렌더링
  const appString = renderToString(createElement(App, initialData));

  // [3] 핵심: 데이터를 JSON 문자열로 변환 (Dehydration)
  // 보안 주의: 실제 서비스에선 XSS 방지를 위해 serialize-javascript 같은 라이브러리를 써야 합니다.
  const escapedData = JSON.stringify(initialData);

  const html = `
    <!DOCTYPE html>
    <html>
    <body>
      <div id="root">${appString}</div>
      
      <script>
        window.__INITIAL_DATA__ = ${escapedData};
      </script>

      <script type="importmap">
        { "imports": { "react": "https://esm.sh/react@18", "react-dom/client": "https://esm.sh/react-dom@18/client" } }
      </script>

      <script type="module">
        import { createElement } from 'react';
        import { hydrateRoot } from 'react-dom/client';

        // 컴포넌트 정의 (실제론 import)
        function App(props) {
          return createElement('div', null,
            createElement('h1', null, \`Hello, \${props.name}!\`),
            createElement('p', null, \`이 데이터는 \${props.source}에서 왔습니다.\`)
          );
        }

        // [5] 브라우저는 전역 변수에서 데이터를 꺼냄 (Rehydration)
        const data = window.__INITIAL_DATA__;
        
        // 데이터의 'source'를 Client Side로 바꾼다면? -> 에러 발생!
        // data.source = "Client Side"; // 이 주석을 해제하면 불일치 에러가 납니다.

        // [6] 서버와 동일한 데이터를 사용하여 하이드레이션
        const root = document.getElementById('root');
        hydrateRoot(root, createElement(App, data));
        
        console.log("데이터 동기화 및 하이드레이션 성공!");
      </script>
    </body>
    </html>
  `;

  res.send(html);
});

app.listen(PORT, () => console.log(`http://localhost:${PORT}`));
