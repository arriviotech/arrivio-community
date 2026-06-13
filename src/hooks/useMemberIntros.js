import { useCallback, useEffect, useMemo, useState } from 'react';

const INTROS_KEY = 'arrivio-member-intros';
const INTROS_UPDATED_EVENT = 'arrivio-member-intros-updated';

// MemberIntro shape:
// { id, ownerKey, createdAt, updatedAt, name, role, buildingNumber, area, bio, avatar }
// Input shape: { name, role, buildingNumber, area, bio, avatar? }

const safeParseArray = (raw) => {
    if (!raw) return [];
    try {
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
};

const getStoredIntros = () => {
    if (typeof window === 'undefined') return [];
    // Clear legacy localStorage data once if present to 'clear history'
    if (window.localStorage.getItem(INTROS_KEY)) {
        window.localStorage.removeItem(INTROS_KEY);
    }
    return safeParseArray(window.sessionStorage.getItem(INTROS_KEY));
};

const saveStoredIntros = (intros) => {
    if (typeof window === 'undefined') return;
    window.sessionStorage.setItem(INTROS_KEY, JSON.stringify(intros));
    window.dispatchEvent(new Event(INTROS_UPDATED_EVENT));
};

const getOwnerKey = (user) => (user?.email || user?.name || '').trim().toLowerCase();

const normalize = (value) => value.trim();

const buildIntro = (input, user, existing) => {
    const nowIso = new Date().toISOString();
    const ownerKey = getOwnerKey(user);
    const id = existing?.id ?? Date.now();
    const createdAt = existing?.createdAt ?? nowIso;
    const updatedAt = nowIso;

    return {
        id,
        ownerKey,
        createdAt,
        updatedAt,
        name: normalize(input.name),
        role: normalize(input.role),
        buildingNumber: normalize(input.buildingNumber),
        area: normalize(input.area),
        bio: normalize(input.bio),
        avatar: input.avatar || user?.avatar || existing?.avatar || 'https://i.pravatar.cc/150?img=11'
    };
};

export const useMemberIntros = () => {
    const [storedIntros, setStoredIntros] = useState([]);

    useEffect(() => {
        const sync = () => setStoredIntros(getStoredIntros());
        sync();

        window.addEventListener(INTROS_UPDATED_EVENT, sync);
        window.addEventListener('storage', sync);
        return () => {
            window.removeEventListener(INTROS_UPDATED_EVENT, sync);
            window.removeEventListener('storage', sync);
        };
    }, []);

    const intros = useMemo(() => {
        // Newest first for nicer UI in both Community and Daily.
        return [...storedIntros].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    }, [storedIntros]);

    const getIntroForUser = useCallback((user) => {
        const ownerKey = user ? getOwnerKey(user) : '';
        if (!ownerKey) return undefined;
        return getStoredIntros().find((intro) => intro.ownerKey === ownerKey);
    }, []);

    const upsertIntro = useCallback((input, user) => {
        const ownerKey = getOwnerKey(user);
        if (!ownerKey) {
            throw new Error('Missing user identifier (email/name) for intro owner');
        }

        const current = getStoredIntros();
        const existing = current.find((intro) => intro.ownerKey === ownerKey);
        const nextIntro = buildIntro(input, user, existing);
        const next = existing
            ? current.map((intro) => (intro.ownerKey === ownerKey ? nextIntro : intro))
            : [nextIntro, ...current];

        saveStoredIntros(next);
        setStoredIntros(next);
        return nextIntro;
    }, []);

    return {
        intros,
        upsertIntro,
        getIntroForUser
    };
};
