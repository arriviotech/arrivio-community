import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { createPortal } from 'react-dom';
import { X, Sparkles, Tag, Users, Globe, Lock, ImagePlus, Upload, Check, ChevronDown } from 'lucide-react';
import { CLUB_CATEGORIES } from '../../data/clubs';



const INITIAL_FORM = {
    name: '',
    category: CLUB_CATEGORIES[0],
    isPrivate: false,
    description: '',
    longDescription: '',
    image: null
};

const fieldClassName =
    'w-full rounded-[24px] border border-white/12 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.04))] px-4 py-3 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_18px_40px_rgba(0,0,0,0.18)] outline-none transition-all focus:border-[var(--accent)] text-sm';

const dropdownOptionClassName = (active) =>
    `flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm transition-all ${
        active
            ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-white'
            : 'border-white/10 bg-white/[0.04] text-white/80 hover:border-white/18 hover:bg-white/[0.07]'
    }`;

const compactFieldButtonClassName =
    'flex h-[54px] w-full items-center justify-between rounded-[24px] border border-white/12 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.04))] px-4 text-left text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_18px_40px_rgba(0,0,0,0.18)] transition-all hover:border-[var(--accent-border)] font-semibold text-sm';

const ProposeClubModal = ({ isOpen, onClose, onSubmit }) => {
    const [isMounted, setIsMounted] = useState(false);
    const [form, setForm] = useState(INITIAL_FORM);
    const [isCategoryOpen, setIsCategoryOpen] = useState(false);
    const [successState, setSuccessState] = useState(null);
    const lockedScrollYRef = useRef(0);
    const categoryRef = useRef(null);
    const imageInputRef = useRef(null);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- portal mount detection
        setIsMounted(true);
    }, []);

    useEffect(() => {
        const handlePointerDown = (event) => {
            const target = event.target;
            if (categoryRef.current && !categoryRef.current.contains(target)) {
                setIsCategoryOpen(false);
            }
        };

        document.addEventListener('mousedown', handlePointerDown);
        return () => document.removeEventListener('mousedown', handlePointerDown);
    }, []);

    useEffect(() => {
        if (!isOpen) {
            document.body.style.overflow = '';
            document.body.style.position = '';
            document.body.style.top = '';
            document.body.style.width = '';
            document.documentElement.style.overflow = '';
            return;
        }

        const currentScrollY = window.scrollY;
        lockedScrollYRef.current = currentScrollY;
        document.documentElement.style.overflow = 'hidden';
        document.body.style.overflow = 'hidden';
        document.body.style.position = 'fixed';
        document.body.style.top = `-${currentScrollY}px`;
        document.body.style.width = '100%';

        return () => {
            document.body.style.overflow = '';
            document.body.style.position = '';
            document.body.style.top = '';
            document.body.style.width = '';
            document.documentElement.style.overflow = '';
            window.scrollTo(0, lockedScrollYRef.current);
        };
    }, [isOpen]);

    useEffect(() => {
        if (!isOpen) {
            // eslint-disable-next-line react-hooks/set-state-in-effect -- reset modal form state on close
            setForm(INITIAL_FORM);
            setSuccessState(null);
            setIsCategoryOpen(false);
        }
    }, [isOpen]);

    const updateField = (field, value) => {
        setForm(prev => ({ ...prev, [field]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(form);
        setSuccessState({
            title: form.name.trim(),
            hasImage: Boolean(form.image)
        });
        setForm(INITIAL_FORM);
        setIsCategoryOpen(false);
    };

    const handleImageUpload = (event) => {
        const file = event.target.files?.[0];
        if (!file) {
            updateField('image', null);
            return;
        }

        const reader = new FileReader();
        reader.onload = () => {
            if (typeof reader.result === 'string') {
                updateField('image', reader.result);
            }
        };
        reader.readAsDataURL(file);
    };

    if (!isMounted) return null;

    const canSubmit = form.name.trim() && form.description.trim() && form.longDescription.trim() && form.category;

    return createPortal(
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="fixed inset-0 z-[230] flex items-center justify-center bg-black/75 p-4 backdrop-blur-xl"
                >
                    <motion.div
                        initial={{ opacity: 0, y: 30, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.98 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        onClick={(e) => e.stopPropagation()}
                        className="relative flex w-full max-w-3xl flex-col overflow-hidden rounded-[34px] border border-white/12 bg-[rgba(10,10,10,0.95)] text-white shadow-[0_34px_100px_rgba(0,0,0,0.5)]"
                    >
                        <style>{`
                            .propose-club-scroll {
                                scrollbar-width: thin;
                                scrollbar-color: rgba(201,135,26,0.45) transparent;
                                overscroll-behavior: contain;
                            }
                            .propose-club-scroll::-webkit-scrollbar {
                                width: 4px;
                            }
                            .propose-club-scroll::-webkit-scrollbar-track {
                                background: transparent;
                                border-radius: 999px;
                            }
                            .propose-club-scroll::-webkit-scrollbar-thumb {
                                background: rgba(201,135,26,0.45);
                                border-radius: 999px;
                            }
                        `}</style>
                        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(201,135,26,0.2),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_26%)]" />

                        <div className="relative p-6 md:p-8 overflow-y-auto propose-club-scroll max-h-[calc(100vh-4rem)]">
                            <div className="mb-8 flex items-start justify-between gap-4">
                                <div>
                                    <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
                                        <Sparkles size={14} />
                                        Launch A Community
                                    </div>
                                    <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Propose a Club</h2>
                                    <p className="mt-2 text-sm text-white/60 md:text-base">
                                        Have a great idea for a new club? Tell us about it.
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/16 bg-white/6 text-white transition-colors hover:bg-white/12 shrink-0"
                                >
                                    <X size={18} />
                                </button>
                            </div>

                            <div className={successState ? 'pointer-events-none select-none blur-md saturate-50' : ''}>
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                        <label className="block">
                                            <span className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-white/50">
                                                <Users size={14} className="text-[var(--accent)]" />
                                                Club Name
                                            </span>
                                            <input
                                                required
                                                value={form.name}
                                                onChange={(e) => updateField('name', e.target.value)}
                                                className={fieldClassName}
                                                placeholder="e.g. Arrivio Design Guild"
                                            />
                                        </label>

                                        <div className="relative" ref={categoryRef}>
                                            <span className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-white/50">
                                                <Tag size={14} className="text-[var(--accent)]" />
                                                Category
                                            </span>
                                            <button
                                                type="button"
                                                onClick={() => setIsCategoryOpen(prev => !prev)}
                                                className={`${fieldClassName} flex items-center justify-between text-left`}
                                            >
                                                <span>{form.category}</span>
                                                <ChevronDown
                                                    size={18}
                                                    className={`text-white/60 transition-transform ${isCategoryOpen ? 'rotate-180' : ''}`}
                                                />
                                            </button>

                                            <AnimatePresence>
                                                {isCategoryOpen && (
                                                    <motion.div
                                                        initial={{ opacity: 0, y: 10 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        exit={{ opacity: 0, y: 6 }}
                                                        className="absolute left-0 top-[calc(100%+12px)] z-30 w-full rounded-[28px] border border-[var(--accent-border)] bg-[rgba(14,14,14,0.98)] p-3 shadow-[0_24px_70px_rgba(0,0,0,0.45)]"
                                                    >
                                                        <div className="propose-club-scroll max-h-[260px] space-y-2 overflow-y-auto pr-2">
                                                            {CLUB_CATEGORIES.map(category => (
                                                                <button
                                                                    key={category}
                                                                    type="button"
                                                                    onClick={() => {
                                                                        updateField('category', category);
                                                                        setIsCategoryOpen(false);
                                                                    }}
                                                                    className={dropdownOptionClassName(form.category === category)}
                                                                >
                                                                    <span>{category}</span>
                                                                    {form.category === category ? <Check size={16} /> : null}
                                                                </button>
                                                            ))}
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>

                                        <div className="block md:col-span-2">
                                            <span className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-white/50">
                                                <Globe size={14} className="text-[var(--accent)]" />
                                                Privacy
                                            </span>
                                            <div className="flex bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.04))] border border-white/12 p-1 rounded-[24px]">
                                                <button
                                                    type="button"
                                                    onClick={() => updateField('isPrivate', false)}
                                                    className={`flex-1 py-3 text-sm font-bold flex items-center justify-center gap-2 rounded-[20px] transition-all ${
                                                        !form.isPrivate ? 'bg-[var(--accent)] text-black' : 'text-white/60 hover:text-white'
                                                    }`}
                                                >
                                                    <Globe size={16} /> Open Club
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => updateField('isPrivate', true)}
                                                    className={`flex-1 py-3 text-sm font-bold flex items-center justify-center gap-2 rounded-[20px] transition-all ${
                                                        form.isPrivate ? 'bg-[var(--accent)] text-black' : 'text-white/60 hover:text-white'
                                                    }`}
                                                >
                                                    <Lock size={16} /> Private / Invite-only
                                                </button>
                                            </div>
                                        </div>

                                        <label className="block md:col-span-2">
                                            <span className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-white/50">
                                                <Sparkles size={14} className="text-[var(--accent)]" />
                                                Hook / One-Liner
                                            </span>
                                            <input
                                                required
                                                value={form.description}
                                                onChange={(e) => updateField('description', e.target.value)}
                                                className={fieldClassName}
                                                placeholder="A short, catchy line about what the club is."
                                                maxLength={100}
                                            />
                                        </label>

                                        <label className="block md:col-span-2">
                                            <span className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-white/50">
                                                <Users size={14} className="text-[var(--accent)]" />
                                                About The Club
                                            </span>
                                            <textarea
                                                required
                                                value={form.longDescription}
                                                onChange={(e) => updateField('longDescription', e.target.value)}
                                                className={`${fieldClassName} min-h-[120px] resize-none propose-club-scroll`}
                                                placeholder="What is the purpose? Who should join? What do you do?"
                                            />
                                        </label>
                                    </div>

                                    <div className="grid grid-cols-1 gap-5">
                                        <div className="block">
                                            <span className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-white/50">
                                                <ImagePlus size={14} className="text-[var(--accent)]" />
                                                Display Image
                                            </span>
                                            <input
                                                ref={imageInputRef}
                                                type="file"
                                                accept="image/*"
                                                onChange={handleImageUpload}
                                                className="hidden"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => imageInputRef.current?.click()}
                                                className={`${compactFieldButtonClassName} ${form.image ? 'text-white' : 'text-white/55'}`}
                                            >
                                                <span className="truncate">{form.image ? 'Image selected' : 'Upload cover photo'}</span>
                                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                                                    {form.image ? <Check size={20} /> : <Upload size={20} />}
                                                </div>
                                            </button>
                                            {form.image ? (
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        updateField('image', null);
                                                        if (imageInputRef.current) {
                                                            imageInputRef.current.value = '';
                                                        }
                                                    }}
                                                    className="mt-2 rounded-full border border-white/12 bg-white/[0.05] px-3 py-1 text-xs font-semibold text-white/70 transition-colors hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
                                                >
                                                    Remove image
                                                </button>
                                            ) : null}
                                        </div>
                                    </div>

                                    <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                                        <button
                                            type="submit"
                                            disabled={!canSubmit}
                                            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-4 text-sm font-bold uppercase tracking-[0.16em] text-black transition-all hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
                                        >
                                            Submit Proposal
                                        </button>
                                    </div>
                                </form>
                            </div>

                            <AnimatePresence>
                                {successState && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                                        className="absolute inset-0 z-20 flex items-center justify-center p-6"
                                    >
                                        <div className="w-full max-w-md rounded-[28px] border border-white/14 bg-white/[0.08] p-5 backdrop-blur-2xl shadow-[0_24px_70px_rgba(0,0,0,0.35)]">
                                            <div className="flex items-start gap-4">
                                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent)] text-black shadow-[0_14px_30px_var(--accent-glow)]">
                                                    <Check size={22} />
                                                </div>
                                                <div className="min-w-0 flex-1">
                                                    <h3 className="text-lg font-bold text-white">Proposal submitted!</h3>
                                                    <p className="mt-1 text-sm text-white/72">
                                                        <span className="font-semibold text-white">{successState.title}</span> has been sent for review. We will notify you when it's approved.
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="mt-5">
                                                <button
                                                    type="button"
                                                    onClick={onClose}
                                                    className="w-full rounded-full bg-[var(--accent)] px-4 py-3 text-xs font-bold uppercase tracking-[0.16em] text-black transition-all hover:scale-[1.02]"
                                                >
                                                    Close
                                                </button>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>,
        document.body
    );
};

export default ProposeClubModal;
