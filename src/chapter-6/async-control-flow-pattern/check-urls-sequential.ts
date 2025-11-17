import { createReadStream, createWriteStream } from "node:fs";
import { Transform } from "node:stream";
import { pipeline } from "node:stream/promises";
import split from "split";
import superagent from "superagent";

// 1. Transform 스트림
const transform = new Transform({
  transform(chunk, encoding, callback) {
    const url = chunk.toString("utf8").trim();
    // 방법 1. 순서 유지
    superagent
      .get(url)
      .timeout(5 * 1000)
      .then(() => {
        callback(null, `${url} is up\n`); // callback이 실행 된 후에만 다음 chunk가 들어올 수 있다.
      })
      .catch(() => {
        callback(null, `${url} is down\n`);
      });
  },
});

// 2. 입력 -> 변환 -> 출력 파이프라인
async function checkUrlsSequential(srcPath: string) {
  await pipeline(
    createReadStream(srcPath), // Readable (입력)
    split(),
    transform, // Transform (변환)
    createWriteStream("results.txt"), // Writable (출력)
  );
}

// 실행 예시
checkUrlsSequential("urls.txt").catch((err) => {
  console.error("변환 중 에러 발생:", err);
});
