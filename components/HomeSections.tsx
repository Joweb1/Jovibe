
import React from 'react';
import { Theme, View, Service } from '../types';
import { AudioEngine } from './AudioEngine';
import { TrustCard } from './TrustCard';

export const HomeHero: React.FC<{ theme: Theme; navigate: (v: View) => void }> = ({ theme, navigate }) => (
  <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto pt-40 pb-32 text-center">
    <div className="inline-block px-4 py-1 mb-6 rounded-full border border-pink-500/30 text-pink-500 text-xs font-bold uppercase tracking-widest">AI-Powered Startup Lab</div>
    <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 leading-[0.9]">We Build Startup-Ready <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-pink-500 to-red-500 animate-gradient-x">Apps in Days</span>, Not Months.</h1>
    <p className={`text-xl md:text-2xl max-w-3xl mx-auto mb-12 font-medium ${theme === 'dark' ? 'text-white/60' : 'text-slate-900/60'}`}>Jovibe Code is an AI-driven startup lab helping African founders launch MVPs, apps, and digital products in as little as 3–7 days — even for free.</p>
    <div className="flex flex-col md:flex-row items-center justify-center gap-6">
      <button onClick={() => navigate('start-project')} onMouseEnter={() => AudioEngine.playBlip(500, 0.05)} className={`px-8 py-4 rounded-full font-bold uppercase tracking-widest transition-all ${theme === 'dark' ? 'bg-white text-black hover:bg-red-500 hover:text-white hover:shadow-[0_0_30px_#ef4444]' : 'bg-slate-900 text-white hover:bg-red-600 shadow-xl'}`}>Start a Project</button>
      <button onClick={() => navigate('free-mvp')} onMouseEnter={() => AudioEngine.playBlip(500, 0.05)} className={`px-8 py-4 rounded-full font-bold uppercase tracking-widest border transition-all ${theme === 'dark' ? 'border-white/20 text-white hover:border-pink-500' : 'border-black/20 text-slate-900 hover:border-pink-600'}`}>Get Free MVP</button>
    </div>
  </section>
);

export const TrustSection: React.FC<{ theme: Theme }> = ({ theme }) => (
  <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
    <TrustCard theme={theme} title="Rapid Deployment" sublabel="Execution Speed: Critical" desc="We optimize for time-to-market. Our proprietary internal frameworks allow us to wire up frontends and backends at lightspeed." icon={<svg width="40" height="40" viewBox="0 0 24 24" fill="none" className="text-red-500"><path d="M13 10V3L4 14H11V21L20 10H13Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="animate-draw" /></svg>} />
    <TrustCard theme={theme} title="Neural Code Gen" sublabel="AI Engine: Engaged" desc="Leveraging frontier AI models to automate boilerplate, ensuring our engineers focus 100% on your unique business logic." icon={<svg width="40" height="40" viewBox="0 0 24 24" fill="none" className="text-red-500"><rect x="2" y="2" width="20" height="20" rx="2" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="4" fill="currentColor" className="animate-pulse" /><path d="M12 2V6M12 18V22M2 12H6M18 12H22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>} />
    <TrustCard theme={theme} title="Layered Growth" sublabel="Scaleability: Built-in" desc="Infrastructure that breathes. We build on cloud-native stacks designed to handle 10 users or 10 million without a rewrite." icon={<svg width="40" height="40" viewBox="0 0 24 24" fill="none" className="text-red-500"><path d="M2 17L12 22L22 17M2 12L12 17L22 12M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>} />
  </section>
);

export const VibeCodingSection: React.FC<{ theme: Theme }> = ({ theme }) => (
  <section className={`${theme === 'dark' ? 'bg-white/[0.02]' : 'bg-black/[0.02]'} py-24`}>
    <div className="py-24 px-6 md:px-12 max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
      <div>
        <h2 className="text-4xl md:text-5xl font-black mb-6">Vibe Coding Is How <br />We Build Faster</h2>
        <p className={`text-lg mb-8 leading-relaxed ${theme === 'dark' ? 'text-white/60' : 'text-slate-900/60'}`}>Vibe coding is our AI-first approach to building software. Instead of wasting weeks writing repetitive code, we use advanced AI tools to ship real applications — fast.</p>
        <ul className="space-y-4 font-bold uppercase text-sm">
          {['Build MVPs in days', 'Reduce development cost', 'Focus on product logic', 'Clean foundations'].map(li => (
            <li key={li} className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_10px_#ef4444]" />{li}</li>
          ))}
        </ul>
      </div>
      <div className={`backdrop-blur-xl border p-8 rounded-3xl h-[400px] flex items-center justify-center border-dashed border-red-500/20 relative overflow-hidden ${theme === 'dark' ? 'bg-white/5' : 'bg-black/5'}`}>
        <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-transparent" />
        <div className="z-10 text-center">
          <div className="text-6xl mb-4 animate-bounce">🤖</div>
          <div className="text-xs font-mono uppercase opacity-50">AI Engine Engaged</div>
          <div className="mt-4 flex gap-1 justify-center">
            {[1,2,3,4,5].map(i => <div key={i} className="w-1 h-8 bg-red-500/40 animate-pulse" style={{animationDelay: `${i*0.2}s`}} />)}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export const ServicesSection: React.FC<{ theme: Theme; navigate: (v: View, s?: Service) => void; services: Service[] }> = ({ theme, navigate, services }) => (
  <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
    <div className="text-center mb-16"><h2 className="text-4xl md:text-5xl font-black mb-4">What We Help You Build</h2><div className="w-24 h-1 bg-red-500 mx-auto rounded-full" /></div>
    <div className="grid md:grid-cols-3 gap-8">
      {services.map((s) => (
        <div key={s.id} onMouseEnter={() => AudioEngine.playBlip(350, 0.05)} className={`backdrop-blur-xl border p-8 rounded-3xl transition-all hover:scale-[1.01] ${theme === 'dark' ? 'bg-white/5 border-white/10 hover:border-pink-500/30' : 'bg-black/5 border-black/5 hover:border-pink-600/20'}`}>
          <h3 className="text-xl font-black mb-3">{s.title}</h3>
          <p className={`text-sm mb-6 ${theme === 'dark' ? 'text-white/60' : 'text-slate-900/60'}`}>{s.desc}</p>
          <button onClick={() => navigate('service-detail', s)} className="text-red-500 text-xs font-black uppercase tracking-widest hover:translate-x-2 transition-transform">Details →</button>
        </div>
      ))}
    </div>
  </section>
);

export const FreeMVPBanner: React.FC<{ theme: Theme; navigate: (v: View) => void }> = ({ theme, navigate }) => (
  <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto py-0">
    <div className={`backdrop-blur-xl border p-8 rounded-3xl bg-gradient-to-br border-red-500/30 overflow-hidden relative ${theme === 'dark' ? 'from-red-950/40 to-black' : 'from-red-50 to-white'}`}>
      <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl font-black mb-6">Get a Working <br />MVP — <span className="text-red-500">Free</span></h2>
          <p className={`mb-8 ${theme === 'dark' ? 'text-white/60' : 'text-slate-900/60'}`}>We help serious founders validate ideas fast. That’s why we offer a free working MVP, delivered in 3–7 days.</p>
          <div className="grid grid-cols-2 gap-6">
            <div><h4 className="font-black uppercase text-xs mb-3 text-red-500">What You Get</h4><ul className="text-xs space-y-2 opacity-70"><li>✓ Real testable product</li><li>✓ Clean modern UI</li><li>✓ Core functionality</li></ul></div>
            <div><h4 className="font-black uppercase text-xs mb-3 text-red-500">Conditions</h4><ul className="text-xs space-y-2 opacity-70"><li>! Serious founders only</li><li>! Monthly slots apply</li><li>! For validation phase</li></ul></div>
          </div>
        </div>
        <div className="flex justify-center"><button onClick={() => navigate('free-mvp')} className={`px-8 py-4 rounded-full font-bold uppercase tracking-widest transition-all ${theme === 'dark' ? 'bg-white text-black hover:bg-red-500 hover:text-white' : 'bg-slate-900 text-white'}`}>Apply for Free MVP</button></div>
      </div>
    </div>
  </section>
);
