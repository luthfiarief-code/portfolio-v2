/**
 * Core kinetic motion engine:
 * 1. Magnetic cursor-pull physics with layered inner-text travel
 * 2. Scroll-reveal IntersectionObserver
 * 3. Scroll-driven parallax (curved footer flattening, counter-scrolling gallery, floating orbs)
 */

export function initMagneticElements(): () => void {
  const cleanups: Array<() => void> = [];
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  if (!window.matchMedia('(pointer: fine)').matches) return () => {};

  const els = document.querySelectorAll<HTMLElement>('[data-magnetic]');
  els.forEach((el) => {
    const strength = Number(el.dataset.magneticStrength ?? '0.32');
    const inner = el.querySelector<HTMLElement>('[data-magnetic-inner]');

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;

    const animate = () => {
      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;

      el.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
      if (inner) {
        inner.style.transform = `translate3d(${(currentX * 0.45).toFixed(2)}px, ${(currentY * 0.45).toFixed(2)}px, 0)`;
      }

      if (Math.abs(targetX - currentX) > 0.08 || Math.abs(targetY - currentY) > 0.08) {
        rafId = window.requestAnimationFrame(animate);
      } else {
        rafId = 0;
        if (targetX === 0 && targetY === 0) {
          el.style.transform = '';
          if (inner) inner.style.transform = '';
        }
      }
    };

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);
      targetX = relX * strength;
      targetY = relY * strength;
      if (!rafId) rafId = window.requestAnimationFrame(animate);
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
      if (!rafId) rafId = window.requestAnimationFrame(animate);
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);

    cleanups.push(() => {
      if (rafId) window.cancelAnimationFrame(rafId);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    });
  });

  return () => cleanups.forEach((fn) => fn());
}

export function initScrollReveals(): () => void {
  const reveals = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal], .line-mask'));
  if (reveals.length === 0) return () => {};

  if (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    !('IntersectionObserver' in window)
  ) {
    reveals.forEach((el) => el.classList.add('is-visible'));
    return () => {};
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
  );

  reveals.forEach((el) => observer.observe(el));
  return () => observer.disconnect();
}

export function initScrollParallax(): () => void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};

  const parallaxItems = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax-y], [data-parallax-x]'));
  const curveEl = document.querySelector<HTMLElement>('[data-footer-curve]');
  let rafId = 0;

  const update = () => {
    rafId = 0;
    const vh = window.innerHeight || 1;

    parallaxItems.forEach((el) => {
      const rect = el.getBoundingClientRect();
      // progress: -1 (below viewport) to 1 (above viewport), 0 at center
      const progress = Math.max(-1.2, Math.min(1.2, (vh / 2 - (rect.top + rect.height / 2)) / vh));
      const py = Number(el.dataset.parallaxY ?? '0');
      const px = Number(el.dataset.parallaxX ?? '0');
      const tx = progress * px;
      const ty = progress * py;
      el.style.setProperty('--px', `${tx.toFixed(2)}px`);
      el.style.setProperty('--py', `${ty.toFixed(2)}px`);
    });

    if (curveEl) {
      const rect = curveEl.getBoundingClientRect();
      // 1 when entering bottom of viewport -> 0 when scrolled near bottom
      const ratio = Math.max(0, Math.min(1, rect.top / vh));
      curveEl.style.setProperty('--curve-scale', ratio.toFixed(4));
    }
  };

  const onScroll = () => {
    if (!rafId) rafId = window.requestAnimationFrame(update);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  update();

  return () => {
    if (rafId) window.cancelAnimationFrame(rafId);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
  };
}
