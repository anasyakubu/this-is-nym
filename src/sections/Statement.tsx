import { useEffect, useRef } from "react";

const text =
  "We don't hand you an app and leave. We learn how your team works, build around it, and stay to keep it running.";
const words = text.split(" ");

/** Words darken one after another as the paragraph is scrolled through. */
export default function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const spans = Array.from(el.children) as HTMLElement[];
    let frame = 0;
    const paint = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = (vh * 0.86 - r.top) / (vh * 0.42 + r.height);
      spans.forEach((s, i) => {
        s.dataset.on = String(progress * words.length > i);
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return (
    <section className="statement wrap">
      <p ref={ref}>
        {words.map((w, i) => (
          <span key={i}>{w} </span>
        ))}
      </p>
    </section>
  );
}
