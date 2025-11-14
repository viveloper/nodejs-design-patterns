function delay(milliseconds: number) {
  return new Promise<Date>((resolve) => {
    setTimeout(() => {
      resolve(new Date());
    }, milliseconds);
  });
}

console.log(`Delaying...${new Date().getSeconds()}s`);
delay(1000).then((newDate) => {
  console.log(`Done ${newDate.getSeconds()}s`);
});
