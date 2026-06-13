import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import ActionButton from '../ui/ActionButton';

const JoinModal = ({
    isOpen,
    onClose,
    itemName,
    itemImage,
    itemLabel,
    itemType,
    onJoinConfirm
}) => {
    const { user } = useAuth();
    const [isRegistered, setIsRegistered] = useState(false);

    const handleJoinClick = () => {
        setIsRegistered(true);
        onJoinConfirm?.();
        // Auto close after 2 seconds
        setTimeout(() => {
            setIsRegistered(false);
            onClose();
        }, 2000);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onMouseDown={onClose}
                    style={{
                        position: 'fixed',
                        inset: 0,
                        zIndex: 300,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: 'rgba(0, 0, 0, 0.7)',
                        backdropFilter: 'blur(12px)',
                        padding: '1rem'
                    }}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        onMouseDown={(e) => e.stopPropagation()}
                        style={{
                            position: 'relative',
                            width: '100%',
                            maxWidth: '28rem',
                            overflow: 'hidden',
                            borderRadius: '2rem',
                            background: 'rgba(255, 255, 255, 0.08)',
                            border: '1px solid rgba(255, 255, 255, 0.12)',
                            backdropFilter: 'blur(40px)',
                            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5)'
                        }}
                    >
                        <div
                            style={{
                                position: 'absolute',
                                inset: 0,
                                background: 'radial-gradient(circle at top left, rgba(255, 255, 255, 0.1), transparent 40%), linear-gradient(to bottom right, rgba(255, 255, 255, 0.08), transparent 60%)',
                                pointerEvents: 'none'
                            }}
                        />

                        {/* Close Button */}
                        <button
                            onClick={onClose}
                            style={{
                                position: 'absolute',
                                top: '1.5rem',
                                right: '1.5rem',
                                zIndex: 10,
                                width: '2.5rem',
                                height: '2.5rem',
                                borderRadius: '9999px',
                                border: '1px solid rgba(255, 255, 255, 0.12)',
                                background: 'rgba(255, 255, 255, 0.08)',
                                color: 'white',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                transition: 'background 0.2s ease'
                            }}
                            onMouseEnter={(e) => {
                                (e.currentTarget).style.background = 'rgba(255, 255, 255, 0.15)';
                            }}
                            onMouseLeave={(e) => {
                                (e.currentTarget).style.background = 'rgba(255, 255, 255, 0.08)';
                            }}
                        >
                            <X size={20} />
                        </button>

                        {/* Content */}
                        <div style={{ position: 'relative', padding: '2rem' }}>
                            {/* Image Section */}
                            <div
                                style={{
                                    marginBottom: '1.5rem',
                                    overflow: 'hidden',
                                    borderRadius: '1.5rem'
                                }}
                            >
                                <img
                                    src={itemImage}
                                    alt={itemName}
                                    style={{
                                        width: '100%',
                                        height: '12rem',
                                        objectFit: 'cover'
                                    }}
                                />
                            </div>

                            {/* Initial State */}
                            {!isRegistered && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                    style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '1rem'
                                    }}
                                >
                                    {/* User Info */}
                                    <div
                                        style={{
                                            borderRadius: '9999px',
                                            background: 'rgba(255, 255, 255, 0.1)',
                                            border: '1px solid rgba(255, 255, 255, 0.16)',
                                            padding: '0.75rem',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.75rem',
                                            marginBottom: '1rem'
                                        }}
                                    >
                                        <img
                                            src={user?.avatar || 'https://i.pravatar.cc/150?img=10'}
                                            alt={user?.name}
                                            style={{
                                                width: '2.5rem',
                                                height: '2.5rem',
                                                borderRadius: '9999px',
                                                border: '2px solid white',
                                                objectFit: 'cover',
                                                flexShrink: 0
                                            }}
                                        />
                                        <div style={{ flex: 1 }}>
                                            <p style={{ color: 'white', fontWeight: 'bold', fontSize: '0.875rem', margin: 0 }}>
                                                {user?.name || 'User'}
                                            </p>
                                            <p style={{ color: 'rgba(255, 255, 255, 0.5)', fontSize: '0.75rem', margin: 0 }}>
                                                {user?.email || 'user@email.com'}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Item Details */}
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                        <p
                                            style={{
                                                fontSize: '0.6875rem',
                                                fontWeight: 'bold',
                                                textTransform: 'uppercase',
                                                letterSpacing: '0.12em',
                                                color: 'var(--accent)',
                                                margin: 0
                                            }}
                                        >
                                            {itemLabel}
                                        </p>
                                        <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white', margin: 0 }}>
                                            {itemName}
                                        </h2>
                                    </div>

                                    {/* Join Button */}
                                    <ActionButton
                                        onClick={handleJoinClick}
                                        className="w-full"
                                        style={{ marginTop: '1.5rem' }}
                                    >
                                        {itemType === 'event' ? 'RSVP Instantly - Free' : `Join ${itemType === 'club' ? 'Club' : 'Event'}`}
                                    </ActionButton>
                                </motion.div>
                            )}

                            {/* Success State */}
                            {isRegistered && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                    style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        paddingTop: '1.5rem',
                                        paddingBottom: '1.5rem',
                                        gap: '1rem'
                                    }}
                                >
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{
                                            type: 'spring',
                                            stiffness: 200,
                                            damping: 15
                                        }}
                                        style={{
                                            width: '4rem',
                                            height: '4rem',
                                            borderRadius: '9999px',
                                            background: 'rgba(34, 197, 94, 0.2)',
                                            border: '2px solid rgb(34, 197, 94)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center'
                                        }}
                                    >
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            transition={{ delay: 0.2 }}
                                        >
                                            <Check size={32} color="rgb(134, 239, 172)" strokeWidth={3} />
                                        </motion.div>
                                    </motion.div>

                                    <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                        <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white', margin: 0 }}>
                                            You're {itemType === 'event' ? 'registered' : 'in'}!
                                        </h3>
                                        <p style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '0.875rem', margin: 0 }}>
                                            {itemType === 'event'
                                                ? "We'll remind you 24 hours before the event."
                                                : `You've successfully joined the ${itemName} club.`
                                            }
                                        </p>
                                    </div>

                                    {itemType === 'event' && (
                                        <motion.div
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ delay: 0.3 }}
                                            style={{
                                                width: '100%',
                                                padding: '0.5rem 1rem',
                                                borderRadius: '9999px',
                                                border: '1px solid rgba(255, 255, 255, 0.2)',
                                                background: 'rgba(255, 255, 255, 0.05)',
                                                color: 'rgba(255, 255, 255, 0.7)',
                                                fontSize: '0.75rem',
                                                fontWeight: '500',
                                                textAlign: 'center',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                gap: '0.5rem'
                                            }}
                                        >
                                            <span>🔔</span>
                                            <span>Reminder set</span>
                                        </motion.div>
                                    )}
                                </motion.div>
                            )}
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default JoinModal;
