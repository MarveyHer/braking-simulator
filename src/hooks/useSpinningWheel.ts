import { useState, useEffect, useRef } from 'react';

export function useSpinningWheel(brakeForce: number) {
  const [rotation, setRotation] = useState(0);
  const brakeForceRef = useRef(brakeForce);
  
  useEffect(() => {
    brakeForceRef.current = brakeForce;
  }, [brakeForce]);
  
  useEffect(() => {
    let animationFrameId: number;
    let lastTime = performance.now();
    
    const animate = (time: number) => {
      const deltaTime = (time - lastTime) / 1000;
      lastTime = time;
      
      // Base speed when brake is 0
      const maxSpeed = 720; // degrees per second
      // If brake is 100, speed is 0
      const currentSpeed = maxSpeed * Math.max(0, 1 - brakeForceRef.current / 100);
      
      setRotation(prev => (prev + currentSpeed * deltaTime) % 360);
      animationFrameId = requestAnimationFrame(animate);
    };
    
    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return rotation;
}
