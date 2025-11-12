/**
 * 챕터 3 연습문제
 * 3.2 Ticker:
 * number와 콜백을 인자로 받는 함수를 작성해보세요.
 * 이 함수는 호출되고 나서 number 만큼의 밀리초가 지나기 전까지 매 50밀리초마다 tick이라는 이벤트를 내보내는 EventEmitter를 반환합니다.
 * 또한 이 함수는 number 만큼의 밀리초가 지났을 때 tick 이벤트가 일어난 횟수를 받는 callback을 호출합니다.
 * HINT: setTimeout()을 예약하기 위해 setTimeout()을 재귀적으로 사용하세요.
 * */

import { EventEmitter } from "events";

export function ticker(number: number, cb: (count: number) => void) {
  const emitter = new EventEmitter();
  let count = 0;

  const tick = () => {
    count += 1;
    const elapsed = count * 50;

    if (elapsed >= number) {
      cb(count - 1);
    } else {
      emitter.emit("tick", count);
      setTimeout(tick, 50);
    }
  };

  setTimeout(tick, 50);
  return emitter;
}

ticker(420, (count: number) => {
  console.log(`ticker count: ${count}`);
}).on("tick", (data: string) => console.log(data));
