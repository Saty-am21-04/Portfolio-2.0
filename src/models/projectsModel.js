export const projectsModel = [
  {
    id: 'civicforge',
    featured: true,
    badge: 'Flagship · Backend Dev',
    status: 'In Active Development',
    title: 'CivicForge',
    tagline: 'Forging Data-Driven Constituency Progress',
    role: 'Backend Developer',
    description:
      'A dual-engine civic-tech ecosystem replacing manual administrative guesswork with empirical data analytics and rapid crowdsourced execution. Connects citizens, civic engineers, and representatives across three synchronized workspaces.',
    backendHighlights: [
      'Engineered Express.js & Node.js REST API endpoints serving both the SPA and geospatial grievance workflows.',
      'Integrated MongoDB Atlas 2dsphere geospatial indexing and Atlas Vector Search for semantic complaint clustering.',
      'Implemented JWT + bcrypt authentication, Cloudinary media pipelines, and AI/voice service orchestration (Google Gemini & ElevenLabs).',
    ],
    tags: [
      'Node.js',
      'Express.js',
      'MongoDB Atlas',
      'TypeScript',
      'React 19',
      'Tailwind CSS v4',
      'Google Gemini',
      'Cloudinary',
    ],
    links: {
      github: 'https://github.com/MONSTERBOY110/CivicForge',
      live: 'https://civic-forge.onrender.com/',
      liveLabel: 'Live Platform',
    },
    embeddable: true,
    accent: 'from-neon-cyan to-blue-500',
    screens: [
      {
        label: 'Platform Hero',
        caption: 'CivicForge overview linking citizens, engineers, and constituency decision-makers.',
        cloudinaryId: 'portfolio/civicforge-hero',
        fallbackUrl:
          'https://raw.githubusercontent.com/MONSTERBOY110/CivicForge/main/scereenshots/Hero.png',
      },
      {
        label: 'Citizen Hub',
        caption: 'Geotagged infrastructure reporting feed with multilingual voice & photo intake.',
        cloudinaryId: 'portfolio/civicforge-c1',
        fallbackUrl:
          'https://raw.githubusercontent.com/MONSTERBOY110/CivicForge/main/scereenshots/c1.png',
      },
      {
        label: 'Engineer Marketplace',
        caption: 'Open-source civic prototype registry paired to regional infrastructure deficits.',
        cloudinaryId: 'portfolio/civicforge-d1',
        fallbackUrl:
          'https://raw.githubusercontent.com/MONSTERBOY110/CivicForge/main/scereenshots/d1.png',
      },
      {
        label: 'Executive Heatmap',
        caption: 'AI-prioritized constituency urgency heatmap and automated funding blueprints.',
        cloudinaryId: 'portfolio/civicforge-e1',
        fallbackUrl:
          'https://raw.githubusercontent.com/MONSTERBOY110/CivicForge/main/scereenshots/e1.png',
      },
    ],
    architecture: [
      {
        layer: '01 · Citizen Ingestion Layer',
        detail:
          'Geotagged complaints via text, image, or voice; Gemini transcribes, classifies, scores distress, and generates semantic embeddings.',
      },
      {
        layer: '02 · MP Priority Matrix',
        detail:
          'MongoDB Atlas 2dsphere + Vector Search merge duplicate complaints by location & meaning into a live urgency heatmap.',
      },
      {
        layer: '03 · Civic Engineer Marketplace',
        detail:
          'Matches regional structural gaps with community prototypes and auto-generates data-backed funding proposals.',
      },
    ],
  },
  {
    id: 'dristi',
    featured: true,
    badge: 'Flagship · Backend Dev',
    status: 'In Active Development',
    title: 'Dristi',
    tagline: 'Crowd-Search System for Finding Lost Persons',
    role: 'Backend Developer',
    description:
      'A crowd-search system built to help locate a lost person in dense gatherings using either a reference photo or a natural-language description (English, romanised Hindi, and romanised Bengali), reconstructing cross-camera last-seen trails.',
    backendHighlights: [
      'Contributed to the FastAPI + Uvicorn backend powering video indexing, case registration, and search endpoints.',
      'Supported SQLite index storage integrating YOLO11n + ByteTrack person tracks, InsightFace embeddings, and OpenCLIP appearance vectors.',
      'Helped expose Server-Sent Events (SSE) live watchlist alerts and multilingual intake parsing APIs.',
    ],
    tags: [
      'Python',
      'FastAPI',
      'SQLite',
      'InsightFace',
      'YOLO11n',
      'OpenCLIP',
      'OpenCV',
      'Google Gemini',
    ],
    links: {
      github: 'https://github.com/MONSTERBOY110/DRISHTl',
      live: 'https://drishti-backend-yh74.onrender.com',
      liveLabel: 'Backend Service',
    },
    embeddable: false,
    accent: 'from-neon-pink to-purple-600',
    screens: [
      {
        label: 'System Architecture',
        caption:
          'End-to-end indexing and open-set search pipeline across CCTV feeds, SQLite, and FastAPI.',
        cloudinaryId: 'portfolio/dristi-arch',
        fallbackUrl:
          'https://raw.githubusercontent.com/MONSTERBOY110/DRISHTl/main/docs/arch.png',
      },
    ],
    architecture: [
      {
        layer: '01 · Offline Video Indexing',
        detail:
          'CCTV streams run through YOLO11n + ByteTrack tracking, InsightFace (buffalo_l) face extraction, and OpenCLIP embeddings stored in SQLite.',
      },
      {
        layer: '02 · Photo & Description Search',
        detail:
          'Open-set cosine similarity verifies face matches while text descriptions rank appearance leads labeled clearly as unverified.',
      },
      {
        layer: '03 · Trail & Live Watchlist',
        detail:
          'Orders sightings chronologically across cameras into a last-seen trail and pushes SSE alerts to volunteer endpoints.',
      },
    ],
  },
  {
    id: 'eventhub',
    featured: false,
    badge: 'Full-Stack · Co-Creator',
    title: 'EventHub',
    tagline: 'AI-Powered Event Management System',
    role: 'Full-Stack Developer',
    description:
      'A decoupled MERN event discovery and administration platform featuring Gemini-powered "Scan & Go" ID registration, personalized event recommendations, Supabase OTP verification, and role-based moderation with audit logs.',
    backendHighlights: [
      'Built decoupled Node.js & Express.js REST APIs backed by MongoDB and Mongoose.',
      'Implemented JWT + Supabase OTP multi-factor auth, RBAC (User, Moderator, Super Admin), and Nodemailer staff invitations.',
    ],
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'Google Gemini', 'JWT'],
    links: {
      github: 'https://github.com/Saty-am21-04/EventHub',
      live: 'https://eventhub-satyam.netlify.app/',
      liveLabel: 'Live App',
    },
    embeddable: true,
    accent: 'from-neon-lime to-emerald-500',
    screens: [
      {
        label: 'Discovery Feed',
        caption: 'High-contrast event discovery dashboard with AI-recommended listings.',
        cloudinaryId: 'portfolio/eventhub-welcome',
        fallbackUrl:
          'https://raw.githubusercontent.com/Saty-am21-04/EventHub/main/frontend/src/assets/image.png',
      },
      {
        label: 'AI Recommendations',
        caption: 'Gemini reasoning layer matching student profiles with relevant hackathons and events.',
        cloudinaryId: 'portfolio/eventhub-reco',
        fallbackUrl:
          'https://raw.githubusercontent.com/Saty-am21-04/EventHub/main/frontend/src/assets/image-1.png',
      },
      {
        label: 'Admin Console',
        caption: 'Role-based staff management, event CRUD, and security audit controls.',
        cloudinaryId: 'portfolio/eventhub-admin',
        fallbackUrl:
          'https://raw.githubusercontent.com/Saty-am21-04/EventHub/main/frontend/src/assets/image-5.png',
      },
    ],
    architecture: [
      {
        layer: '01 · React Glassmorphism SPA',
        detail: 'Responsive Netlify-hosted React & Tailwind interface with Framer Motion transitions.',
      },
      {
        layer: '02 · Express + RBAC API',
        detail: 'JWT + Supabase OTP authentication, staff invite workflows, and security audit logs.',
      },
      {
        layer: '03 · Gemini Multimodal Engine',
        detail: 'Extracts attendee fields from uploaded ID images and generates event recommendations.',
      },
    ],
  },
  {
    id: 'cineverse',
    featured: false,
    badge: 'Frontend · React SPA',
    title: 'CineVerse',
    tagline: 'Real-Time Movie Search Engine',
    role: 'Frontend Developer',
    description:
      'A responsive movie discovery interface built with React and Tailwind CSS, featuring debounced OMDb API querying, dynamic detail modals, and smooth Framer Motion interactions.',
    backendHighlights: [
      'Implemented debounced search requests to minimize redundant API calls during typing.',
      'Built custom accessible modal state management and responsive poster grid layouts.',
    ],
    tags: ['React.js', 'Tailwind CSS', 'OMDb API', 'Framer Motion'],
    links: {
      github: 'https://github.com/Saty-am21-04',
      live: null,
      liveLabel: null,
    },
    embeddable: false,
    accent: 'from-cyan-400 to-indigo-500',
    screens: [
      {
        label: 'Search Interface',
        caption: 'Debounced OMDb movie search with detail modal and dark glass UI.',
        cloudinaryId: 'portfolio/cineverse',
        fallbackUrl: '/images/cineverse.webp',
      },
    ],
    architecture: [
      {
        layer: '01 · Debounced Query Layer',
        detail: 'Delays OMDb fetch calls while typing to keep UI responsive and cut redundant requests.',
      },
      {
        layer: '02 · Detail Modal View',
        detail: 'Fetches extended movie metadata on card selection with Framer Motion transitions.',
      },
    ],
  },
];
