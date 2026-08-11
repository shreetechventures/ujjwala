import { useEffect, useRef, useState } from "react";
export function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        let start: number | null = null;
        const tick = (time: number) => {
          start ??= time;
          const progress = Math.min((time - start) / 1400, 1);
          setCount(Math.floor((1 - Math.pow(1 - progress, 3)) * value));
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        observer.unobserve(node);
      },
      { threshold: 0.7 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [value]);
  return (
    <span ref={ref}>
      {count.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}
