import { useEffect, useRef, useState } from "react";

export function useOnScreen(
  ref: React.RefObject<HTMLElement>,
  once = false,
  rootMargin = "0px"
) {
  const [isIntersecting, setIntersecting] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const element = ref.current;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIntersecting(true);
          if (once) observer.unobserve(element);
        } else {
          if (!once) setIntersecting(false);
        }
      },
      { rootMargin }
    );

    observer.observe(element);
    return () => {
      observer.unobserve(element);
    };
  }, [ref, rootMargin, once]);

  return isIntersecting;
}
