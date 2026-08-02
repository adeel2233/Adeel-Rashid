import React, { useEffect, useState, useRef } from 'react';

export const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [trail, setTrail] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const posRef = useRef({ x: -100, y: -100 });
  const trailRef = useRef({ x: -100, y: -100 });

  useEffect(() => {
    let animFrame: number;

    const onMouseMove = (e: MouseEvent) => {
      setIsVisible(true);
      posRef.current = { x: e.clientX, y: e.clientY };
      setPosition({ x: e.clientX, y: e.clientY });

      // Check if target is interactive
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'BUTTON' ||
          target.tagName === 'A' ||
          target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.closest('button') ||
          target.closest('a') ||
          target.getAttribute('role') === 'button' ||
          target.classList.contains('interactive'))
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    const onMouseDown = () => setIsClicking(true);
    const onMouseUp = () => setIsClicking(false);
    const onMouseLeave = () => setIsVisible(false);

    // Smooth trailing lerp loop
    const loop = () => {
      trailRef.current = {
        x: trailRef.current.x + (posRef.current.x - trailRef.current.x) * 0.2,
        y: trailRef.current.y + (posRef.current.y - trailRef.current.y) * 0.2,
      };
      setTrail(trailRef.current);
      animFrame = requestAnimationFrame(loop);
    };
    animFrame = requestAnimationFrame(loop);

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.body.addEventListener('mouseleave', onMouseLeave);

    return () => {
      cancelAnimationFrame(animFrame);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.body.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  if (!isVisible || typeof window === 'undefined' || window.innerWidth < 768) {
    return null;
  }

  return (
    <>
      {/* Primary Dot */}
      <div
        className={`fixed top-0 left-0 pointer-events-none z-50 rounded-full transition-transform duration-75 ease-out ${
          isClicking ? 'scale-75' : isHovered ? 'scale-150 bg-[#10B981]' : 'bg-[#10B981]'
        }`}
        style={{
          width: '8px',
          height: '8px',
          transform: `translate3d(${position.x - 4}px, ${position.y - 4}px, 0)`,
          boxShadow: '0 0 12px #10B981, 0 0 20px #6366F1',
        }}
      />

      {/* Trailing Outer Ring */}
      <div
        className={`fixed top-0 left-0 pointer-events-none z-40 rounded-full border transition-all duration-300 ease-out ${
          isHovered
            ? 'w-12 h-12 border-[#F59E0B] bg-[#F59E0B]/10 scale-125'
            : 'w-8 h-8 border-[#10B981]/40 bg-transparent'
        }`}
        style={{
          transform: `translate3d(${trail.x - (isHovered ? 24 : 16)}px, ${
            trail.y - (isHovered ? 24 : 16)
          }px, 0)`,
        }}
      />
    </>
  );
};

