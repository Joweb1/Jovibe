
import React from 'react';
import { Theme, View, Service } from '../types';
import { PageWrapper } from './LayoutComponents';

interface ViewProps { theme: Theme; navigate: (v: View, s?: Service) => void; }

export const AboutView: React.FC<ViewProps> = ({ theme, navigate }) => (
  <PageWrapper title="About Us" subtitle="We are Africa's leading AI-powered startup lab." navigate={navigate}>
    <div className="grid md:grid-cols-2 gap-12">
      <div className={`backdrop-blur-xl border p-8 rounded-3xl ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/5'}`}>
        <h2 className="text-3xl font-black mb-6">Who We Are</h2>
        <p className="opacity-70 leading-relaxed mb-8">Jovibe Code is an AI-powered startup lab and development studio focused on helping founders build fast, validate ideas, and launch confidently.</p>
        <h2 className="text-3xl font-black mb-6">Our Mission</h2>
        <p className="opacity-70 leading-relaxed">To remove technical barriers for African founders by delivering high-quality digital products at unmatched speed using AI.</p>
      </div>
      <div className={`backdrop-blur-xl border p-8 rounded-3xl ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/5'}`}>
        <h2 className="text-3xl font-black mb-6">Founder</h2>
        <div className="flex items-center gap-6 mb-8">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-red-600 to-pink-600 flex items-center justify-center text-3xl font-black text-white">JU</div>
          <div><h3 className="text-xl font-black">Jonadab Uroh</h3><p className="text-xs font-bold text-red-500 uppercase">Founder & Lead Product Builder</p></div>
        </div>
        <p className="opacity-70 italic leading-relaxed">"Driven by speed, innovation, and AI-first execution. We exist because development shouldn't be the reason your startup fails."</p>
      </div>
    </div>
    <div className={`backdrop-blur-xl border p-12 mt-12 text-center rounded-3xl ${theme === 'dark' ? 'bg-white/5' : 'bg-black/5'}`}>
      <h2 className="text-4xl font-black mb-4">Our Vision</h2>
      <p className="text-xl opacity-60">To become Africa’s leading AI-powered startup lab, building the next generation of digital products.</p>
    </div>
  </PageWrapper>
);

export const FreeMVPView: React.FC<ViewProps> = ({ theme, navigate }) => (
  <PageWrapper title="Free MVP Program" subtitle="Launch your core product in 3-7 days at no cost." navigate={navigate}>
    <div className="grid md:grid-cols-3 gap-8">
      {[
        {t:'What\'s Included', c:'text-red-500', items: ['Functional MVP', 'Core features only', 'Delivered in 3-7 days', 'Ready for testing']},
        {t:'What\'s Not', c:'text-slate-500', items: ['Advanced scalability', 'Full branding', 'Enterprise infrastructure', 'Ongoing support']},
        {t:'Who Qualifies', c:'text-green-500', items: ['Serious founders', 'Clear idea/problem', 'Willing to validate fast', 'Clear target audience']}
      ].map(o => (
        <div key={o.t} className={`backdrop-blur-xl border p-8 rounded-3xl ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/5'}`}>
          <h3 className={`text-xl font-black mb-6 ${o.c} uppercase tracking-widest`}>{o.t}</h3>
          <ul className="space-y-4 opacity-70">
            {o.items.map(item => <li key={item}>{item.startsWith('✗') || item.startsWith('!') ? item : '✓ ' + item}</li>)}
          </ul>
        </div>
      ))}
    </div>
    <div className="mt-12 text-center"><button onClick={() => navigate('contact')} className="px-8 py-4 bg-red-500 text-white rounded-full font-bold uppercase tracking-widest">Apply for Free MVP</button></div>
  </PageWrapper>
);

export const PricingView: React.FC<ViewProps> = ({ theme, navigate }) => (
  <PageWrapper title="Pricing" subtitle="Transparent, founder-friendly rates." navigate={navigate}>
    <div className="grid md:grid-cols-3 gap-8">
      {[
        { name: 'Free MVP', price: '₦0', feat: ['Limited features', '3–7 day delivery', 'Limited slots'] },
        { name: 'Standard MVP', price: '₦350,000+', feat: ['Web or mobile app', 'Core startup features', '1–2 weeks delivery'], highlight: true },
        { name: 'Full Product', price: '₦1.2M+', feat: ['Advanced features', 'Branding & UI', 'AI integration', 'Up to 1 month'] },
      ].map((p) => (
        <div key={p.name} className={`backdrop-blur-xl border p-8 rounded-3xl ${p.highlight ? 'border-red-500 shadow-xl scale-105' : ''} ${theme === 'dark' ? 'bg-white/5' : 'bg-black/5'}`}>
          <div className="text-xs font-black uppercase text-red-500 mb-2">{p.name}</div>
          <div className="text-4xl font-black mb-8">{p.price}</div>
          <ul className="space-y-4 mb-8">
            {p.feat.map(f => <li key={f} className="text-sm opacity-60">✓ {f}</li>)}
          </ul>
          <button onClick={() => navigate('contact')} className={`w-full py-4 rounded-xl font-bold uppercase tracking-widest text-xs ${p.highlight ? 'bg-red-500 text-white' : 'bg-white/10 text-white/60 hover:bg-white/20'}`}>Select Plan</button>
        </div>
      ))}
    </div>
  </PageWrapper>
);

export const ServiceDetailView: React.FC<ViewProps & { service: Service | null }> = ({ theme, navigate, service }) => (
  <PageWrapper title={service?.title} subtitle={service?.desc} navigate={navigate}>
    <div className="grid md:grid-cols-2 gap-12">
      <div className={`backdrop-blur-xl border p-8 rounded-3xl ${theme === 'dark' ? 'bg-white/5' : 'bg-black/5'}`}>
        <h2 className="text-2xl font-black mb-6">Service Overview</h2>
        <ul className="space-y-6">
          {service?.details.map(d => (
            <li key={d} className="flex items-center gap-4">
              <div className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_10px_#ef4444]" />
              <span className="font-bold uppercase tracking-tight text-sm opacity-80">{d}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className={`backdrop-blur-xl border p-8 rounded-3xl flex flex-col justify-center ${theme === 'dark' ? 'bg-white/5' : 'bg-black/5'}`}>
        <h2 className="text-2xl font-black mb-6">Ready to Build?</h2>
        <p className="opacity-60 mb-8">Let's turn this service into your next competitive advantage. Our AI-driven approach ensures you get the highest quality at startup speeds.</p>
        <button onClick={() => navigate('start-project')} className="px-8 py-4 bg-red-500 text-white rounded-full font-bold uppercase tracking-widest">Start {service?.title}</button>
      </div>
    </div>
  </PageWrapper>
);

export const ContactView: React.FC<ViewProps> = ({ theme, navigate }) => (
  <PageWrapper title="Contact Us" subtitle="Start a conversation. Let’s build." navigate={navigate}>
    <div className="grid md:grid-cols-2 gap-12">
      <div className={`backdrop-blur-xl border p-8 rounded-3xl ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/5'}`}>
        <h2 className="text-2xl font-black mb-8">Reach Out</h2>
        <div className="space-y-8">
          <div><p className="text-xs font-black text-red-500 uppercase mb-2">Email</p><p className="text-xl font-bold">jovibecode@gmail.com</p></div>
          <div><p className="text-xs font-black text-red-500 uppercase mb-2">WhatsApp / Phone</p><p className="text-xl font-bold">09135580911</p></div>
        </div>
      </div>
      <div className={`backdrop-blur-xl border p-8 rounded-3xl ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/5'}`}>
        <form className="space-y-6" onSubmit={e => e.preventDefault()}>
          <input type="text" placeholder="Your Name" className="w-full bg-white/5 border border-white/10 rounded-xl p-4 outline-none focus:border-red-500/50" />
          <input type="email" placeholder="Email Address" className="w-full bg-white/5 border border-white/10 rounded-xl p-4 outline-none focus:border-red-500/50" />
          <textarea placeholder="Tell us about your project" rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl p-4 outline-none focus:border-red-500/50" />
          <button className="w-full py-4 bg-red-500 text-white rounded-xl font-bold uppercase">Send Message</button>
        </form>
      </div>
    </div>
  </PageWrapper>
);

export const CareersView: React.FC<ViewProps> = ({ theme, navigate }) => (
  <PageWrapper title="Careers" subtitle="Join the AI-first revolution." navigate={navigate}>
    <div className={`backdrop-blur-xl border p-8 rounded-3xl ${theme === 'dark' ? 'bg-white/5' : 'bg-black/5'}`}>
      <h2 className="text-3xl font-black mb-8">Open Roles</h2>
      <div className="space-y-6">
        {['Developers', 'Designers', 'AI Builders'].map(r => (
          <div key={r} className="p-6 border border-white/10 rounded-2xl flex justify-between items-center group hover:border-red-500/50 transition-all cursor-pointer">
            <span className="text-xl font-bold">{r}</span>
            <button onClick={() => navigate('contact')} className="text-xs font-black uppercase tracking-widest text-red-500 group-hover:translate-x-2 transition-all">Apply Now →</button>
          </div>
        ))}
      </div>
    </div>
  </PageWrapper>
);

export const TeamView: React.FC<ViewProps> = ({ theme, navigate }) => (
  <PageWrapper title="Meet The Team" subtitle="A small, fast, AI-driven team focused on execution." navigate={navigate}>
    <div className="grid md:grid-cols-3 gap-8">
      {[
        { name: 'Jonadab Uroh', role: 'Founder & Product Builder', bio: 'Expert in rapid MVP cycles and AI workflows.' },
        { name: 'Trust Agbi', role: 'Backend Engineer', bio: 'Specialist in cloud-native scalable backends.' },
        { name: 'Samuel Bolade', role: 'Frontend Engineer', bio: 'Master of high-performance UI/UX design.' },
      ].map(m => (
        <div key={m.name} className={`backdrop-blur-xl border p-8 rounded-3xl ${theme === 'dark' ? 'bg-white/5' : 'bg-black/5'}`}>
          <div className="w-16 h-16 rounded-xl bg-red-500/20 mb-6 flex items-center justify-center text-red-500 font-black text-2xl">{m.name[0]}</div>
          <h3 className="text-xl font-black mb-2">{m.name}</h3>
          <p className="text-xs font-bold text-red-500 uppercase mb-4 tracking-widest">{m.role}</p>
          <p className="text-sm opacity-60">{m.bio}</p>
        </div>
      ))}
    </div>
  </PageWrapper>
);
