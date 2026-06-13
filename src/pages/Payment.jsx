import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, CreditCard, ShieldCheck, CheckCircle2, Lock } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const Payment = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isDark } = useTheme();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [itemName, setItemName] = useState('Premium Club Membership');
  const [price, setPrice] = useState('$29/mo');
  const [isEvent, setIsEvent] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);

    const params = new URLSearchParams(location.search);
    const clubId = params.get('club');
    const eventId = params.get('event');

    if (clubId) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- derive payment target from URL query params
      setIsEvent(false);
      const db = {
        '1': { name: 'Pixel Perfect', price: '$29/mo' },
        '2': { name: 'The Code Lab', price: '$49/mo' },
        '3': { name: 'Zen Garden', price: '$19/mo' },
        '4': { name: 'Film Buffs', price: '$15/mo' },
        '5': { name: 'Sound Waves', price: '$25/mo' },
        '6': { name: 'Crypto Circle', price: '$59/mo' },
      };
      if (db[clubId]) { setItemName(db[clubId].name); setPrice(db[clubId].price); }
    } else if (eventId) {
      setIsEvent(true);
      const db = {
        '1': { name: 'Digital Art Workshop', price: 'Free' },
        '2': { name: 'Product Design Mixer', price: '$15' },
        '3': { name: 'Web3 Future Summit', price: '$49' },
        '4': { name: 'Zen Yoga Session', price: 'Free' },
        '5': { name: 'Startup Weekend', price: 'Free' },
        '6': { name: 'Film screening: Metropolis', price: '$10' },
      };
      if (db[eventId]) { setItemName(db[eventId].name); setPrice(db[eventId].price); }
    }
  }, [location.search]);

  const handlePayment = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    // Simulate API call
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      
      // Auto redirect after success
      setTimeout(() => {
        navigate('/account');
      }, 3000);
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6" style={{ background: 'var(--bg-primary)' }}>
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="max-w-md w-full text-center p-12 rounded-[40px]" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring' }} className="w-24 h-24 rounded-full mx-auto mb-8 flex items-center justify-center" style={{ background: 'rgba(29, 185, 84, 0.1)', color: '#1db954' }}>
            <CheckCircle2 size={48} />
          </motion.div>
          <h2 className="text-3xl font-black mb-4" style={{ color: 'var(--text-primary)' }}>Payment Successful!</h2>
          <p className="text-lg mb-8" style={{ color: 'var(--text-muted)' }}>
            {isEvent 
              ? <>You have successfully secured your ticket for <strong>{itemName}</strong>.</>
              : <>You are now a member of <strong>{itemName}</strong>. Welcome to the community.</>
            }
          </p>
          <p className="text-sm font-medium" style={{ color: 'var(--text-subtle)' }}>Redirecting to your account dashboard...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 md:px-12 lg:px-20" style={{ background: 'var(--bg-primary)' }}>
      <div className="max-w-6xl mx-auto">
        
        <button onClick={() => navigate(isEvent ? '/events' : '/clubs')} className="flex items-center gap-2 text-sm font-bold mb-10 transition-colors" style={{ color: 'var(--text-muted)' }} onMouseEnter={e => e.currentTarget.style.color = 'var(--text-primary)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}>
          <ArrowLeft size={16} /> Back to {isEvent ? 'Events' : 'Clubs'}
        </button>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
          
          {/* Order Summary */}
          <div className="w-full lg:w-1/3">
            <span className="inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] mb-4" style={{ background: 'var(--input-bg)', border: '1px solid var(--border-strong)', color: 'var(--accent)' }}>Checkout</span>
            <h1 className="text-4xl font-black mb-8" style={{ color: 'var(--text-primary)' }}>Complete your<br />{isEvent ? 'ticket purchase' : 'registration'}.</h1>
            
            <div className="p-8 rounded-[32px] mb-8" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
              <div className="flex justify-between items-start mb-6 pb-6" style={{ borderBottom: '1px solid var(--border-strong)' }}>
                <div>
                  <p className="text-sm font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--accent)' }}>{isEvent ? 'Event Ticket' : 'Membership'}</p>
                  <p className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>{itemName}</p>
                </div>
                <p className="text-2xl font-black" style={{ color: 'var(--text-primary)' }}>{price}</p>
              </div>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-sm">
                  <span style={{ color: 'var(--text-muted)' }}>Subtotal</span>
                  <span className="font-bold" style={{ color: 'var(--text-primary)' }}>{price}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span style={{ color: 'var(--text-muted)' }}>{isEvent ? 'Processing fee' : 'Initial setup fee'}</span>
                  <span className="font-bold" style={{ color: 'var(--text-primary)' }}>$0.00</span>
                </div>
              </div>
              
              <div className="flex justify-between items-center pt-6" style={{ borderTop: '1px solid var(--border-strong)' }}>
                <span className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>Total Due Today</span>
                <span className="text-3xl font-black" style={{ color: 'var(--accent)' }}>{price}</span>
              </div>
            </div>

            <div className="flex items-center gap-3 text-xs font-medium px-4 py-3 rounded-2xl" style={{ background: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)', color: 'var(--text-subtle)' }}>
              <ShieldCheck size={16} style={{ color: 'var(--text-secondary)' }} />
              Guaranteed encrypted checkout
            </div>
          </div>

          {/* Payment Form */}
          <div className="w-full lg:w-2/3">
            <form onSubmit={handlePayment} className="p-8 md:p-12 rounded-[40px] shadow-2xl" style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)' }}>
              
              <h3 className="text-xl font-bold mb-8 flex items-center gap-3" style={{ color: 'var(--text-primary)' }}>
                <div className="w-10 h-10 rounded-full flex items-center justify-center bg-black text-white"><CreditCard size={18} /></div>
                Payment Method
              </h3>

              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--text-secondary)' }}>Cardholder Name</label>
                  <input required type="text" placeholder="John Doe" className="w-full px-5 py-4 rounded-2xl font-medium outline-none transition-colors" style={{ background: 'var(--input-bg)', border: '1px solid var(--input-border)', color: 'var(--text-primary)' }} onFocus={e => e.currentTarget.style.borderColor = 'var(--text-primary)'} onBlur={e => e.currentTarget.style.borderColor = 'var(--input-border)'} />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--text-secondary)' }}>Card Number</label>
                  <div className="relative">
                    <input required type="text" placeholder="0000 0000 0000 0000" className="w-full pl-14 pr-5 py-4 rounded-2xl font-medium outline-none transition-colors tracking-widest" style={{ background: 'var(--input-bg)', border: '1px solid var(--input-border)', color: 'var(--text-primary)' }} onFocus={e => e.currentTarget.style.borderColor = 'var(--text-primary)'} onBlur={e => e.currentTarget.style.borderColor = 'var(--input-border)'} />
                    <CreditCard size={20} className="absolute left-5 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-subtle)' }} />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--text-secondary)' }}>Expiry Date</label>
                    <input required type="text" placeholder="MM/YY" className="w-full px-5 py-4 rounded-2xl font-medium outline-none transition-colors tracking-widest" style={{ background: 'var(--input-bg)', border: '1px solid var(--input-border)', color: 'var(--text-primary)' }} onFocus={e => e.currentTarget.style.borderColor = 'var(--text-primary)'} onBlur={e => e.currentTarget.style.borderColor = 'var(--input-border)'} />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--text-secondary)' }}>CVC</label>
                    <div className="relative">
                      <input required type="password" placeholder="â€¢â€¢â€¢" className="w-full px-5 py-4 rounded-2xl font-medium outline-none transition-colors tracking-widest" style={{ background: 'var(--input-bg)', border: '1px solid var(--input-border)', color: 'var(--text-primary)' }} onFocus={e => e.currentTarget.style.borderColor = 'var(--text-primary)'} onBlur={e => e.currentTarget.style.borderColor = 'var(--input-border)'} />
                      <Lock size={16} className="absolute right-5 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-subtle)' }} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-8" style={{ borderTop: '1px solid var(--border)' }}>
                <button type="submit" disabled={isProcessing} className="relative w-full overflow-hidden px-8 py-5 rounded-full font-black text-lg sm:text-xl uppercase tracking-wider transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:hover:scale-100" style={{ background: 'var(--text-primary)', color: 'var(--bg-primary)' }}>
                  {isProcessing ? 'Processing Payment...' : (price === 'Free' ? `Claim Ticket` : `Pay ${price} & Checkout`)}
                </button>
                <p className="text-center text-xs mt-4" style={{ color: 'var(--text-subtle)' }}>
                  By confirming, you agree to our Terms of Service and Privacy Policy. {isEvent ? 'Tickets are final and non-refundable.' : 'You can cancel your membership at any time.'}
                </p>
              </div>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Payment;
