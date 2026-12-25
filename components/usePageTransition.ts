import { useLayoutEffect, useRef } from "react";
export function usePageTransition<T extends HTMLElement>(page: number) {
  const target = useRef<T>(null);
  const previous = useRef(page);
  useLayoutEffect(() => {
    const direction = Math.sign(page - previous.current);
    previous.current = page;
    if (
      !direction ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const animation = target.current?.animate(
      [
        { opacity: 0.45, transform: `translateX(${direction * 8}px)` },
        { opacity: 1, transform: "translateX(0)" },
      ],
      { duration: 180, easing: "cubic-bezier(.2,.75,.25,1)" },
    );
    return () => animation?.cancel();
  }, [page]);
  return target;
}
