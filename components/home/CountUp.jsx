'use client';
import { useEffect, useRef, useState } from 'react';

// "₱1M+" counts 0 → 1 and keeps its "₱" and "M+"; "2,000+" keeps its comma.
export default function CountUp({ value }) {
  const m = String(value).match(/^(\D*)([\d,.]+)(.*)$/);
  const ref = useRef(null);
  const target = m ? parseFloat(m[2].replace(/,/g, '')) : 0;
  const [n, setN] = useState(target);

  useEffect(() => {
    if (!m || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setN(0);
    let id = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / 1400);
        setN(target * (1 - (1 - p) ** 3));
        if (p < 1) id = requestAnimationFrame(tick);
      };
      id = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(id); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  if (!m) return <span>{value}</span>;
  const decimals = (m[2].split('.')[1] || '').length;
  const shown = n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  return (
    <span ref={ref} aria-label={value}>
      <span aria-hidden="true">{m[1]}{shown}{m[3]}</span>
    </span>
  );
}
