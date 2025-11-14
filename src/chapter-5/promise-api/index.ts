function test() {
  return new Promise<string>((resolve, reject) => {
    setTimeout(() => {
      resolve("hello after 1s");
    }, 1000);
  });
}

test().then((res) => {
  console.log(res);
});

function test2() {
  return Promise.resolve("hello by Promise.resolve");
}

test2().then((res) => {
  console.log(res);
});

function test3() {
  const job1 = () => {
    return Promise.resolve("job1");
  };
  const job2 = () => {
    return Promise.resolve("job2");
  };
  const job3 = () => {
    return Promise.resolve("job3");
  };
  return Promise.all([job1(), job2(), job3()]);
}

test3().then((res) => {
  for (const job of res) {
    console.log(job);
  }
});

function test4() {
  const job1 = () => {
    return Promise.resolve("job1");
  };
  const job2 = () => {
    return Promise.reject("job2 error");
  };
  const job3 = () => {
    return Promise.resolve("job3");
  };
  return Promise.allSettled([job1(), job2(), job3()]);
}

test4().then((res) => {
  console.log(res);
})