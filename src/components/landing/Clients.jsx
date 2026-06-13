import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { MapPin, X, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ARRIVIO_CITIES } from '../../data/cities';

const STATS = [
  { value:'2,400+', label:'Members' }, { value:'6', label:'Cities' },
  { value:'48',     label:'Active clubs' }, { value:'120+', label:'Events hosted' },
];
const marquee = [...ARRIVIO_CITIES, ...ARRIVIO_CITIES];

const Clients = () => {
  const navigate = useNavigate();
  const [activeCity, setActiveCity] = useState(null);

  const isExpanded = Boolean(activeCity);

  useEffect(() => {
    if (!activeCity) return;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveCity(null);
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [activeCity]);

  const goTo = (path, e) => {
    e.stopPropagation();
    setActiveCity(null);
    navigate(path);
  };

  return (
  <section className={`relative ${isExpanded ? 'z-[210]' : 'z-20'} -mt-24 rounded-t-[60px] md:rounded-t-[80px]`} style={{ background: 'var(--bg-surface)', boxShadow: '0 -60px 120px var(--shadow-color)' }}>
    <AnimatePresence>
      {activeCity && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setActiveCity(null)}
          className="fixed inset-0 z-[200] backdrop-blur-sm"
          style={{ background: 'rgba(0,0,0,0.6)' }}
        />
      )}
    </AnimatePresence>
    <div className="border-b px-6 md:px-12 py-8" style={{ borderColor: 'var(--border)' }}>
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-8">
        <div className="flex items-center gap-3">
          <div className="w-5 h-5 rounded-full flex items-center justify-center font-bold text-[10px]" style={{ background: 'var(--accent)', color: 'var(--accent-text)' }}>+</div>
          <span className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--text-subtle)' }}>Global Presence</span>
        </div>
        <div className="flex flex-wrap gap-x-12 gap-y-4">
          {STATS.map((s, i) => (
            <motion.div key={i} initial={{ opacity:0, y:12 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:i*0.07, duration:0.5 }}>
              <p className="text-2xl md:text-3xl font-black tracking-tighter leading-none" style={{ color: 'var(--text-primary)' }}>{s.value}</p>
              <p className="text-xs font-medium uppercase tracking-widest mt-1" style={{ color: 'var(--text-subtle)' }}>{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
    <div className={`py-12 relative overflow-hidden ${isExpanded ? 'z-[210]' : 'z-10'}`}>
      <div className="absolute left-0 top-0 bottom-0 w-24 z-30 pointer-events-none" style={{ background: 'linear-gradient(to right, var(--bg-surface), transparent)' }} />
      <div className="absolute right-0 top-0 bottom-0 w-24 z-30 pointer-events-none" style={{ background: 'linear-gradient(to left, var(--bg-surface), transparent)' }} />
      
      <div
        className="flex gap-5 w-max transition-all duration-300 relative z-50"
        onClick={() => setActiveCity(null)}
        style={{
          animation: 'marqueeScroll 36s linear infinite',
          animationPlayState: isExpanded ? 'paused' : 'running',
        }}
      >
        {marquee.map((city, i) => {
          const key = `${city.name}-${i}`;
          const isThisActive = activeCity?.key === key;

          return (
            <motion.div
              key={key}
              role="button"
              tabIndex={0}
              data-city-key={key}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  if (!activeCity) setActiveCity({ key, ...city });
                }
              }}
              onClick={(e) => {
                e.stopPropagation();
                if (!activeCity) setActiveCity({ key, ...city });
              }}
              className={`relative rounded-[32px] overflow-hidden flex-shrink-0 cursor-pointer transition-all duration-300 ease-out ${isThisActive ? 'w-[360px] h-[260px] z-[60] shadow-2xl scale-[1.02]' : `w-[340px] h-[240px] z-20 ${isExpanded ? 'opacity-40 blur-[3px] scale-95' : ''}`}`}
              style={{ border: isThisActive ? '1px solid var(--accent)' : '1px solid var(--border)' }}
            >
              <img src={city.url} alt={city.name} className={`w-full h-full object-cover transition-transform duration-700 ${isThisActive ? 'scale-110 saturate-[1.1]' : 'group-hover:scale-105 saturate-[0.9]'}`} loading="lazy" decoding="async" />
              <div className="absolute inset-0" style={{ background: isThisActive ? 'linear-gradient(to top, rgba(0,0,0,0.85), rgba(0,0,0,0.2) 55%, rgba(0,0,0,0.4))' : 'linear-gradient(to top, rgba(0,0,0,0.75), transparent)' }} />
              
              <AnimatePresence mode="wait">
                {isThisActive ? (
                  <motion.div
                    key="expanded"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    transition={{ duration: 0.2 }}
                    className="absolute inset-0 flex flex-col justify-between p-5"
                  >
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveCity(null);
                        }}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-black/40 text-white/90 backdrop-blur-md transition-colors hover:bg-black/60 hover:text-white"
                        aria-label="Close"
                      >
                        <X size={14} />
                      </button>
                    </div>
                    
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-2">
                        <MapPin size={14} className="text-[var(--accent)]" />
                        <h3 className="text-2xl font-black tracking-tight leading-none text-white">{city.name}</h3>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-2 mt-1">
                        <button
                          type="button"
                          onClick={(e) => goTo(`/clubs?city=${encodeURIComponent(city.name)}`, e)}
                          className="flex items-center justify-center gap-1.5 rounded-2xl bg-[var(--accent)] px-3 py-2.5 text-[11px] font-black uppercase tracking-[0.1em] text-black transition-all hover:scale-[1.02]"
                        >
                          Clubs <ArrowRight size={12} />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => goTo(`/events?city=${encodeURIComponent(city.name)}`, e)}
                          className="flex items-center justify-center gap-1.5 rounded-2xl border border-white/20 bg-black/40 backdrop-blur-sm px-3 py-2.5 text-[11px] font-black uppercase tracking-[0.1em] text-white transition-colors hover:bg-black/60"
                        >
                          Events <ArrowRight size={12} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="closed"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute bottom-0 left-0 right-0 p-6 flex justify-between items-end"
                  >
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-white/50 mb-1">{city.country}</p>
                      <p className="text-white font-black text-3xl tracking-tight leading-none">{city.name}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-black text-xl" style={{ color: 'var(--accent)' }}>{city.members}</p>
                      <p className="text-white/40 text-[10px] uppercase tracking-widest">members</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
  );
};
export default Clients;
