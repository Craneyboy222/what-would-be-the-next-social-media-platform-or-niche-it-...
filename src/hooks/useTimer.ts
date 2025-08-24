import { useState, useEffect } from 'react';

export const useTimer = (initialValue: number): [number, () => void, () => void, () => void] => {
  const [time, setTime] = useState(initialValue);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setTime(prevTime => prevTime + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning]);

  const start = () => setIsRunning(true);
  const stop = () => setIsRunning(false);
  const reset = () => setTime(initialValue);

  return [time, start, stop, reset];
};