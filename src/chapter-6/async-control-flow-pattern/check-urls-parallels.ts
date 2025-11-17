import { createReadStream, createWriteStream } from "node:fs";
import { Transform, type TransformCallback } from "node:stream";
import { pipeline } from "node:stream/promises";
import split from "split";
import superagent from "superagent";

class ParallelsUrlsCheck extends Transform {
  active: number;
  flushCallback: TransformCallback | null;

  constructor() {
    super();
    this.active = 0;
    this.flushCallback = null;
  }

  _transform(
    chunk: any,
    encoding: BufferEncoding,
    callback: TransformCallback,
  ) {
    const url = chunk.toString("utf8").trim();

    // 방법 2. 병렬 실행
    this.active++;
    superagent
      .get(url)
      .timeout(5 * 1000)
      .then(() => {
        this.push(`${url} is up\n`);
      })
      .catch(() => {
        this.push(`${url} is down\n`);
      })
      .finally(() => {
        this.active--;
        if (this.flushCallback && this.active === 0) {
          this.flushCallback();
        }
      });
    callback();
  }
  _flush(callback: TransformCallback) {
    if (this.active === 0) {
      callback();
    } else {
      this.flushCallback = callback;
    }
  }
}

// 2. 입력 -> 변환 -> 출력 파이프라인
async function checkUrlsParallels(srcPath: string) {
  const parallelsUrlsCheck = new ParallelsUrlsCheck();
  await pipeline(
    createReadStream(srcPath), // Readable (입력)
    split(),
    parallelsUrlsCheck, // Transform (변환)
    createWriteStream("results.txt"), // Writable (출력)
  );
}

// 실행 예시
checkUrlsParallels("urls.txt").catch((err) => {
  console.error("변환 중 에러 발생:", err);
});
