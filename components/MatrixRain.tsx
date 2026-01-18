
import React, { useRef, useEffect, useCallback } from 'react';
import { Theme } from '../types';

const MATRIX_FONT_SIZE = 14;
const MATRIX_TEXT = "JOVIBECODE";

interface MatrixRainProps {
  theme: Theme;
  opacity?: number;
}

export const MatrixRain: React.FC<MatrixRainProps> = ({ theme, opacity }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const matrixColumns = useRef<number[]>([]);

  const getThemeColors = useCallback(() => {
    return {
      matrixBase: theme === 'dark' ? '#ffffff' : '#0f172a',
      pink: theme === 'dark' ? '#ec4899' : '#db2777',
      bgAlpha: theme === 'dark' ? 'rgba(0, 0, 0, 0.08)' : 'rgba(248, 250, 252, 0.15)'
    };
  }, [theme]);

  const initMatrix = useCallback((w: number) => {
    const columns = Math.floor(w / MATRIX_FONT_SIZE);
    matrixColumns.current = Array(columns).fill(0).map(() => Math.random() * -100);
  }, []);

  const drawMatrix = useCallback((ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const colors = getThemeColors();
    ctx.fillStyle = colors.bgAlpha;
    ctx.fillRect(0, 0, w, h);

    ctx.font = `bold ${MATRIX_FONT_SIZE}px monospace`;
    
    matrixColumns.current.forEach((y, x) => {
      const isPink = Math.random() > 0.6;
      ctx.fillStyle = isPink ? colors.pink : colors.matrixBase;
      
      // Increased default visibility for light mode specifically
      ctx.globalAlpha = opacity ?? (theme === 'dark' ? 0.2 : 0.3); 

      const char = MATRIX_TEXT.charAt(Math.floor(Math.random() * MATRIX_TEXT.length));
      ctx.fillText(char, x * MATRIX_FONT_SIZE, y * MATRIX_FONT_SIZE);

      if (y * MATRIX_FONT_SIZE > h && Math.random() > 0.98) {
        matrixColumns.current[x] = 0;
      } else {
        matrixColumns.current[x]++;
      }
    });
    ctx.globalAlpha = 1.0;
  }, [getThemeColors, theme, opacity]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initMatrix(canvas.width);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    let animationFrameId: number;
    const animate = () => {
      drawMatrix(ctx, canvas.width, canvas.height);
      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [initMatrix, drawMatrix]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10"
    />
  );
};
