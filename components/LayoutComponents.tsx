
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
  const socialLinks = [
    {
      name: 'Facebook',
      icon: (
        <svg fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      )
    },
    {
      name: 'Instagram',
      icon: (
        <svg fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>
      )
    },
    {
      name: 'YouTube',
      icon: (
        <svg fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5">
          <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
        </svg>
      )
    }
  ];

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
            {socialLinks.map(link => (
              <a 
                key={link.name} 
                href="#" 
                aria-label={link.name}
                className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-300 ${isDark ? 'border-white/10 hover:border-red-500 hover:text-red-500' : 'border-black/5 hover:border-red-600 hover:text-red-600'}`}
              >
                {link.icon}
              </a>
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
