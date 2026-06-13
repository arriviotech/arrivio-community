import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Globe, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { CLUBS_DATA } from '../../data/clubs';
import ActionButton from '../ui/ActionButton';

const DAY_ABBR = {
  monday: 'Mon',
  tuesday: 'Tue',
  wednesday: 'Wed',
  thursday: 'Thu',
  friday: 'Fri',
  saturday: 'Sat',
  sunday: 'Sun',
};

const buildMeta = (meetingSchedule) => {
  const raw = String(meetingSchedule || '').toLowerCase();
  const dayKey = Object.keys(DAY_ABBR).find((day) => raw.includes(day));
  if (dayKey) return `Weekly Â· ${DAY_ABBR[dayKey]}`;
  return 'Community';
};

const CLUB_CARDS = CLUBS_DATA.map((club) => ({
  id: club.id,
  meta: buildMeta(club.meetingSchedule),
  name: club.name,
  category: club.category,
  private: club.isPrivate,
  color: '#f1d45c',
  img: club.image,
  description: club.description,
}));

const HOME_CLUB_CARDS = CLUB_CARDS.slice(0, 4);

const ClubCard = ({ club, index, onClick }) => (
  <motion.div
    onClick={onClick}
    initial={{ opacity: 0, y: 60 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-80px' }}
    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: (index % 2) * 0.12 }}
    whileHover={{ y: -8 }}
    className="group cursor-pointer transition-all duration-300"
  >
    <style jsx>{`
      .club-card-image {
        transition: filter 0.2s ease-in-out, transform 0.3s ease-in-out;
      }

      .group:hover .club-card-image {
        filter: blur(7px);
        transform: scale(1.12);
      }

      .club-card-overlay {
        opacity: 0;
        transition: opacity 0.2s ease-in-out;
      }

      .group:hover .club-card-overlay {
        opacity: 1;
      }

      .club-card-desc {
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
    `}</style>

    <div className="flex flex-col gap-4">
      <div
        className="rounded-[24px] px-5 py-4 md:px-6 md:py-5 flex items-start justify-between gap-5"
        style={{
          background: 'linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.03))',
          border: '1px solid rgba(255,255,255,0.08)',
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)',
        }}
      >
        <div className="min-w-0">
          <p className="text-[10px] font-black uppercase tracking-[0.22em] mb-2" style={{ color: 'var(--accent)' }}>
            {club.meta}
          </p>
          <h4 className="text-xl md:text-2xl font-black tracking-tight leading-tight text-white">
            {club.name}
          </h4>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="text-[11px] font-black uppercase tracking-[0.22em] text-white/60">
            {club.category}
          </div>
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center transition-transform duration-200 group-hover:scale-105"
            style={{
              background: 'var(--accent)',
              color: 'var(--accent-text)',
              boxShadow: '0 16px 40px rgba(241, 212, 92, 0.18)',
            }}
          >
            <ArrowRight size={16} />
          </div>
        </div>
      </div>

      <div
        className="rounded-[24px] overflow-hidden"
        style={{
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.08)',
          boxShadow: '0 22px 60px rgba(0,0,0,0.55)',
        }}
      >
        <div className="relative h-[240px] md:h-[320px]">
          <img
            src={club.img}
            alt={club.name}
            className="club-card-image w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at top left, rgba(255,255,255,0.10), transparent 40%), linear-gradient(to top, rgba(0,0,0,0.18), transparent 60%)',
            }}
          />

          {/* Details overlay that appears on hover */}
          <div
            className="club-card-overlay absolute inset-0 flex flex-col items-center justify-center gap-3"
            style={{
              background: 'rgba(0, 0, 0, 0.4)',
              backdropFilter: 'blur(2px)',
            }}
          >
          <div className="text-center">
            <p className="text-sm md:text-base font-bold text-white mb-1">
              {club.name}
            </p>
            <p className="club-card-desc text-xs md:text-sm text-white/80 leading-snug max-w-[22rem] mx-auto">
              {club.description}
            </p>
          </div>
          <div
            className="px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider text-white"
            style={{
              background: 'var(--accent)',
                color: 'var(--accent-text)',
              }}
            >
              View Club
            </div>
          </div>

          <div
            className="absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-bold text-white uppercase tracking-wider"
            style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(6px)' }}
          >
            {club.category}
          </div>
          <div
            className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center"
            style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(6px)' }}
          >
            {club.private ? <Lock size={16} color="white" /> : <Globe size={16} color="white" />}
          </div>
        </div>
      </div>

      <div className="h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: club.color }} />
    </div>
  </motion.div>
);

const Clubs = () => {
  const navigate = useNavigate();

  const goToClub = (clubId) => navigate(`/clubs?club=${clubId}`);

  return (
    <section
      id="clubs"
      className="py-32 px-6 md:px-12 lg:px-20 relative z-30 overflow-hidden border-t"
      style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)' }}
    >
      <motion.div
        animate={{ x: [0, 60, 0], y: [0, -30, 0], scale: [1, 1.15, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-60 top-0 w-[600px] h-[600px] rounded-full blur-[140px] pointer-events-none"
        style={{ background: 'var(--accent)', opacity: 0.05 }}
      />

      <div className="max-w-7xl mx-auto relative">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-5 h-5 rounded-full flex items-center justify-center font-bold text-[10px]"
                style={{ background: 'var(--accent)', color: 'var(--accent-text)' }}
              >
                +
              </div>
              <span className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>
                Explore Interests
              </span>
            </div>
            <h2
              className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.88]"
              style={{ color: 'var(--text-primary)' }}
            >
              Find your
              <br />
              <span className="relative inline-block">
                <span className="relative z-10">people.</span>
              </span>
            </h2>
          </div>
          <p className="text-lg font-light max-w-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            Clubs for every interest. Join one, start one, or just explore.
          </p>
        </div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-10">
          <AnimatePresence mode="popLayout">
            {HOME_CLUB_CARDS.map((club, index) => (
              <motion.div
                key={club.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              >
                <ClubCard club={club} index={index} onClick={() => goToClub(club.id)} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-12 flex flex-col gap-6 pt-10 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <p className="text-[10px] font-black uppercase tracking-[0.22em] mb-2" style={{ color: 'var(--accent)' }}>
              Explore More
            </p>
            <p className="text-sm md:text-[15px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              Explore the full club directory to find communities by interest, discover new meetups, and connect with members that match your vibe.
            </p>
          </div>
          <ActionButton onClick={() => navigate('/clubs')}>
            Explore all clubs
          </ActionButton>
        </div>
      </div>
    </section>
  );
};

export default Clubs;
