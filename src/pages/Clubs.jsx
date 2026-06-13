import React, { useEffect, useRef, useState } from 'react';
import { Search, Users, Globe, Lock, ArrowRight, Star, Ticket, MapPin, Sparkles, X, Plus, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { createPortal } from 'react-dom';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { CLUBS_DATA, CLUB_CATEGORIES } from '../data/clubs';
import { ARRIVIO_CITY_NAMES } from '../data/cities';
import FilterDropdown from '../components/ui/FilterDropdown';
import ProposeClubModal from '../components/modals/ProposeClubModal';
import JoinModal from '../components/modals/JoinModal';
import ActionButton from '../components/ui/ActionButton';
import BorderGlow from '../components/common/BorderGlow';

const CATEGORIES = [...CLUB_CATEGORIES];
const CITY_OPTIONS = ['All', ...ARRIVIO_CITY_NAMES];

const ClubDetailsModal = ({ club, onClose, requireAuth, joinedClubs, setJoinedClubs }) => {
    const lockedScrollYRef = useRef(0);
    const detailsPanelRef = useRef(null);
    const [isMounted, setIsMounted] = useState(false);
    const [savedClubs, setSavedClubs] = useState([]);
    const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- track mount for portal animation
        setIsMounted(true);
    }, []);

    useEffect(() => {
        if (!club) {
            document.body.style.overflow = '';
            document.body.style.position = '';
            document.body.style.top = '';
            document.body.style.width = '';
            document.documentElement.style.overflow = '';
            return;
        }

        const currentScrollY = window.scrollY;
        lockedScrollYRef.current = currentScrollY;
        document.documentElement.style.overflow = 'hidden';
        document.body.style.overflow = 'hidden';
        document.body.style.position = 'fixed';
        document.body.style.top = `-${currentScrollY}px`;
        document.body.style.width = '100%';

        return () => {
            document.body.style.overflow = '';
            document.body.style.position = '';
            document.body.style.top = '';
            document.body.style.width = '';
            document.documentElement.style.overflow = '';
            window.scrollTo(0, lockedScrollYRef.current);
        };
    }, [club]);

    if (!isMounted) {
        return null;
    }

    const handlePanelWheel = (e) => {
        const panel = detailsPanelRef.current;
        if (!panel) return;

        panel.scrollTop += e.deltaY * 0.45;
        e.preventDefault();
        e.stopPropagation();
    };

    return createPortal(
        <AnimatePresence>
            {club && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="fixed inset-0 z-[220] flex items-start justify-center bg-black/75 px-4 pb-6 pt-24 backdrop-blur-xl"
                >
                    <motion.div
                        initial={{ opacity: 0, y: 30, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.98 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        onClick={(e) => e.stopPropagation()}
                        className="relative max-h-[calc(100vh-7rem)] w-full max-w-5xl overflow-hidden rounded-[34px] border border-white/12 bg-[rgba(10,10,10,0.94)] text-white shadow-[0_34px_100px_rgba(0,0,0,0.5)]"
                    >
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(201,135,26,0.2),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_28%)] pointer-events-none" />
                        <div className="relative grid max-h-[calc(100vh-7rem)] grid-cols-1 lg:grid-cols-[1.05fr_0.95fr]">
                            <div className="relative min-h-[320px] overflow-hidden">
                                <img src={club.image} alt={club.name} className="h-full w-full object-cover" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                                <div className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-black">
                                    <Sparkles size={14} />
                                    {club.category} Club
                                </div>
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/16 bg-black/35 text-white transition-colors hover:bg-white/12"
                                >
                                    <X size={18} />
                                </button>
                                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                                    <h2 className="mb-3 text-4xl font-bold tracking-tight md:text-5xl">{club.name}</h2>
                                    <p className="max-w-xl text-sm text-white/78 md:text-base">{club.longDescription}</p>
                                </div>
                            </div>

                            <div
                                ref={detailsPanelRef}
                                data-lenis-prevent
                                onWheel={handlePanelWheel}
                                className="overflow-y-auto overscroll-contain p-6 md:p-8"
                            >
                                <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <div className="rounded-[24px] border border-white/12 bg-white/6 p-4">
                                        <div className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-white/50">
                                            <Users size={14} className="text-[var(--accent)]" />
                                            Members
                                        </div>
                                        <div className="text-2xl font-bold text-[var(--accent)]">{club.members.toLocaleString()}</div>
                                    </div>
                                    <div className="rounded-[24px] border border-white/12 bg-white/6 p-4">
                                        <div className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-white/50">
                                            {club.isPrivate ? <Lock size={14} className="text-[var(--accent)]" /> : <Globe size={14} className="text-[var(--accent)]" />}
                                            Access
                                        </div>
                                        <div className="text-2xl font-bold text-[var(--accent)]">{club.isPrivate ? 'Private' : 'Open'}</div>
                                    </div>
                                </div>

                                <div className="mb-8 space-y-4">
                                    <div className="rounded-[26px] border border-white/12 bg-white/[0.04] p-5">
                                        <div className="mb-3 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.18em] text-white/45">
                                            <Ticket size={16} className="text-[var(--accent)]" />
                                            Meeting Schedule
                                        </div>
                                        <p className="text-lg font-semibold">{club.meetingSchedule}</p>
                                    </div>
                                    <div className="rounded-[26px] border border-white/12 bg-white/[0.04] p-5">
                                        <div className="mb-3 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.18em] text-white/45">
                                            <MapPin size={16} className="text-[var(--accent)]" />
                                            Location
                                        </div>
                                        <p className="text-lg font-semibold">{club.location}</p>
                                    </div>
                                </div>

                                <div className="mb-8">
                                    <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-white/45">Focus Areas</h3>
                                    <div className="flex flex-wrap gap-3">
                                        {club.focusAreas.map(item => (
                                            <span key={item} className="rounded-full border border-white/12 bg-white/8 px-4 py-2 text-sm font-medium text-white/80">
                                                {item}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="mb-10">
                                    <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-white/45">What To Expect</h3>
                                    <div className="space-y-3">
                                        {club.whatToExpect.map(item => (
                                            <div key={item} className="rounded-[22px] border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white/78">
                                                {item}
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex flex-col gap-4 sm:flex-row">
                                    <ActionButton
                                        onClick={() =>
                                            requireAuth(
                                                () => setIsJoinModalOpen(true),
                                                'Please sign in to join clubs. Only Arrivio members can perform this action.'
                                            )
                                        }
                                        disabled={club ? joinedClubs.includes(club.id) : false}
                                        style={{ flex: 1 }}
                                    >
                                        {club && joinedClubs.includes(club.id) ? 'âœ“ Joined' : 'Join Club'}
                                    </ActionButton>
                                    <button 
                                        type="button"
                                        onClick={() => {
                                            if (club) {
                                                setSavedClubs(prev => 
                                                    prev.includes(club.id) 
                                                        ? prev.filter(id => id !== club.id)
                                                        : [...prev, club.id]
                                                );
                                            }
                                        }}
                                        className="flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-[1rem] border border-white/12 bg-white/[0.06] px-6 py-[0.8rem] text-[11px] font-extrabold uppercase tracking-[0.16em] text-white transition-colors hover:bg-white/[0.1]">
                                        {club && savedClubs.includes(club.id) ? (
                                            <><Star size={14} fill="white" /> Saved</>
                                        ) : (
                                            <><Star size={14} /> Save For Later</>
                                        )}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
            <JoinModal
                isOpen={isJoinModalOpen}
                onClose={() => setIsJoinModalOpen(false)}
                itemName={club?.name || ''}
                itemImage={club?.image || ''}
                itemLabel={club?.category || 'Club'}
                itemType="club"
                onJoinConfirm={() => {
                    if (club) {
                        setJoinedClubs(prev => [...prev, club.id]);
                    }
                }}
            />
        </AnimatePresence>,
        document.body
    );
};

const Clubs = () => {
    const location = useLocation();
    const { requireAuth } = useAuth();
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [selectedCity, setSelectedCity] = useState("All");
    const [selectedClub, setSelectedClub] = useState(null);
    const [isProposeClubOpen, setIsProposeClubOpen] = useState(false);
    const [joinedClubs, setJoinedClubs] = useState([]);

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const clubFromQuery = params.get("club");
        const categoryFromQuery = params.get("category");
        const cityFromQuery = params.get("city");

        if (clubFromQuery) {
            const clubId = Number(clubFromQuery);
            const matchedClub = Number.isFinite(clubId)
                ? CLUBS_DATA.find(club => club.id === clubId)
                : CLUBS_DATA.find(club => club.name === clubFromQuery);

            if (matchedClub) {
                // eslint-disable-next-line react-hooks/set-state-in-effect -- sync URL query params into filter state
                setSelectedClub(matchedClub);
                setSelectedCategory("All");
                setSelectedCity("All");
            }

            return;
        }

        if (cityFromQuery && CITY_OPTIONS.includes(cityFromQuery)) {
            setSelectedCity(cityFromQuery);
        }

        if (categoryFromQuery && CATEGORIES.includes(categoryFromQuery)) {
            setSelectedCategory(categoryFromQuery);
            return;
        }

        setSelectedCategory("All");
    }, [location.search]);

    const filteredClubs = CLUBS_DATA.filter(club => {
        const q = searchQuery.toLowerCase();
        const matchesSearch =
            club.name.toLowerCase().includes(q) ||
            club.description.toLowerCase().includes(q) ||
            club.location.toLowerCase().includes(q);
        const matchesCategory = selectedCategory === "All" || club.category === selectedCategory;
        const matchesCity = selectedCity === "All" || club.city === selectedCity;
        return matchesSearch && matchesCategory && matchesCity;
    });

    const featuredClubs = CLUBS_DATA.filter(club => club.isFeatured);

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-black text-black dark:text-white pt-32 pb-20 px-6 md:px-12 lg:px-20 transition-colors duration-300">
            <BorderGlow
                className="max-w-7xl mx-auto mb-10 md:mb-16"
                backgroundColor="radial-gradient(circle 340px at 0% 0%, #2a2a2a, #0c0d0d)"
                glowColor="45 85 70"
                borderRadius={36}
                glowRadius={50}
                glowIntensity={1.2}
                animated={true}
            >
                <div className="px-6 py-8 md:px-10 md:py-10">
                    <div className="relative">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 md:mb-12">
                            <div>
                                <span className="inline-block px-3 py-1 bg-[var(--accent-soft)] border border-[var(--accent-border)] rounded-full text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--accent)] mb-4">
                                    Explore Community
                                </span>
                                <h1 className="text-4xl md:text-7xl font-bold tracking-tighter leading-tight md:leading-none text-white">
                                    Club <span className="text-[var(--accent)]">Directory</span>
                                </h1>
                            </div>

                            <ActionButton
                                onClick={() =>
                                    requireAuth(
                                        () => setIsProposeClubOpen(true),
                                        'Please sign in to propose a club. Only Arrivio members can perform this action.'
                                    )
                                }
                            >
                                Propose a Club
                            </ActionButton>
                        </div>

                        <div className="flex flex-col lg:flex-row gap-4 md:gap-6 items-start lg:items-center justify-between">
                            <div className="relative flex-1 max-w-lg w-full">
                                <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-300" />
                                <input
                                    type="text"
                                    placeholder="Search clubs by name or interest..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-12 pr-4 py-4 bg-white/55 dark:bg-white/[0.08] border border-white/70 dark:border-white/16 backdrop-blur-[26px] rounded-2xl text-black dark:text-white placeholder-gray-400 focus:outline-none focus:border-[var(--accent)] transition-colors shadow-[inset_0_1px_0_rgba(255,255,255,0.72),0_12px_32px_rgba(15,23,42,0.08)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_12px_32px_rgba(0,0,0,0.3)]"
                                />
                            </div>

                            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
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
                                    options={CATEGORIES}
                                    onChange={setSelectedCategory}
                                    icon={<Filter size={16} />}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </BorderGlow>

            {selectedCategory === "All" && !searchQuery && (
                <section className="max-w-7xl mx-auto mb-20">
                    <div className="flex items-center gap-3 mb-10">
                        <Star size={24} className="text-[var(--accent)]" fill="var(--accent)" />
                        <h2 className="text-3xl font-bold tracking-tight">Featured Clubs</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {featuredClubs.map(club => (
                            <motion.button
                                key={club.id}
                                type="button"
                                onClick={() => setSelectedClub(club)}
                                whileHover={{ y: -5 }}
                                className="group relative h-[400px] rounded-[40px] overflow-hidden border border-black/10 dark:border-white/10 shadow-xl dark:shadow-none text-left"
                            >
                                <img
                                    src={club.image}
                                    alt={club.name}
                                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-80" />

                                {joinedClubs.includes(club.id) && (
                                    <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-green-500/30 border border-green-500/60 flex items-center gap-2 z-10">
                                        <span className="text-xs font-bold text-green-300">âœ“ Joined</span>
                                    </div>
                                )}

                                <div className="absolute inset-0 p-6 md:p-10 flex flex-col justify-end">
                                    <span className="inline-block px-3 py-1 bg-[var(--accent)] text-black text-[10px] font-bold uppercase tracking-wider rounded-full w-fit mb-4">
                                        {club.category}
                                    </span>
                                    <h3 className="text-2xl md:text-4xl font-bold mb-3 text-white">{club.name}</h3>
                                    <p className="text-sm md:text-gray-300 mb-6 line-clamp-2 text-white">{club.description}</p>

                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                        <div className="flex items-center gap-2 text-sm text-gray-200">
                                            <Users size={16} />
                                            <span>{club.members.toLocaleString()} members</span>
                                        </div>
                                        <ActionButton
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                requireAuth(
                                                    () => setSelectedClub(club),
                                                    'Please sign in to join clubs. Only Arrivio members can perform this action.'
                                                );
                                            }}
                                            disabled={joinedClubs.includes(club.id)}
                                        >
                                            {joinedClubs.includes(club.id) ? 'âœ“ Joined' : 'Join Club'}
                                        </ActionButton>
                                    </div>
                                </div>
                            </motion.button>
                        ))}
                    </div>
                </section>
            )}

            <section id="club-discovery" className="max-w-7xl mx-auto">
                <div className="flex items-center gap-3 mb-10">
                    <Globe size={24} className="text-[var(--accent)]" />
                    <h2 className="text-3xl font-bold tracking-tight">Discovery</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredClubs.map(club => (
                        <motion.button
                            key={club.id}
                            type="button"
                            onClick={() => setSelectedClub(club)}
                            whileHover={{ y: -8, scale: 1.02 }}
                            className="bg-white/55 dark:bg-white/[0.08] border border-white/70 dark:border-white/16 backdrop-blur-[26px] rounded-3xl p-6 transition-soft hover:border-[var(--accent)] cursor-pointer group shadow-[inset_0_1px_0_rgba(255,255,255,0.72),0_14px_40px_rgba(15,23,42,0.08)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_14px_40px_rgba(0,0,0,0.3)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.78),0_22px_60px_var(--accent-glow)] dark:hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_22px_60px_var(--accent-glow)] text-left relative"
                        >
                            {joinedClubs.includes(club.id) && (
                                <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-green-500/20 border border-green-500/50 flex items-center gap-2">
                                    <span className="text-xs font-bold text-green-400">âœ“ Joined</span>
                                </div>
                            )}
                            <div className="flex items-start justify-between mb-6">
                                <div className="relative w-16 h-16 rounded-2xl overflow-hidden border border-black/10 dark:border-white/10">
                                    <img src={club.image} alt={club.name} className="w-full h-full object-cover" />
                                </div>
                            </div>

                            <span className="text-xs font-bold text-[var(--accent)] uppercase tracking-wider mb-2 block">
                                {club.category}
                            </span>
                            <h3 className="text-xl font-bold mb-2">{club.name}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-300 mb-6 line-clamp-2 h-10">{club.description}</p>

                            <div className="flex items-center justify-between pt-4 border-t border-black/10 dark:border-white/10">
                                <span className="text-xs font-medium text-gray-500 dark:text-gray-300">
                                    {club.members.toLocaleString()} members
                                </span>
                                <span
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setSelectedClub(club);
                                    }}
                                    className="text-sm font-bold text-black dark:text-white group-hover:text-[var(--accent)] transition-colors"
                                >
                                    View Details
                                </span>
                            </div>
                        </motion.button>
                    ))}
                </div>
            </section>

            <ClubDetailsModal club={selectedClub} onClose={() => setSelectedClub(null)} requireAuth={requireAuth} joinedClubs={joinedClubs} setJoinedClubs={setJoinedClubs} />
            <ProposeClubModal isOpen={isProposeClubOpen} onClose={() => setIsProposeClubOpen(false)} onSubmit={() => {}} />
        </div>
    );
};

export default Clubs;
