import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { Ticket, ChevronLeft, ChevronRight, Clock3, MapPin, X } from 'lucide-react';
import { useCommunityEvents } from '../../hooks/useCommunityEvents';


const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WEEK_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const EVENT_YEAR = 2026;

const getEventDate = (month, day) => {
    const monthIndex = MONTHS.indexOf(month);
    return new Date(EVENT_YEAR, monthIndex, Number(day));
};

const HomeEventsCalendar = ({ isOpen, onClose }) => {
    const navigate = useNavigate();
    const lockedScrollYRef = useRef(0);
    const [isMounted, setIsMounted] = useState(false);
    const { events } = useCommunityEvents();

    const sortedEvents = useMemo(
        () => [...events].sort((a, b) => getEventDate(a.month, a.day).getTime() - getEventDate(b.month, b.day).getTime()),
        [events]
    );
    const initialMonth = useMemo(() => getEventDate(sortedEvents[0].month, sortedEvents[0].day), [sortedEvents]);
    const [visibleMonth, setVisibleMonth] = useState(() => new Date(initialMonth.getFullYear(), initialMonth.getMonth(), 1));
    const [selectedDateKey, setSelectedDateKey] = useState(() => `${sortedEvents[0].month}-${sortedEvents[0].day}`);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- portal mount detection
        setIsMounted(true);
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

    const eventsByDate = useMemo(() => {
        return sortedEvents.reduce((acc, event) => {
            const key = `${event.month}-${event.day}`;
            if (!acc[key]) {
                acc[key] = [];
            }
            acc[key].push(event);
            return acc;
        }, {});
    }, [sortedEvents]);

    const selectedEvents = eventsByDate[selectedDateKey] ?? [];
    const monthLabel = visibleMonth.toLocaleString('en-US', { month: 'long', year: 'numeric' });

    const daysInMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 0).getDate();
    const firstDayOffset = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), 1).getDay();
    const calendarCells = Array.from({ length: firstDayOffset + daysInMonth }, (_, index) => {
        if (index < firstDayOffset) {
            return null;
        }

        const dayNumber = index - firstDayOffset + 1;
        const monthKey = `${MONTHS[visibleMonth.getMonth()]}-${String(dayNumber).padStart(2, '0')}`;
        return {
            dayNumber,
            monthKey,
            events: eventsByDate[monthKey] ?? []
        };
    });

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
                    className="fixed inset-0 z-[220] flex items-center justify-center bg-black/70 p-4 backdrop-blur-xl"
                >
                    <motion.div
                        initial={{ opacity: 0, y: 32, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 24, scale: 0.98 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        onClick={(e) => e.stopPropagation()}
                        className="relative max-h-[90vh] flex flex-col w-full max-w-5xl overflow-hidden rounded-[32px] border border-white/12 bg-[rgba(8,8,8,0.92)] text-white shadow-[0_30px_90px_rgba(0,0,0,0.45)]"
                    >
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(201,135,26,0.18),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_28%)] pointer-events-none" />
                        <div className="relative grid flex-1 min-h-0 grid-cols-1 xl:grid-cols-[1.35fr_0.75fr]">
                            <div className="overflow-y-auto border-b border-white/10 p-4 md:p-5 xl:border-b-0 xl:border-r">
                                <div className="mb-6 flex items-start justify-between gap-4">
                                    <div>
                                        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
                                            <Ticket size={14} />
                                            Community Calendar
                                        </div>
                                        <h3 className="text-3xl font-bold tracking-tight md:text-[2.6rem]">Arrivio Event Calendar</h3>
                                        <p className="mt-2 max-w-lg text-sm text-white/60 md:text-[15px]">
                                            Explore the same events listed on the Events page, mapped by date and time in one clean view.
                                        </p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={onClose}
                                        className="flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/6 text-white/80 transition-colors hover:bg-white/12 hover:text-white"
                                    >
                                        <X size={18} />
                                    </button>
                                </div>

                                <div className="mb-5 flex items-center justify-between gap-4">
                                    <button
                                        type="button"
                                        onClick={() => setVisibleMonth(new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() - 1, 1))}
                                        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/6 transition-colors hover:bg-white/12"
                                    >
                                        <ChevronLeft size={18} />
                                    </button>
                                    <div className="text-center">
                                        <div className="mt-1 text-xl font-semibold tracking-tight md:text-2xl">{monthLabel}</div>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => setVisibleMonth(new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 1))}
                                        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/6 transition-colors hover:bg-white/12"
                                    >
                                        <ChevronRight size={18} />
                                    </button>
                                </div>

                                <div className="grid grid-cols-7 gap-x-1 gap-y-1 text-center">
                                    {WEEK_DAYS.map(day => (
                                        <div key={day} className="pb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-white/38">
                                            {day}
                                        </div>
                                    ))}
                                    {calendarCells.map((cell, index) => {
                                        if (!cell) {
                                            return <div key={`empty-${index}`} className="h-[62px] rounded-[18px] border border-transparent" />;
                                        }

                                        const isActive = selectedDateKey === cell.monthKey;
                                        const hasEvents = cell.events.length > 0;

                                        return (
                                            <button
                                                key={cell.monthKey}
                                                type="button"
                                                onClick={() => setSelectedDateKey(cell.monthKey)}
                                                className={`group h-[62px] rounded-[20px] border p-1.5 text-left transition-all ${
                                                    isActive
                                                        ? 'border-[var(--accent)] bg-[var(--accent)] text-black shadow-[0_18px_48px_var(--accent-glow)]'
                                                        : hasEvents
                                                            ? 'border-white/12 bg-white/6 hover:border-[var(--accent)] hover:bg-white/10'
                                                            : 'border-white/6 bg-white/[0.03] text-white/30'
                                                }`}
                                            >
                                                <div className="flex h-full flex-col justify-between">
                                                    <span className={`text-sm font-bold md:text-base ${isActive ? 'text-black' : 'text-white'}`}>{cell.dayNumber}</span>
                                                    {cell.events.length > 0 && (
                                                        <div
                                                            className={`truncate rounded-full px-1.5 py-1 text-[8px] font-bold uppercase tracking-[0.1em] ${
                                                                isActive
                                                                    ? 'bg-black/10 text-black'
                                                                    : 'bg-[var(--accent-soft)] text-[var(--accent)]'
                                                            }`}
                                                        >
                                                            {cell.events.length === 1 ? '1 Event' : `${cell.events.length} Events`}
                                                        </div>
                                                    )}
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            <div className="flex max-h-[calc(100vh-7rem)] flex-col bg-white/[0.03]">
                                <div className="border-b border-white/10 p-4 md:p-5">
                                    <div className="text-xs uppercase tracking-[0.22em] text-white/45">Selected Day</div>
                                    <div className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">
                                        {selectedEvents.length > 0
                                            ? `${selectedEvents[0].month} ${selectedEvents[0].day}`
                                            : monthLabel}
                                    </div>
                                    <p className="mt-2 text-sm text-white/60">
                                        {selectedEvents.length > 0
                                            ? `${selectedEvents.length} event${selectedEvents.length > 1 ? 's' : ''} scheduled`
                                            : 'Select a highlighted date to inspect the event lineup.'}
                                    </p>
                                </div>

                                <div className="flex-1 space-y-3 overflow-y-auto p-5 md:p-6">
                                    {selectedEvents.length > 0 ? (
                                        selectedEvents.map(event => (
                                            <button
                                                key={event.id}
                                                type="button"
                                                onClick={() => {
                                                    onClose();
                                                    navigate(`/events?event=${encodeURIComponent(event.title)}`);
                                                }}
                                                className="w-full rounded-[24px] border border-white/12 bg-white/6 p-4 text-left transition-all hover:border-[var(--accent)] hover:bg-white/10"
                                            >
                                                <div className="mb-3 flex items-start justify-between gap-4">
                                                    <div>
                                                        <div className="mb-2 inline-flex rounded-full bg-[var(--accent-soft)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
                                                            {event.category}
                                                        </div>
                                                        <h4 className="text-lg font-bold tracking-tight md:text-xl">{event.title}</h4>
                                                    </div>
                                                    <span className="rounded-full border border-white/12 px-3 py-1 text-xs font-bold text-[var(--accent)]">
                                                        {event.price}
                                                    </span>
                                                </div>
                                                <div className="space-y-3 text-sm text-white/72">
                                                    <div className="flex items-center gap-3">
                                                        <Clock3 size={16} className="text-[var(--accent)]" />
                                                        <span>{event.time}</span>
                                                    </div>
                                                    <div className="flex items-center gap-3">
                                                        <MapPin size={16} className="text-[var(--accent)]" />
                                                        <span>{event.location}</span>
                                                    </div>
                                                </div>
                                            </button>
                                        ))
                                    ) : (
                                        <div className="rounded-[28px] border border-dashed border-white/12 bg-white/[0.03] p-8 text-center text-white/50">
                                            No events on this date in the current calendar.
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>,
        document.body
    );
};

export default HomeEventsCalendar;
