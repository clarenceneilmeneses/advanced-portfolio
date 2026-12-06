'use client';
import { useEffect, useRef } from 'react';

// The page-wide motion layer: reveal-on-scroll, the top progress line and the
// cursor ring. Everything here is decoration, so it all stands down for
// prefers-reduced-motion and the ring only exists for a real mouse.
export default function Motion() {
  const ring = useRef(null);
  const bar = useRef(null);

  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Reveal: anything with data-rv fades up the first time it's seen.
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      }),
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    );
    const watch = () => document.querySelectorAll('[data-rv]:not(.is-in)').forEach((el) => io.observe(el));
    watch();
    const mo = new MutationObserver(watch);
    mo.observe(document.body, { childList: true, subtree: true });

    // Progress line along the very top.
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const max = document.documentElement.scrollHeight - innerHeight;
        if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
      });
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });

    // Cursor ring: trails the pointer, grows over anything you can press.
    let stopRing = () => {};
    if (!reduce && matchMedia('(pointer: fine)').matches && ring.current) {
      const el = ring.current;
      let x = -100, y = -100, rx = -100, ry = -100, on = false, id = 0;
      const tick = () => {
        rx += (x - rx) * 0.22; ry += (y - ry) * 0.22;
        el.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
        id = Math.abs(x - rx) + Math.abs(y - ry) > 0.2 ? requestAnimationFrame(tick) : 0;
      };
      const move = (e) => {
        x = e.clientX; y = e.clientY;
        if (!on) { on = true; el.classList.add('on'); rx = x; ry = y; }
        const hot = e.target.closest?.('a,button,[role=button],[data-hot]');
        el.classList.toggle('hot', !!hot);
        if (!id) id = requestAnimationFrame(tick);
      };
      const leave = () => { on = false; el.classList.remove('on'); };
      const down = () => el.classList.add('down');
      const up = () => el.classList.remove('down');
      addEventListener('pointermove', move, { passive: true });
      document.addEventListener('pointerleave', leave);
      addEventListener('pointerdown', down);
      addEventListener('pointerup', up);
      stopRing = () => {
        removeEventListener('pointermove', move);
        document.removeEventListener('pointerleave', leave);
        removeEventListener('pointerdown', down);
        removeEventListener('pointerup', up);
        cancelAnimationFrame(id);
      };
    }

    return () => { io.disconnect(); mo.disconnect(); removeEventListener('scroll', onScroll); stopRing(); };
  }, []);

  return (
    <>
      <div className="h-progress" aria-hidden="true"><i ref={bar} /></div>
      <div className="h-cursor" ref={ring} aria-hidden="true" />
    </>
  );
}
