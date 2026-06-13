import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, Building2, Ticket, FileText, 
  Settings, LogOut, Search, Plus, 
  MoreVertical, Edit2, Trash2, CheckCircle, XCircle 
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import arrivioLogo from '../../assets/white logo.png';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('users');
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  // Redirect if not admin
  React.useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
    }
  }, [user, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <Settings size={18} /> },
    { id: 'users', label: 'Manage Users', icon: <Users size={18} /> },
    { id: 'clubs', label: 'Manage Clubs', icon: <Building2 size={18} /> },
    { id: 'events', label: 'Manage Events', icon: <Ticket size={18} /> },
    { id: 'posts', label: 'Manage Posts', icon: <FileText size={18} /> },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'overview': return <OverviewTab />;
      case 'users': return <UsersTab />;
      case 'clubs': return <ClubsTab />;
      default: return <div className="p-8 text-center text-gray-500">Feature in development</div>;
    }
  };

  if (!user || user.role !== 'admin') return null;

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
      {/* Sidebar */}
      <aside className="w-64 border-r flex flex-col transition-colors duration-300" style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)' }}>
        <div className="p-6 border-b" style={{ borderColor: 'var(--border)' }}>
          <div className="flex items-center gap-3">
            <img src={arrivioLogo} alt="Arrivio" className="w-8 h-8 rounded-lg" />
            <div>
              <h2 className="font-black tracking-tight text-lg leading-none">ARRIVIO</h2>
              <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: 'var(--accent)' }}>Admin Panel</span>
            </div>
          </div>
        </div>
        
        <nav className="flex-1 py-6 px-4 space-y-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all"
              style={{
                background: activeTab === tab.id ? 'var(--bg-card)' : 'transparent',
                color: activeTab === tab.id ? 'var(--text-primary)' : 'var(--text-muted)',
                border: activeTab === tab.id ? '1px solid var(--border)' : '1px solid transparent',
              }}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t" style={{ borderColor: 'var(--border)' }}>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all hover:bg-red-500/10 text-red-500"
          >
            <LogOut size={18} />
            Exit Admin
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-h-screen overflow-hidden">
        {/* Topbar */}
        <header className="h-20 border-b flex items-center justify-between px-8" style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)' }}>
          <h1 className="text-xl font-bold capitalize">{activeTab.replace('-', ' ')}</h1>
          
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 opacity-50" />
              <input 
                type="text" 
                placeholder="Search..." 
                className="pl-10 pr-4 py-2 rounded-full text-sm outline-none transition-colors"
                style={{ background: 'var(--bg-primary)', border: '1px solid var(--border)', color: 'var(--text-primary)' }}
                onFocus={e => e.currentTarget.style.borderColor = 'var(--text-primary)'}
                onBlur={e => e.currentTarget.style.borderColor = 'var(--border)'}
              />
            </div>
            <div className="w-10 h-10 rounded-full border flex items-center justify-center overflow-hidden" style={{ borderColor: 'var(--border)' }}>
               <img src={user.avatar} alt="Admin" className="w-full h-full object-cover" />
            </div>
          </div>
        </header>

        {/* Dynamic Content */}
        <div className="flex-1 overflow-auto p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

// Sub-components for Tabs

const StatCard = ({ title, value, change }) => (
  <div className="p-6 rounded-[24px] border" style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)' }}>
    <p className="text-sm font-medium mb-2" style={{ color: 'var(--text-muted)' }}>{title}</p>
    <div className="flex items-end gap-3">
      <h3 className="text-4xl font-black">{value}</h3>
      <span className={`text-sm font-bold pb-1 ${change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
        {change}
      </span>
    </div>
  </div>
);

const OverviewTab = () => (
  <div className="space-y-8">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard title="Total Users" value="2,405" change="+12%" />
      <StatCard title="Active Clubs" value="142" change="+5%" />
      <StatCard title="Events this Month" value="89" change="+24%" />
      <StatCard title="Daily Posts" value="12.4k" change="-2%" />
    </div>

    <div className="p-8 rounded-[32px] border" style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)' }}>
      <h3 className="text-xl font-bold mb-6">Recent Activity</h3>
      <div className="space-y-4">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className="flex items-center justify-between p-4 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }}>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: 'var(--bg-primary)' }}>
                 <Users size={16} style={{ color: 'var(--accent)' }}/>
              </div>
              <div>
                <p className="font-semibold text-sm">New user registration</p>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Alex joined the platform</p>
              </div>
            </div>
            <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>{i * 15}m ago</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const UsersTab = () => {
  const users = [
    { id: 1, name: 'Sarah Jenkins', email: 'sarah.j@example.com', role: 'Member', status: 'Active' },
    { id: 2, name: 'Michael Chen', email: 'm.chen@example.com', role: 'Club Admin', status: 'Active' },
    { id: 3, name: 'Emma Watson', email: 'emma.w@example.com', role: 'Member', status: 'Suspended' },
    { id: 4, name: 'David Smith', email: 'david.s@example.com', role: 'Moderator', status: 'Active' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold">All Users</h2>
        <button className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold" style={{ background: 'var(--text-primary)', color: 'var(--bg-primary)' }}>
          <Plus size={16} /> Add User
        </button>
      </div>

      <div className="rounded-[24px] border overflow-hidden" style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)' }}>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b" style={{ borderColor: 'var(--border)', background: 'var(--bg-card)' }}>
              <th className="p-4 text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>Name</th>
              <th className="p-4 text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>Email</th>
              <th className="p-4 text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>Role</th>
              <th className="p-4 text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>Status</th>
              <th className="p-4 text-xs font-bold uppercase tracking-wider text-right" style={{ color: 'var(--text-muted)' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id} className="border-b last:border-0 transition-colors" style={{ borderColor: 'var(--border)' }}>
                <td className="p-4 font-semibold text-sm">{user.name}</td>
                <td className="p-4 text-sm" style={{ color: 'var(--text-muted)' }}>{user.email}</td>
                <td className="p-4">
                  <span className="px-2 py-1 rounded-md text-xs font-semibold border" style={{ borderColor: 'var(--border)', background: 'var(--bg-card)' }}>{user.role}</span>
                </td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1 inline-flex ${user.status === 'Active' ? 'text-green-500 bg-green-500/10' : 'text-red-500 bg-red-500/10'}`}>
                    {user.status === 'Active' ? <CheckCircle size={12} /> : <XCircle size={12} />} {user.status}
                  </span>
                </td>
                <td className="p-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button className="p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 text-blue-500"><Edit2 size={16} /></button>
                    <button className="p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 text-red-500"><Trash2 size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const ClubsTab = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold">All Clubs</h2>
        <button className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold" style={{ background: 'var(--text-primary)', color: 'var(--bg-primary)' }}>
          <Plus size={16} /> Create Club
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map(i => (
          <div key={i} className="p-6 rounded-[24px] border flex flex-col" style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)' }}>
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 rounded-xl bg-gray-200 dark:bg-gray-800" />
              <button className="text-gray-400 hover:text-white"><MoreVertical size={18} /></button>
            </div>
            <h3 className="font-bold text-lg mb-1">Tech Innovators {i}</h3>
            <p className="text-sm mb-4 line-clamp-2" style={{ color: 'var(--text-muted)' }}>A community of developers, designers, and creators building the future together.</p>
            <div className="mt-auto pt-4 border-t flex justify-between items-center" style={{ borderColor: 'var(--border)' }}>
               <span className="text-xs font-semibold px-2 py-1 rounded-md" style={{ background: 'var(--bg-card)' }}>{i * 120} Members</span>
               <span className="text-xs text-green-500 font-bold">Active</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
