import React from 'react';
import { motion } from 'framer-motion';

// Static mobile fallback for the SphereCarousel — no WebGL context, no
// useFrame loop, no drag physics. Six club photos arranged in a tilted grid
// that hints at the desktop sphere's "diverse community" feel.
const TILES = [
  { seed: 'arrivio-music-beats-0',    title: 'Music',     rotate: -8,  y: 10  },
  { seed: 'arrivio-painting-studio-2', title: 'Art',       rotate: 4,   y: -16 },
  { seed: 'arrivio-yoga-retreat-8',   title: 'Wellness',  rotate: -3,  y: 0   },
  { seed: 'arrivio-book-readers-5',   title: 'Books',     rotate: 6,   y: 12  },
  { seed: 'arrivio-tech-builders-4',  title: 'Tech',      rotate: -5,  y: -8  },
  { seed: 'arrivio-outdoor-hikers-7', title: 'Outdoors',  rotate: 9,   y: 14  },
];

const MobileHeroPoster = () => (
  <div className="relative w-full h-full flex items-center justify-center px-4">
    <div className="grid grid-cols-3 gap-3 w-full max-w-md">
      {TILES.map((tile, i) => (
        <motion.div
          key={tile.seed}
          initial={{ opacity: 0, y: 24, rotate: tile.rotate }}
          animate={{ opacity: 1, y: tile.y, rotate: tile.rotate }}
          transition={{ delay: 0.08 * i, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="aspect-square rounded-[18px] overflow-hidden relative"
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-strong)',
            boxShadow: '0 14px 32px rgba(0,0,0,0.35)',
          }}
        >
          <img
            src={`https://picsum.photos/seed/${tile.seed}/400/400`}
            alt={tile.title}
            loading="lazy"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 px-2 py-1 text-[9px] font-black uppercase tracking-[0.18em] text-white"
               style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.6), transparent)' }}>
            {tile.title}
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);

export default MobileHeroPoster;
