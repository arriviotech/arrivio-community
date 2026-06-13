import React from 'react';
import { Twitter, Linkedin, Instagram } from 'lucide-react';
import arrivioLogo from '../../assets/white logo.png';

const Footer = () => (
  <footer id="join" className="py-24 px-6 md:px-12 mt-20 rounded-t-[40px]" style={{ background: 'var(--bg-surface)' }}>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-24">
      <div className="space-y-8">
        <div className="flex items-center gap-3">
          <img src={arrivioLogo} alt="Arrivio Logo" className="w-10 h-10 rounded-[10px] object-contain" />
          <div className="flex items-center gap-1">
            <span className="text-3xl font-extrabold tracking-tighter" style={{ color: 'var(--text-primary)' }}>ARRIVIO</span>
          </div>
        </div>
        <p className="max-w-xs font-light" style={{ color: 'var(--text-muted)' }}>Built for people who want more than just scrolling.</p>
      </div>
      <div className="space-y-6">
        <h5 className="text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--text-subtle)' }}>Contact</h5>
        <div className="space-y-2">
          <a href="mailto:tej@arrivio.global" className="block text-xl md:text-2xl font-medium transition-colors underline decoration-1 underline-offset-8" style={{ color: 'var(--text-primary)' }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--text-primary)'}>tej@arrivio.global</a>
          <p style={{ color: 'var(--text-muted)' }}>Got ideas, feedback, or just curious? We’d love to hear.</p>
        </div>
      </div>
      <div className="space-y-6">
        <h5 className="text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--text-subtle)' }}>HQ</h5>
        <div className="space-y-1">
          <p className="text-lg font-medium" style={{ color: 'var(--text-primary)' }}>Berlin, Germany</p>
        </div>
      </div>
      <div className="space-y-6">
        <h5 className="text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--text-subtle)' }}>Follow Us</h5>
        <div className="flex gap-4">
          {[
            { Icon: Twitter, href: '#', label: 'Twitter' },
            { Icon: Linkedin, href: 'https://www.linkedin.com/company/arrivio-global/', label: 'LinkedIn' },
            { Icon: Instagram, href: '#', label: 'Instagram' },
          ].map(({ Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noreferrer' : undefined}
              aria-label={label}
              className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300"
              style={{ border: '1px solid var(--border-strong)', color: 'var(--text-muted)' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent-text)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-muted)'; }}
            ><Icon size={20} /></a>
          ))}
        </div>
      </div>
    </div>
    <div className="mt-24 pt-12 flex flex-col md:flex-row justify-between items-center text-xs gap-6" style={{ borderTop: '1px solid var(--border)', color: 'var(--text-subtle)' }}>
      <p>© 2026 ARRIVIO Inc. All rights reserved.</p>
      <div className="flex gap-12">
        {['Terms','Privacy','Guidelines'].map((t) => <a key={t} href="#" className="transition-colors" style={{ color: 'var(--text-subtle)' }} onMouseEnter={e => e.currentTarget.style.color = 'var(--text-primary)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--text-subtle)'}>{t}</a>)}
      </div>
    </div>
  </footer>
);
export default Footer;
