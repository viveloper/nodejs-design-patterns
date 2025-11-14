function excuteCPUBoundJob() {
  return new Promise<number>((resolve) => {
    let result = 1;
    for (let i = 0; i < 90000000; i++) {
      if (Math.random() > 0.5) {
        result += Math.random();
      } else {
        result -= Math.random();
      }
    }
    resolve(result);
  });
}

function cb(result: number) {
  console.log(result);
}

excuteCPUBoundJob().then(cb);
console.log("test2");
