import React, { useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import SphereCarousel from './SphereCarousel';
import MobileHeroPoster from './MobileHeroPoster';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { StarsBackground } from '../ui/stars';
import ActionButton from '../ui/ActionButton';

const Hero = () => {
  const containerRef = useRef(null);
  const [selectedSphereItem, setSelectedSphereItem] = useState(null);
  const { openLoginModal, user } = useAuth();
  const { isDark } = useTheme();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end start'] });
  const containerScale = useTransform(scrollYProgress, [0, 0.8], [1, 0.88]);
  const containerOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.5], [0, -40]);

  const handleItemSelect = useCallback((item) => setSelectedSphereItem(item), []);

  return (
    <section
      ref={containerRef}
      className="relative h-[150vh] lg:h-[108vh] w-full z-10 transition-colors duration-500"
      style={{ background: 'var(--bg-primary)' }}
    >
      <motion.div
        style={{
          scale: containerScale,
          opacity: containerOpacity,
          willChange: 'transform, opacity',
          background: 'var(--bg-surface)',
          minHeight: 'calc(100vh - 2rem)',
        }}
        className="sticky top-4 mx-4 md:mx-6 flex flex-col lg:flex-row items-stretch lg:items-center justify-between rounded-[32px] md:rounded-[80px] shadow-2xl transition-colors duration-500 lg:h-[calc(100vh-2rem)]"
      >
        {/* Stars */}
        <StarsBackground
          style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none', opacity: isDark ? 1 : 0 }}
          className="!bg-transparent transition-opacity duration-700"
          starColor={isDark ? '#ffffff' : '#000000'}
          speed={30}
          factor={0.06}
        />

        {/* ── Desktop Globe (right half, absolute) ── */}
        <div
          className="hidden lg:block absolute top-8 -right-12 bottom-0"
          style={{ width: '65%', zIndex: 1, transform: 'translate(90px, 10px)' }}
        >
          <div className="absolute inset-0 z-10 pointer-events-none">
            <div className="absolute top-0 left-0 right-0 h-32" style={{ background: 'linear-gradient(to bottom, var(--bg-surface), transparent)' }} />
            <div className="absolute bottom-0 left-0 right-0 h-32" style={{ background: 'linear-gradient(to top, var(--bg-surface), transparent)' }} />
            <div className="absolute left-0 top-0 bottom-0 w-40" style={{ background: 'linear-gradient(to right, var(--bg-surface), transparent)' }} />
            <div className="absolute right-0 top-0 bottom-0 w-16" style={{ background: 'linear-gradient(to left, var(--bg-surface), transparent)' }} />
          </div>
          <div className="w-full h-full">
            <SphereCarousel scrollProgress={scrollYProgress} onItemSelect={handleItemSelect} />
          </div>
        </div>

        {/* Selected Sphere Info Card for Desktop */}
        <AnimatePresence>
          {selectedSphereItem && (
            <motion.aside
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 16 }}
              transition={{ duration: 0.22 }}
              className="hidden lg:block absolute right-16 xl:right-24 top-1/2 -translate-y-1/2 z-20 w-[200px] sm:w-[220px] md:w-[260px]"
            >
              <div className="p-5 rounded-xl text-left" style={{ background: 'var(--bg-card)', border: '1px solid var(--accent)', boxShadow: '0 0 30px rgba(0,0,0,0.4)' }}>
                <h3 className="text-xl font-bold mb-2 tracking-wide leading-tight" style={{ color: 'var(--text-primary)' }}>{selectedSphereItem.title}</h3>
                <div className="h-0.5 w-10 mb-3" style={{ background: 'var(--accent)' }} />
                <p className="text-xs leading-relaxed mb-4" style={{ color: 'var(--text-muted)' }}>{t('landing.hero.sphereDescription')}</p>
                <ActionButton
                  onClick={(e) => {
                    e.stopPropagation();
                    if (user) { navigate('/clubs'); }
                    else { openLoginModal(t('landing.hero.loginPromptJoinClubs')); }
                  }}
                >
                  {user ? t('landing.hero.ctaViewClubs') : t('landing.hero.ctaJoinClub')}
                </ActionButton>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* ── Content wrapper (text + mobile globe stacked) ── */}
        <motion.div
          style={{ opacity: contentOpacity, y: contentY, pointerEvents: 'none' }}
          className="relative z-10 w-full lg:h-full flex flex-col lg:flex-row lg:items-center"
        >

          {/* Text Section
              `justify-start` anchors the tagline at a fixed offset from the
              top so it always clears the fixed Navbar (lg:pt-40 ≈ 160 px).
              Bottom padding then sets the safe gap from the rounded card's
              bottom curve. Using justify-center previously caused the block
              to drift up or down depending on viewport height. */}
          <div className="flex flex-col justify-start px-6 md:px-16 lg:px-24 xl:px-32 pt-32 pb-20 lg:pt-40 lg:pb-24 lg:flex-1 lg:h-full" style={{ pointerEvents: 'none' }}>
            <div className="lg:max-w-[560px] w-full" style={{ pointerEvents: 'auto' }}>

              {/* Tagline */}
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.6 }}
                className="uppercase font-bold mb-5 md:mb-8"
                style={{ color: 'var(--accent)', letterSpacing: '0.28em', fontSize: '12px' }}
              >
                {t('landing.hero.tagline')}
              </motion.p>

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
                className="font-black tracking-tighter leading-[0.88] mb-6 md:mb-8 transition-colors duration-500"
                style={{ color: 'var(--text-primary)', fontSize: 'clamp(52px, 8vw, 124px)' }}
              >
                {t('landing.hero.headlinePart1')}<br />
                <span style={{ color: 'var(--accent)' }}>{t('landing.hero.headlineAccent')}</span><br />
                {t('landing.hero.headlinePart3')}
              </motion.h1>

              {/* Subtext */}
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="font-light leading-relaxed mb-8 md:mb-12 transition-colors duration-500"
                style={{ color: 'var(--text-muted)', fontSize: '17px', maxWidth: '420px' }}
              >
                {t('landing.hero.subtext')}
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.6 }}
                className="flex flex-col items-center gap-3 sm:flex-row sm:items-start sm:gap-4"
              >
                {user ? (
                  <>
                    <ActionButton onClick={() => navigate('/dashboard')}>
                      {t('landing.hero.ctaDashboard')}
                    </ActionButton>
                    <ActionButton onClick={() => navigate('/clubs')}>
                      {t('landing.hero.ctaBrowseClubs')}
                    </ActionButton>
                  </>
                ) : (
                  <>
                    <ActionButton onClick={openLoginModal}>
                      {t('landing.hero.ctaJoinNow')}
                    </ActionButton>
                    <ActionButton onClick={openLoginModal}>
                      {t('landing.hero.ctaExplore')}
                    </ActionButton>
                  </>
                )}
              </motion.div>

            </div>
          </div>

          {/* ── Mobile visual (below text) ──
              Static poster — no WebGL / three.js on phones. The sphere only
              renders on lg+ where the GPU budget can spare it. */}
          <div
            className="block lg:hidden relative w-full flex-shrink-0 mt-2 flex items-center justify-center"
            style={{ height: '80vw', minHeight: '320px', maxHeight: '440px', zIndex: 2, pointerEvents: 'auto' }}
          >
            <MobileHeroPoster />
          </div>

        </motion.div>

      </motion.div>
    </section>
  );
};

export default Hero;
