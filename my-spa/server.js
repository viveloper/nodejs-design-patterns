import express from "express";
import path from "path";
import {fileURLToPath} from 'url';

// ESM 환경에서 __dirname 구현하기
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// 정적 파일(JS, CSS) 제공
app.use(express.static(path.join(__dirname, 'public')));

// [추가] 가짜 데이터 API 엔드포인트
app.get('/api/about-data', (req, res) => {
  // 네트워크 지연을 흉내내기 위해 1초(1000ms) 뒤에 응답합니다.
  setTimeout(() => {
    res.json({
      title: "데이터 로딩 성공!",
      description: "서버에서 비동기로 가져온 데이터입니다.",
      timestamp: new Date().toLocaleTimeString()
    });
  }, 1000);
});

// ★ SPA의 핵심 패턴: Catch-All Route
// /about, /dashboard 등 어떤 경로로 들어와도 index.html을 반환합니다.
// 라우팅 처리는 브라우저(React)에게 떠넘깁니다.
app.get(/.*/, (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});