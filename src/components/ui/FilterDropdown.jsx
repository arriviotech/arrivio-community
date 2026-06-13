import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const buttonClassName =
    'w-full sm:w-auto rounded-full px-6 py-3 text-sm font-bold border transition-colors backdrop-blur-[24px] flex items-center justify-between gap-8';

const FilterDropdown = ({ label, value, options, onChange, icon }) => {
    const id = useId();
    const rootRef = useRef(null);
    const [open, setOpen] = useState(false);

    const normalizedOptions = useMemo(() => {
        const set = new Set();
        const next = [];
        for (const opt of options) {
            const v = String(opt);
            if (set.has(v)) continue;
            set.add(v);
            next.push(v);
        }
        return next;
    }, [options]);

    useEffect(() => {
        if (!open) return;

        const onPointerDown = (e) => {
            const root = rootRef.current;
            if (root && root.contains(e.target)) return;
            setOpen(false);
        };

        const onKeyDown = (e) => {
            if (e.key === 'Escape') setOpen(false);
        };

        document.addEventListener('mousedown', onPointerDown);
        document.addEventListener('keydown', onKeyDown);
        return () => {
            document.removeEventListener('mousedown', onPointerDown);
            document.removeEventListener('keydown', onKeyDown);
        };
    }, [open]);

    return (
        <div ref={rootRef} className="relative w-full sm:w-auto z-[100] overflow-visible">
            <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={open}
                aria-controls={`filter-menu-${id}`}
                onClick={() => setOpen((v) => !v)}
                className={`${buttonClassName} bg-white/55 dark:bg-white/[0.08] border-black/10 dark:border-white/16 text-black dark:text-white shadow-sm hover:border-[var(--accent)] dark:hover:border-[var(--accent)]`}
            >
                <span className="flex items-center gap-2.5 min-w-0">
                    <span className="text-[var(--accent)] shrink-0">{icon}</span>
                    <span className="truncate">{label}</span>
                </span>
                <span className="flex items-center gap-2 shrink-0">
                    <span className="text-black dark:text-white font-black uppercase tracking-wider">
                        {value}
                    </span>
                    <ChevronDown size={16} className={`text-black/50 dark:text-white/50 transition-transform ${open ? 'rotate-180' : ''}`} />
                </span>
            </button>

            <AnimatePresence>
                {open && (
                    <motion.div
                        id={`filter-menu-${id}`}
                        role="menu"
                        initial={{ opacity: 0, y: -10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.98 }}
                        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute top-full mt-2 left-0 min-w-[240px] z-[200] rounded-2xl border border-black/10 dark:border-white/12 bg-white/95 dark:bg-[rgba(10,10,10,0.95)] text-black dark:text-white shadow-[0_24px_70px_rgba(0,0,0,0.15)] dark:shadow-[0_24px_70px_rgba(0,0,0,0.45)] backdrop-blur-xl"
                        style={{ overflow: 'visible' }}
                    >
                        <div className="p-2 overflow-visible">
                            {normalizedOptions.map((opt) => {
                                const active = opt === value;
                                return (
                                    <button
                                        key={opt}
                                        type="button"
                                        role="menuitem"
                                        onClick={() => {
                                            onChange(opt);
                                            setOpen(false);
                                        }}
                                        className={`w-full px-4 py-3 rounded-xl text-left text-sm font-semibold transition-colors ${
                                            active
                                                ? 'bg-[var(--accent)] text-black shadow-sm'
                                                : 'hover:bg-black/5 dark:hover:bg-white/10'
                                        }`}
                                    >
                                        {opt}
                                    </button>
                                );
                            })}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default FilterDropdown;
