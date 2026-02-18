import { createContext, useContext, useEffect, useState, ReactNode, useCallback } from 'react';

interface MousePosition {
  x: number;
  y: number;
  normalizedX: number; // -1 to 1
  normalizedY: number; // -1 to 1
}

interface MouseContextType {
  position: MousePosition;
  isMoving: boolean;
  isTouch: boolean;
}

const MouseContext = createContext<MouseContextType>({
  position: { x: 0, y: 0, normalizedX: 0, normalizedY: 0 },
  isMoving: false,
  isTouch: false,
});

export function MouseProvider({ children }: { children: ReactNode }) {
  const [position, setPosition] = useState<MousePosition>({
    x: 0,
    y: 0,
    normalizedX: 0,
    normalizedY: 0,
  });
  const [isMoving, setIsMoving] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    const nx = (e.clientX / window.innerWidth) * 2 - 1;
    const ny = (e.clientY / window.innerHeight) * 2 - 1;
    setPosition({
      x: e.clientX,
      y: e.clientY,
      normalizedX: nx,
      normalizedY: ny,
    });
    setIsMoving(true);
  }, []);

  useEffect(() => {
    const checkTouch = () => setIsTouch(true);
    window.addEventListener('touchstart', checkTouch, { once: true });
    window.addEventListener('mousemove', handleMouseMove);

    let timeout: ReturnType<typeof setTimeout>;
    const stopMoving = () => {
      clearTimeout(timeout);
      timeout = setTimeout(() => setIsMoving(false), 150);
    };
    window.addEventListener('mousemove', stopMoving);

    return () => {
      window.removeEventListener('touchstart', checkTouch);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousemove', stopMoving);
      clearTimeout(timeout);
    };
  }, [handleMouseMove]);

  return (
    <MouseContext.Provider value={{ position, isMoving, isTouch }}>
      {children}
    </MouseContext.Provider>
  );
}

export function useMouse() {
  return useContext(MouseContext);
}
