
import React, { useState } from 'react';
import { Theme, View, Service } from '../types';
import { MatrixRain } from './MatrixRain';
import { AudioEngine } from './AudioEngine';
import { Navbar, Footer, MenuModal } from './LayoutComponents';
import { HomeHero, TrustSection, VibeCodingSection, ServicesSection, FreeMVPBanner } from './HomeSections';
import { AboutView, FreeMVPView, PricingView, ServiceDetailView, ContactView, TeamView, CareersView } from './ViewComponents';

interface MainSiteProps {
  theme: Theme;
  toggleTheme: () => void;
}

export const MainSite: React.FC<MainSiteProps> = ({ theme }) => {
  const [view, setView] = useState<View>('home');
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const isDark = theme === 'dark';

  const navigate = (newView: View, service?: Service) => {
    AudioEngine.playSweep();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setView(newView);
    setMenuOpen(false);
    if (service) setSelectedService(service);
  };

  const services: Service[] = [
    { id: 'web', title: 'Web Applications', desc: 'Custom portals, dashboards, and enterprise tools.', details: ['Built with React/Next.js', 'High-performance backends', 'Scalable Cloud Architecture', 'Modern responsive design'] },
    { id: 'mobile', title: 'Mobile Applications', desc: 'Native-feel iOS and Android apps built with speed.', details: ['Cross-platform with React Native', 'Offline-first capabilities', 'Push notification integration', 'App store submission support'] },
    { id: 'mvp', title: 'Startup MVPs', desc: 'The fastest way to get from idea to your first customer.', details: ['Core feature focus', '3-7 day turnaround', 'Launch-ready builds', 'Founder-led development'] },
    { id: 'saas', title: 'SaaS Platforms', desc: 'Multi-tenant applications ready for global scale.', details: ['Subscription management', 'Role-based access control', 'Multi-tenant architecture', 'API-first design'] },
    { id: 'ai', title: 'AI Products', desc: 'Leveraging LLMs to give your product a competitive edge.', details: ['RAG implementations', 'Custom AI Workflows', 'GPT Integration', 'Intelligent analytics'] },
    { id: 'automation', title: 'Automations', desc: 'Scale your operations without adding headcount.', details: ['Workflow optimization', 'Process automation', 'Third-party integrations', 'Error handling & monitoring'] },
  ];

  return (
    <div className="relative min-h-screen">
      {/* Global Background Elements */}
      <MatrixRain theme={theme} opacity={isDark ? 0.15 : 0.12} />
      
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-20">
        <div className={`absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full blur-[120px] opacity-20 ${isDark ? 'bg-pink-500' : 'bg-pink-300'}`} />
        <div className={`absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full blur-[120px] opacity-20 ${isDark ? 'bg-red-500' : 'bg-red-300'}`} />
      </div>

      <Navbar theme={theme} navigate={navigate} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <MenuModal theme={theme} view={view} menuOpen={menuOpen} navigate={navigate} />

      <main className="relative z-10">
        {view === 'home' && (
          <>
            <HomeHero theme={theme} navigate={navigate} />
            <TrustSection theme={theme} />
            <VibeCodingSection theme={theme} />
            <ServicesSection theme={theme} navigate={navigate} services={services} />
            <FreeMVPBanner theme={theme} navigate={navigate} />
          </>
        )}
        {view === 'about' && <AboutView theme={theme} navigate={navigate} />}
        {view === 'free-mvp' && <FreeMVPView theme={theme} navigate={navigate} />}
        {view === 'pricing' && <PricingView theme={theme} navigate={navigate} />}
        {view === 'service-detail' && <ServiceDetailView theme={theme} navigate={navigate} service={selectedService} />}
        {view === 'contact' && <ContactView theme={theme} navigate={navigate} />}
        {view === 'team' && <TeamView theme={theme} navigate={navigate} />}
        {view === 'careers' && <CareersView theme={theme} navigate={navigate} />}
        {(view === 'start-project' || view === 'projects') && <ContactView theme={theme} navigate={navigate} />}
      </main>

      <Footer theme={theme} navigate={navigate} />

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
