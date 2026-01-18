
import React, { useState, useRef } from 'react';
import { Theme } from '../types';
import { AudioEngine } from './AudioEngine';

interface TrustCardProps {
  title: string;
  sublabel: string;
  desc: string;
  icon: React.ReactNode;
  theme: Theme;
}

export const TrustCard: React.FC<TrustCardProps> = ({ title, sublabel, desc, icon, theme }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);
  const isDark = theme === 'dark';

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setRotation({ x: (y - 0.5) * -20, y: (x - 0.5) * 20 });
    setSpotlight({ x: x * 100, y: y * 100 });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    AudioEngine.playBlip(440, 0.05);
  };

  return (
    <div 
      ref={cardRef} 
      onMouseMove={handleMouseMove} 
      onMouseEnter={handleMouseEnter} 
      onMouseLeave={() => { setRotation({ x: 0, y: 0 }); setIsHovered(false); }} 
      style={{ perspective: '1000px' }} 
      className="group relative h-full"
    >
      <div 
        style={{ transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`, transition: isHovered ? 'none' : 'transform 0.5s ease-out' }} 
        className={`relative h-full w-full rounded-3xl border backdrop-blur-xl overflow-hidden p-8 transition-all duration-500 ${isDark ? 'bg-white/5 border-white/10 group-hover:border-red-500/50' : 'bg-black/5 border-black/5 group-hover:border-red-600/40'}`}
      >
        <div className="absolute inset-0 pointer-events-none transition-opacity duration-300 opacity-0 group-hover:opacity-100" style={{ background: `radial-gradient(circle at ${spotlight.x}% ${spotlight.y}%, ${isDark ? 'rgba(239, 68, 68, 0.15)' : 'rgba(239, 68, 68, 0.08)'}, transparent 60%)` }} />
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-700">
          <div className="absolute h-[2px] w-full bg-gradient-to-r from-transparent via-red-500/50 to-transparent animate-scan" />
        </div>
        <div className={`absolute top-0 left-0 w-4 h-4 border-l-2 border-t-2 transition-colors duration-300 ${isHovered ? 'border-red-500' : 'border-transparent'}`} />
        <div className={`absolute bottom-0 right-0 w-4 h-4 border-r-2 border-b-2 transition-colors duration-300 ${isHovered ? 'border-red-500' : 'border-transparent'}`} />
        <div className="relative z-10 flex flex-col h-full">
          <div className="mb-6 h-12 flex items-center">{icon}</div>
          <h3 className="text-2xl font-black mb-2 tracking-tighter">{title}</h3>
          <div className="overflow-hidden h-6 mb-4">
            <span className={`text-[10px] font-black uppercase tracking-[0.2em] text-red-500 transition-all duration-500 block transform ${isHovered ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}>{sublabel}</span>
          </div>
          <p className={`text-sm leading-relaxed ${isDark ? 'text-white/60' : 'text-slate-900/60'}`}>{desc}</p>
        </div>
      </div>
    </div>
  );
};
