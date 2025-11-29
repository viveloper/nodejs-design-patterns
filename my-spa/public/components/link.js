import { createElement } from "react";

export function Link({ to, children }) {
  const handleClick = (e) => {
    e.preventDefault();
    window.history.pushState({}, "", to);

    const navEvent = new PopStateEvent("popstate");
    window.dispatchEvent(navEvent);
  };

  return createElement(
    "a",
    {
      href: to,
      onClick: handleClick,
      style: { marginRight: "10px", cursor: "pointer", color: "blue" },
    },
    children,
  );
}
