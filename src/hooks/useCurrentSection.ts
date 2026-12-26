import { useEffect, useState } from 'react';

// Id of the section that crosses the upper third of the screen.
export function useCurrentSection(ids: string[]) {
  const [current, setCurrent] = useState('');
  const key = ids.join(' ');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) setCurrent(target.id);
          else setCurrent((id) => (id === target.id ? '' : id));
        }
      },
      { rootMargin: '-35% 0px -65% 0px' },
    );
    for (const id of key.split(' ')) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [key]);

  return current;
}
