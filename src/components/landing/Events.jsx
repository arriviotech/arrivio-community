import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, MapPin, Clock, Users } from 'lucide-react';
import HomeEventsCalendar from '../calendar/HomeEventsCalendar';
import { EVENTS_DATA } from '../../data/events';
import ActionButton from '../ui/ActionButton';
import GooeyButton from '../ui/GooeyButton';
import { CircularEvents } from '../ui/CircularEvents';

// Showing exactly 3 curated events for the homepage carousel
const EVENTS = EVENTS_DATA.slice(0, 3).map((event) => ({
  id: event.id,
  day: event.day,
  month: event.month,
  title: event.title,
  category: event.category,
  time: event.time,
  location: event.location,
  attendees: event.rsvaCount,
  image: event.image,
}));

const Events = () => {
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const navigate = useNavigate();

  const handleAction = () => {
    navigate('/events');
  };

  return (
    <section id="events" className="py-32 px-6 md:px-12 lg:px-20 relative z-30 border-t" style={{ background: 'var(--bg-surface-alt)', borderColor: 'var(--border)' }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-start justify-between gap-10 mb-16">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-5 h-5 rounded-full flex items-center justify-center font-bold text-[10px]" style={{ background: 'var(--accent)', color: 'var(--accent-text)' }}>+</div>
              <span className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>Community Calendar</span>
            </div>
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.88]" style={{ color: 'var(--text-primary)' }}>Upcoming<br />Events.</h2>
          </motion.div>
          <motion.p initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="text-lg font-light max-w-sm leading-relaxed md:pt-24" style={{ color: 'var(--text-muted)' }}>
            From workshops to meetups, ARRIVIO makes it easy to bring people together.
          </motion.p>
        </div>

        {/* Dynamic Circular Carousel */}
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <CircularEvents events={EVENTS} onViewAll={handleAction} />
        </motion.div>

        <div className="mt-14 flex flex-col gap-6 pt-10 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <p className="text-[10px] font-black uppercase tracking-[0.22em] mb-2" style={{ color: 'var(--accent)' }}>
              Resident Exclusive
            </p>
            <p className="text-sm md:text-[15px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              Join the conversation and plan your week. Discover everything happening in the Arrivio community.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => setIsCalendarOpen(true)}
              className="group flex items-center gap-3 px-8 py-4 rounded-[1rem] text-xs font-black uppercase tracking-widest transition-all duration-300 border border-white/10 hover:bg-white/5 hover:border-white/20"
              style={{ color: 'var(--text-primary)' }}
            >
              Open Full Calendar <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
      <HomeEventsCalendar isOpen={isCalendarOpen} onClose={() => setIsCalendarOpen(false)} />
    </section>
  );
};

export default Events;
