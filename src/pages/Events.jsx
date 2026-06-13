import React, { useEffect, useState } from 'react';
import { Calendar, MapPin, Clock, ArrowRight, Search, Plus, X, Filter, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import PlanEventModal from '../components/modals/PlanEventModal';
import JoinModal from '../components/modals/JoinModal';
import { useCommunityEvents } from '../hooks/useCommunityEvents';
import { useAuth } from '../context/AuthContext';
import { ARRIVIO_CITY_NAMES } from '../data/cities';
import FilterDropdown from '../components/ui/FilterDropdown';
import ActionButton from '../components/ui/ActionButton';
import BorderGlow from '../components/common/BorderGlow';

const CITY_OPTIONS = ['All', ...ARRIVIO_CITY_NAMES];

const Events = () => {
    const location = useLocation();
    const { requireAuth } = useAuth();
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [selectedCity, setSelectedCity] = useState("All");
    const [isPlanEventOpen, setIsPlanEventOpen] = useState(false);
    const [selectedEventForJoin, setSelectedEventForJoin] = useState(null);
    const [joinedEvents, setJoinedEvents] = useState([]);
    const { events, categories, addEvent } = useCommunityEvents();

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const eventFromQuery = params.get("event");
        const cityFromQuery = params.get("city");

        if (!eventFromQuery) {
            if (cityFromQuery && CITY_OPTIONS.includes(cityFromQuery)) {
                // eslint-disable-next-line react-hooks/set-state-in-effect -- sync URL city param into filter state
                setSelectedCity(cityFromQuery);
            }
            return;
        }

        const matchedEvent = events.find(event => event.title === eventFromQuery);

        if (!matchedEvent) {
            return;
        }

        setSearchQuery(matchedEvent.title);
        setSelectedCategory("All");
        setSelectedCity("All");
    }, [location.search, events]);

    const filteredEvents = events.filter(event => {
        const q = searchQuery.toLowerCase();
        const matchesSearch =
            event.title.toLowerCase().includes(q) ||
            (event.description || '').toLowerCase().includes(q) ||
            event.location.toLowerCase().includes(q);
        const matchesCategory = selectedCategory === "All" || event.category === selectedCategory;
        const matchesCity = selectedCity === "All" || (event.city || '') === selectedCity;
        return matchesSearch && matchesCategory && matchesCity;
    });

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-black text-black dark:text-white pt-32 pb-20 px-6 md:px-12 lg:px-20 transition-colors duration-300 !overflow-visible">

            <BorderGlow
                className="max-w-7xl mx-auto mb-10 md:mb-16 !overflow-visible"
                backgroundColor="radial-gradient(circle 340px at 0% 0%, #2a2a2a, #0c0d0d)"
                glowColor="45 85 70"
                borderRadius={36}
                glowRadius={50}
                glowIntensity={1.2}
                animated={true}
            >
                <div className="px-6 py-8 md:px-10 md:py-10 !overflow-visible">
                    <div className="relative !overflow-visible">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 md:mb-12 !overflow-visible">
                            <div>
                                <span className="inline-block px-3 py-1 bg-[var(--accent-soft)] border border-[var(--accent-border)] rounded-full text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--accent)] mb-4">
                                    Connect & Grow
                                </span>
                                <h1 className="text-4xl md:text-7xl font-bold tracking-tighter leading-tight md:leading-none text-white">
                                    Community <span className="text-[var(--accent)]">Events</span>
                                </h1>
                            </div>
                            <ActionButton
                                onClick={() =>
                                    requireAuth(
                                        () => setIsPlanEventOpen(true),
                                        'Please sign in to plan an event. Only Arrivio members can perform this action.'
                                    )
                                }
                            >
                                Plan an Event
                            </ActionButton>
                        </div>

                        <div className="flex flex-col lg:flex-row gap-4 md:gap-6 items-start lg:items-center justify-between !overflow-visible">
                            <div className="relative flex-1 max-w-lg w-full">
                                <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-300" />
                                <input
                                    type="text"
                                    placeholder="Search by name or keyword..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-12 pr-4 py-4 bg-white/55 dark:bg-white/[0.08] border border-white/70 dark:border-white/16 backdrop-blur-[26px] rounded-2xl text-black dark:text-white placeholder-gray-400 focus:outline-none focus:border-[var(--accent)] transition-colors shadow-[inset_0_1px_0_rgba(255,255,255,0.72),0_12px_32px_rgba(15,23,42,0.08)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_12px_32px_rgba(0,0,0,0.3)]"
                                />
                            </div>

                            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center !overflow-visible">
                                <FilterDropdown
                                    label="City"
                                    value={selectedCity}
                                    options={CITY_OPTIONS}
                                    onChange={setSelectedCity}
                                    icon={<MapPin size={16} />}
                                />
                                <FilterDropdown
                                    label="Category"
                                    value={selectedCategory}
                                    options={categories}
                                    onChange={setSelectedCategory}
                                    icon={<Filter size={16} />}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </BorderGlow>

            <motion.div
                className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 max-w-7xl mx-auto"
                layout
            >
                <AnimatePresence>
                    {filteredEvents.map(event => (
                         <motion.div
                            key={event.id}
                            layout
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="group bg-white/55 dark:bg-white/[0.08] border border-white/70 dark:border-white/16 backdrop-blur-[26px] rounded-[32px] overflow-hidden hover:border-[var(--accent)] hover:-translate-y-3 transition-soft cursor-pointer shadow-[inset_0_1px_0_rgba(255,255,255,0.72),0_14px_40px_rgba(15,23,42,0.08)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_14px_40px_rgba(0,0,0,0.3)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.78),0_22px_60px_var(--accent-glow)] dark:hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_22px_60px_var(--accent-glow)] relative"
                        >
                            <div className="relative h-60 overflow-hidden">
                                <img
                                    src={event.image}
                                    alt={event.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                {joinedEvents.includes(event.id) && (
                                    <div className="absolute top-4 right-12 px-3 py-1.5 rounded-full bg-green-500/20 border border-green-500/50 flex items-center gap-2">
                                        <span className="text-xs font-bold text-green-400">âœ“ Joined</span>
                                    </div>
                                )}
                                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md rounded-2xl p-3 flex flex-col items-center min-w-[60px] shadow-xl">
                                    <span className="text-xl font-bold text-black leading-none">{event.day}</span>
                                    <span className="text-[10px] font-bold uppercase text-gray-600 mt-1">{event.month}</span>
                                </div>
                                <span className="absolute top-4 right-4 px-3 py-1 bg-white/70 dark:bg-white/12 backdrop-blur-md border border-white/70 dark:border-white/16 rounded-full text-[10px] font-bold uppercase tracking-wider text-black dark:text-white shadow-sm">
                                    {event.category}
                                </span>
                            </div>

                            <div className="p-6 md:p-8">
                                <h3 className="text-2xl font-bold leading-tight mb-2 group-hover:text-[var(--accent)] transition-colors">
                                    {event.title}
                                </h3>
                                {event.description ? (
                                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-6 line-clamp-2">
                                        {event.description}
                                    </p>
                                ) : (
                                    <div className="mb-6" />
                                )}

                                <div className="space-y-4 mb-8">
                                    <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300 text-sm">
                                        <Clock size={16} className="text-[var(--accent)]" />
                                        <span>{event.time}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300 text-sm">
                                        <MapPin size={16} className="text-[var(--accent)]" />
                                        <span>{event.location}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300 text-sm">
                                        <Users size={16} className="text-[var(--accent)]" />
                                        <span>{event.rsvaCount} attending</span>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between pt-6 border-t border-black/10 dark:border-white/10">
                                    <span className="text-xl font-bold text-[var(--accent)]">{event.price}</span>
                                     <ActionButton
                                        onClick={() =>
                                            requireAuth(
                                                () => setSelectedEventForJoin(event),
                                                'Please sign in to join events. Only Arrivio members can perform this action.'
                                            )
                                        }
                                        disabled={joinedEvents.includes(event.id)}
                                    >
                                        {joinedEvents.includes(event.id) ? 'âœ“ Joined' : 'Join Event'}
                                    </ActionButton>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>
            <PlanEventModal
                isOpen={isPlanEventOpen}
                onClose={() => setIsPlanEventOpen(false)}
                onSubmit={(input) => {
                    const createdEvent = addEvent(input);
                    setSearchQuery(createdEvent.title);
                    setSelectedCategory("All");
                }}
            />
            <JoinModal
                isOpen={!!selectedEventForJoin}
                onClose={() => setSelectedEventForJoin(null)}
                itemName={selectedEventForJoin?.title || ''}
                itemImage={selectedEventForJoin?.image || ''}
                itemLabel={selectedEventForJoin?.category || 'Event'}
                itemType="event"
                onJoinConfirm={() => {
                    if (selectedEventForJoin) {
                        setJoinedEvents(prev => [...prev, selectedEventForJoin.id]);
                    }
                }}
            />
        </div>
    );
};

export default Events;
