
import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Theme, View, Service } from '../types';
import { MatrixRain } from './MatrixRain';

interface MainSiteProps {
  theme: Theme;
  toggleTheme: () => void;
}

// Re-using the TrustCard from your original code exactly
const TrustCard: React.FC<{ 
  title: string; 
  sublabel: string; 
  desc: string; 
  icon: React.ReactNode; 
  theme: Theme 
}> = ({ title, sublabel, desc, icon, theme }) => {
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

  return (
    <div ref={cardRef} onMouseMove={handleMouseMove} onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => { setRotation({ x: 0, y: 0 }); setIsHovered(false); }} style={{ perspective: '1000px' }} className="group relative h-full">
      <div style={{ transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`, transition: isHovered ? 'none' : 'transform 0.5s ease-out' }} className={`relative h-full w-full rounded-3xl border backdrop-blur-xl overflow-hidden p-8 transition-all duration-500 ${isDark ? 'bg-white/5 border-white/10 group-hover:border-red-500/50' : 'bg-black/5 border-black/5 group-hover:border-red-600/40'}`}>
        <div className="absolute inset-0 pointer-events-none transition-opacity duration-300 opacity-0 group-hover:opacity-100" style={{ background: `radial-gradient(circle at ${spotlight.x}% ${spotlight.y}%, ${isDark ? 'rgba(239, 68, 68, 0.15)' : 'rgba(239, 68, 68, 0.08)'}, transparent 60%)` }} />
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-700"><div className="absolute h-[2px] w-full bg-gradient-to-r from-transparent via-red-500/50 to-transparent animate-scan" /></div>
        <div className={`absolute top-0 left-0 w-4 h-4 border-l-2 border-t-2 transition-colors duration-300 ${isHovered ? 'border-red-500' : 'border-transparent'}`} />
        <div className={`absolute bottom-0 right-0 w-4 h-4 border-r-2 border-b-2 transition-colors duration-300 ${isHovered ? 'border-red-500' : 'border-transparent'}`} />
        <div className="relative z-10 flex flex-col h-full">
          <div className="mb-6 h-12 flex items-center">{icon}</div>
          <h3 className="text-2xl font-black mb-2 tracking-tighter">{title}</h3>
          <div className="overflow-hidden h-6 mb-4"><span className={`text-[10px] font-black uppercase tracking-[0.2em] text-red-500 transition-all duration-500 block transform ${isHovered ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}>{sublabel}</span></div>
          <p className={`text-sm leading-relaxed ${isDark ? 'text-white/60' : 'text-slate-900/60'}`}>{desc}</p>
        </div>
      </div>
    </div>
  );
};

export const MainSite: React.FC<MainSiteProps> = ({ theme, toggleTheme }) => {
  const [view, setView] = useState<View>('home');
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const isDark = theme === 'dark';

  const navigate = (newView: View, service?: Service) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setView(newView);
    setMenuOpen(false);
    if (service) setSelectedService(service);
  };

  const sectionClass = `py-24 px-6 md:px-12 max-w-7xl mx-auto`;
  const glassCardClass = `backdrop-blur-xl border p-8 rounded-3xl transition-all duration-500 hover:scale-[1.01] ${isDark ? 'bg-white/5 border-white/10 hover:border-pink-500/30' : 'bg-black/5 border-black/5 hover:border-pink-600/20'}`;
  const neonBtnPrimary = `relative px-8 py-4 rounded-full font-bold uppercase tracking-widest transition-all duration-300 overflow-hidden group ${isDark ? 'bg-white text-black hover:bg-red-500 hover:text-white hover:shadow-[0_0_30px_rgba(239,68,68,0.5)]' : 'bg-slate-900 text-white hover:bg-red-600 hover:shadow-[0_0_30px_rgba(239,68,68,0.3)]'}`;
  const neonBtnSecondary = `px-8 py-4 rounded-full font-bold uppercase tracking-widest border transition-all duration-300 ${isDark ? 'border-white/20 text-white hover:border-pink-500 hover:text-pink-400' : 'border-black/20 text-slate-900 hover:border-pink-600 hover:text-pink-600'}`;

  const services: Service[] = [
    { id: 'web', title: 'Web Applications', desc: 'Custom portals, dashboards, and enterprise tools.', details: ['Built with React/Next.js', 'High-performance backends', 'Scalable Cloud Architecture', 'Modern responsive design'] },
    { id: 'mobile', title: 'Mobile Applications', desc: 'Native-feel iOS and Android apps built with speed.', details: ['Cross-platform with React Native', 'Offline-first capabilities', 'Push notification integration', 'App store submission support'] },
    { id: 'mvp', title: 'Startup MVPs', desc: 'The fastest way to get from idea to your first customer.', details: ['Core feature focus', '3-7 day turnaround', 'Launch-ready builds', 'Founder-led development'] },
    { id: 'saas', title: 'SaaS Platforms', desc: 'Multi-tenant applications ready for global scale.', details: ['Subscription management', 'Role-based access control', 'Multi-tenant architecture', 'API-first design'] },
    { id: 'ai', title: 'AI Products', desc: 'Leveraging LLMs to give your product a competitive edge.', details: ['RAG implementations', 'Custom AI Workflows', 'GPT Integration', 'Intelligent analytics'] },
    { id: 'automation', title: 'Automations', desc: 'Scale your operations without adding headcount.', details: ['Workflow optimization', 'Process automation', 'Third-party integrations', 'Error handling & monitoring'] },
  ];

  // PAGE COMPONENTS
  const PageWrapper = ({ children, title, subtitle }: { children?: React.ReactNode, title?: string, subtitle?: string }) => (
    <div className={`${sectionClass} pt-40 animate-[fadeIn_0.5s_ease-out]`}>
      <button onClick={() => setView('home')} className="mb-12 flex items-center gap-2 text-xs font-black uppercase tracking-widest opacity-50 hover:opacity-100 hover:text-red-500 transition-all">
        ← Back to Home
      </button>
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

  const HomeView = () => (
    <>
      <section className={`${sectionClass} pt-40 pb-32 text-center`}>
        <div className="inline-block px-4 py-1 mb-6 rounded-full border border-pink-500/30 text-pink-500 text-xs font-bold uppercase tracking-widest">AI-Powered Startup Lab</div>
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 leading-[0.9]">We Build Startup-Ready <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-pink-500 to-red-500 animate-gradient-x">Apps in Days</span>, Not Months.</h1>
        <p className={`text-xl md:text-2xl max-w-3xl mx-auto mb-12 font-medium ${isDark ? 'text-white/60' : 'text-slate-900/60'}`}>Jovibe Code is an AI-driven startup lab helping African founders launch MVPs, apps, and digital products in as little as 3–7 days — even for free.</p>
        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          <button onClick={() => navigate('start-project')} className={neonBtnPrimary}>Start a Project</button>
          <button onClick={() => navigate('free-mvp')} className={neonBtnSecondary}>Get Free MVP</button>
        </div>
      </section>
      <section id="trust" className={sectionClass}>
        <div className="grid md:grid-cols-3 gap-8">
          <TrustCard theme={theme} title="Rapid Deployment" sublabel="Execution Speed: Critical" desc="We optimize for time-to-market. Our proprietary internal frameworks allow us to wire up frontends and backends at lightspeed." icon={<svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-red-500"><path d="M13 10V3L4 14H11V21L20 10H13Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="animate-draw" /></svg>} />
          <TrustCard theme={theme} title="Neural Code Gen" sublabel="AI Engine: Engaged" desc="Leveraging frontier AI models to automate boilerplate, ensuring our engineers focus 100% on your unique business logic." icon={<svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-red-500"><rect x="2" y="2" width="20" height="20" rx="2" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="4" fill="currentColor" className="animate-pulse" /><path d="M12 2V6M12 18V22M2 12H6M18 12H22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>} />
          <TrustCard theme={theme} title="Layered Growth" sublabel="Scaleability: Built-in" desc="Infrastructure that breathes. We build on cloud-native stacks designed to handle 10 users or 10 million without a rewrite." icon={<svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-red-500"><path d="M2 17L12 22L22 17M2 12L12 17L22 12M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>} />
        </div>
      </section>
      <section id="vibe-coding" className={`${isDark ? 'bg-white/[0.02]' : 'bg-black/[0.02]'} py-24`}>
        <div className={sectionClass}>
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-black mb-6">Vibe Coding Is How <br />We Build Faster</h2>
              <p className={`text-lg mb-8 leading-relaxed ${isDark ? 'text-white/60' : 'text-slate-900/60'}`}>Vibe coding is our AI-first approach to building software. Instead of wasting weeks writing repetitive code, we use advanced AI tools to design, generate, and ship real applications — fast.</p>
              <ul className="space-y-4">
                {['Build MVPs in days', 'Reduce development cost', 'Focus on product logic', 'Clean, scalable foundations'].map(li => (
                  <li key={li} className="flex items-center gap-3 font-bold uppercase tracking-tight text-sm"><span className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_10px_#ef4444]" />{li}</li>
                ))}
              </ul>
            </div>
            <div className={`${glassCardClass} flex items-center justify-center h-[400px] border-dashed border-red-500/20 relative overflow-hidden`}>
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
        </div>
      </section>
      <section id="services" className={sectionClass}>
        <div className="text-center mb-16"><h2 className="text-4xl md:text-5xl font-black mb-4">What We Help You Build</h2><div className="w-24 h-1 bg-red-500 mx-auto rounded-full" /></div>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((s) => (
            <div key={s.id} className={glassCardClass}>
              <h3 className="text-xl font-black mb-3">{s.title}</h3>
              <p className={`text-sm mb-6 ${isDark ? 'text-white/60' : 'text-slate-900/60'}`}>{s.desc}</p>
              <button onClick={() => navigate('service-detail', s)} className="text-red-500 text-xs font-black uppercase tracking-widest hover:translate-x-2 transition-transform">Details →</button>
            </div>
          ))}
        </div>
      </section>
      <section className={`${sectionClass} py-0`}>
        <div className={`${glassCardClass} bg-gradient-to-br ${isDark ? 'from-red-950/40 to-black' : 'from-red-50 to-white'} border-red-500/30 overflow-hidden relative`}>
          <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-black mb-6">Get a Working <br />MVP — <span className="text-red-500">Free</span></h2>
              <p className={`mb-8 ${isDark ? 'text-white/60' : 'text-slate-900/60'}`}>We help serious founders validate ideas fast. That’s why we offer a free working MVP, delivered in 3–7 days.</p>
              <div className="grid grid-cols-2 gap-6">
                <div><h4 className="font-black uppercase text-xs mb-3 text-red-500">What You Get</h4><ul className="text-xs space-y-2 opacity-70"><li>✓ Real testable product</li><li>✓ Clean modern UI</li><li>✓ Core functionality</li></ul></div>
                <div><h4 className="font-black uppercase text-xs mb-3 text-red-500">Conditions</h4><ul className="text-xs space-y-2 opacity-70"><li>! Serious founders only</li><li>! Monthly slots apply</li><li>! For validation phase</li></ul></div>
              </div>
            </div>
            <div className="flex justify-center">
              <button onClick={() => navigate('free-mvp')} className={neonBtnPrimary}>Apply for Free MVP</button>
            </div>
          </div>
        </div>
      </section>
    </>
  );

  const AboutView = () => (
    <PageWrapper title="About Us" subtitle="We are Africa's leading AI-powered startup lab.">
      <div className="grid md:grid-cols-2 gap-12">
        <div className={glassCardClass}>
          <h2 className="text-3xl font-black mb-6">Who We Are</h2>
          <p className="opacity-70 leading-relaxed mb-8">Jovibe Code is an AI-powered startup lab and development studio focused on helping founders build fast, validate ideas, and launch confidently.</p>
          <h2 className="text-3xl font-black mb-6">Our Mission</h2>
          <p className="opacity-70 leading-relaxed">To remove technical barriers for African founders by delivering high-quality digital products at unmatched speed using AI.</p>
        </div>
        <div className={glassCardClass}>
          <h2 className="text-3xl font-black mb-6">Founder</h2>
          <div className="flex items-center gap-6 mb-8">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-red-600 to-pink-600 flex items-center justify-center text-3xl">JU</div>
            <div>
              <h3 className="text-xl font-black">Jonadab Uroh</h3>
              <p className="text-xs font-bold text-red-500 uppercase">Founder & Lead Product Builder</p>
            </div>
          </div>
          <p className="opacity-70 italic leading-relaxed">"Driven by speed, innovation, and AI-first execution. We exist because development shouldn't be the reason your startup fails."</p>
        </div>
      </div>
      <div className={`${glassCardClass} mt-12 text-center py-16`}>
        <h2 className="text-4xl font-black mb-4">Our Vision</h2>
        <p className="text-xl opacity-60">To become Africa’s leading AI-powered startup lab, building the next generation of digital products.</p>
      </div>
    </PageWrapper>
  );

  const FreeMVPView = () => (
    <PageWrapper title="Free MVP Program" subtitle="Launch your core product in 3-7 days at no cost.">
      <div className="grid md:grid-cols-3 gap-8">
        <div className={glassCardClass}>
          <h3 className="text-xl font-black mb-6 text-red-500 uppercase tracking-widest">What's Included</h3>
          <ul className="space-y-4 opacity-70">
            <li>✓ Functional MVP</li>
            <li>✓ Core features only</li>
            <li>✓ Delivered in 3-7 days</li>
            <li>✓ Ready for testing</li>
          </ul>
        </div>
        <div className={glassCardClass}>
          <h3 className="text-xl font-black mb-6 text-slate-500 uppercase tracking-widest">What's Not</h3>
          <ul className="space-y-4 opacity-40">
            <li>✗ Advanced scalability</li>
            <li>✗ Full branding</li>
            <li>✗ Enterprise infrastructure</li>
            <li>✗ Ongoing support</li>
          </ul>
        </div>
        <div className={glassCardClass}>
          <h3 className="text-xl font-black mb-6 text-green-500 uppercase tracking-widest">Who Qualifies</h3>
          <ul className="space-y-4 opacity-70">
            <li>✓ Serious founders</li>
            <li>✓ Clear idea/problem</li>
            <li>✓ Willing to validate fast</li>
            <li>✓ Clear target audience</li>
          </ul>
        </div>
      </div>
      <div className="mt-12 text-center">
        <button onClick={() => navigate('contact')} className={neonBtnPrimary}>Apply for Free MVP</button>
      </div>
    </PageWrapper>
  );

  const ServiceDetailView = () => (
    <PageWrapper title={selectedService?.title} subtitle={selectedService?.desc}>
      <div className="grid md:grid-cols-2 gap-12">
        <div className={glassCardClass}>
          <h2 className="text-2xl font-black mb-6">Service Overview</h2>
          <ul className="space-y-6">
            {selectedService?.details.map(d => (
              <li key={d} className="flex items-center gap-4">
                <div className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_10px_#ef4444]" />
                <span className="font-bold uppercase tracking-tight text-sm opacity-80">{d}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className={`${glassCardClass} flex flex-col justify-center`}>
          <h2 className="text-2xl font-black mb-6">Ready to Build?</h2>
          <p className="opacity-60 mb-8">Let's turn this service into your next competitive advantage. Our AI-driven approach ensures you get the highest quality at startup speeds.</p>
          <button onClick={() => navigate('start-project')} className={neonBtnPrimary}>Start {selectedService?.title}</button>
        </div>
      </div>
    </PageWrapper>
  );

  const ContactView = () => (
    <PageWrapper title="Contact Us" subtitle="Start a conversation. Let’s build.">
      <div className="grid md:grid-cols-2 gap-12">
        <div className={glassCardClass}>
          <h2 className="text-2xl font-black mb-8">Reach Out</h2>
          <div className="space-y-8">
            <div>
              <p className="text-xs font-black text-red-500 uppercase mb-2">Email</p>
              <p className="text-xl font-bold">jovibecode@gmail.com</p>
            </div>
            <div>
              <p className="text-xs font-black text-red-500 uppercase mb-2">WhatsApp / Phone</p>
              <p className="text-xl font-bold">09135580911</p>
            </div>
          </div>
        </div>
        <div className={glassCardClass}>
          <form className="space-y-6" onSubmit={e => e.preventDefault()}>
            <input type="text" placeholder="Your Name" className="w-full bg-white/5 border border-white/10 rounded-xl p-4 outline-none focus:border-red-500/50" />
            <input type="email" placeholder="Email Address" className="w-full bg-white/5 border border-white/10 rounded-xl p-4 outline-none focus:border-red-500/50" />
            <textarea placeholder="Tell us about your project" rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl p-4 outline-none focus:border-red-500/50" />
            <button className={neonBtnPrimary + " w-full"}>Send Message</button>
          </form>
        </div>
      </div>
    </PageWrapper>
  );

  const PricingView = () => (
    <PageWrapper title="Pricing" subtitle="Transparent, founder-friendly rates.">
      <div className="grid md:grid-cols-3 gap-8">
        {[
          { name: 'Free MVP', price: '₦0', feat: ['Limited features', '3–7 day delivery', 'Limited slots'] },
          { name: 'Standard MVP', price: '₦350,000+', feat: ['Web or mobile app', 'Core startup features', '1–2 weeks delivery'], highlight: true },
          { name: 'Full Product Build', price: '₦1,200,000+', feat: ['Advanced features', 'Branding & UI', 'AI integration', 'Up to 1 month'] },
        ].map((p) => (
          <div key={p.name} className={`${glassCardClass} ${p.highlight ? 'border-red-500/50 scale-105 z-10 shadow-[0_0_40px_rgba(239,68,68,0.15)]' : ''}`}>
            <div className="text-xs font-black uppercase tracking-widest text-red-500 mb-2">{p.name}</div>
            <div className="text-4xl font-black mb-8">{p.price}</div>
            <ul className="space-y-4 mb-8">
              {p.feat.map(f => <li key={f} className="text-sm opacity-60">✓ {f}</li>)}
            </ul>
            <button onClick={() => navigate('contact')} className={`w-full py-4 rounded-xl font-bold uppercase tracking-widest text-xs transition-all ${p.highlight ? 'bg-red-500 text-white' : 'bg-white/10 text-white/60 hover:bg-white/20'}`}>Select Plan</button>
          </div>
        ))}
      </div>
    </PageWrapper>
  );

  const TeamView = () => (
    <PageWrapper title="Meet The Team" subtitle="A small, fast, AI-driven team focused on execution.">
      <div className="grid md:grid-cols-3 gap-8">
        {[
          { name: 'Jonadab Uroh', role: 'Founder & Product Builder', bio: 'Expert in rapid MVP cycles and AI workflows.' },
          { name: 'Trust Agbi', role: 'Backend Engineer', bio: 'Specialist in cloud-native scalable backends.' },
          { name: 'Samuel Bolade', role: 'Frontend Engineer', bio: 'Master of high-performance UI/UX design.' },
        ].map(m => (
          <div key={m.name} className={glassCardClass}>
            <div className="w-16 h-16 rounded-xl bg-red-500/20 mb-6 flex items-center justify-center text-red-500 font-black text-2xl">{m.name[0]}</div>
            <h3 className="text-xl font-black mb-2">{m.name}</h3>
            <p className="text-xs font-bold text-red-500 uppercase mb-4 tracking-widest">{m.role}</p>
            <p className="text-sm opacity-60">{m.bio}</p>
          </div>
        ))}
      </div>
    </PageWrapper>
  );

  // MENU MODAL COMPONENT
  const MenuModal = () => {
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
        
        <div className="relative z-10 w-full max-w-4xl px-12">
          <div className="grid gap-8">
            {links.map((link, i) => (
              <button
                key={link.view}
                onClick={() => navigate(link.view)}
                style={{ transitionDelay: `${i * 100}ms` }}
                className={`group flex items-end gap-6 text-left transition-all duration-500 transform ${menuOpen ? 'translate-x-0 opacity-100' : 'translate-x-12 opacity-0'}`}
              >
                <span className="text-xs font-black text-red-500 opacity-40 mb-2 group-hover:opacity-100 tracking-tighter">0{i + 1}</span>
                <div>
                  <h2 className={`text-4xl md:text-7xl font-black tracking-tighter transition-all group-hover:translate-x-4 ${view === link.view ? 'text-red-500' : ''}`}>{link.label}</h2>
                  <p className="text-xs font-bold uppercase tracking-widest opacity-30 group-hover:opacity-100 group-hover:translate-x-4 transition-all duration-500">{link.sub}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* HUD Decoration in Menu */}
        <div className="absolute top-12 left-12 opacity-10 hidden md:block">
            <div className="text-[10px] font-mono leading-tight">
                STATUS: SYSTEM_MENU_OPEN<br/>
                USER_LEVEL: ARCHITECT<br/>
                COORDS: {Math.random().toFixed(4)}, {Math.random().toFixed(4)}
            </div>
        </div>
      </div>
    );
  };

  return (
    <div className="relative min-h-screen">
      <MatrixRain theme={theme} opacity={isDark ? 0.15 : 0.12} />
      <MenuModal />
      
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-20">
        <div className={`absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full blur-[120px] opacity-20 ${isDark ? 'bg-pink-500' : 'bg-pink-300'}`} />
        <div className={`absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full blur-[120px] opacity-20 ${isDark ? 'bg-red-500' : 'bg-red-300'}`} />
      </div>

      <nav className={`fixed top-0 left-0 right-0 z-[200] transition-all duration-300 border-b backdrop-blur-md ${isDark ? 'bg-black/60 border-white/10' : 'bg-white/60 border-black/5'}`}>
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div onClick={() => navigate('home')} className="text-2xl font-black tracking-tighter group cursor-pointer z-[210]">JOVIBE <span className="text-red-500 group-hover:animate-pulse">CODE</span></div>
          
          <div className="flex items-center gap-8">
            <button 
              onClick={() => setMenuOpen(!menuOpen)}
              className={`relative w-12 h-12 flex flex-col items-center justify-center gap-1.5 z-[210] group`}
            >
              <div className={`w-8 h-[2px] rounded-full transition-all duration-500 ${isDark ? 'bg-white' : 'bg-slate-900'} ${menuOpen ? 'rotate-45 translate-y-2 !bg-red-500' : ''}`} />
              <div className={`w-8 h-[2px] rounded-full transition-all duration-300 ${isDark ? 'bg-white' : 'bg-slate-900'} ${menuOpen ? 'opacity-0 -translate-x-4' : ''}`} />
              <div className={`w-8 h-[2px] rounded-full transition-all duration-500 ${isDark ? 'bg-white' : 'bg-slate-900'} ${menuOpen ? '-rotate-45 -translate-y-2 !bg-red-500' : ''}`} />
              
              <div className="absolute inset-0 border border-red-500/0 group-hover:border-red-500/50 rounded-lg transition-all" />
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full animate-ping opacity-0 group-hover:opacity-100" />
            </button>
          </div>
        </div>
      </nav>

      <main className="relative z-10">
        {view === 'home' && <HomeView />}
        {view === 'about' && <AboutView />}
        {view === 'free-mvp' && <FreeMVPView />}
        {view === 'service-detail' && <ServiceDetailView />}
        {view === 'contact' && <ContactView />}
        {view === 'pricing' && <PricingView />}
        {view === 'team' && <TeamView />}
        {view === 'careers' && (
          <PageWrapper title="Careers" subtitle="Join the AI-first revolution.">
            <div className={glassCardClass}>
              <h2 className="text-3xl font-black mb-8">Open Roles</h2>
              <div className="space-y-6">
                {['Developers', 'Designers', 'AI Builders'].map(r => (
                  <div key={r} className="p-6 border border-white/10 rounded-2xl flex justify-between items-center group hover:border-red-500/50 transition-all">
                    <span className="text-xl font-bold">{r}</span>
                    <button onClick={() => navigate('contact')} className="text-xs font-black uppercase tracking-widest text-red-500 group-hover:translate-x-2 transition-all">Apply Now →</button>
                  </div>
                ))}
              </div>
            </div>
          </PageWrapper>
        )}
        {(view === 'start-project' || view === 'projects') && <ContactView />}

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
              <div className="flex gap-4">{['Twitter', 'GitHub', 'LinkedIn'].map(soc => (<div key={soc} className={`w-10 h-10 rounded-full flex items-center justify-center border ${isDark ? 'border-white/10' : 'border-black/5'}`}><span className="text-[10px] uppercase font-bold">{soc[0]}</span></div>))}</div>
            </div>
          </div>
        </footer>
      </main>

      <style>{`
        @keyframes gradient-x { 0%, 100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }
        .animate-gradient-x { background-size: 200% 200%; animation: gradient-x 15s ease infinite; }
        @keyframes scan { 0% { top: -10%; } 100% { top: 110%; } }
        .animate-scan { animation: scan 3s linear infinite; }
        @keyframes draw { from { stroke-dashoffset: 100; opacity: 0; } to { stroke-dashoffset: 0; opacity: 1; } }
        .animate-draw { stroke-dasharray: 100; animation: draw 2s ease-out infinite; }
        html { scroll-behavior: smooth; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
};
