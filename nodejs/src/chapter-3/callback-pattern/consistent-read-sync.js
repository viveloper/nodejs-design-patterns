import { readFileSync } from "fs";

const cache = new Map();

function consistentReadSync(filename) {
  if (cache.has(filename)) {
    return cache.get(filename);
  } else {
    const data = readFileSync(filename, "utf8");
    cache.set(filename, data);
    return data;
  }
}

function createFileReader(filename) {
  const listeners = [];
  const value = consistentReadSync(filename);
  return {
    onDataReady: (listener) => listeners.push(listener),
    run: () => listeners.forEach((listener) => listener(value)),
  };
}

const reader1 = createFileReader("data.txt");
reader1.onDataReady((data) => {
  console.log(`First call data: ${data}`);

  const reader2 = createFileReader("data.txt");
  reader2.onDataReady((data) => {
    console.log(`Second call data: ${data}`);
  });
  reader2.run();
});
reader1.run();
