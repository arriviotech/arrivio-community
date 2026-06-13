import React from 'react';
import { Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { SEED_POSTS } from '../../data/posts';
import ActionButton from '../ui/ActionButton';
import { CategoryList } from '../ui/CategoryList';

const DailySection = () => {
  const { user, openLoginModal } = useAuth();
  const navigate = useNavigate();

  const handleReadMore = () => {
    if (user) {
      navigate('/daily');
      return;
    }
    openLoginModal('Please sign in to read member stories. Only Arrivio members can perform this action.');
  };

  const posts = SEED_POSTS;
  return (
    <section id="daily" className="py-32 px-6 md:px-12 lg:px-20 rounded-t-[60px] relative z-30 overflow-hidden" style={{ background: 'var(--bg-primary)', borderTop: '1px solid var(--border)' }}>
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, var(--text-primary) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
      <div className="max-w-7xl mx-auto relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="lg:sticky lg:top-24">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-5 h-5 rounded-full flex items-center justify-center font-bold" style={{ background: 'var(--accent)', color: 'var(--accent-text)' }}><Plus size={11} strokeWidth={3} /></div>
              <span className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>ARRIVIO Daily</span>
            </div>
            <h2 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.88] mb-10" style={{ color: 'var(--text-primary)' }}>
              Community<br /><span style={{ color: 'var(--accent)' }}>Stories.</span>
            </h2>
            <p className="text-xl font-light max-w-md leading-relaxed mb-10" style={{ color: 'var(--text-muted)' }}>Real posts from real members. Stay up to date with inspiring stories, club updates, and community highlights.</p>
            <ActionButton onClick={() => navigate('/daily')}>
              Open Daily Feed
            </ActionButton>
          </div>
          <div className="flex flex-col justify-center h-full">
            <CategoryList
              categories={posts.map((p, i) => ({
                id: i,
                title: p.user,
                subtitle: p.text,
                avatar: p.avatar,
                onClick: handleReadMore
              }))}
            />
            <div className="text-center pt-8"><p className="text-xs font-medium" style={{ color: 'var(--text-subtle)' }}>↓ 240+ more posts today</p></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DailySection;
