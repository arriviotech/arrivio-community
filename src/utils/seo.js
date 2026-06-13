export const SITE_NAME = 'Arrivio Community';

// Use as: pageTitle('Daily') → "Daily · Arrivio Community"
export const pageTitle = (pageName) => (pageName ? `${pageName} · ${SITE_NAME}` : SITE_NAME);
