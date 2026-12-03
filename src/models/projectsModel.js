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
        label: 'Control Room & CCTV Connect',
        caption:
          'Main control room for connecting RTSP/HTTP/phone camera feeds and searching missing persons by face or description.',
        cloudinaryId: 'portfolio/dristi-control-room',
        fallbackUrl: '/images/dristi-control-room.webp',
      },
      {
        label: 'DRISHTI 2.0 Volunteer Radar',
        caption:
          'Live SSE volunteer alert radar monitoring active CCTV & phone camera feeds for open missing-person cases.',
        cloudinaryId: 'portfolio/dristi-volunteer-radar',
        fallbackUrl: '/images/dristi-volunteer-radar.webp',
        fit: 'contain',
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
    badge: 'Frontend · React 19 SPA',
    title: 'CineVerse',
    tagline: 'Movie Search & Discovery Engine',
    role: 'Frontend Developer',
    description:
      'A responsive movie discovery application built with React 19, Vite 7, and Tailwind CSS, featuring instant OMDb search, 3+ character debounced autocomplete suggestions, detailed movie modals, and resilient poster SVG fallbacks.',
    backendHighlights: [
      'Implemented debounced autocomplete querying via custom useMovieSearch hook with Escape and outside-click dismissal.',
      'Built movie detail modals (IMDb rating, runtime, genre, cast, awards) with loading spinners and inline SVG fallback handling.',
    ],
    tags: ['React 19', 'Vite 7', 'Tailwind CSS', 'OMDb API'],
    links: {
      github: 'https://github.com/Saty-am21-04/CineVerse',
      live: 'https://cineverse-vha5.onrender.com/',
      liveLabel: 'Live App',
    },
    embeddable: true,
    accent: 'from-cyan-400 to-indigo-500',
    screens: [
      {
        label: 'Home & Movie Grid',
        caption: 'Curated dark-mode movie discovery grid powered by the OMDb REST API.',
        cloudinaryId: 'portfolio/cineverse-home',
        fallbackUrl:
          'https://raw.githubusercontent.com/Saty-am21-04/CineVerse/main/docs/screenshots/home.png',
      },
      {
        label: 'Live Autocomplete Search',
        caption: 'Debounced search bar surfacing real-time movie, series, and episode suggestions.',
        cloudinaryId: 'portfolio/cineverse-autocomplete',
        fallbackUrl:
          'https://raw.githubusercontent.com/Saty-am21-04/CineVerse/main/docs/screenshots/autocomplete.png',
      },
      {
        label: 'Movie Details Modal',
        caption: 'Expanded modal showing IMDb rating, release metadata, plot summary, director, cast, and awards.',
        cloudinaryId: 'portfolio/cineverse-modal',
        fallbackUrl:
          'https://raw.githubusercontent.com/Saty-am21-04/CineVerse/main/docs/screenshots/movie-modal.png',
      },
    ],
    architecture: [
      {
        layer: '01 · Debounced Query Hook',
        detail: 'Custom useMovieSearch hook handles instant grid queries and 3+ char autocomplete.',
      },
      {
        layer: '02 · Resilient Detail Modal',
        detail: 'Fetches extended movie metadata on click with accessible Escape dismissal and poster SVG fallback.',
      },
    ],
  },
];
