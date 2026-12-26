import { useEffect, useRef } from 'react';

const reach = 4;

// Move the rings without re-rendering the component.
export function useGaze(active: boolean) {
  const eyesRef = useRef<SVGGElement>(null);

  useEffect(() => {
    if (!active) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;

    function follow(event: PointerEvent) {
      if (reduced.matches) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const element = eyesRef.current;
        const box = element?.ownerSVGElement?.getBoundingClientRect();
        if (!element || !box || box.bottom < 0 || box.top > innerHeight) return;
        const eyes = element.getBoundingClientRect();
        const x = event.clientX - (eyes.left + eyes.width / 2);
        const y = event.clientY - (eyes.top + eyes.height / 2);
        const distance = Math.hypot(x, y) || 1;
        // Account for the head tilt and the walker's change of direction.
        const matrix = element.getScreenCTM();
        if (!matrix) return;
        const localX = matrix.a * x + matrix.b * y;
        const localY = matrix.c * x + matrix.d * y;
        const pull = (Math.min(1, distance / 160) * reach) / (Math.hypot(localX, localY) || 1);
        element.style.transform = `translate(${localX * pull}px, ${localY * pull}px)`;
      });
    }

    addEventListener('pointermove', follow, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('pointermove', follow);
    };
  }, [active]);

  return eyesRef;
}
