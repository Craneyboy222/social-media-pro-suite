import { useEffect, useRef } from 'react';

export const useIntersectionObserver = (callback: IntersectionObserverCallback, options?: IntersectionObserverInit) => {
  const observer = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    if (observer.current) observer.current.disconnect();

    observer.current = new IntersectionObserver(callback, options);

    return () => observer.current && observer.current.disconnect();
  }, [callback, options]);

  const observe = (element: Element | null) => {
    if (element && observer.current) observer.current.observe(element);
  };

  return { observe };
};