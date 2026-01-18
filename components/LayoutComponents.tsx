
import React from 'react';
import { Theme, View } from '../types';
import { AudioEngine } from './AudioEngine';
import { MatrixRain } from './MatrixRain';

interface NavProps { theme: Theme; navigate: (v: View) => void; menuOpen: boolean; setMenuOpen: (o: boolean) => void; }
export const Navbar: React.FC<NavProps> = ({ theme, navigate, menuOpen, setMenuOpen }) => {
  const isDark = theme === 'dark';
  const handleToggle = () => { AudioEngine.playConfirm(); setMenuOpen(!menuOpen); };
  return (
    <nav className={`fixed top-0 left-0 right-0 z-[200] transition-all duration-300 border-b backdrop-blur-md ${isDark ? 'bg-black/60 border-white/10' : 'bg-white/60 border-black/5'}`}>
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div onClick={() => navigate('home')} onMouseEnter={() => AudioEngine.playBlip(1000, 0.02)} className="text-2xl font-black tracking-tighter group cursor-pointer z-[210]">JOVIBE <span className="text-red-500 group-hover:animate-pulse">CODE</span></div>
        <button onClick={handleToggle} className="relative w-12 h-12 flex flex-col items-center justify-center gap-1.5 z-[210] group">
          <div className={`w-8 h-[2px] rounded-full transition-all duration-500 ${isDark ? 'bg-white' : 'bg-slate-900'} ${menuOpen ? 'rotate-45 translate-y-2 !bg-red-500' : ''}`} />
          <div className={`w-8 h-[2px] rounded-full transition-all duration-300 ${isDark ? 'bg-white' : 'bg-slate-900'} ${menuOpen ? 'opacity-0 -translate-x-4' : ''}`} />
          <div className={`w-8 h-[2px] rounded-full transition-all duration-500 ${isDark ? 'bg-white' : 'bg-slate-900'} ${menuOpen ? '-rotate-45 -translate-y-2 !bg-red-500' : ''}`} />
          <div className="absolute inset-0 border border-red-500/0 group-hover:border-red-500/50 rounded-lg transition-all" />
        </button>
      </div>
    </nav>
  );
};

export const Footer: React.FC<{ theme: Theme; navigate: (v: View) => void }> = ({ theme, navigate }) => {
  const isDark = theme === 'dark';
  return (
    <footer className={`mt-24 border-t py-16 transition-colors ${isDark ? 'bg-black border-white/5' : 'bg-white border-black/5'}`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-12">
          <div><div onClick={() => navigate('home')} className="text-xl font-black mb-6 uppercase cursor-pointer">Jovibe <span className="text-red-500">Code</span></div><p className="text-xs opacity-50 max-w-[200px]">AI-Powered startup lab for builders focused on speed and execution.</p></div>
          <div><h5 className="font-bold text-sm mb-6 uppercase tracking-widest">Lab</h5><ul className="space-y-3 text-xs opacity-50 font-bold uppercase">
            <li><button onClick={() => navigate('about')} className="hover:text-red-500">About</button></li>
            <li><button onClick={() => navigate('free-mvp')} className="hover:text-red-500">Free MVP</button></li>
            <li><button onClick={() => navigate('careers')} className="hover:text-red-500">Careers</button></li>
          </ul></div>
          <div><h5 className="font-bold text-sm mb-6 uppercase tracking-widest">Connect</h5><ul className="space-y-3 text-xs opacity-50 font-bold uppercase">
            <li><button onClick={() => navigate('contact')} className="hover:text-red-500">Contact</button></li>
            <li>WhatsApp: 09135580911</li>
          </ul></div>
          <div><h5 className="font-bold text-sm mb-6 uppercase tracking-widest">Legal</h5><ul className="space-y-3 text-xs opacity-50 font-bold uppercase"><li>Privacy Policy</li><li>Refund Policy</li></ul></div>
        </div>
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-[10px] opacity-30 uppercase tracking-[4px]">© 2024 Jovibe Code. All Rights Reserved.</div>
          <div className="flex gap-4">
            {['Twitter', 'GitHub', 'LinkedIn'].map(soc => (
              <div key={soc} className={`w-10 h-10 rounded-full flex items-center justify-center border ${isDark ? 'border-white/10' : 'border-black/5'}`}>
                <span className="text-[10px] uppercase font-bold">{soc[0]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export const MenuModal: React.FC<{ theme: Theme; view: View; menuOpen: boolean; navigate: (v: View) => void }> = ({ theme, view, menuOpen, navigate }) => {
  const isDark = theme === 'dark';
  const links: { label: string; view: View; sub: string }[] = [
    { label: 'Home', view: 'home', sub: 'The beginning of speed' },
    { label: 'About', view: 'about', sub: 'Our mission and founder' },
    { label: 'Free MVP', view: 'free-mvp', sub: 'Validate without barriers' },
    { label: 'Pricing', view: 'pricing', sub: 'Clear paths for scaling' },
    { label: 'Careers', view: 'careers', sub: 'Join the AI revolution' },
    { label: 'Contact', view: 'contact', sub: 'Let\'s build something' },
  ];
  return (
    <div className={`fixed inset-0 z-[150] flex items-center justify-center transition-all duration-700 ${menuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
      <div className={`absolute inset-0 backdrop-blur-3xl ${isDark ? 'bg-black/95' : 'bg-white/95'}`} />
      <MatrixRain theme={theme} opacity={0.1} />
      <div className="relative z-10 w-full max-w-4xl px-12 grid gap-8">
        {links.map((link, i) => (
          <button key={link.view} onClick={() => navigate(link.view)} onMouseEnter={() => AudioEngine.playBlip(600 + (i * 50), 0.03)} style={{ transitionDelay: `${i * 100}ms` }} className={`group flex items-end gap-6 text-left transition-all duration-500 transform ${menuOpen ? 'translate-x-0 opacity-100' : 'translate-x-12 opacity-0'}`}>
            <span className="text-xs font-black text-red-500 opacity-40 mb-2 group-hover:opacity-100 tracking-tighter">0{i + 1}</span>
            <div>
              <h2 className={`text-4xl md:text-7xl font-black tracking-tighter transition-all group-hover:translate-x-4 ${view === link.view ? 'text-red-500' : ''}`}>{link.label}</h2>
              <p className="text-xs font-bold uppercase tracking-widest opacity-30 group-hover:opacity-100 group-hover:translate-x-4 transition-all duration-500">{link.sub}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export const PageWrapper: React.FC<{ children?: React.ReactNode, title?: string, subtitle?: string, navigate: (v: View) => void }> = ({ children, title, subtitle, navigate }) => (
  <div className="py-24 px-6 md:px-12 max-w-7xl mx-auto pt-40 animate-[fadeIn_0.5s_ease-out]">
    <button onClick={() => navigate('home')} onMouseEnter={() => AudioEngine.playBlip(300, 0.05)} className="mb-12 flex items-center gap-2 text-xs font-black uppercase tracking-widest opacity-50 hover:opacity-100 hover:text-red-500 transition-all">← Back to Home</button>
    {title && (
      <div className="mb-16">
        <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-4">{title}</h1>
        {subtitle && <p className={`text-xl opacity-60 max-w-2xl`}>{subtitle}</p>}
        <div className="w-24 h-1 bg-red-500 mt-8 rounded-full" />
      </div>
    )}
    {children}
  </div>
);
