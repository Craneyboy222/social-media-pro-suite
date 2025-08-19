import { useState, useRef, useEffect } from 'react';

export const useTimer = (initialSeconds: number) => {
  const [seconds, setSeconds] = useState<number>(initialSeconds);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setSeconds((prev) => prev - 1);
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const reset = () => setSeconds(initialSeconds);

  return { seconds, reset };
};