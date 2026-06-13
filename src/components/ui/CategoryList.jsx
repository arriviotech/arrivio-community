import React, { useState } from 'react';
import { cn } from '../../utils/utils';

export const CategoryList = ({
  title,
  subtitle,
  categories,
  headerIcon,
  className,
}) => {
  const [hoveredItem, setHoveredItem] = useState(null);

  return (
    <div className={cn("w-full bg-transparent text-white p-0", className)}>
      <div className="max-w-4xl mx-auto">
        {/* Header Section - Only if title/subtitle provided explicitly */}
        {(title || subtitle) && (
          <div className="text-left mb-12">
            {headerIcon && (
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--accent)] to-[var(--accent-strong)] mb-6 text-black">
                {headerIcon}
              </div>
            )}
            <h1 className="text-4xl md:text-5xl font-black mb-2 tracking-tighter" style={{ color: 'var(--text-primary)' }}>{title}</h1>
            {subtitle && (
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter opacity-50" style={{ color: 'var(--accent)' }}>{subtitle}</h2>
            )}
          </div>
        )}

        {/* Categories List */}
        <div className="space-y-4">
          {categories.map((category) => (
            <div
              key={category.id}
              className="relative group"
              onMouseEnter={() => setHoveredItem(category.id)}
              onMouseLeave={() => setHoveredItem(null)}
              onClick={category.onClick}
            >
              <div
                className={cn(
                  "relative overflow-hidden border transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer rounded-[28px]",
                  // Hover state styles - Using Arrivio's glassmorphism
                  hoveredItem === category.id
                    ? 'h-32 border-[var(--accent)] shadow-2xl shadow-[var(--accent)]/10 bg-white/[0.06]'
                    : 'h-24 border-white/10 bg-white/[0.03] hover:border-white/20'
                )}
                style={{ 
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)'
                }}
              >
                {/* Corner brackets that appear on hover - Yellow accents */}
                {hoveredItem === category.id && (
                  <>
                    <div className="absolute top-4 left-4 w-6 h-6">
                      <div className="absolute top-0 left-0 w-4 h-[1.5px] bg-[var(--accent)]" />
                      <div className="absolute top-0 left-0 w-[1.5px] h-4 bg-[var(--accent)]" />
                    </div>
                    <div className="absolute bottom-4 right-4 w-6 h-6">
                      <div className="absolute bottom-0 right-0 w-4 h-[1.5px] bg-[var(--accent)]" />
                      <div className="absolute bottom-0 right-0 w-[1.5px] h-4 bg-[var(--accent)]" />
                    </div>
                  </>
                )}

                {/* Content */}
                <div className="flex items-center justify-between h-full px-8 md:px-10">
                  <div className="flex-1 flex items-center gap-4">
                    {/* Optional Avatar for stories */}
                    {category.avatar && (
                      <img src={category.avatar} className="w-10 h-10 rounded-full border border-white/10" alt="" />
                    )}
                    <div>
                      <h3
                        className={cn(
                          "font-black tracking-tight transition-all duration-500",
                          category.featured ? 'text-xl md:text-2xl' : 'text-lg md:text-xl',
                          hoveredItem === category.id ? 'text-[var(--accent)]' : 'text-white'
                        )}
                      >
                        {category.title}
                      </h3>
                      {category.subtitle && (
                        <p
                          className={cn(
                             "mt-1 transition-all duration-500 text-xs md:text-sm font-medium",
                             hoveredItem === category.id ? 'text-white/90' : 'text-white/40'
                          )}
                        >
                          {category.subtitle}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Icon appears on the right on hover */}
                  <div className={cn(
                    "transition-all duration-500 transform",
                    hoveredItem === category.id ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0'
                  )}>
                    {category.icon || (
                      <div className="w-8 h-8 rounded-full flex items-center justify-center bg-[var(--accent)] text-black">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
