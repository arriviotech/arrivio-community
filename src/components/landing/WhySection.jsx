import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Users, Ticket, BookOpen } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import BelongingCard from './BelongingCard';

const FEATURES = [
  { featureKey: 'communities', icon: <Users size={24} /> },
  { featureKey: 'events',      icon: <Ticket size={24} /> },
  { featureKey: 'loop',        icon: <Zap size={24} /> },
  { featureKey: 'story',       icon: <BookOpen size={24} /> },
];

const WhySection = () => {
  const { t } = useLanguage();
  return (
    <section className="py-32 px-6 md:px-12 lg:px-20 relative z-30 border-t" style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)' }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-5 h-5 rounded-full flex items-center justify-center font-bold text-[10px]" style={{ background: 'var(--accent)', color: 'var(--accent-text)' }}>+</div>
              <span className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>{t('landing.why.badge')}</span>
            </div>
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.9]" style={{ color: 'var(--text-primary)' }}>{t('landing.why.titlePart1')}<br />{t('landing.why.titlePart2')}</h2>
          </div>
          <p className="text-lg font-light max-w-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{t('landing.why.subhead')}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((f, i) => (
            <motion.div key={f.featureKey} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
              <BelongingCard
                icon={f.icon}
                title={t(`landing.why.features.${f.featureKey}.title`)}
                badge={t(`landing.why.features.${f.featureKey}.badge`)}
                subtitle={t(`landing.why.features.${f.featureKey}.subtitle`)}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhySection;
