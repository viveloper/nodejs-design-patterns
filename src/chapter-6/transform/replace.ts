import { createReadStream, createWriteStream } from "node:fs";
import { Transform } from "node:stream";
import { pipeline } from "node:stream/promises";

// 1. Transform 스트림
const replaceTransform = new Transform({
  transform(chunk, encoding, callback) {
    const replacedChunk = chunk.toString().replace("world", "WORLD")
    callback(null, replacedChunk);
  },
});

// 2. 입력 -> 변환 -> 출력 파이프라인
async function replaceFile(srcPath: string, destPath: string) {
  await pipeline(
    createReadStream(srcPath), // Readable (입력)
    replaceTransform, // Transform (변환)
    createWriteStream(destPath), // Writable (출력)
  );
}

// 실행
replaceFile("input.txt", "replacedFile.txt").catch((err) => {
  console.error("변환 중 에러 발생:", err);
});
