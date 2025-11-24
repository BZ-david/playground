import { useState, useEffect } from 'react';

const useIntersection = (element: Element | null, rootMargin: string) => {
  const [isVisible, setState] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setState(entry.isIntersecting);
      },
      { rootMargin }
    );

    if (element) {
      observer.observe(element);
    }

    if (element) {
      return () => observer.unobserve(element);
    }
    return () => {};
  }, [element, rootMargin]);

  return isVisible;
};

export default useIntersection;
