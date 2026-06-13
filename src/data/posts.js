export const SEED_POSTS = [
  {
    id: 1,
    time: '10:30 AM',
    scope: 'All Arrivio',
    user: 'Board Game Night',
    handle: '@ All Arrivio',
    avatar: 'https://i.pravatar.cc/150?img=11',
    text: "Last night's meetup ♟️ Best session yet — Chess for 5 hours straight. Already planning the rematch.",
    image: 'https://images.unsplash.com/photo-1528819622765-d6bcf132f793?auto=format&fit=crop&q=80&w=1200',
    reactions: { 'yellow-square': 20 },
    comments: [
      { id: 1, user: 'Sarah', avatar: 'https://i.pravatar.cc/150?img=5', text: 'Chess is such a classic game ♟️ Count me in for the rematch! 😊', time: '11:00 AM' }
    ],
    likes: 20,
    commentCount: 8,
    shares: 0
  },
  {
    id: 2,
    time: '9:12 AM',
    scope: 'Brush & Canvas',
    user: 'Elena Rey',
    handle: '@elena.rey',
    avatar: 'https://i.pravatar.cc/150?img=9',
    text: "Studio 5 was packed for the watercolor session yesterday 🎨 First time using gouache and I'm hooked. Anyone want to swap palette tips?",
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=1200',
    reactions: { 'yellow-square': 14, 'heart': 6 },
    comments: [
      { id: 1, user: 'Marcus', avatar: 'https://i.pravatar.cc/150?img=3', text: 'Bring some to the next session — would love to see them in person!', time: '9:45 AM' },
      { id: 2, user: 'Diana', avatar: 'https://i.pravatar.cc/150?img=40', text: 'Try mixing a touch of yellow ochre with cobalt blue — it gives an amazing muted green.', time: '10:02 AM' }
    ],
    likes: 28,
    commentCount: 12,
    shares: 2
  },
  {
    id: 3,
    time: 'Yesterday',
    scope: 'The Code Lab',
    user: 'Marcus Thorne',
    handle: '@marcus.t',
    avatar: 'https://i.pravatar.cc/150?img=3',
    text: 'Shipped my first Rust CLI tool tonight 🦀 Got tired of grep-ing through Slack — wrote a little notifier instead. Thursday meetup demo if anyone wants the walkthrough.',
    image: null,
    reactions: { 'yellow-square': 33 },
    comments: [
      { id: 1, user: 'Alex', avatar: 'https://i.pravatar.cc/150?img=33', text: 'In. Will bring snacks.', time: '11:14 PM' }
    ],
    likes: 41,
    commentCount: 5,
    shares: 4
  },
  {
    id: 4,
    time: 'Yesterday',
    scope: 'Zen Garden',
    user: 'Sarah Chen',
    handle: '@sarah.c',
    avatar: 'https://i.pravatar.cc/150?img=5',
    text: 'Sunday morning circle ran a bit long — but that breathwork session was the calmest I have felt all week 🌿 Same time next week if anyone wants to join.',
    image: 'https://images.unsplash.com/photo-1545389336-cf090694435e?auto=format&fit=crop&q=80&w=1200',
    reactions: { 'yellow-square': 22, 'heart': 11 },
    comments: [
      { id: 1, user: 'Lila', avatar: 'https://i.pravatar.cc/150?img=20', text: 'Saving it on the calendar 🙏', time: '7:30 AM' },
      { id: 2, user: 'Jordan', avatar: 'https://i.pravatar.cc/150?img=12', text: "Bringing a friend who's new — hope that's ok!", time: '8:11 AM' }
    ],
    likes: 33,
    commentCount: 9,
    shares: 1
  },
  {
    id: 5,
    time: '2 days ago',
    scope: 'Film Buffs',
    user: 'Jordan Pelt',
    handle: '@jordan.p',
    avatar: 'https://i.pravatar.cc/150?img=12',
    text: 'Wong Kar-wai night was a vibe 🎬 In the Mood for Love still hits in 2026. Next Friday: Tarkovsky retrospective — Stalker first. Bring tea.',
    image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=1200',
    reactions: { 'yellow-square': 18 },
    comments: [
      { id: 1, user: 'Emily', avatar: 'https://i.pravatar.cc/150?img=44', text: 'YES. Counting down the days.', time: '9:00 PM' }
    ],
    likes: 25,
    commentCount: 6,
    shares: 3
  },
  {
    id: 6,
    time: '3 days ago',
    scope: 'All Arrivio',
    user: 'Building Ops',
    handle: '@ops',
    avatar: 'https://i.pravatar.cc/150?img=68',
    text: 'New espresso machine is live in the lobby lounge ☕ Bring your own cup or grab one from the rack. Beans rotate weekly — this week: Ethiopian Yirgacheffe.',
    image: null,
    reactions: { 'yellow-square': 47 },
    comments: [
      { id: 1, user: 'Marcus', avatar: 'https://i.pravatar.cc/150?img=3', text: 'Already had two. No regrets.', time: '8:22 AM' },
      { id: 2, user: 'Elena', avatar: 'https://i.pravatar.cc/150?img=9', text: 'This is the best update in months.', time: '9:11 AM' }
    ],
    likes: 62,
    commentCount: 18,
    shares: 5
  }
];

export const HERO_STORIES = [
  { id: 1, user: 'Sarah', avatar: 'https://i.pravatar.cc/150?img=5', img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80&w=400', label: 'Rooftop sunrise' },
  { id: 2, user: 'Marcus', avatar: 'https://i.pravatar.cc/150?img=3', img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=400', label: 'Lobby coffee' },
  { id: 3, user: 'Elena', avatar: 'https://i.pravatar.cc/150?img=9', img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=400', label: 'Pancake morning' },
  { id: 4, user: 'Jordan', avatar: 'https://i.pravatar.cc/150?img=12', img: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=400', label: 'Working hard' },
  { id: 5, user: 'Lila', avatar: 'https://i.pravatar.cc/150?img=20', img: 'https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&q=80&w=400', label: 'Sunset run' },
  { id: 6, user: 'Alex', avatar: 'https://i.pravatar.cc/150?img=33', img: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=400', label: 'Road trip' },
  { id: 7, user: 'Diana', avatar: 'https://i.pravatar.cc/150?img=40', img: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=400', label: 'Beach day' },
  { id: 8, user: 'Emily', avatar: 'https://i.pravatar.cc/150?img=44', img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=400', label: 'Waves' },
  { id: 9, user: 'Emily', avatar: 'https://i.pravatar.cc/150?img=46', img: 'https://images.unsplash.com/photo-1498623116890-37e912163d5d?auto=format&fit=crop&q=80&w=400', label: 'Forest walk' }
];
