import express from "express";
import { createElement } from "react";
import { renderToString } from "react-dom/server";

const app = express();
const PORT = 3000;

// [1] 비동기 API 시뮬레이션 (DB나 외부 API라고 가정)
// 1초 뒤에 데이터를 반환합니다.
function getUserData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        id: 1,
        username: "AsyncUser",
        email: "user@example.com",
        description: "서버가 1초 동안 기다렸다가 가져온 데이터입니다.",
      });
    }, 1000);
  });
}

// [2] 컴포넌트: props로 데이터를 받아서 그립니다.
// 더 이상 내부에서 useEffect로 데이터를 가져오지 않습니다!
function UserProfile({ user }) {
  if (!user) return createElement("div", null, "로딩 중...");

  return createElement(
    "div",
    { style: { border: "1px solid #ccc", padding: "20px" } },
    createElement("h1", null, `${user.username}님의 프로필`),
    createElement("p", null, `Email: ${user.email}`),
    createElement("p", null, user.description),
    createElement(
      "button",
      {
        onClick: () => alert(`클라이언트 작동 확인: ID ${user.id}`),
      },
      "상세 보기",
    ),
  );
}

app.get("/", async (req, res) => {
  try {
    console.log("1. 요청 수신: 데이터 가져오기 시작...");

    // [3] 핵심: 렌더링 '전'에 데이터를 비동기적으로 가져옵니다 (Await)
    // 이 부분이 완료될 때까지 브라우저는 로딩 상태(흰 화면)입니다.
    const userData = await getUserData();

    console.log("2. 데이터 확보 완료. 렌더링 시작.");

    // [4] 가져온 데이터를 컴포넌트에 props로 주입하여 HTML 생성
    const appString = renderToString(
      createElement(UserProfile, { user: userData }),
    );

    // [5] 데이터 동기화 (Dehydration)
    const initialData = JSON.stringify(userData);

    const html = `
      <!DOCTYPE html>
      <html>
      <head><title>Async SSR</title></head>
      <body>
        <div id="root">${appString}</div>
        
        <script>window.__INITIAL_DATA__ = ${initialData};</script>

        <script type="importmap">
          { "imports": { "react": "https://esm.sh/react@18", "react-dom/client": "https://esm.sh/react-dom@18/client" } }
        </script>

        <script type="module">
          import { createElement } from 'react';
          import { hydrateRoot } from 'react-dom/client';

          // 컴포넌트 정의 (실제로는 공유)
          function UserProfile({ user }) {
             // ... 서버와 동일한 코드 ...
             if (!user) return createElement('div', null, '로딩 중...');
             return createElement('div', { style: { border: '1px solid #ccc', padding: '20px' } },
                createElement('h1', null, \`\${user.username}님의 프로필\`),
                createElement('p', null, \`Email: \${user.email}\`),
                createElement('p', null, user.description),
                createElement('button', { 
                  onClick: () => alert(\`클라이언트 작동 확인: ID \${user.id}\`) 
                }, '상세 보기')
              );
          }

          // [6] 클라이언트: 전달받은 데이터로 즉시 하이드레이션
          const data = window.__INITIAL_DATA__;
          const root = document.getElementById('root');
          hydrateRoot(root, createElement(UserProfile, { user: data }));
        </script>
      </body>
      </html>
    `;

    res.send(html);
    console.log("3. 응답 전송 완료");
  } catch (error) {
    console.error(error);
    res.status(500).send("Server Error");
  }
});

app.listen(PORT, () => console.log(`http://localhost:${PORT}`));
