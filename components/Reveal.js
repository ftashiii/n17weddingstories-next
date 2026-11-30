import { useEffect, useRef, useState } from "react";
export default function Reveal({ children, delay = 0, style }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); o.disconnect(); } }, { threshold: 0.15 });
    o.observe(ref.current);
    return () => o.disconnect();
  }, []);
  return <div ref={ref} className={"reveal" + (on ? " in" : "")} style={{ ...style, transitionDelay: delay + "ms" }}>{children}</div>;
}
