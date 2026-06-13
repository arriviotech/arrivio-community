import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Bell, Calendar, Home as HomeIcon, Clock, ArrowRight, Activity } from 'lucide-react';
import ActionButton from '../ui/ActionButton';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [, setShowBookingModal] = useState(false);
  
  const announcements = [
    { title: 'Water pressure testing on floor 4', time: 'Today, 2:00 PM', type: 'maintenance' },
    { title: 'New espresso machine in the lobby lounge', time: 'Yesterday', type: 'community' }
  ];

  const upcomingEvents = [
    { title: 'Founders Breakfast', date: 'Thurs, Oct 12', time: '9:00 AM', location: 'Main Atrium', attendees: 24 },
    { title: 'Design Critique Session', date: 'Fri, Oct 13', time: '4:00 PM', location: 'Workshop Room A', attendees: 8 }
  ];

  const nextBooking = {
    room: 'Focus Room 3',
    date: 'Today',
    time: '1:00 PM - 3:00 PM',
  };

  const recentActivity = [
    { avatar: 'https://i.pravatar.cc/150?img=33', user: 'Elena Rey', action: 'joined the group', target: 'Running Club • 2h ago' },
    { avatar: 'https://i.pravatar.cc/150?img=12', user: 'Marcus Thorne', action: 'posted in', target: 'General • 4h ago' },
    { avatar: 'https://i.pravatar.cc/150?img=5', user: 'Sarah Chen', action: 'booked', target: 'Workshop Room B • 5h ago' }
  ];

  return (
    <div className="pt-32 pb-20 px-6 md:px-12 lg:px-20 min-h-screen" style={{ background: 'var(--bg-primary)' }}>
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight" style={{ color: 'var(--text-primary)' }}>
              Good morning, {user?.name || 'Alex'} <span className="inline-block hover:rotate-12 transition-transform cursor-default">👋</span>
            </h1>
            <p className="mt-3 text-lg font-medium" style={{ color: 'var(--text-muted)' }}>Here's what's happening around you today.</p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={setShowBookingModal}
              className="px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-md transition-all hover:scale-105" 
              style={{ background: 'var(--bg-card)', border: '1.5px solid var(--border)', color: 'var(--text-primary)' }}>
              Book Workspace
            </button>
            <ActionButton onClick={() => navigate('/planevent')}>
              Create Event
            </ActionButton>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content Column (2/3 width) */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Announcements */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
              className="p-8 rounded-[32px] border" style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)' }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-2xl flex items-center justify-center bg-[#FF4500]/10 text-[#FF4500]">
                  <Bell size={20} />
                </div>
                <h3 className="text-xl font-bold font-sans" style={{ color: 'var(--text-primary)' }}>Building Announcements</h3>
              </div>
              <div className="space-y-4">
                {announcements.map((ann, i) => (
                  <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-2xl transition-colors hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer" style={{ border: '1px solid var(--border)' }}>
                    <div>
                      <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{ann.title}</p>
                      <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{ann.time}</p>
                    </div>
                    <ArrowRight size={16} style={{ color: 'var(--text-muted)' }} className="hidden sm:block opacity-50" />
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Upcoming Events */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
              className="p-8 rounded-[32px] border" style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)' }}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl flex items-center justify-center bg-blue-500/10 text-blue-500">
                    <Calendar size={20} />
                  </div>
                  <h3 className="text-xl font-bold font-sans" style={{ color: 'var(--text-primary)' }}>Your Week Ahead</h3>
                </div>
                <button className="text-xs font-bold uppercase tracking-widest hover:underline" style={{ color: 'var(--text-muted)' }}>View all</button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {upcomingEvents.map((ev, i) => (
                  <div key={i} className="p-5 rounded-2xl relative group overflow-hidden" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
                    <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: 'var(--accent)' }}>{ev.date} • {ev.time}</p>
                    <h4 className="text-lg font-bold mb-1" style={{ color: 'var(--text-primary)' }}>{ev.title}</h4>
                    <p className="text-sm mb-4" style={{ color: 'var(--text-muted)' }}>{ev.location}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex -space-x-2">
                        {[1,2,3].map(n => <img key={n} src={`https://i.pravatar.cc/150?img=${n+10+i}`} alt="attendee" className="w-6 h-6 rounded-full border-2 border-white dark:border-black" />)}
                        <div className="w-6 h-6 rounded-full border-2 border-white dark:border-black flex items-center justify-center text-[8px] font-bold bg-gray-200 dark:bg-gray-800 text-gray-600 dark:text-gray-300">+{ev.attendees}</div>
                      </div>
                      <button className="w-8 h-8 rounded-full flex items-center justify-center transition-colors group-hover:bg-black group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-black" style={{ background: 'var(--border)', color: 'var(--text-primary)' }}>
                        <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>

          {/* Sidebar Column (1/3 width) */}
          <div className="space-y-8">
            
            {/* Next Booking */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
              className="p-6 rounded-[32px] relative overflow-hidden text-white" style={{ background: 'var(--accent)' }}
            >
              <div className="absolute right-0 top-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/3 blur-2xl" />
              <div className="flex items-center gap-3 mb-6 relative z-10">
                <HomeIcon size={18} />
                <h3 className="text-sm font-bold uppercase tracking-widest">Next Booking</h3>
              </div>
              <div className="relative z-10">
                <p className="text-2xl font-black mb-1">{nextBooking.room}</p>
                <div className="flex items-center gap-2 mt-2 opacity-90 text-sm font-medium">
                  <Clock size={14} />
                  <p>{nextBooking.date}, {nextBooking.time}</p>
                </div>
              </div>
              <ActionButton 
                className="w-full" 
                style={{ marginTop: '2rem', background: 'rgba(255, 255, 255, 0.2)', color: 'white' }}
              >
                Manage Booking
              </ActionButton>
            </motion.div>

            {/* Recent Activity */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.4 }}
              className="p-6 rounded-[32px] border" style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)' }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center bg-green-500/10 text-green-500">
                  <Activity size={16} />
                </div>
                <h3 className="text-lg font-bold font-sans" style={{ color: 'var(--text-primary)' }}>Neighbour Activity</h3>
              </div>
              <div className="space-y-5">
                {recentActivity.map((act, i) => (
                  <div key={i} className="flex gap-3 items-start">
                    <img src={act.avatar} alt={act.user} className="w-8 h-8 rounded-full" />
                    <div className="text-sm">
                      <p style={{ color: 'var(--text-primary)' }}>
                        <span className="font-semibold">{act.user}</span> <span style={{ color: 'var(--text-muted)' }}>{act.action}</span>
                      </p>
                      <p className="text-xs font-semibold mt-0.5" style={{ color: 'var(--accent)' }}>{act.target}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button 
                onClick={() => navigate('/daily')}
                className="w-full mt-6 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-colors hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer" 
                style={{ color: 'var(--text-primary)', border: '1px solid var(--border)' }}>
                View Feed
              </button>
            </motion.div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
