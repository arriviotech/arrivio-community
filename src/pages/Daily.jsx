import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, Bell, Star, Search, ArrowRight, Lock, 
  MessageCircle, CornerUpRight, MoreHorizontal, Users, Calendar, 
  PieChart, X, ChevronRight, Share, CheckCircle, Menu
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { SEED_POSTS, HERO_STORIES } from '../data/posts';
import { EVENTS_DATA } from '../data/events';
import { CLUBS_DATA } from '../data/clubs';
import ActionButton from '../components/ui/ActionButton';

const LOCAL_STORAGE_KEY = 'arrivio_daily_posts';

/* ----------------- Story Viewer ---------------------------------------------- */
const StoryViewer = ({ stories, startIndex, onClose }) => {
  const [idx, setIdx] = useState(startIndex);
  const [progress, setProgress] = useState(0);
  const s = stories[idx];

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reset story progress when active story changes
    setProgress(0);
    const timer = setInterval(() => setProgress(p => {
      if (p >= 100) {
        if (idx < stories.length - 1) {
          setIdx(i => i + 1);
          return 0;
        } else {
          onClose();
          return 100;
        }
      }
      return p + 2;
    }), 80);
    return () => clearInterval(timer);
  }, [idx, stories.length, onClose]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.92)' }} onClick={onClose}>
      <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
        className="relative w-full max-w-sm h-[85vh] rounded-[32px] overflow-hidden"
        onClick={e => e.stopPropagation()}>
        <img src={s.img} alt={s.label} className="w-full h-full object-cover" />
        <button onClick={onClose}
          className="absolute top-8 right-4 z-30 w-8 h-8 rounded-full flex items-center justify-center"
          style={{ background: 'rgba(255,255,255,0.2)' }}>
          <X size={16} className="text-white" />
        </button>
        <div className="absolute top-0 left-0 right-0 h-1 bg-white/20">
          <div className="h-full bg-white" style={{ width: `${progress}%`, transition: 'width 0.1s linear' }} />
        </div>
      </motion.div>
    </motion.div>
  );
};

export default function Daily() {
  const { openLoginModal } = useAuth();

  const [posts, setPosts] = useState(SEED_POSTS);
  const [activeStoryIdx, setActiveStoryIdx] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        // We want to update existing seed posts if their data changed in the JS file
        const merged = SEED_POSTS;

        // Add any user-created posts that aren't in the seed list
        const userPosts = parsed.filter(p => !SEED_POSTS.find(seed => seed.id === p.id));
        // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate posts from localStorage on mount
        setPosts([...merged, ...userPosts]);
      }
    } catch (error) {
      console.warn('Failed to load posts', error);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(posts));
  }, [posts]);

  return (
    <div className="min-h-screen pt-[100px] md:pt-[120px] pb-24 px-4 md:px-8 w-full max-w-[1200px] mx-auto text-[var(--text-primary)]" style={{ background: 'var(--bg-primary)' }}>
      <div className="flex flex-col lg:flex-row gap-10">
        
        {/* LEFT COLUMN: MAIN FEED */}
        <div className="flex-1 max-w-[700px] mx-auto w-full">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl md:text-3xl font-bold">Wednesday, April 1</h1>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2.5 rounded-full hover:bg-[var(--bg-card)] hover:text-[var(--text-primary)] transition-colors border border-[var(--border)] bg-[var(--bg-card)]/60 backdrop-blur-md shadow-sm text-[var(--text-secondary)]"
            >
              <Menu className="w-5 h-5" />
            </motion.button>
          </div>

          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0, y: -10 }}
                animate={{ opacity: 1, height: 'auto', y: 0 }}
                exit={{ opacity: 0, height: 0, y: -10 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="overflow-hidden mb-6"
              >
                <div className="p-5 rounded-[24px] bg-[var(--bg-card)]/60 backdrop-blur-[10px] border border-[var(--border)] shadow-[0_8px_30px_rgb(0,0,0,0.12)] flex flex-col gap-5">
                  {/* Actions & Filters Bar */}
                  <div className="flex flex-wrap items-center gap-4">
                    <div className="flex-shrink-0">
                      <ActionButton icon={<Plus size={18} />} className="px-5 py-2.5 text-sm h-10 w-full sm:w-auto">
                        Add Post
                      </ActionButton>
                    </div>
                    
                    <div className="flex items-center gap-4 sm:gap-6 px-5 py-2.5 border border-[var(--border)] rounded-full bg-[var(--bg-card)]/80 backdrop-blur-md flex-shrink-0 shadow-sm overflow-x-auto hide-scrollbar w-full sm:w-auto">
                      <button className="flex items-center gap-2 text-[var(--accent)] font-bold text-sm whitespace-nowrap">
                        <PieChart className="w-4 h-4"/> Alt Popular
                      </button>
                      <button className="flex items-center gap-2 text-[var(--text-secondary)] font-medium text-sm hover:text-[var(--text-primary)] transition-colors whitespace-nowrap">
                        <Users className="w-4 h-4"/> Friends
                      </button>
                      <button className="flex items-center gap-2 text-[var(--text-secondary)] font-medium text-sm hover:text-[var(--text-primary)] transition-colors whitespace-nowrap">
                        <Calendar className="w-4 h-4"/> Events
                      </button>
                    </div>

                    <div className="flex items-center gap-2 sm:ml-auto w-full sm:w-auto justify-end">
                      <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="w-10 h-10 rounded-full flex items-center justify-center relative border border-[var(--border)] bg-[var(--bg-card)]/80 backdrop-blur-md text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors shadow-sm">
                        <Bell className="w-4 h-4"/>
                        <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full border border-[var(--bg-card)] bg-red-500 animate-[pulse_2s_ease-in-out_infinite]"></span>
                      </motion.button>
                      <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="w-10 h-10 rounded-full flex items-center justify-center border border-[var(--border)] bg-[var(--bg-card)]/80 backdrop-blur-md text-[var(--text-secondary)] flex hover:text-[var(--text-primary)] transition-colors shadow-sm">
                        <Star className="w-4 h-4"/>
                      </motion.button>
                    </div>
                  </div>

                  {/* Search Row */}
                  <div className="relative">
                    <div className="absolute left-5 top-1/2 -translate-y-1/2 text-[var(--text-secondary)] transition-colors group-focus-within:text-[var(--accent)]">
                      <Search className="w-5 h-5" />
                    </div>
                    <input 
                      type="text" 
                      placeholder="Search posts..." 
                      className="group w-full h-[56px] rounded-full bg-[var(--bg-card)]/60 backdrop-blur-sm border border-[var(--border)] pl-14 pr-[110px] focus:outline-none focus:border-[var(--accent)] focus:bg-[var(--bg-card)] transition-all shadow-sm" 
                      style={{ color: 'var(--text-primary)' }}
                    />
                    <div className="absolute right-2 top-1/2 -translate-y-1/2">
                      <ActionButton onClick={openLoginModal} icon={<ArrowRight size={16} />} className="px-5 py-2 text-sm shadow-sm h-10">
                        Sign In
                      </ActionButton>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Stories Carousel */}
          <div className="flex gap-4 overflow-x-auto pb-4 hide-scrollbar -mx-4 px-4 md:mx-0 md:px-0">
            <motion.div whileHover={{ scale: 1.05 }} className="flex flex-col items-center gap-2 shrink-0 cursor-pointer">
              <div className="w-[64px] h-[64px] md:w-[72px] md:h-[72px] rounded-full border border-[var(--border)] flex items-center justify-center bg-[var(--bg-card)] shadow-[inset_0_1px_rgba(255,255,255,0.06)] transition-colors hover:bg-[var(--bg-card-hover)]">
                <Plus className="text-[var(--text-secondary)] w-6 h-6" />
              </div>
              <span className="text-[11px] md:text-xs text-[var(--text-secondary)] font-medium">Your Story</span>
            </motion.div>
            {HERO_STORIES.map((s, idx) => (
              <motion.div key={s.id} whileHover={{ scale: 1.05, y: -2 }} onClick={() => setActiveStoryIdx(idx)} className="flex flex-col items-center gap-2 shrink-0 cursor-pointer group">
                <div className="p-[3px] rounded-full bg-gradient-to-tr from-[var(--accent)] via-[#ff6b6b] to-[#4facfe] transition-transform duration-300 group-hover:rotate-[15deg]">
                  <div className="p-[2px] rounded-full bg-[var(--bg-primary)]">
                    <img src={s.avatar} alt={s.user} className="w-[52px] h-[52px] md:w-[60px] md:h-[60px] rounded-full object-cover" />
                  </div>
                </div>
                <span className="text-[11px] md:text-xs font-bold">{s.user}</span>
              </motion.div>
            ))}
          </div>

          {/* Banner */}
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6 rounded-[20px] flex items-center gap-3 p-4 bg-gradient-to-r from-[var(--bg-card)] to-transparent border border-[var(--border)]/50">
            <div className="w-8 h-8 rounded-full bg-[var(--accent)]/10 flex items-center justify-center">
              <Lock className="w-4 h-4 text-[var(--accent)]" />
            </div>
            <p className="text-sm">
              <span className="font-bold">Building-only posts</span>
              <span className="text-[var(--text-secondary)]"> are visible to members only.</span>
            </p>
          </motion.div>

          {/* Posts Feed */}
          <div className="space-y-6">
            <AnimatePresence>
            {posts.map((post, index) => (
              <motion.div 
                key={post.id} 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="p-5 md:p-6 rounded-[24px] bg-[var(--bg-card)]/60 backdrop-blur-[10px] border border-[var(--border)] hover:border-[var(--border-strong)] transition-all shadow-[0_8px_30px_rgb(0,0,0,0.12)]"
              >
                {/* Header */}
                <div className="flex items-start gap-4 mb-4">
                  <motion.img whileHover={{ scale: 1.1 }} src={post.avatar} alt="User" className="w-12 h-12 rounded-full object-cover cursor-pointer hover:shadow-lg transition-transform" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-[17px] hover:underline cursor-pointer">{post.user}</h3>
                      <span className="text-[11px] font-semibold flex items-center bg-[var(--input-bg)] border border-[var(--border)] text-[var(--text-secondary)] px-2.5 py-1 rounded-full whitespace-nowrap">
                        {post.handle}
                      </span>
                    </div>
                    <p className="text-[13px] text-[var(--text-secondary)] mt-0.5">{post.time}</p>
                  </div>
                </div>

                {/* Text */}
                <p className="mb-4 text-[15px] leading-relaxed pr-4">{post.text}</p>

                {/* Image */}
                {post.image && (
                  <motion.div whileHover={{ scale: 1.01 }} className="rounded-[20px] overflow-hidden mb-4 border border-[var(--border)] h-[240px] md:h-[300px] cursor-pointer relative group">
                    <img src={post.image} alt="Post asset" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></div>
                  </motion.div>
                )}

                {/* Footer Actions */}
                <div className="flex items-center gap-6 mt-4 pt-4 border-t border-[var(--border)]/50 text-[var(--text-secondary)] text-sm font-medium">
                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex items-center gap-2 hover:text-[var(--accent)] transition-colors group">
                    <div className="w-[20px] h-[20px] rounded-[6px] border-2 border-[var(--accent)] bg-[var(--accent)]/10 flex items-center justify-center transition-all group-hover:bg-[var(--accent)]/30">
                      <div className="w-2.5 h-2.5 rounded-[2px] bg-[var(--accent)] shadow-[0_0_8px_var(--accent)]"></div>
                    </div>
                    <span>{post.likes}</span>
                  </motion.button>
                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex items-center gap-2 hover:text-[var(--text-primary)] transition-colors group">
                    <div className="p-1.5 rounded-full group-hover:bg-[var(--text-primary)]/10 transition-colors">
                      <MessageCircle className="w-[18px] h-[18px]" strokeWidth={2}/>
                    </div>
                    <span>{post.commentCount} Comments</span>
                  </motion.button>
                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex items-center gap-2 hover:text-[var(--text-primary)] transition-colors group">
                    <div className="p-1.5 rounded-full group-hover:bg-[var(--text-primary)]/10 transition-colors">
                      <Share className="w-[18px] h-[18px]" strokeWidth={2} style={{ transform: 'scaleX(-1)' }}/>
                    </div>
                    <span>Shares</span>
                  </motion.button>
                  <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="ml-auto p-1.5 rounded-full hover:bg-[var(--text-primary)]/10 hover:text-[var(--text-primary)] transition-all">
                    <MoreHorizontal className="w-5 h-5"/>
                  </motion.button>
                </div>

                {/* Comments Section */}
                {post.comments && post.comments.length > 0 && (
                  <div className="mt-5 space-y-4">
                    {post.comments.map(comment => (
                      <div key={comment.id} className="flex gap-3 group">
                        <img src={comment.avatar} alt="Commenter" className="w-8 h-8 rounded-full object-cover mt-1 transition-transform group-hover:scale-110 shadow-sm" />
                        <div className="flex-1 bg-[var(--bg-primary)]/30 p-3 rounded-[16px] rounded-tl-sm border border-[var(--border)]/30">
                          <h4 className="font-bold text-sm mb-0.5 hover:underline cursor-pointer">{comment.user}</h4>
                          <p className="text-[14px] leading-snug">{comment.text}</p>
                        </div>
                      </div>
                    ))}
                    
                    {/* Comment Input */}
                    <div className="flex items-center gap-3 mt-4">
                       <img src="https://i.pravatar.cc/150?img=11" alt="You" className="w-8 h-8 rounded-full object-cover shadow-sm" />
                       <div className="flex-1 relative group">
                          <input 
                            type="text" 
                            placeholder="Write a comment..." 
                            className="w-full h-[40px] px-4 rounded-full bg-[var(--input-bg)] border border-[var(--border)] text-sm focus:outline-none focus:border-[var(--accent)] focus:bg-[var(--bg-card)] transition-all pr-10 shadow-inner"
                            style={{ color: 'var(--text-primary)' }}
                          />
                          <button className="absolute right-2 top-1/2 -translate-y-1/2 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-transform hover:scale-110">
                            <CheckCircle className="w-[18px] h-[18px]"/>
                          </button>
                       </div>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
            </AnimatePresence>
          </div>
        </div>

        {/* RIGHT COLUMN: SIDEBAR (DESKTOP ONLY) */}
        <div className="hidden lg:flex flex-col w-[320px] shrink-0 gap-8">
          
          {/* Users Nearby */}
          <div className="bg-transparent">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-lg">Users Nearby</h3>
              <div className="flex items-center gap-1.5 text-xs font-bold bg-[var(--bg-card)] border border-[var(--border)] px-2 py-1 rounded-full">
                <div className="w-3 h-3 bg-[var(--button-bg)] rounded-sm flex items-center justify-center">
                  <div className="w-1 h-1 bg-black rounded-sm"></div>
                </div>
                <span>7</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              {[
                { name: 'Matt', img: 'https://i.pravatar.cc/150?img=12' },
                { name: 'Emma', img: 'https://i.pravatar.cc/150?img=5' },
                { name: 'David', img: 'https://i.pravatar.cc/150?img=14' },
                { name: 'Sofia', img: 'https://i.pravatar.cc/150?img=9' }
              ].map(u => (
                <div key={u.name} className="flex flex-col items-center gap-2">
                  <img src={u.img} alt={u.name} className="w-[52px] h-[52px] rounded-full object-cover border border-[var(--border)]"/>
                  <span className="text-xs font-semibold">{u.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="h-px bg-[var(--border)] w-full opacity-50"></div>

          {/* Upcoming Events */}
          <div>
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">Upcoming Events</h3>
            <div className="space-y-4">
              {EVENTS_DATA.slice(0, 2).map((event) => (
                <motion.div key={event.id} whileHover={{ y: -4 }} className="group relative rounded-[24px] overflow-hidden h-[200px] border border-[var(--border)] cursor-pointer shadow-lg">
                  <img src={event.image} alt={event.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-5 flex flex-col justify-end transition-opacity duration-300">
                    <h4 className="font-bold text-white text-lg mb-1 relative z-10">{event.title}</h4>
                    <div className="flex items-center justify-between text-white/80 text-xs mb-4 relative z-10">
                      <span className="flex items-center gap-1.5"><Calendar size={12}/> {event.date}</span>
                      <span>{event.time.split(' - ')[0]}</span>
                    </div>
                    <div className="flex items-center justify-between relative z-10">
                      <button className="h-9 px-6 rounded-full font-bold text-black text-sm transition-transform hover:scale-105 active:scale-95" style={{ background: 'var(--accent)' }}>
                        Join Now
                      </button>
                      <div className="flex -space-x-3">
                         <img src="https://i.pravatar.cc/150?img=11" className="w-8 h-8 rounded-full border-2 border-[var(--border)] relative z-30 transition-transform hover:-translate-y-1 hover:z-40" alt="attendee" />
                         <img src="https://i.pravatar.cc/150?img=3" className="w-8 h-8 rounded-full border-2 border-[var(--border)] relative z-20 transition-transform hover:-translate-y-1 hover:z-40" alt="attendee" />
                         <div className="w-8 h-8 rounded-full border-2 border-[var(--border)] relative z-10 bg-gray-200 text-black flex items-center justify-center text-[10px] font-bold shadow-sm transition-transform hover:-translate-y-1 hover:z-40">+{event.rsvaCount}</div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Trending Topics */}
          <div>
            <h3 className="font-bold text-lg mb-4">Trending Topics</h3>
            <ul className="space-y-4 text-[15px] text-[var(--text-secondary)]">
              {['Board Games', 'Photography', 'Music Festivals', 'Writing', 'Fitness'].map((topic) => (
                <motion.li key={topic} whileHover={{ x: 4 }} className="flex items-center gap-3 before:content-[''] before:w-1.5 before:h-1.5 before:rounded-full before:bg-[var(--border-strong)] hover:text-[var(--text-primary)] cursor-pointer transition-colors group">
                  <span className="group-hover:text-[var(--accent)] transition-colors">{topic}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          <div className="h-px bg-[var(--border)] w-full opacity-50"></div>

          {/* Suggested Clubs */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-lg">Suggested Clubs</h3>
              <button className="text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">View All</button>
            </div>
            <div className="space-y-3">
              {CLUBS_DATA.slice(0, 3).map(club => (
                <div key={club.id} className="flex items-center gap-4 p-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)]/30 hover:bg-[var(--bg-card)] hover:border-[var(--border-strong)] cursor-pointer transition-all group">
                  <img src={club.image} alt={club.name} className="w-12 h-12 rounded-xl object-cover shadow-sm group-hover:scale-105 transition-transform" />
                  <div className="flex-1">
                    <h4 className="font-bold text-[14px] text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">{club.name}</h4>
                    <p className="text-[12px] text-[var(--text-secondary)] mt-0.5">{club.members} Members â€¢ {club.category}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[var(--text-secondary)] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </div>
              ))}
            </div>
          </div>
          
        </div>
      </div>

      <AnimatePresence>
        {activeStoryIdx !== null && (
          <StoryViewer 
            stories={HERO_STORIES} 
            startIndex={activeStoryIdx} 
            onClose={() => setActiveStoryIdx(null)} 
          />
        )}
      </AnimatePresence>

    </div>
  );
}