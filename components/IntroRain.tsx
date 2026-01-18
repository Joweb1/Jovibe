
import React, { useRef, useEffect, useCallback } from 'react';
import { Theme } from '../types';

const FONT_SIZE = 12; // Smaller font for more "crowded" look
const CHARS = "01<>/JOVIBECODE";

interface IntroRainProps {
  theme: Theme;
}

export const IntroRain: React.FC<IntroRainProps> = ({ theme }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const columns = useRef<number[]>([]);

  const init = useCallback((w: number, h: number) => {
    // High column density for the "crowded" look
    const colCount = Math.floor(w / (FONT_SIZE * 0.8));
    columns.current = Array(colCount).fill(0).map(() => Math.random() * (h / FONT_SIZE));
  }, []);

  const draw = useCallback((ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const isDark = theme === 'dark';
    
    // Deeper fade for smoother trails
    ctx.fillStyle = isDark ? 'rgba(0, 0, 0, 0.12)' : 'rgba(248, 250, 252, 0.15)';
    ctx.fillRect(0, 0, w, h);

    ctx.font = `bold ${FONT_SIZE}px monospace`;
    
    // Base color for the rain based on theme
    const baseColor = isDark ? '#ffffff' : '#0f172a';

    columns.current.forEach((y, x) => {
      const char = CHARS.charAt(Math.floor(Math.random() * CHARS.length));
      
      // High visibility glow effect using the base color
      ctx.shadowBlur = isDark ? 8 : 4;
      ctx.shadowColor = baseColor;
      ctx.fillStyle = baseColor;
      
      // Increased opacity for better visibility in light mode
      ctx.globalAlpha = isDark ? 0.6 : 0.7;

      ctx.fillText(char, x * (FONT_SIZE * 0.8), y * FONT_SIZE);

      // Reset shadow for performance
      ctx.shadowBlur = 0;

      // Reset logic with random delay to maintain "crowded" entropy
      if (y * FONT_SIZE > h && Math.random() > 0.985) {
        columns.current[x] = 0;
      } else {
        // Variation in fall speed for dynamic depth
        columns.current[x] += 1.2 + Math.random() * 0.8;
      }
    });
    ctx.globalAlpha = 1.0;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      init(canvas.width, canvas.height);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    let frame: number;
    const animate = () => {
      draw(ctx, canvas.width, canvas.height);
      frame = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(frame);
    };
  }, [init, draw]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none opacity-90"
      style={{ zIndex: 0 }}
    />
  );
};
