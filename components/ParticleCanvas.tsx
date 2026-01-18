
import React, { useRef, useEffect, useCallback } from 'react';
import { AnimationState, Theme } from '../types';

// Constants
const PARTICLE_SPACING = 5;
const EXPLOSION_RADIUS = 300;

class Particle {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  originX: number;
  originY: number;
  color: string;
  size: number;
  friction: number;
  ease: number;
  active: boolean = true;

  constructor(x: number, y: number, color: string = '#ffffff') {
    this.x = Math.random() * window.innerWidth;
    this.y = Math.random() * window.innerHeight;
    this.originX = x;
    this.originY = y;
    this.targetX = x;
    this.targetY = y;
    this.color = color;
    this.size = 2;
    this.friction = 0.95;
    this.ease = 0.08;
  }

  update() {
    this.x += (this.targetX - this.x) * this.ease;
    this.y += (this.targetY - this.y) * this.ease;
  }

  draw(ctx: CanvasRenderingContext2D, theme: Theme) {
    const isRed = this.color === '#ef4444';
    
    if (isRed) {
      ctx.shadowBlur = 15;
      ctx.shadowColor = '#ef4444';
    } else {
      if (theme === 'dark') {
        ctx.shadowBlur = 5;
        ctx.shadowColor = this.color;
      }
    }

    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();

    ctx.shadowBlur = 0;
  }

  setTarget(x: number, y: number, color: string) {
    this.targetX = x;
    this.targetY = y;
    this.color = color;
  }

  explode() {
    this.targetX = this.x + (Math.random() - 0.5) * EXPLOSION_RADIUS;
    this.targetY = this.y + (Math.random() - 0.5) * EXPLOSION_RADIUS;
  }
}

interface ParticleCanvasProps {
  theme: Theme;
}

export const ParticleCanvas: React.FC<ParticleCanvasProps> = ({ theme }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const offscreenCanvasRef = useRef<HTMLCanvasElement>(null);
  
  const particles = useRef<Particle[]>([]);
  // Fix: Added initial value to useRef to satisfy TypeScript requirements in some environments (Expected 1 arguments, but got 0)
  const animationFrameId = useRef<number | undefined>(undefined);
  const currentStateIndex = useRef(0);
  const stateTimer = useRef<number>(0);

  const states = [
    AnimationState.YOU,
    AnimationState.ARE,
    AnimationState.WELCOME,
    AnimationState.FINALE
  ];

  const getThemeColors = useCallback(() => {
    return {
      text: theme === 'dark' ? '#ffffff' : '#0f172a',
      red: '#ef4444'
    };
  }, [theme]);

  const getShapeCoordinates = useCallback((text: string, isFinale: boolean = false) => {
    const offscreen = offscreenCanvasRef.current;
    if (!offscreen) return [];
    const ctx = offscreen.getContext('2d', { willReadFrequently: true });
    if (!ctx) return [];

    const w = offscreen.width;
    const h = offscreen.height;
    const colors = getThemeColors();
    ctx.clearRect(0, 0, w, h);

    const coords: { x: number; y: number; color: string }[] = [];

    if (!isFinale) {
      let fontSize = w * 0.25;
      if (text === AnimationState.WELCOME) {
        fontSize = w * 0.15;
      }
      fontSize = Math.min(Math.max(fontSize, 80), 300);
      ctx.font = `bold ${fontSize}px Inter, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = colors.text;
      ctx.fillText(text, w / 2, h / 2);

      const imageData = ctx.getImageData(0, 0, w, h).data;
      for (let y = 0; y < h; y += PARTICLE_SPACING) {
        for (let x = 0; x < w; x += PARTICLE_SPACING) {
          const index = (y * w + x) * 4;
          if (imageData[index + 3] > 128) {
            coords.push({ x, y, color: colors.text });
          }
        }
      }
    } else {
      ctx.clearRect(0, 0, w, h);
      const mainTextSize = Math.min(w * 0.15, 250); 
      ctx.font = `bold ${mainTextSize}px Inter, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = colors.text;
      ctx.fillText("Welcome to", w / 2, h / 2 - mainTextSize * 0.7);
      
      const line1ImageData = ctx.getImageData(0, 0, w, h).data;
      for (let y = 0; y < h; y += PARTICLE_SPACING) {
        for (let x = 0; x < w; x += PARTICLE_SPACING) {
          const index = (y * w + x) * 4;
          if (line1ImageData[index + 3] > 128) {
            coords.push({ x, y, color: colors.text });
          }
        }
      }

      ctx.clearRect(0, 0, w, h);
      const fullLine2 = "Jovibe Code";
      const metrics = ctx.measureText(fullLine2);
      const line2Width = metrics.width;
      const startX = (w - line2Width) / 2;
      const line2Y = h / 2 + mainTextSize * 0.4;
      
      ctx.textAlign = 'left';
      ctx.fillStyle = colors.text;
      ctx.fillText("Jovibe", startX, line2Y);
      const line2JImageData = ctx.getImageData(0, 0, w, h).data;
      for (let y = 0; y < h; y += PARTICLE_SPACING) {
        for (let x = 0; x < w; x += PARTICLE_SPACING) {
          const index = (y * w + x) * 4;
          if (line2JImageData[index + 3] > 128) {
            coords.push({ x, y, color: colors.text });
          }
        }
      }
      
      ctx.clearRect(0, 0, w, h);
      const jovibeWidth = ctx.measureText("Jovibe ").width;
      ctx.fillStyle = colors.red;
      ctx.fillText("Code", startX + jovibeWidth, line2Y);
      const line2CImageData = ctx.getImageData(0, 0, w, h).data;
      for (let y = 0; y < h; y += PARTICLE_SPACING) {
        for (let x = 0; x < w; x += PARTICLE_SPACING) {
          const index = (y * w + x) * 4;
          if (line2CImageData[index + 3] > 128) {
            coords.push({ x, y, color: colors.red });
          }
        }
      }
    }
    return coords;
  }, [getThemeColors]);

  const transitionToState = useCallback((state: AnimationState) => {
    const coords = getShapeCoordinates(state, state === AnimationState.FINALE);
    while (particles.current.length < coords.length) {
      particles.current.push(new Particle(0, 0));
    }
    particles.current.forEach((p, i) => {
      if (i < coords.length) {
        p.setTarget(coords[i].x, coords[i].y, coords[i].color);
        p.active = true;
      } else {
        p.explode();
        p.active = false;
      }
    });
  }, [getShapeCoordinates]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const offscreen = offscreenCanvasRef.current;
    if (!canvas || !offscreen) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = w;
      canvas.height = h;
      offscreen.width = w;
      offscreen.height = h;
      transitionToState(states[currentStateIndex.current]);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.current.forEach(p => {
        p.update();
        if (p.active || (Math.abs(p.x - p.targetX) > 0.5 || Math.abs(p.y - p.targetY) > 0.5)) {
          p.draw(ctx, theme);
        }
      });
      stateTimer.current += 1;
      const isFinale = states[currentStateIndex.current] === AnimationState.FINALE;
      const limit = isFinale ? 600 : 180; 
      if (stateTimer.current > limit) {
        stateTimer.current = 0;
        currentStateIndex.current = (currentStateIndex.current + 1) % states.length;
        particles.current.forEach(p => p.explode());
        setTimeout(() => {
           transitionToState(states[currentStateIndex.current]);
        }, 500);
      }
      animationFrameId.current = requestAnimationFrame(animate);
    };
    animate();
    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
    };
  }, [transitionToState, theme]);

  return (
    <div className="relative w-full h-full pointer-events-none">
      <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full z-10" />
      <canvas ref={offscreenCanvasRef} className="hidden" />
    </div>
  );
};
