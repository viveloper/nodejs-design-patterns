// upper-file.mjs
import { createReadStream, createWriteStream } from "node:fs";
import { Transform } from "node:stream";
import { pipeline } from "node:stream/promises";

// 1. Transform 스트림: chunk를 대문자로 변환
const upperCaseTransform = new Transform({
  transform(chunk, encoding, callback) {
    const upperChunk = chunk.toString().toUpperCase();
    callback(null, upperChunk);
  },
});

// 2. 입력 -> 변환 -> 출력 파이프라인
async function upperCaseFile(srcPath: string, destPath: string) {
  await pipeline(
    createReadStream(srcPath), // Readable (입력)
    upperCaseTransform, // Transform (변환)
    createWriteStream(destPath), // Writable (출력)
  );
}

// 실행 예시
upperCaseFile("input.txt", "uppercase.txt").catch((err) => {
  console.error("변환 중 에러 발생:", err);
});
