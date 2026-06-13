import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ArrowLeft, Upload, Loader2, Calendar, MapPin, Tag, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ActionButton from '../components/ui/ActionButton';

const CATEGORIES = ['Workshop', 'Networking', 'Conference', 'Wellness', 'Startup', 'Media'];

const PlanEvent = () => {
  const navigate = useNavigate();
  const { user, openLoginModal } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    category: 'Workshop',
    date: '',        // e.g. "2024-11-20"
    time: '',        // e.g. "6:00 PM - 9:00 PM"
    location: '',
    price: '',
    description: '',
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!user) {
      openLoginModal('Please sign in to propose an event. Only Arrivio members can perform this action.');
      return;
    }

    setIsSubmitting(true);
    
    // Parse the HTML date input into day and month for the UI
    let day = '??';
    let month = '???';
    if (formData.date) {
      const d = new Date(formData.date);
      if (!isNaN(d.valueOf())) {
        day = d.getDate().toString().padStart(2, '0');
        month = d.toLocaleString('en-US', { month: 'short' });
      }
    }

    const newEvent = {
      id: Date.now(), // Random ID
      title: formData.title,
      day,
      month,
      time: formData.time,
      location: formData.location,
      category: formData.category,
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=800', // Default placeholder 
      rsvaCount: 0,
      price: formData.price || 'Free',
      longDescription: formData.description,
      isPending: true, // Special flag to mark as under approval
    };

    setTimeout(() => {
      setIsSubmitting(false);
      navigate('/events', { state: { newPendingEvent: newEvent } });
    }, 1500); // Simulate network delay
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 md:px-12 lg:px-20 relative overflow-hidden" style={{ background: 'var(--bg-primary)' }}>
      <div className="absolute top-0 right-0 w-[800px] h-[800px] rounded-full blur-[120px] opacity-10 pointer-events-none" style={{ background: 'var(--accent)' }} />
      
      <div className="max-w-4xl mx-auto relative z-10">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm font-bold mb-10 transition-colors" style={{ color: 'var(--text-muted)' }} onMouseEnter={e => e.currentTarget.style.color = 'var(--text-primary)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}>
          <ArrowLeft size={16} /> Back to Events
        </button>

        <div className="mb-12">
          <span className="inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] mb-4" style={{ background: 'var(--input-bg)', border: '1px solid var(--border-strong)', color: 'var(--accent)' }}>Host with us</span>
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter leading-tight mb-4" style={{ color: 'var(--text-primary)' }}>Plan a new <span style={{ color: 'var(--accent)' }}>Event</span>.</h1>
          <p className="text-lg font-light max-w-xl" style={{ color: 'var(--text-muted)' }}>Propose a gathering, workshop, or talk. All submissions are reviewed by our community admins to ensure high quality and safety.</p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 md:p-12 rounded-[40px] shadow-2xl space-y-8" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
          
          <div className="space-y-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--text-secondary)' }}>Event Name</label>
              <input required name="title" value={formData.title} onChange={handleChange} type="text" placeholder="e.g. Next-Gen Design Workshop" className="w-full px-5 py-4 rounded-2xl font-medium outline-none transition-colors" style={{ background: 'var(--bg-surface)', border: '1px solid var(--input-border)', color: 'var(--text-primary)' }} onFocus={e => e.currentTarget.style.borderColor = 'var(--text-primary)'} onBlur={e => e.currentTarget.style.borderColor = 'var(--input-border)'} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--text-secondary)' }}>Category</label>
                <div className="relative">
                  <select required name="category" value={formData.category} onChange={handleChange} className="w-full pl-12 pr-5 py-4 rounded-2xl font-medium outline-none transition-colors appearance-none cursor-pointer" style={{ background: 'var(--bg-surface)', border: '1px solid var(--input-border)', color: 'var(--text-primary)' }} onFocus={e => e.currentTarget.style.borderColor = 'var(--text-primary)'} onBlur={e => e.currentTarget.style.borderColor = 'var(--input-border)'}>
                    {CATEGORIES.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                  <Tag size={18} className="absolute left-5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--text-subtle)' }} />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--text-secondary)' }}>Event Date</label>
                <div className="relative">
                  <input required name="date" value={formData.date} onChange={handleChange} type="date" className="w-full pl-12 pr-5 py-4 rounded-2xl font-medium outline-none transition-colors select-none cursor-text" style={{ background: 'var(--bg-surface)', border: '1px solid var(--input-border)', color: 'var(--text-primary)', colorScheme: 'dark' }} onFocus={e => e.currentTarget.style.borderColor = 'var(--text-primary)'} onBlur={e => e.currentTarget.style.borderColor = 'var(--input-border)'} />
                  <Calendar size={18} className="absolute left-5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--text-subtle)' }} />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--text-secondary)' }}>Time Window</label>
                <div className="relative">
                  <input required name="time" value={formData.time} onChange={handleChange} type="text" placeholder="e.g. 6:00 PM - 9:00 PM" className="w-full pl-12 pr-5 py-4 rounded-2xl font-medium outline-none transition-colors" style={{ background: 'var(--bg-surface)', border: '1px solid var(--input-border)', color: 'var(--text-primary)' }} onFocus={e => e.currentTarget.style.borderColor = 'var(--text-primary)'} onBlur={e => e.currentTarget.style.borderColor = 'var(--input-border)'} />
                  <Clock size={18} className="absolute left-5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--text-subtle)' }} />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--text-secondary)' }}>Ticket Price</label>
                <input name="price" value={formData.price} onChange={handleChange} type="text" placeholder="e.g. Free, $15, $49" className="w-full px-5 py-4 rounded-2xl font-medium outline-none transition-colors" style={{ background: 'var(--bg-surface)', border: '1px solid var(--input-border)', color: 'var(--text-primary)' }} onFocus={e => e.currentTarget.style.borderColor = 'var(--text-primary)'} onBlur={e => e.currentTarget.style.borderColor = 'var(--input-border)'} />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--text-secondary)' }}>Location</label>
              <div className="relative">
                <input required name="location" value={formData.location} onChange={handleChange} type="text" placeholder="e.g. The Rooftop Lounge, Downtown" className="w-full pl-12 pr-5 py-4 rounded-2xl font-medium outline-none transition-colors" style={{ background: 'var(--bg-surface)', border: '1px solid var(--input-border)', color: 'var(--text-primary)' }} onFocus={e => e.currentTarget.style.borderColor = 'var(--text-primary)'} onBlur={e => e.currentTarget.style.borderColor = 'var(--input-border)'} />
                <MapPin size={18} className="absolute left-5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--text-subtle)' }} />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--text-secondary)' }}>Cover Image</label>
              <div className="w-full h-32 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center gap-2 cursor-pointer transition-colors" style={{ borderColor: 'var(--input-border)', background: 'var(--bg-surface)' }} onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--accent)'} onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--input-border)'}>
                <Upload size={24} style={{ color: 'var(--text-subtle)' }} />
                <span className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>Click to upload cover photo</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--text-secondary)' }}>Detailed Description</label>
              <textarea required name="description" value={formData.description} onChange={handleChange} placeholder="Describe what attendees can expect..." rows={5} className="w-full px-5 py-4 rounded-2xl font-medium outline-none transition-colors resize-y" style={{ background: 'var(--bg-surface)', border: '1px solid var(--input-border)', color: 'var(--text-primary)' }} onFocus={e => e.currentTarget.style.borderColor = 'var(--text-primary)'} onBlur={e => e.currentTarget.style.borderColor = 'var(--input-border)'} />
            </div>

          </div>

          <div className="pt-8" style={{ borderTop: '1px solid var(--border-strong)' }}>
            <ActionButton 
              type="submit" 
              disabled={isSubmitting} 
              className="w-full"
            >
              {isSubmitting ? <><Loader2 size={24} className="animate-spin mr-2" /> Submitting...</> : 'Submit Event for Approval'}
            </ActionButton>
            <p className="text-center text-xs mt-4" style={{ color: 'var(--text-subtle)' }}>Most events are reviewed by our moderation team within 12 hours.</p>
          </div>

        </form>
      </div>
    </div>
  );
};

export default PlanEvent;
