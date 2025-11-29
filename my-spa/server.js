import express from "express";
import path from "path";
import { fileURLToPath } from 'url';

// ESM 환경에서 __dirname 구현하기
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// 정적 파일(JS, CSS) 제공
app.use(express.static(path.join(__dirname, 'public')));

// ★ SPA의 핵심 패턴: Catch-All Route
// /about, /dashboard 등 어떤 경로로 들어와도 index.html을 반환합니다.
// 라우팅 처리는 브라우저(React)에게 떠넘깁니다.
app.get(/.*/, (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});