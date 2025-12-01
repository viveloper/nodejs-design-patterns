export const getAbout = () => {
  return new Promise((resolve) => {
    // 네트워크 지연을 흉내내기 위해 1초(1000ms) 뒤에 응답합니다.
    setTimeout(() => {
      resolve({
        title: "데이터 로딩 성공!",
        description: "서버에서 비동기로 가져온 데이터입니다.",
        timestamp: new Date().toLocaleTimeString(),
      });
    }, 1000);
  });
};
