import { createElement, useState } from "react";

export function Count() {
  const [count, setCount] = useState(0);
  return createElement(
    "div",
    {
      style: {
        display: "flex",
        alignItems: "center",
      },
    },
    createElement(
      "button",
      {
        onClick: () => {
          setCount((prevCount) => prevCount - 1);
        },
      },
      "-",
    ),
    createElement("div", null, count),
    createElement(
      "button",
      {
        onClick: () => {
          setCount((prevCount) => prevCount + 1);
        },
      },
      "+",
    ),
  );
}
