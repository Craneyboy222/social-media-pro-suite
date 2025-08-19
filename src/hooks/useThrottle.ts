import { useRef, useCallback } from 'react';

export const useThrottle = <T,>(callback: (...args: T[]) => void, limit: number) => {
  const lastCallRef = useRef<number | null>(null);

  return useCallback((...args: T[]) => {
    const now = Date.now();

    if (lastCallRef.current === null || now - lastCallRef.current >= limit) {
      lastCallRef.current = now;
      callback(...args);
    }
  }, [callback, limit]);
};