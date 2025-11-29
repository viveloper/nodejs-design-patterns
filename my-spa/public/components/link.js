import { createElement, useState } from "react";

export function Link({ to, children }) {
  return createElement(
    "a",
    {
      href: to,
      // onClick: handleClick,
      style: { marginRight: "10px", cursor: "pointer", color: "blue" },
    },
    children,
  );
}
