import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { createPortal } from 'react-dom';
import {
    CalendarDays,
    Check,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    Clock3,
    ImagePlus,
    MapPin,
    Sparkles,
    Tag,
    Upload,
    X
} from 'lucide-react';
import { PLAN_EVENT_CATEGORIES } from '../../hooks/useCommunityEvents';



const INITIAL_FORM = {
    title: '',
    eventDate: '',
    time: '',
    location: '',
    category: 'Workshop',
    price: '',
    description: '',
    image: null
};

const HOUR_OPTIONS = ['12', '01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11'];
const MERIDIEM_OPTIONS = ['AM', 'PM'];

const DAY_LABELS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

const padNumber = (value) => String(value).padStart(2, '0');
const getTodayDate = () => {
    const today = new Date();
    return new Date(today.getFullYear(), today.getMonth(), today.getDate());
};

const formatDateValue = (date) => {
    const year = date.getFullYear();
    const month = padNumber(date.getMonth() + 1);
    const day = padNumber(date.getDate());
    return `${year}-${month}-${day}`;
};

const formatDisplayDate = (value) => {
    if (!value) {
        return 'dd-mm-yyyy';
    }

    const [year, month, day] = value.split('-');
    return `${day}-${month}-${year}`;
};

const buildTimeRange = (startHour, startMeridiem, endHour, endMeridiem) => {
    if (!startHour || !startMeridiem || !endHour || !endMeridiem) {
        return '';
    }

    return `${startHour}:00 ${startMeridiem} - ${endHour}:00 ${endMeridiem}`;
};

const getCalendarDays = (viewDate) => {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const firstDayIndex = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells = [];

    for (let i = 0; i < firstDayIndex; i += 1) {
        cells.push(null);
    }

    for (let day = 1; day <= daysInMonth; day += 1) {
        cells.push(new Date(year, month, day));
    }

    while (cells.length % 7 !== 0) {
        cells.push(null);
    }

    return cells;
};

const isBeforeToday = (date) => date.getTime() < getTodayDate().getTime();

const fieldClassName =
    'w-full rounded-[24px] border border-white/12 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.04))] px-4 py-3 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_18px_40px_rgba(0,0,0,0.18)] outline-none transition-all focus:border-[var(--accent)]';
const selectClassName =
    'h-[42px] w-full appearance-none rounded-[18px] border border-white/12 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.04))] px-3 pr-9 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_14px_28px_rgba(0,0,0,0.16)] outline-none transition-all focus:border-[var(--accent)]';
const compactFieldButtonClassName =
    'flex h-[54px] w-full items-center justify-between rounded-[24px] border border-white/12 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.04))] px-4 text-left text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_18px_40px_rgba(0,0,0,0.18)] transition-all hover:border-[var(--accent-border)]';

const dropdownOptionClassName = (active) =>
    `flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm transition-all ${
        active
            ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-white'
            : 'border-white/10 bg-white/[0.04] text-white/80 hover:border-white/18 hover:bg-white/[0.07]'
    }`;

const PlanEventModal = ({ isOpen, onClose, onSubmit }) => {
    const [isMounted, setIsMounted] = useState(false);
    const [form, setForm] = useState(INITIAL_FORM);
    const [calendarMonth, setCalendarMonth] = useState(() => {
        const today = new Date();
        return new Date(today.getFullYear(), today.getMonth(), 1);
    });
    const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
    const [isCategoryOpen, setIsCategoryOpen] = useState(false);
    const [isTimePickerOpen, setIsTimePickerOpen] = useState(false);
    const [startHour, setStartHour] = useState('');
    const [startMeridiem, setStartMeridiem] = useState('');
    const [endHour, setEndHour] = useState('');
    const [endMeridiem, setEndMeridiem] = useState('');
    const [successState, setSuccessState] = useState(null);
    const lockedScrollYRef = useRef(0);
    const datePickerRef = useRef(null);
    const categoryRef = useRef(null);
    const timePickerRef = useRef(null);
    const imageInputRef = useRef(null);

    const calendarDays = useMemo(() => getCalendarDays(calendarMonth), [calendarMonth]);
    const timePreview = useMemo(
        () => buildTimeRange(startHour, startMeridiem, endHour, endMeridiem),
        [endHour, endMeridiem, startHour, startMeridiem]
    );

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- portal mount detection
        setIsMounted(true);
    }, []);

    useEffect(() => {
        const handlePointerDown = (event) => {
            const target = event.target;

            if (datePickerRef.current && !datePickerRef.current.contains(target)) {
                setIsDatePickerOpen(false);
            }

            if (categoryRef.current && !categoryRef.current.contains(target)) {
                setIsCategoryOpen(false);
            }

            if (timePickerRef.current && !timePickerRef.current.contains(target)) {
                setIsTimePickerOpen(false);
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
            return;
        }

        if (form.eventDate) {
            const selectedDate = new Date(`${form.eventDate}T12:00:00`);
            // eslint-disable-next-line react-hooks/set-state-in-effect -- align calendar view month with picked date
            setCalendarMonth(new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1));
        }
    }, [form.eventDate, isOpen]);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- mirror time picker selection into form state
        setForm(prev => ({ ...prev, time: timePreview }));
    }, [timePreview]);

    useEffect(() => {
        if (!isOpen) {
            // eslint-disable-next-line react-hooks/set-state-in-effect -- reset all modal form state on close
            setForm(INITIAL_FORM);
            setStartHour('');
            setStartMeridiem('');
            setEndHour('');
            setEndMeridiem('');
            setSuccessState(null);
            setIsDatePickerOpen(false);
            setIsCategoryOpen(false);
            setIsTimePickerOpen(false);
        }
    }, [isOpen]);

    const updateField = (field, value) => {
        setForm(prev => ({ ...prev, [field]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(form);
        setSuccessState({
            title: form.title.trim(),
            hasImage: Boolean(form.image)
        });
        setForm(INITIAL_FORM);
        setStartHour('');
        setStartMeridiem('');
        setEndHour('');
        setEndMeridiem('');
        setIsDatePickerOpen(false);
        setIsCategoryOpen(false);
        setIsTimePickerOpen(false);
    };

    const handleSelectDate = (date) => {
        updateField('eventDate', formatDateValue(date));
        setCalendarMonth(new Date(date.getFullYear(), date.getMonth(), 1));
        setIsDatePickerOpen(false);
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

    const handleCreateAnother = () => {
        setSuccessState(null);
    };

    if (!isMounted) {
        return null;
    }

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
                            .plan-event-scroll {
                                scrollbar-width: thin;
                                scrollbar-color: rgba(201,135,26,0.45) transparent;
                                overscroll-behavior: contain;
                            }
                            .plan-event-scroll::-webkit-scrollbar {
                                width: 4px;
                            }
                            .plan-event-scroll::-webkit-scrollbar-track {
                                background: transparent;
                                border-radius: 999px;
                            }
                            .plan-event-scroll::-webkit-scrollbar-thumb {
                                background: rgba(201,135,26,0.45);
                                border-radius: 999px;
                            }
                        `}</style>
                        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(201,135,26,0.2),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_26%)]" />

                        <div className="relative p-6 md:p-8 overflow-y-auto plan-event-scroll max-h-[calc(100vh-4rem)]">
                            <div className="mb-8 flex items-start justify-between gap-4">
                                <div>
                                    <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
                                        <Sparkles size={14} />
                                        Plan An Event
                                    </div>
                                    <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Create a community event</h2>
                                    <p className="mt-2 max-w-2xl text-sm text-white/60 md:text-base">
                                        Fill in the basics and we'll add it to the Events page and calendar for this session.
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/16 bg-white/6 text-white transition-colors hover:bg-white/12"
                                >
                                    <X size={18} />
                                </button>
                            </div>

                            <div className={successState ? 'pointer-events-none select-none blur-md saturate-50' : ''}>
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                        <label className="block">
                                            <span className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-white/50">
                                                <Tag size={14} className="text-[var(--accent)]" />
                                                Event Title
                                            </span>
                                            <input
                                                required
                                                value={form.title}
                                                onChange={(e) => updateField('title', e.target.value)}
                                                className={fieldClassName}
                                                placeholder="Enter event name"
                                            />
                                        </label>

                                        <div className="relative" ref={datePickerRef}>
                                            <span className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-white/50">
                                                <CalendarDays size={14} className="text-[var(--accent)]" />
                                                Event Date
                                            </span>
                                            <button
                                                type="button"
                                                onClick={() => setIsDatePickerOpen(prev => !prev)}
                                                className={`${fieldClassName} flex items-center justify-between text-left ${form.eventDate ? 'text-white' : 'text-white/45'}`}
                                            >
                                                <span>{formatDisplayDate(form.eventDate)}</span>
                                                <CalendarDays size={18} className="text-white/60" />
                                            </button>

                                            <AnimatePresence>
                                                {isDatePickerOpen && (
                                                    <motion.div
                                                        initial={{ opacity: 0, y: 10 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        exit={{ opacity: 0, y: 6 }}
                                                        className="absolute left-0 top-[calc(100%+12px)] z-30 w-full rounded-[28px] border border-[var(--accent-border)] bg-[rgba(14,14,14,0.98)] p-4 shadow-[0_24px_70px_rgba(0,0,0,0.45)]"
                                                    >
                                                        <div className="mb-4 flex items-center justify-between">
                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    setCalendarMonth(
                                                                        prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1)
                                                                    )
                                                                }
                                                                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/72 transition-colors hover:border-[var(--accent-border)] hover:text-white"
                                                            >
                                                                <ChevronLeft size={18} />
                                                            </button>
                                                            <div className="text-sm font-semibold uppercase tracking-[0.16em] text-white/80">
                                                                {calendarMonth.toLocaleString('en-US', { month: 'long', year: 'numeric' })}
                                                            </div>
                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    setCalendarMonth(
                                                                        prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1)
                                                                    )
                                                                }
                                                                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/72 transition-colors hover:border-[var(--accent-border)] hover:text-white"
                                                            >
                                                                <ChevronRight size={18} />
                                                            </button>
                                                        </div>

                                                        <div className="mb-3 grid grid-cols-7 gap-2">
                                                            {DAY_LABELS.map(day => (
                                                                <span
                                                                    key={day}
                                                                    className="text-center text-[11px] font-bold uppercase tracking-[0.16em] text-white/36"
                                                                >
                                                                    {day}
                                                                </span>
                                                            ))}
                                                        </div>

                                                        <div className="grid grid-cols-7 gap-2">
                                                            {calendarDays.map((date, index) => {
                                                                if (!date) {
                                                                    return <div key={`blank-${index}`} className="h-11" />;
                                                                }

                                                                const value = formatDateValue(date);
                                                                const isSelected = value === form.eventDate;
                                                                const isToday = value === formatDateValue(new Date());
                                                                const isDisabled = isBeforeToday(date);

                                                                return (
                                                                    <button
                                                                        key={value}
                                                                        type="button"
                                                                        disabled={isDisabled}
                                                                        onClick={() => handleSelectDate(date)}
                                                                        className={`h-11 rounded-2xl border text-sm font-semibold transition-all ${
                                                                            isSelected
                                                                                ? 'border-[var(--accent)] bg-[var(--accent)] text-black shadow-[0_10px_30px_var(--accent-glow)]'
                                                                                : isDisabled
                                                                                    ? 'cursor-not-allowed border-white/6 bg-white/[0.02] text-white/22'
                                                                                : isToday
                                                                                    ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-white'
                                                                                    : 'border-white/8 bg-white/[0.03] text-white/80 hover:border-white/18 hover:bg-white/[0.07]'
                                                                        }`}
                                                                    >
                                                                        {date.getDate()}
                                                                    </button>
                                                                );
                                                            })}
                                                        </div>

                                                        <div className="mt-4 flex items-center justify-between text-xs text-white/55">
                                                            <button
                                                                type="button"
                                                                onClick={() => updateField('eventDate', '')}
                                                                className="rounded-full px-3 py-1 transition-colors hover:bg-white/[0.06] hover:text-white"
                                                            >
                                                                Clear
                                                            </button>
                                                            <button
                                                                type="button"
                                                                onClick={() => handleSelectDate(getTodayDate())}
                                                                className="rounded-full px-3 py-1 transition-colors hover:bg-white/[0.06] hover:text-white"
                                                            >
                                                                Today
                                                            </button>
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>

                                        <label className="block md:col-span-2">
                                            <span className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-white/50">
                                                <Sparkles size={14} className="text-[var(--accent)]" />
                                                One-line Description
                                            </span>
                                            <input
                                                required
                                                value={form.description}
                                                onChange={(e) => updateField('description', e.target.value.slice(0, 120))}
                                                className={fieldClassName}
                                                placeholder="What is this event about? (max 120 chars)"
                                            />
                                        </label>

                                        <label className="block">
                                            <span className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-white/50">
                                                <MapPin size={14} className="text-[var(--accent)]" />
                                                Location
                                            </span>
                                            <input
                                                required
                                                value={form.location}
                                                onChange={(e) => updateField('location', e.target.value)}
                                                className={fieldClassName}
                                                placeholder="Venue or meeting point"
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
                                                        <div
                                                            className="plan-event-scroll max-h-[260px] space-y-2 overflow-y-auto pr-2"
                                                            onWheel={(event) => {
                                                                event.stopPropagation();
                                                            }}
                                                        >
                                                            {PLAN_EVENT_CATEGORIES.map(category => (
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

                                    </div>

                                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                        <div className="relative" ref={timePickerRef}>
                                            <span className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-white/50">
                                                <Tag size={14} className="text-[var(--accent)]" />
                                                Time
                                            </span>
                                            <button
                                                type="button"
                                                onClick={() => setIsTimePickerOpen(prev => !prev)}
                                                className={`${compactFieldButtonClassName} ${form.time ? 'text-white' : 'text-white/45'}`}
                                            >
                                                <span className="truncate">{form.time || 'Select time'}</span>
                                                <Clock3 size={18} className="shrink-0 text-white/60" />
                                            </button>

                                            <AnimatePresence>
                                                {isTimePickerOpen && (
                                                    <motion.div
                                                        initial={{ opacity: 0, y: 10 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        exit={{ opacity: 0, y: 6 }}
                                                        className="absolute left-0 top-[calc(100%+12px)] z-30 w-full rounded-[24px] border border-[var(--accent-border)] bg-[rgba(14,14,14,0.98)] p-3 shadow-[0_24px_70px_rgba(0,0,0,0.45)]"
                                                    >
                                                        <div className="grid gap-3">
                                                            <div>
                                                                <div className="mb-2 flex items-center gap-3">
                                                                    <p className="min-w-10 text-[11px] font-bold uppercase tracking-[0.16em] text-white/45">Start</p>
                                                                    <div className="grid flex-1 grid-cols-[1fr_72px] gap-2">
                                                                        <div className="relative">
                                                                            <select
                                                                                value={startHour}
                                                                                onChange={(e) => setStartHour(e.target.value)}
                                                                                className={selectClassName}
                                                                            >
                                                                                <option value="" className="bg-[#111]">Hour</option>
                                                                                {HOUR_OPTIONS.map(option => (
                                                                                    <option key={option} value={option} className="bg-[#111]">
                                                                                        {option}
                                                                                    </option>
                                                                                ))}
                                                                            </select>
                                                                            <ChevronDown size={16} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-white/55" />
                                                                        </div>
                                                                        <div className="relative">
                                                                            <select
                                                                                value={startMeridiem}
                                                                                onChange={(e) => setStartMeridiem(e.target.value)}
                                                                                className={selectClassName}
                                                                            >
                                                                                <option value="" className="bg-[#111]">AM/PM</option>
                                                                                {MERIDIEM_OPTIONS.map(option => (
                                                                                    <option key={option} value={option} className="bg-[#111]">
                                                                                        {option}
                                                                                    </option>
                                                                                ))}
                                                                            </select>
                                                                            <ChevronDown size={16} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-white/55" />
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            <div>
                                                                <div className="mb-2 flex items-center gap-3">
                                                                    <p className="min-w-10 text-[11px] font-bold uppercase tracking-[0.16em] text-white/45">End</p>
                                                                    <div className="grid flex-1 grid-cols-[1fr_72px] gap-2">
                                                                        <div className="relative">
                                                                            <select
                                                                                value={endHour}
                                                                                onChange={(e) => setEndHour(e.target.value)}
                                                                                className={selectClassName}
                                                                            >
                                                                                <option value="" className="bg-[#111]">Hour</option>
                                                                                {HOUR_OPTIONS.map(option => (
                                                                                    <option key={option} value={option} className="bg-[#111]">
                                                                                        {option}
                                                                                    </option>
                                                                                ))}
                                                                            </select>
                                                                            <ChevronDown size={16} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-white/55" />
                                                                        </div>
                                                                        <div className="relative">
                                                                            <select
                                                                                value={endMeridiem}
                                                                                onChange={(e) => setEndMeridiem(e.target.value)}
                                                                                className={selectClassName}
                                                                            >
                                                                                <option value="" className="bg-[#111]">AM/PM</option>
                                                                                {MERIDIEM_OPTIONS.map(option => (
                                                                                    <option key={option} value={option} className="bg-[#111]">
                                                                                        {option}
                                                                                    </option>
                                                                                ))}
                                                                            </select>
                                                                            <ChevronDown size={16} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-white/55" />
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            <div className="flex items-center justify-between pt-1">
                                                                <button
                                                                    type="button"
                                                                    onClick={() => {
                                                                        setStartHour('');
                                                                        setStartMeridiem('');
                                                                        setEndHour('');
                                                                        setEndMeridiem('');
                                                                    }}
                                                                    className="rounded-full px-3 py-1 text-xs text-white/55 transition-colors hover:bg-white/[0.06] hover:text-white"
                                                                >
                                                                    Clear
                                                                </button>
                                                                <button
                                                                    type="button"
                                                                    onClick={() => setIsTimePickerOpen(false)}
                                                                    className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-white"
                                                                >
                                                                    Done
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>

                                        <label className="block">
                                            <span className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-white/50">
                                                <Tag size={14} className="text-[var(--accent)]" />
                                                Price
                                            </span>
                                            <div className="relative">
                                                <input
                                                    value={form.price}
                                                    onChange={(e) => updateField('price', e.target.value)}
                                                    className={`${fieldClassName} pl-11 pr-20`}
                                                    placeholder="Optional price"
                                                />
                                                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold text-[var(--accent)]">
                                                    â‚¬
                                                </span>
                                                <button
                                                    type="button"
                                                    onClick={() => updateField('price', 'Free')}
                                                    className="absolute right-3 top-1/2 flex h-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/12 bg-white/[0.05] px-3 text-[11px] font-bold uppercase tracking-[0.08em] text-white/70 transition-colors hover:border-[var(--accent-border)] hover:text-white"
                                                >
                                                    Free
                                                </button>
                                            </div>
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
                                                <span className="truncate">{form.image ? 'Image selected' : 'Upload image'}</span>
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
                                            disabled={!form.eventDate || !form.time}
                                            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-4 text-sm font-bold uppercase tracking-[0.16em] text-black transition-all hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
                                        >
                                            Save Event
                                        </button>
                                        <button
                                            type="button"
                                            onClick={onClose}
                                            className="flex flex-1 items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.06] px-6 py-4 text-sm font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-white/[0.1]"
                                        >
                                            Cancel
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
                                                    <h3 className="text-lg font-bold text-white">Event created</h3>
                                                    <p className="mt-1 text-sm text-white/72">
                                                        <span className="font-semibold text-white">{successState.title}</span> was added successfully.
                                                    </p>
                                                    <p className="mt-2 text-xs text-white/52">
                                                        {successState.hasImage ? 'Image attached.' : 'No image uploaded.'}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="mt-5 flex gap-3">
                                                <button
                                                    type="button"
                                                    onClick={handleCreateAnother}
                                                    className="flex-1 rounded-full bg-[var(--accent)] px-4 py-3 text-xs font-bold uppercase tracking-[0.16em] text-black transition-all hover:scale-[1.02]"
                                                >
                                                    Plan Another
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={onClose}
                                                    className="flex-1 rounded-full border border-white/12 bg-white/[0.06] px-4 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-white/[0.1]"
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

export default PlanEventModal;
