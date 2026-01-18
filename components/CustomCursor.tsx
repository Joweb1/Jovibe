
import React, { useEffect, useRef, useState } from 'react';
import { Theme } from '../types';

interface CustomCursorProps {
  theme: Theme;
}

export const CustomCursor: React.FC<CustomCursorProps> = ({ theme }) => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const [isMouseDown, setIsMouseDown] = useState(false);

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;
    if (!cursor || !follower) return;

    let mouseX = 0;
    let mouseY = 0;
    let followerX = 0;
    let followerY = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
    };

    const onMouseDown = () => setIsMouseDown(true);
    const onMouseUp = () => setIsMouseDown(false);

    const followMouse = () => {
      const easing = 0.15;
      followerX += (mouseX - followerX) * easing;
      followerY += (mouseY - followerY) * easing;
      follower.style.transform = `translate3d(${followerX}px, ${followerY}px, 0)`;
      requestAnimationFrame(followMouse);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    const animId = requestAnimationFrame(followMouse);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      cancelAnimationFrame(animId);
    };
  }, []);

  const pinkColor = theme === 'dark' ? 'rgba(236, 72, 153, 0.6)' : 'rgba(219, 39, 119, 0.5)';
  const ringBorder = theme === 'dark' ? 'border-pink-500/50' : 'border-pink-600/50';
  const coreBg = theme === 'dark' ? 'bg-white' : 'bg-slate-900';
  const coreShadow = theme === 'dark' ? '0 0 10px 2px white' : '0 0 10px 1px rgba(15, 23, 42, 0.3)';

  return (
    <>
      {/* Outer Glow Ring */}
      <div
        ref={followerRef}
        className={`fixed top-0 left-0 w-12 h-12 -ml-6 -mt-6 rounded-full border ${ringBorder} pointer-events-none z-[100] transition-[transform,box-shadow,background] duration-300 ease-out`}
        style={{
          boxShadow: isMouseDown 
            ? `0 0 30px 10px ${pinkColor}` 
            : `0 0 15px 2px ${pinkColor.replace('0.6', '0.2').replace('0.5', '0.1')}`,
          transform: isMouseDown ? 'scale(1.5)' : 'scale(1)',
          background: theme === 'dark' ? 'rgba(236, 72, 153, 0.05)' : 'rgba(219, 39, 119, 0.05)',
        }}
      />
      {/* Inner Core */}
      <div
        ref={cursorRef}
        className={`fixed top-0 left-0 w-2 h-2 -ml-1 -mt-1 ${coreBg} rounded-full pointer-events-none z-[101] transition-colors duration-500`}
        style={{
          boxShadow: coreShadow,
        }}
      />
    </>
  );
};
