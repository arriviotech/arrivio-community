import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Search, MessageSquare, TrendingUp, UserPlus, Shield, Award, CheckCircle2, Sparkles, Megaphone, MapPin, Clock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import IntroModal from '../components/modals/IntroModal';
import { useMemberIntros } from '../hooks/useMemberIntros';
import ActionButton from '../components/ui/ActionButton';
import CountUp from '../components/common/CountUp';
import BorderGlow from '../components/common/BorderGlow';
import MemberDirectoryCard from '../components/member/MemberDirectoryCard';
import { EVENTS_DATA } from '../data/events';

const SEED_COMMUNITY_MEMBERS = [
    { id: 1, name: "Tej Prakash", role: "Founding Engineer", level: "Admin", avatar: "https://i.pravatar.cc/150?img=11", connections: 1240, bio: "Building the foundations of Arrivio. Arrivio community is just getting started.", buildingNumber: "HQ", area: "Central" },
    { id: 2, name: "Koushik Maharushi", role: "Founding Engineer", level: "Admin", avatar: "https://i.pravatar.cc/150?img=12", connections: 1180, bio: "The mind behind the architecture. Obsessed with high-performance community tech.", buildingNumber: "HQ", area: "Central" },
    { id: 3, name: "Likhitha Karuparti", role: "Full Stack & AI Developer", level: "Elite", avatar: "https://i.pravatar.cc/150?img=5", connections: 840, bio: "Bridging the gap between AI and human connection at Arrivio. ðŸ§ âœ¨", buildingNumber: "Tower A", area: "Downtown" },
    { id: 4, name: "Charan Ramayanam", role: "Full Stack Developer", level: "Elite", avatar: "https://i.pravatar.cc/150?img=13", connections: 670, bio: "Visual experience and interface lead. Bringing glassmorphism to your daily living.", buildingNumber: "Tower B", area: "Midtown" },
    { id: 5, name: "Tharun Pathipati", role: "Full Stack Developer", level: "Pro", avatar: "https://i.pravatar.cc/150?img=14", connections: 520, bio: "Expanding the community with new interactive features for every neighborhood.", buildingNumber: "Block C", area: "Central" },
    { id: 6, name: "Jahnavi Veeramsetty", role: "Full Stack Developer", level: "Pro", avatar: "https://i.pravatar.cc/150?img=9", connections: 450, bio: "Cross-platform engineer. Making Arrivio accessible wherever you go.", buildingNumber: "Studio Row", area: "Arts District" }
];

// No longer using hardcoded notices, using EVENTS_DATA instead

const Community = () => {
    const { user, openLoginModal, requireAuth } = useAuth();
    const { intros, upsertIntro, getIntroForUser } = useMemberIntros();
    const [searchQuery, setSearchQuery] = useState("");
    const [connectedMemberIds, setConnectedMemberIds] = useState([]);
    const [connectionNotice, setConnectionNotice] = useState(null);
    const [isIntroModalOpen, setIsIntroModalOpen] = useState(false);
    const [introInitialValues, setIntroInitialValues] = useState({
        name: '',
        role: '',
        buildingNumber: '',
        area: '',
        bio: '',
        avatar: ''
    });

    useEffect(() => {
        if (!connectionNotice) {
            return;
        }

        const timeout = window.setTimeout(() => {
            setConnectionNotice(null);
        }, 3200);

        return () => window.clearTimeout(timeout);
    }, [connectionNotice]);

    const handleConnect = (member) => {
        const isConnected = connectedMemberIds.includes(member.id);

        setConnectedMemberIds((prev) =>
            isConnected ? prev.filter((id) => id !== member.id) : [...prev, member.id]
        );
        setConnectionNotice({
            member,
            mode: isConnected ? 'disconnected' : 'connected'
        });
    };

    const members = useMemo(() => {
        const introMembers = intros.map((intro) => ({
            id: intro.id,
            name: intro.name,
            role: intro.role,
            level: 'Intro',
            avatar: intro.avatar,
            connections: 0,
            bio: intro.bio,
            buildingNumber: intro.buildingNumber,
            area: intro.area,
            isIntro: true
        }));

        return [...introMembers, ...SEED_COMMUNITY_MEMBERS];
    }, [intros]);

    const filteredMembers = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        if (!q) return members;

        return members.filter(member =>
            member.name.toLowerCase().includes(q) ||
            member.role.toLowerCase().includes(q) ||
            (member.bio || '').toLowerCase().includes(q) ||
            (member.area || '').toLowerCase().includes(q) ||
            (member.buildingNumber || '').toLowerCase().includes(q)
        );
    }, [members, searchQuery]);

    const existingIntro = user ? getIntroForUser(user) : undefined;

    const openIntroModal = () => {
        if (!user) {
            openLoginModal('Please sign in to upload your intro. Only Arrivio members can perform this action.');
            return;
        }

        const current = getIntroForUser(user);
        setIntroInitialValues({
            name: current?.name || user.name || '',
            role: current?.role || '',
            buildingNumber: current?.buildingNumber || '',
            area: current?.area || '',
            bio: current?.bio || '',
            avatar: current?.avatar || ''
        });
        setIsIntroModalOpen(true);
    };

    const saveIntro = (values) => {
        if (!user) {
            openLoginModal();
            return;
        }

        upsertIntro(values, user);
        setIsIntroModalOpen(false);
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-black text-black dark:text-white pt-32 pb-20 px-6 md:px-12 lg:px-20 transition-colors duration-300">
            <BorderGlow
                className="max-w-7xl mx-auto mb-16"
                backgroundColor="radial-gradient(circle 340px at 0% 0%, #2a2a2a, #0c0d0d)"
                glowColor="45 85 70"
                borderRadius={36}
                glowRadius={50}
                glowIntensity={1.2}
                animated={true}
            >
                <div className="px-6 py-8 md:px-10 md:py-10">
                    <div className="relative">
                        <span className="inline-block px-3 py-1 bg-[var(--accent-soft)] border border-[var(--accent-border)] rounded-full text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--accent)] mb-4">
                            The Collective
                        </span>
                        <h1 className="text-4xl md:text-7xl font-bold tracking-tighter leading-tight md:leading-none text-white">
                            Arrivio <span className="text-[var(--accent)]">Community</span>
                        </h1>
                    </div>
                </div>
            </BorderGlow>

            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-16 md:mb-20">

                <BorderGlow
                    borderRadius={16}
                    backgroundColor="radial-gradient(circle 260px at 0% 0%, #2a2a2a, #0c0d0d)"
                >
                    <div className="p-6 md:p-8 flex items-center gap-6 cursor-default h-full">
                        <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{background:'rgba(241,212,92,0.10)',border:'1px solid rgba(241,212,92,0.18)'}}>
                            <Users size={24} style={{color:'var(--accent)'}} />
                        </div>
                        <div>
                            <h4 className="text-2xl md:text-3xl font-bold text-white">
                                <CountUp to={2.4} duration={1.5} />k
                            </h4>
                            <p className="text-xs md:text-sm font-medium" style={{color:'rgba(255,255,255,0.50)'}}>Total Members</p>
                        </div>
                    </div>
                </BorderGlow>

                <BorderGlow
                    borderRadius={16}
                    backgroundColor="radial-gradient(circle 260px at 0% 0%, #2a2a2a, #0c0d0d)"
                >
                    <div className="p-6 md:p-8 flex items-center gap-6 cursor-default h-full">
                        <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{background:'rgba(241,212,92,0.10)',border:'1px solid rgba(241,212,92,0.18)'}}>
                            <TrendingUp size={24} style={{color:'var(--accent)'}} />
                        </div>
                        <div>
                            <h4 className="text-2xl md:text-3xl font-bold text-white">
                                <CountUp to={150} duration={1.5} />+
                            </h4>
                            <p className="text-xs md:text-sm font-medium" style={{color:'rgba(255,255,255,0.50)'}}>Active Today</p>
                        </div>
                    </div>
                </BorderGlow>

                <BorderGlow
                    borderRadius={16}
                    backgroundColor="radial-gradient(circle 260px at 0% 0%, #2a2a2a, #0c0d0d)"
                >
                    <div className="p-6 md:p-8 flex items-center gap-6 cursor-default h-full">
                        <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{background:'rgba(241,212,92,0.10)',border:'1px solid rgba(241,212,92,0.18)'}}>
                            <CheckCircle2 size={24} style={{color:'var(--accent)'}} />
                        </div>
                        <div>
                            <h4 className="text-2xl md:text-3xl font-bold text-white">
                                <CountUp to={840} duration={1.5} separator="," />
                            </h4>
                            <p className="text-xs md:text-sm font-medium" style={{color:'rgba(255,255,255,0.50)'}}>Verified Intros</p>
                        </div>
                    </div>
                </BorderGlow>

            </div>

            <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
                <section className="lg:col-span-2">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
                        <h2 className="text-3xl font-bold tracking-tight">Member Directory</h2>
                        <div className="flex flex-col sm:flex-row w-full md:w-auto gap-4 items-center">
                            <ActionButton onClick={openIntroModal}>
                                {existingIntro ? 'Edit Your Intro' : 'Upload Your Intro'}
                            </ActionButton>
                            <div className="relative w-full md:w-auto">
                                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Search members..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full md:w-80 pl-12 pr-4 py-[11px] bg-white/55 dark:bg-white/[0.08] border border-white/70 dark:border-white/16 backdrop-blur-[26px] rounded-[1rem] text-sm text-black dark:text-white placeholder-gray-400 focus:outline-none focus:border-[var(--accent)] transition-colors shadow-[inset_0_1px_0_rgba(255,255,255,0.72),0_12px_32px_rgba(15,23,42,0.08)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_12px_32px_rgba(0,0,0,0.3)]"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="max-h-[820px] overflow-y-auto p-4 -m-4 hide-scrollbar">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-6">
                            <AnimatePresence mode="popLayout">
                                {filteredMembers.slice(0, 6).map((member, index) => (
                                    <MemberDirectoryCard 
                                        key={member.id}
                                        member={member}
                                        index={index}
                                        isConnected={connectedMemberIds.includes(member.id)}
                                        onConnect={() =>
                                            requireAuth(
                                                () => handleConnect(member),
                                                'Please sign in to connect with members. Only Arrivio members can perform this action.'
                                            )
                                        }
                                    />
                                ))}
                            </AnimatePresence>
                        </div>
                    </div>
                </section>

                <aside className="space-y-8">
                    <div className="bg-white/55 dark:bg-white/[0.08] border border-white/70 dark:border-white/16 backdrop-blur-[26px] rounded-3xl p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.72),0_14px_40px_rgba(15,23,42,0.08)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_14px_40px_rgba(0,0,0,0.3)]">
                        <h3 className="flex items-center gap-3 text-xl font-bold mb-6">
                            <TrendingUp size={20} className="text-[var(--accent)]" />
                            Upcoming Events
                        </h3>
                        <div className="space-y-6">
                            {EVENTS_DATA.slice(0, 3).map(event => (
                                <div key={event.id} className="pb-6 border-b border-white/10 last:pb-0 last:border-0 relative group">
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="text-[10px] font-bold text-[var(--accent)] uppercase tracking-[0.15em]">{event.category}</span>
                                        <div className="px-2 py-0.5 rounded-full bg-white/5 text-[9px] font-bold text-white/40 uppercase tracking-wider border border-white/5">
                                            {event.date}
                                        </div>
                                    </div>
                                    <h4 className="text-base font-bold mb-1 group-hover:text-[var(--accent)] cursor-pointer transition-colors leading-tight">{event.title}</h4>
                                    <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-300 font-medium mt-2">
                                        <Clock size={12} className="text-[var(--accent)]" />
                                        <span>{event.time}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-white/55 dark:bg-white/[0.08] border border-white/70 dark:border-white/16 backdrop-blur-[26px] rounded-3xl p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.72),0_14px_40px_rgba(15,23,42,0.08)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_14px_40px_rgba(0,0,0,0.3)]">
                        <h3 className="flex items-center gap-3 text-xl font-bold mb-6">
                            <Shield size={20} className="text-[var(--accent)]" />
                            Guidelines
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                            Be respectful, inclusive, and helpful. Arrivio is a space for everyone to grow together.
                        </p>
                    </div>

                    <div className="bg-[linear-gradient(160deg,rgba(255,255,255,0.58),rgba(255,255,255,0.34)_38%,var(--accent-soft)_100%)] dark:bg-[linear-gradient(160deg,rgba(255,255,255,0.1),rgba(255,255,255,0.04)_38%,var(--accent-soft)_100%)] border border-[var(--accent-border)] backdrop-blur-[26px] rounded-3xl p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.76),0_16px_42px_rgba(15,23,42,0.08)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_16px_42px_rgba(0,0,0,0.32)]">
                        <h3 className="flex items-center gap-3 text-xl font-bold mb-4 text-[var(--accent)]">
                            <Award size={20} />
                            Top Contributors
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                            Join conversations and help others to earn badges and special roles!
                        </p>
                    </div>
                </aside>
            </main>

            <AnimatePresence>
                {connectionNotice && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center px-4"
                    >
                        <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" />
                        <motion.div
                            initial={{ opacity: 0, y: 28, scale: 0.94 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 14, scale: 0.97 }}
                            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                            className="relative w-full max-w-md overflow-hidden rounded-[30px] border border-[var(--accent-border)] bg-[linear-gradient(155deg,rgba(15,15,15,0.97),rgba(28,28,28,0.92))] p-5 text-white shadow-[0_30px_90px_rgba(0,0,0,0.42)]"
                        >
                            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(201,135,26,0.26),transparent_36%)]" />
                            <div className="relative flex items-start gap-4">
                                <img
                                    onMouseDown={(e) => e.stopPropagation()}
                                    src={connectionNotice.member.avatar}
                                    alt={connectionNotice.member.name}
                                    className="h-16 w-16 rounded-[20px] border border-white/10 object-cover"
                                />
                                <div className="min-w-0 flex-1">
                                    <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
                                        <CheckCircle2 size={14} />
                                        {connectionNotice.mode === 'connected' ? 'Now Connected' : 'Connection Removed'}
                                    </div>
                                    <p className="mt-2 text-base font-semibold leading-relaxed text-white">
                                        {connectionNotice.mode === 'connected'
                                            ? `You and ${connectionNotice.member.name} are now connected.`
                                            : `You and ${connectionNotice.member.name} are no longer connected.`}
                                    </p>
                                    <p className="mt-2 text-sm text-white/68">
                                        {connectionNotice.mode === 'connected'
                                            ? 'Wanna say hi? Start with a quick intro or react to something on their profile.'
                                            : 'Changed your mind? You can reconnect anytime with one tap.'}
                                    </p>
                                </div>
                                <Sparkles size={18} className="mt-1 shrink-0 text-[var(--accent)]" />
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <IntroModal
                isOpen={isIntroModalOpen}
                onClose={() => setIsIntroModalOpen(false)}
                initialValues={introInitialValues}
                onSubmit={saveIntro}
                submitLabel={existingIntro ? 'Update intro' : 'Save intro'}
            />
        </div>
    );
};

export default Community;



