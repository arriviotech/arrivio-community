import React from 'react';
import { motion } from 'framer-motion';
import { User, CreditCard, Ticket, Shield, Bell, LogOut, Plus, Upload, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { notify } from '../utils/toast';

const Card = ({ children, className = '' }) => (
  <div className={`rounded-[32px] p-6 md:p-8 transition-all duration-300 ${className}`}
    style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
    {children}
  </div>
);

const Account = () => {
  const navigate = useNavigate();
  const [editProfileOpen, setEditProfileOpen] = React.useState(false);
  const [addMethodOpen, setAddMethodOpen] = React.useState(false);
  const [changePasswordOpen, setChangePasswordOpen] = React.useState(false);
  const [alertsOpen, setAlertsOpen] = React.useState(false);
  const { user, updateUser, logout } = useAuth();
  const fileInputRef = React.useRef(null);

  // Profile state - initialized from current user
  const [profileData, setProfileData] = React.useState({
    fullName: user?.name || 'Alex Arrivio',
    email: user?.email || 'alex.daily@arrivio.com',
    avatar: user?.avatar || 'https://i.pravatar.cc/150?img=11'
  });
  const [profileForm, setProfileForm] = React.useState(profileData);

  // Payment state
  const [paymentData, setPaymentData] = React.useState({
    cardNumber: '4242',
    cardHolder: 'Alex Arrivio'
  });
  const [paymentForm, setPaymentForm] = React.useState({ cardNumber: '', cardHolder: '', expiry: '', cvv: '' });

  // Password state
  const [passwordForm, setPasswordForm] = React.useState({ current: '', new: '', confirm: '' });

  // Alerts state
  const [alertsData, setAlertsData] = React.useState({
    email: true,
    sms: true,
    push: true,
    digest: false
  });
  const [alertsForm, setAlertsForm] = React.useState(alertsData);

  const handleSaveProfile = () => {
    setProfileData(profileForm);
    // Update global user context so changes reflect everywhere
    updateUser({
      name: profileForm.fullName,
      email: profileForm.email,
      avatar: profileForm.avatar
    });
    setEditProfileOpen(false);
  };

  const handleAvatarUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfileForm({...profileForm, avatar: e.target?.result});
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLogoutAllDevices = () => {
    if (window.confirm('Are you sure you want to log out from all devices? You will need to sign in again.')) {
      logout();
      navigate('/');
    }
  };

  const handleSavePayment = () => {
    if (paymentForm.cardNumber && paymentForm.cardHolder) {
      setPaymentData({ cardNumber: paymentForm.cardNumber.slice(-4), cardHolder: paymentForm.cardHolder });
      setPaymentForm({ cardNumber: '', cardHolder: '', expiry: '', cvv: '' });
      setAddMethodOpen(false);
    }
  };

  const handleSavePassword = () => {
    if (passwordForm.new !== passwordForm.confirm) {
      notify.error('Passwords do not match.');
      return;
    }
    if (passwordForm.new.length < 6) {
      notify.error('Password must be at least 6 characters.');
      return;
    }
    setPasswordForm({ current: '', new: '', confirm: '' });
    setChangePasswordOpen(false);
    notify.success('Password updated.');
  };

  const handleSaveAlerts = () => {
    setAlertsData(alertsForm);
    setAlertsOpen(false);
  };

  // Sync profile data when user context changes
  React.useEffect(() => {
    if (user) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- sync auth context into editable form state
      setProfileData({
        fullName: user.name || 'Alex Arrivio',
        email: user.email || 'alex.daily@arrivio.com',
        avatar: user.avatar || 'https://i.pravatar.cc/150?img=11'
      });
    }
  }, [user]);
  const containerVariants = { hidden:{ opacity:0 }, visible:{ opacity:1, transition:{ staggerChildren:0.1 } } };
  const itemVariants = { hidden:{ y:20, opacity:0 }, visible:{ y:0, opacity:1 } };

  return (
    <motion.div initial="hidden" animate="visible" variants={containerVariants}
      className="min-h-screen pt-32 pb-20 px-6 md:px-12 lg:px-20" style={{ background: 'var(--bg-primary)' }}>
      <div className="max-w-5xl mx-auto">
        <header className="mb-10 md:mb-16">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4" style={{ color: 'var(--text-primary)' }}>
            My <span style={{ color: 'var(--accent)' }}>Account</span>
          </h1>
          <p className="text-base md:text-xl font-light" style={{ color: 'var(--text-muted)' }}>Manage your presence in the Arrivio ecosystem</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Profile */}
          <motion.div variants={itemVariants} whileHover={{ y:-4, scale:1.01 }} className="rounded-[32px] p-6 md:p-8 cursor-default transition-all duration-300 flex flex-col" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--accent)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
          >
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6" style={{ background: 'var(--input-bg)', color: 'var(--accent)' }}><User size={24} /></div>
            <h2 className="text-xl md:text-2xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Profile</h2>
            <p className="text-xs md:text-sm mb-8" style={{ color: 'var(--text-muted)' }}>Personal information and preferences</p>
            <div className="space-y-4 md:space-y-6 flex-1">
              <div className="flex justify-center mb-4">
                <img src={profileData.avatar} alt="Profile" className="w-16 h-16 rounded-2xl object-cover border-2" style={{ borderColor: 'var(--accent)' }} />
              </div>
              {[['Full Name', profileData.fullName],['Email', profileData.email],['Member Since','October 2025']].map(([label,val]) => (
                <div key={label} className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-3 gap-1" style={{ borderBottom: '1px solid var(--border)' }}>
                  <span className="text-xs md:text-sm font-medium" style={{ color: 'var(--text-subtle)' }}>{label}</span>
                  <span className="font-bold break-all" style={{ color: 'var(--text-primary)' }}>{val}</span>
                </div>
              ))}
            </div>
            <button 
              onClick={() => setEditProfileOpen(true)}
              className="w-full py-3 rounded-xl font-bold transition-all duration-300 cursor-pointer mt-8" 
              style={{ border: '1px solid var(--border-strong)', color: 'var(--text-primary)', background: 'transparent' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--text-primary)'; e.currentTarget.style.color = 'var(--bg-primary)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-primary)'; }}
            >Edit Profile</button>
          </motion.div>

          {/* Payments */}
          <motion.div variants={itemVariants} whileHover={{ y:-4, scale:1.01 }} className="rounded-[32px] p-6 md:p-8 cursor-default transition-all duration-300 flex flex-col" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--accent)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
          >
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6" style={{ background: 'var(--input-bg)', color: 'var(--accent)' }}><CreditCard size={24} /></div>
            <h2 className="text-xl md:text-2xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Payments</h2>
            <p className="text-xs md:text-sm mb-8" style={{ color: 'var(--text-muted)' }}>Manage cards and transaction history</p>
            <div className="flex-1">
              <div className="rounded-xl p-5 mb-6" style={{ background: 'var(--bg-primary)', border: '1px solid var(--border)' }}>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-1 gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-subtle)' }}>Visa ending in {paymentData.cardNumber}</span>
                <span className="text-[10px]" style={{ color: 'var(--text-subtle)' }}>Expires 09/27</span>
              </div>
              <div className="text-lg md:text-2xl font-mono tracking-widest mt-2" style={{ color: 'var(--text-primary)' }}>â€¢â€¢â€¢â€¢ â€¢â€¢â€¢â€¢ â€¢â€¢â€¢â€¢ {paymentData.cardNumber}</div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm" style={{ color: 'var(--text-muted)' }}>Cardholder</span>
              <span className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>{paymentData.cardHolder}</span>
              </div>
            </div>
            <button 
              onClick={() => setAddMethodOpen(true)}
              className="w-full py-3 rounded-xl font-bold transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer mt-8" 
              style={{ border: '1px solid var(--border-strong)', color: 'var(--text-primary)', background: 'transparent' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--text-primary)'; e.currentTarget.style.color = 'var(--bg-primary)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-primary)'; }}
            ><Plus size={16} /> Add Method</button>
          </motion.div>

          {/* Support */}
          <motion.div variants={itemVariants} whileHover={{ y:-4, scale:1.01 }} className="rounded-[32px] p-6 md:p-8 cursor-default transition-all duration-300" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--accent)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
          >
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6" style={{ background: 'var(--input-bg)', color: 'var(--accent)' }}><Ticket size={24} /></div>
            <h2 className="text-xl md:text-2xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Support</h2>
            <p className="text-xs md:text-sm mb-8" style={{ color: 'var(--text-muted)' }}>Track help requests and raised tickets</p>
            <div className="rounded-xl p-6 text-center mb-8" style={{ background: 'var(--input-bg)', border: '1px dashed var(--border-strong)' }}><p className="text-sm italic" style={{ color: 'var(--text-subtle)' }}>No active tickets found.</p></div>
            <button className="w-full py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2" style={{ background: 'var(--accent)', color: 'var(--accent-text)' }}><Plus size={16} /> Raise a Ticket</button>
          </motion.div>

          {/* Security */}
          <motion.div variants={itemVariants} whileHover={{ y:-4, scale:1.01 }} className="rounded-[32px] p-6 md:p-8 cursor-default transition-all duration-300" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--accent)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
          >
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6" style={{ background: 'var(--input-bg)', color: 'var(--accent)' }}><Shield size={24} /></div>
            <h2 className="text-xl md:text-2xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Security</h2>
            <p className="text-xs md:text-sm mb-8" style={{ color: 'var(--text-muted)' }}>Account protection and access control</p>
            <button 
              onClick={() => setChangePasswordOpen(true)}
              className="w-full py-3 rounded-xl font-bold transition-all cursor-pointer" 
              style={{ border: '1px solid var(--border-strong)', color: 'var(--text-primary)', background: 'transparent' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--text-primary)'; e.currentTarget.style.color = 'var(--bg-primary)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-primary)'; }}
            >Change Password</button>
          </motion.div>

          {/* Notifications */}
          <motion.div variants={itemVariants} className="rounded-[32px] p-6 md:p-8 transition-all duration-300" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6" style={{ background: 'var(--input-bg)', color: 'var(--accent)' }}><Bell size={24} /></div>
            <h2 className="text-xl md:text-2xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Notifications</h2>
            <p className="text-xs md:text-sm mb-8" style={{ color: 'var(--text-muted)' }}>Communication and alert preferences</p>
            <button 
              onClick={() => setAlertsOpen(true)}
              className="w-full py-3 rounded-xl font-bold transition-all duration-300 cursor-pointer" 
              style={{ border: '1px solid var(--border-strong)', color: 'var(--text-primary)', background: 'transparent' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--text-primary)'; e.currentTarget.style.color = 'var(--bg-primary)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-primary)'; }}
            >Manage Alerts</button>
          </motion.div>

          {/* Session */}
          <motion.div variants={itemVariants} whileHover={{ y:-4, scale:1.01 }} className="rounded-[32px] p-6 md:p-8 cursor-default transition-all duration-300" style={{ background: 'rgba(239,68,68,0.05)', border: '1px solid rgba(239,68,68,0.2)' }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(239,68,68,0.5)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(239,68,68,0.2)'}
          >
            <div className="w-12 h-12 bg-red-500/10 rounded-2xl flex items-center justify-center text-red-500 mb-6"><LogOut size={24} /></div>
            <h2 className="text-xl md:text-2xl font-bold mb-2 text-red-500">Session</h2>
            <p className="text-xs md:text-sm text-red-400/60 mb-8">Global logout and active connections</p>
            <button 
              onClick={handleLogoutAllDevices}
              className="w-full py-3 border border-red-500/30 text-red-500 rounded-xl font-bold hover:bg-red-500 hover:text-white hover:scale-105 transition-all cursor-pointer">
              Log Out from All Devices
            </button>
          </motion.div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {editProfileOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }} 
            animate={{ scale: 1, opacity: 1 }} 
            className="rounded-[28px] p-8 max-w-md w-full max-h-[90vh] overflow-y-auto"
            style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
            <h3 className="text-2xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Edit Profile</h3>
            <p style={{ color: 'var(--text-muted)' }} className="mb-6 text-sm">Update your profile information</p>
            <div className="space-y-4 mb-6">
              <div className="flex justify-center">
                <div className="relative">
                  <img src={profileForm.avatar} alt="Profile" className="w-20 h-20 rounded-2xl object-cover border-2" style={{ borderColor: 'var(--accent)' }} />
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="absolute bottom-0 right-0 p-2 rounded-full transition-all"
                    style={{ background: 'var(--accent)', color: 'var(--accent-text)' }}>
                    <Upload size={14} />
                  </button>
                  <input 
                    ref={fileInputRef}
                    type="file" 
                    accept="image/*"
                    onChange={handleAvatarUpload}
                    className="hidden"
                  />
                </div>
              </div>
              <div>
                <label style={{ color: 'var(--text-subtle)' }} className="block text-xs font-bold uppercase tracking-wider mb-2">Full Name</label>
                <input 
                  type="text" 
                  value={profileForm.fullName}
                  onChange={(e) => setProfileForm({...profileForm, fullName: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl font-semibold"
                  style={{ background: 'var(--input-bg)', border: '1px solid var(--border)', color: 'var(--text-primary)' }} 
                />
              </div>
              <div>
                <label style={{ color: 'var(--text-subtle)' }} className="block text-xs font-bold uppercase tracking-wider mb-2">Email</label>
                <input 
                  type="email" 
                  value={profileForm.email}
                  onChange={(e) => setProfileForm({...profileForm, email: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl font-semibold"
                  style={{ background: 'var(--input-bg)', border: '1px solid var(--border)', color: 'var(--text-primary)' }} 
                />
              </div>
            </div>
            <div className="flex gap-3">
              <button 
                onClick={() => { setEditProfileOpen(false); setProfileForm(profileData); }} 
                className="flex-1 py-3 rounded-xl font-bold transition-all"
                style={{ border: '1px solid var(--border)', color: 'var(--text-primary)', background: 'transparent' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--input-bg)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}>
                Cancel
              </button>
              <button 
                onClick={handleSaveProfile} 
                className="flex-1 py-3 rounded-xl font-bold text-black transition-all hover:opacity-90"
                style={{ background: 'var(--accent)' }}>
                Save Changes
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Add Payment Method Modal */}
      {addMethodOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }} 
            animate={{ scale: 1, opacity: 1 }} 
            className="rounded-[28px] p-8 max-w-md w-full"
            style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
            <h3 className="text-2xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Add Payment Method</h3>
            <p style={{ color: 'var(--text-muted)' }} className="mb-6 text-sm">Add a new card to your account</p>
            <div className="space-y-4 mb-6">
              <div>
                <label style={{ color: 'var(--text-subtle)' }} className="block text-xs font-bold uppercase tracking-wider mb-2">Cardholder Name</label>
                <input 
                  type="text" 
                  value={paymentForm.cardHolder}
                  onChange={(e) => setPaymentForm({...paymentForm, cardHolder: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl font-semibold"
                  style={{ background: 'var(--input-bg)', border: '1px solid var(--border)', color: 'var(--text-primary)' }} 
                />
              </div>
              <div>
                <label style={{ color: 'var(--text-subtle)' }} className="block text-xs font-bold uppercase tracking-wider mb-2">Card Number</label>
                <input 
                  type="text" 
                  placeholder="0000 0000 0000 0000"
                  maxLength="19"
                  value={paymentForm.cardNumber}
                  onChange={(e) => setPaymentForm({...paymentForm, cardNumber: e.target.value.replace(/\s/g, '')})}
                  className="w-full px-4 py-3 rounded-xl font-semibold"
                  style={{ background: 'var(--input-bg)', border: '1px solid var(--border)', color: 'var(--text-primary)' }} 
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label style={{ color: 'var(--text-subtle)' }} className="block text-xs font-bold uppercase tracking-wider mb-2">MM/YY</label>
                  <input 
                    type="text" 
                    value={paymentForm.expiry}
                    onChange={(e) => setPaymentForm({...paymentForm, expiry: e.target.value})}
                    placeholder="MM/YY"
                    className="w-full px-4 py-3 rounded-xl font-semibold"
                    style={{ background: 'var(--input-bg)', border: '1px solid var(--border)', color: 'var(--text-primary)' }} 
                  />
                </div>
                <div>
                  <label style={{ color: 'var(--text-subtle)' }} className="block text-xs font-bold uppercase tracking-wider mb-2">CVV</label>
                  <input 
                    type="text" 
                    maxLength="3"
                    value={paymentForm.cvv}
                    onChange={(e) => setPaymentForm({...paymentForm, cvv: e.target.value})}
                    placeholder="000"
                    className="w-full px-4 py-3 rounded-xl font-semibold"
                    style={{ background: 'var(--input-bg)', border: '1px solid var(--border)', color: 'var(--text-primary)' }} 
                  />
                </div>
              </div>
            </div>
            <div className="flex gap-3">
              <button 
                onClick={() => { setAddMethodOpen(false); setPaymentForm({ cardNumber: '', cardHolder: '', expiry: '', cvv: '' }); }} 
                className="flex-1 py-3 rounded-xl font-bold transition-all"
                style={{ border: '1px solid var(--border)', color: 'var(--text-primary)', background: 'transparent' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--input-bg)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}>
                Cancel
              </button>
              <button 
                onClick={handleSavePayment} 
                className="flex-1 py-3 rounded-xl font-bold text-black transition-all hover:opacity-90"
                style={{ background: 'var(--accent)' }}>
                Add Card
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Change Password Modal */}
      {changePasswordOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }} 
            animate={{ scale: 1, opacity: 1 }} 
            className="rounded-[28px] p-8 max-w-md w-full"
            style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
            <h3 className="text-2xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Change Password</h3>
            <p style={{ color: 'var(--text-muted)' }} className="mb-6 text-sm">Update your password to keep your account secure</p>
            <div className="space-y-4 mb-6">
              <div>
                <label style={{ color: 'var(--text-subtle)' }} className="block text-xs font-bold uppercase tracking-wider mb-2">Current Password</label>
                <input 
                  type="password" 
                  value={passwordForm.current}
                  onChange={(e) => setPasswordForm({...passwordForm, current: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl font-semibold"
                  style={{ background: 'var(--input-bg)', border: '1px solid var(--border)', color: 'var(--text-primary)' }} 
                />
              </div>
              <div>
                <label style={{ color: 'var(--text-subtle)' }} className="block text-xs font-bold uppercase tracking-wider mb-2">New Password</label>
                <input 
                  type="password" 
                  value={passwordForm.new}
                  onChange={(e) => setPasswordForm({...passwordForm, new: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl font-semibold"
                  style={{ background: 'var(--input-bg)', border: '1px solid var(--border)', color: 'var(--text-primary)' }} 
                />
              </div>
              <div>
                <label style={{ color: 'var(--text-subtle)' }} className="block text-xs font-bold uppercase tracking-wider mb-2">Confirm Password</label>
                <input
                  type="password"
                  value={passwordForm.confirm}
                  onChange={(e) => setPasswordForm({...passwordForm, confirm: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl font-semibold"
                  style={{ background: 'var(--input-bg)', border: '1px solid var(--border)', color: 'var(--text-primary)' }}
                />
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => { setChangePasswordOpen(false); setPasswordForm({ current: '', new: '', confirm: '' }); }}
                className="flex-1 py-3 rounded-xl font-bold transition-all"
                style={{ border: '1px solid var(--border)', color: 'var(--text-primary)', background: 'transparent' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--input-bg)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}>
                Cancel
              </button>
              <button 
                onClick={handleSavePassword} 
                className="flex-1 py-3 rounded-xl font-bold text-black transition-all hover:opacity-90"
                style={{ background: 'var(--accent)' }}>
                Update
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Manage Alerts Modal */}
      {alertsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }} 
            animate={{ scale: 1, opacity: 1 }} 
            className="rounded-[28px] p-8 max-w-md w-full"
            style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
            <h3 className="text-2xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Notification Preferences</h3>
            <p style={{ color: 'var(--text-muted)' }} className="mb-6 text-sm">Manage your communication and alert preferences</p>
            <div className="space-y-3 mb-6">
              {['email', 'sms', 'push', 'digest'].map((key) => {
                const labels = { email: 'Email Notifications', sms: 'SMS Alerts', push: 'Push Notifications', digest: 'Weekly Digest' };
                return (
                  <label key={key} className="flex items-center gap-3 cursor-pointer p-3 rounded-lg transition-colors hover:opacity-80" style={{ background: 'var(--input-bg)' }}>
                    <input 
                      type="checkbox" 
                      checked={alertsForm[key]}
                      onChange={(e) => setAlertsForm({...alertsForm, [key]: e.target.checked})}
                      className="w-5 h-5 rounded cursor-pointer"
                      style={{ accentColor: 'var(--accent)' }}
                    />
                    <span style={{ color: 'var(--text-primary)' }} className="font-medium">{labels[key]}</span>
                  </label>
                );
              })}
            </div>
            <div className="flex gap-3">
              <button 
                onClick={() => { setAlertsOpen(false); setAlertsForm(alertsData); }} 
                className="flex-1 py-3 rounded-xl font-bold transition-all"
                style={{ border: '1px solid var(--border)', color: 'var(--text-primary)', background: 'transparent' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--input-bg)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}>
                Cancel
              </button>
              <button 
                onClick={handleSaveAlerts} 
                className="flex-1 py-3 rounded-xl font-bold text-black transition-all hover:opacity-90"
                style={{ background: 'var(--accent)' }}>
                Save Preferences
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
};
export default Account;
