const yogaImageUrl = new URL('../assets/yoga.jpg', import.meta.url).href;
const filmBuffsImageUrl = new URL('../assets/film buffs.jpg', import.meta.url).href;
const canvasImageUrl = new URL('../assets/canvas.jpg', import.meta.url).href;

export const CLUBS_DATA = [
    {
        id: 1,
        name: "Pixel Perfect",
        category: "Tech",
        city: "Berlin",
        members: 1240,
        image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=800",
        description: "Digital art and UI/UX enthusiasts sharing critiques and resources.",
        isPrivate: false,
        isFeatured: true,
        longDescription: "Pixel Perfect brings together interface designers, product thinkers, and visual storytellers to review work, share inspiration, and sharpen design craft through community feedback.",
        meetingSchedule: "Every Tuesday, 7:00 PM - 9:00 PM",
        location: "Creative Lab Studio, Downtown Hub",
        focusAreas: ["UI critiques", "Design systems", "Portfolio reviews"],
        whatToExpect: ["Weekly live design feedback", "Prompt-based creative challenges", "Monthly guest sessions from product designers"]
    },
    {
        id: 2,
        name: "The Code Lab",
        category: "Tech",
        city: "Munich",
        members: 2100,
        image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800",
        description: "From React to Rust, we build future-proof software together.",
        isPrivate: false,
        isFeatured: true,
        longDescription: "The Code Lab is a builder-first community for developers who want to ship, learn, and collaborate. Sessions usually blend practical coding, mini demos, and peer problem-solving.",
        meetingSchedule: "Thursdays, 6:30 PM - 9:30 PM",
        location: "Launchpad Workspace, Hall B",
        focusAreas: ["Hack nights", "Frontend and backend labs", "Open-source collaboration"],
        whatToExpect: ["Hands-on coding sessions", "Project showcases", "Mentor-led debugging and architecture review"]
    },
    {
        id: 3,
        name: "Zen Garden",
        category: "Social",
        city: "Hamburg",
        members: 850,
        image: yogaImageUrl,
        description: "Mindfulness and yoga sessions for digital nomads and creatives.",
        isPrivate: true,
        isFeatured: false,
        longDescription: "Zen Garden is a slower, intentional circle focused on mindful connection. Members meet to recharge, reflect, and build healthier routines together in a calm social setting.",
        meetingSchedule: "Sundays, 8:00 AM - 10:00 AM",
        location: "East Park Lawn and Wellness Deck",
        focusAreas: ["Yoga flows", "Mindfulness circles", "Community wellness"],
        whatToExpect: ["Guided breathing and stretch sessions", "Small-group reflection prompts", "Seasonal outdoor meetups"]
    },
    {
        id: 4,
        name: "Film Buffs",
        category: "Media",
        city: "Cologne",
        members: 1560,
        image: filmBuffsImageUrl,
        description: "Weekly screenings and discussions on indie and classic cinema.",
        isPrivate: false,
        isFeatured: false,
        longDescription: "Film Buffs is for people who love cinema beyond casual watching. The club curates screenings, theme nights, and post-film conversations around craft, culture, and storytelling.",
        meetingSchedule: "Fridays, 7:30 PM - 10:30 PM",
        location: "Vintage Cinema Hall, Screening Room 2",
        focusAreas: ["Film screenings", "Director retrospectives", "Visual storytelling"],
        whatToExpect: ["Curated movie nights", "Short discussions after each screening", "Occasional member-led recommendations and reviews"]
    },
    {
        id: 5,
        name: "Brush & Canvas",
        category: "Art",
        city: "Heidelberg",
        members: 920,
        image: canvasImageUrl,
        description: "Pick up the brush and let creativity flow.",
        isPrivate: false,
        isFeatured: false,
        longDescription: "Brush & Canvas is an open art club for beginners and experienced painters alike. It focuses on creative practice, low-pressure experimentation, and collaborative making.",
        meetingSchedule: "Wednesdays, 5:30 PM - 8:00 PM",
        location: "Art House Collective, Studio 5",
        focusAreas: ["Painting practice", "Mixed media exploration", "Creative exercises"],
        whatToExpect: ["Themed art sessions", "Shared supply tables", "Group showcases and feedback walls"]
    },
    {
        id: 6,
        name: "Crypto Circle",
        category: "Finance",
        city: "Frankfurt",
        members: 1100,
        image: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?auto=format&fit=crop&q=80&w=800",
        description: "Analyzing blockchain trends and decentralized finance protocols.",
        isPrivate: true,
        isFeatured: false,
        longDescription: "Crypto Circle is a discussion-led finance community exploring blockchain, market trends, and decentralized tools with a balanced lens on risk, utility, and long-term thinking.",
        meetingSchedule: "Mondays, 7:00 PM - 8:45 PM",
        location: "Fintech Forum Room, North Wing",
        focusAreas: ["Market roundups", "Protocol breakdowns", "Crypto fundamentals"],
        whatToExpect: ["Weekly topic deep-dives", "Beginner-friendly explainers", "Panel-style discussion on trends and caution points"]
    }
];

export const CLUB_CATEGORIES = ["All", "Tech", "Art", "Social", "Media", "Finance"];
