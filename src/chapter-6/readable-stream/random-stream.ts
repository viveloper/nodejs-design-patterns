import { Readable, type ReadableOptions } from "stream";
import Chance from "chance";

const chance = new Chance();

class RandomStream extends Readable {
  emittedBytes: number;

  constructor(option?: ReadableOptions<Readable>) {
    super(option);
    this.emittedBytes = 0;
  }

  _read(size: number) {
    const chunk = chance.string({ length: size });
    this.push(chunk, "utf8");
    this.emittedBytes += chunk.length;
    if (chance.bool({ likelihood: 5 })) {
      this.push(null);
    }
  }
}

function startFlowingMode() {
  const randomStream = new RandomStream();
  randomStream
    .on("data", (chunk: string) => {
      console.log(`Chunk received (${chunk.length} bytes): ${chunk}`);
    })
    .on("end", () => {
      console.log(`Produced ${randomStream.emittedBytes} bytes of random data`);
    });
}

async function startNonFlowingMode() {
  const randomStream = new RandomStream();

  for await (const chunk of randomStream) {
    console.log(`Chunk received (${chunk.length} bytes): ${chunk}`);
  }
  console.log(`Produced ${randomStream.emittedBytes} bytes of random data`);
}

startFlowingMode();
startNonFlowingMode();
