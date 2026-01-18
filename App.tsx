
import React, { useState, useEffect } from 'react';
import { ParticleCanvas } from './components/ParticleCanvas';
import { CustomCursor } from './components/CustomCursor';
import { MainSite } from './components/MainSite';
import { IntroRain } from './components/IntroRain';
import { Theme } from './types';
import { AudioEngine } from './components/AudioEngine';

const App: React.FC = () => {
  const [theme, setTheme] = useState<Theme>('dark');
  const [showMain, setShowMain] = useState(false);
  const [transitioning, setTransitioning] = useState(false);

  const toggleTheme = () => {
    AudioEngine.playConfirm();
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  useEffect(() => {
    document.body.style.backgroundColor = theme === 'dark' ? '#000' : '#f8fafc';
    document.body.style.overflow = showMain ? 'auto' : 'hidden';
  }, [theme, showMain]);

  const handleLaunch = () => {
    AudioEngine.playStartup();
    setTransitioning(true);
    setTimeout(() => {
      setShowMain(true);
      window.scrollTo(0, 0);
    }, 800);
  };

  return (
    <div className={`relative w-full min-h-screen overflow-x-hidden cursor-none transition-colors duration-700 ${theme === 'dark' ? 'bg-black text-white' : 'bg-slate-50 text-slate-900'}`}>
      <CustomCursor theme={theme} />

      {!showMain && (
        <div 
          className={`fixed inset-0 z-50 transition-all duration-1000 ease-in-out transform
            ${transitioning ? 'scale-[3] blur-[100px] opacity-0 pointer-events-none' : 'scale-100 blur-0 opacity-100'}`}
        >
          <IntroRain theme={theme} />
          <ParticleCanvas theme={theme} />
          
          <div className="absolute inset-0 flex items-center justify-center pt-[60vh] z-20">
            <button
              onClick={handleLaunch}
              onMouseEnter={() => AudioEngine.playBlip(600, 0.05)}
              className={`group relative flex items-center gap-3 px-8 py-4 rounded-full border transition-all duration-500 backdrop-blur-xl overflow-hidden
                ${theme === 'dark' 
                  ? 'bg-white/5 border-white/20 hover:border-red-500/50 hover:shadow-[0_0_40px_rgba(239,68,68,0.4)]' 
                  : 'bg-black/5 border-black/10 hover:border-red-600/50 hover:shadow-[0_0_40px_rgba(239,68,68,0.2)]'
                }`}
            >
              <span className={`text-lg font-bold tracking-widest uppercase transition-colors ${theme === 'dark' ? 'text-white group-hover:text-red-400' : 'text-slate-900 group-hover:text-red-600'}`}>
                Next
              </span>
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className={`w-6 h-6 transition-all duration-500 transform group-hover:-translate-y-1 group-hover:translate-x-1 ${theme === 'dark' ? 'text-red-500' : 'text-red-600'}`} 
                fill="none" viewBox="0 0 24 24" stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-red-600/20 to-pink-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </button>
          </div>
        </div>
      )}

      {showMain && (
        <div className="relative z-10 animate-[fadeIn_1s_ease-out]">
          <MainSite theme={theme} toggleTheme={toggleTheme} />
        </div>
      )}

      <div className="fixed bottom-8 right-8 z-[250]">
        <button 
          onClick={toggleTheme}
          onMouseEnter={() => AudioEngine.playBlip(1200, 0.02)}
          aria-label="Toggle Theme"
          className={`group relative flex items-center justify-center w-14 h-14 rounded-2xl border transition-all duration-300 backdrop-blur-md overflow-hidden shadow-2xl
            ${theme === 'dark' 
              ? 'bg-white/10 border-white/20 hover:border-pink-500/50 hover:shadow-[0_0_20px_rgba(236,72,153,0.3)]' 
              : 'bg-black/5 border-black/10 hover:border-pink-600/50 hover:shadow-[0_0_20px_rgba(219,39,119,0.2)]'
            }`}
        >
          <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none
            ${theme === 'dark' ? 'bg-gradient-to-tr from-pink-500/10 to-transparent' : 'bg-gradient-to-tr from-pink-600/5 to-transparent'}`} 
          />
          {theme === 'dark' ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 text-white group-hover:text-pink-400 z-10 transition-transform group-hover:rotate-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" /></svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 text-slate-900 group-hover:text-pink-600 z-10 transition-transform group-hover:-rotate-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
          )}
        </button>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default App;
