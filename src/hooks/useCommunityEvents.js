import { useCallback, useEffect, useMemo, useState } from 'react';
import { EVENT_CATEGORIES, EVENTS_DATA } from '../data/events';

const SESSION_EVENTS_KEY = 'arrivio-session-events';
const EVENTS_UPDATED_EVENT = 'arrivio-events-updated';

// PlannedEventInput shape:
// { title, eventDate, time, location, category, price, description, image? }

const CATEGORY_IMAGES = {
    Workshop: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&q=80&w=800",
    Networking: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800",
    Conference: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&q=80&w=800",
    Wellness: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800",
    Startup: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800",
    Art: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&q=80&w=800"
};

const getStoredEvents = () => {
    if (typeof window === 'undefined') {
        return [];
    }

    try {
        const raw = window.sessionStorage.getItem(SESSION_EVENTS_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
};

const saveStoredEvents = (events) => {
    if (typeof window === 'undefined') return;
    window.sessionStorage.setItem(SESSION_EVENTS_KEY, JSON.stringify(events));
    window.dispatchEvent(new Event(EVENTS_UPDATED_EVENT));
};

const buildSessionEvent = (input) => {
    const parsedDate = new Date(`${input.eventDate}T12:00:00`);
    const month = parsedDate.toLocaleString('en-US', { month: 'short' });
    const day = String(parsedDate.getDate()).padStart(2, '0');

    return {
        id: Date.now(),
        title: input.title.trim(),
        description: input.description?.trim() || '',
        city: 'Berlin',
        date: `${month} ${day}`,
        day,
        month,
        time: input.time.trim(),
        location: input.location.trim(),
        category: input.category,
        image: input.image?.trim() || CATEGORY_IMAGES[input.category] || CATEGORY_IMAGES.Workshop,
        rsvaCount: 0,
        price: input.price.trim() || 'Free'
    };
};

export const useCommunityEvents = () => {
    const [sessionEvents, setSessionEvents] = useState([]);

    useEffect(() => {
        const syncEvents = () => {
            setSessionEvents(getStoredEvents());
        };

        syncEvents();
        window.addEventListener(EVENTS_UPDATED_EVENT, syncEvents);
        window.addEventListener('storage', syncEvents);

        return () => {
            window.removeEventListener(EVENTS_UPDATED_EVENT, syncEvents);
            window.removeEventListener('storage', syncEvents);
        };
    }, []);

    const events = useMemo(() => [...EVENTS_DATA, ...sessionEvents], [sessionEvents]);

    const addEvent = useCallback((input) => {
        const newEvent = buildSessionEvent(input);
        const nextEvents = [...getStoredEvents(), newEvent];
        saveStoredEvents(nextEvents);
        setSessionEvents(nextEvents);
        return newEvent;
    }, []);

    const categories = useMemo(() => {
        const dynamic = events.map(event => event.category);
        return ['All', ...Array.from(new Set(dynamic.filter(Boolean)))];
    }, [events]);

    return {
        events,
        categories,
        addEvent
    };
};

export const PLAN_EVENT_CATEGORIES = EVENT_CATEGORIES.filter(category => category !== 'All');
