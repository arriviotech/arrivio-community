import React from 'react';
import { motion } from 'framer-motion';
import { UserPlus } from 'lucide-react';
import './MemberDirectoryCard.css';

const MemberDirectoryCard = ({ 
    member, 
    index, 
    isConnected, 
    onConnect 
}) => {
    // Extract initials: "Alex Rivera" -> "AR"
    const initials = member.name
        .split(' ')
        .map(word => word[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="card-uiverse group"
        >
            {/* Full Card Avatar Background */}
            <img 
                src={member.avatar} 
                alt={member.name} 
                className="avatar-bg object-cover" 
            />

            {/* Central Content Area */}
            <div className="uiverse-content">
                {/* Sliding Logo Section */}
                <div className="logo-row">
                    <div className="logo1">{initials}</div>
                    <div className="logo2">{member.name}</div>
                    <div className="trail"></div>
                </div>

                {/* Sub-content Area - Revealed on Hover */}
                <div className="reveal-text">
                    <div className="reveal-text-content">
                        <span className="designation">{member.role}</span>
                        <p className="bio line-clamp-2">
                            {member.bio}
                        </p>
                        <span className="house-number">
                            {[member.buildingNumber, member.area].filter(Boolean).join(' • ')}
                        </span>
                    </div>
                </div>
            </div>

            {/* Bottom Actions - Revealed on Hover */}
            <div className="bottom-actions">
                <button
                    type="button"
                    onClick={(e) => {
                        e.stopPropagation();
                        onConnect(member);
                    }}
                    className={`flex items-center gap-1.5 px-6 py-2 rounded-full text-[11px] font-bold transition-all duration-300 shadow-xl ${
                        isConnected
                            ? 'bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)]'
                            : 'bg-[#eeeeee] text-[#111] hover:bg-[var(--accent)] hover:text-black hover:scale-105 active:scale-95'
                    }`}
                >
                    <UserPlus size={12} />
                    {isConnected ? 'Connected' : 'Connect'}
                </button>
            </div>
        </motion.div>
    );
};

export default MemberDirectoryCard;
