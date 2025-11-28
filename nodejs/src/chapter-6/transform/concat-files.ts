import { once } from "node:events";
import { createReadStream, createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";

async function concatFiles(destPath: string, ...args: string[]) {
  console.log(args);
  // 방법 1. pipe/pipeline
  for (const srcPath of args) {
    await pipeline(
      createReadStream(srcPath), // Readable (입력)
      createWriteStream(destPath, { flags: "a" }), // Writable (출력)
    );
  }

  // 방법 2. async iterator
  // const writeStream = createWriteStream(destPath, { flags: "a" });
  // for (const srcPath of args) {
  //   for await (const chunk of createReadStream(srcPath)) {
  //     if (!writeStream.write(chunk)) {
  //       await once(writeStream, "drain"); // 여기서 “다음 chunk 처리로 넘어가기 전”에 잠깐 멈춤
  //     }
  //   }
  // }
}

concatFiles("concat.txt", "input1.txt", "input2.txt").catch((err) => {
  console.error("변환 중 에러 발생:", err);
});