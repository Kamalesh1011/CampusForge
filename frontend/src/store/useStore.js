import { create } from 'zustand';

const useStore = create((set, get) => ({
    // ─── Auth State ───
    user: {
        id: 'usr_01HXYZ',
        name: 'Arjun Mehta',
        email: 'arjun@campusforge.ai',
        avatar: null,
        role: 'student',
        collegeName: 'IIT Bombay',
        department: 'Computer Science',
        year: '3rd Year',
        club: 'TechForge Club',
        language: 'en',
    },
    isAuthenticated: false,

    // ─── UI State ───
    sidebarCollapsed: false,
    activeModule: 'dashboard',
    language: 'en',
    notifications: [
        { id: 1, type: 'success', message: '🎉 Your TechFest 2026 poster is ready!', time: '2m ago', read: false },
        { id: 2, type: 'success', message: '✅ Campus Chatbot deployed successfully', time: '1h ago', read: false },
        { id: 3, type: 'info', message: '💬 3 new replies on your Hackathon post', time: '3h ago', read: true },
        { id: 4, type: 'warning', message: '⚠️ Deadline: HackIndia submission in 2 days', time: '1d ago', read: true },
    ],

    // ─── Campus Events ───
    campusEvents: [
        {
            id: 'evt_001',
            name: 'TechFest 2026',
            college: 'IIT Bombay',
            category: 'Techfest',
            date: 'March 15-17, 2026',
            registrations: '2,400+',
            status: 'active',
            color: '#8b5cf6',
            icon: '🚀',
            tags: ['Robotics', 'AI', 'Web3', 'Hackathon'],
            description: 'Asia\'s largest college techfest featuring 50+ events, hackathons, workshops and speaker sessions.',
        },
        {
            id: 'evt_002',
            name: 'HackIndia 2026',
            college: 'Pan India',
            category: 'Hackathon',
            date: 'March 20-22, 2026',
            registrations: '5,000+',
            status: 'active',
            color: '#6366f1',
            icon: '💻',
            tags: ['Hackathon', 'AI', 'Cloud', 'Prize Pool ₹10L'],
            description: 'India\'s biggest online hackathon with ₹10 Lakh prize pool. Open to all college students.',
        },
        {
            id: 'evt_003',
            name: 'Culturals Fest: Rendezvous',
            college: 'IIT Delhi',
            category: 'Culturals',
            date: 'April 5-7, 2026',
            registrations: '10,000+',
            status: 'active',
            color: '#ec4899',
            icon: '🎭',
            tags: ['Dance', 'Music', 'Theatre', 'Art'],
            description: 'North India\'s premier cultural festival. Music, dance, theatre, art, and fashion events for all.',
        },
        {
            id: 'evt_004',
            name: 'Research Symposium 2026',
            college: 'BITS Pilani',
            category: 'Workshop',
            date: 'April 12, 2026',
            registrations: '800+',
            status: 'upcoming',
            color: '#06b6d4',
            icon: '🔬',
            tags: ['Research', 'Papers', 'ML', 'Biotech'],
            description: 'Annual research symposium for undergraduate and postgraduate students to present papers.',
        },
        {
            id: 'evt_005',
            name: 'App Dev Workshop',
            college: 'VIT Vellore',
            category: 'Workshop',
            date: 'March 28, 2026',
            registrations: '1,200+',
            status: 'active',
            color: '#f59e0b',
            icon: '📱',
            tags: ['Flutter', 'React', 'AI Integration'],
            description: '2-day intensive workshop on building AI-powered mobile and web applications.',
        },
        {
            id: 'evt_006',
            name: 'E-Summit IIM Ahmedabad',
            college: 'IIM Ahmedabad',
            category: 'Summit',
            date: 'April 18-19, 2026',
            registrations: '3,000+',
            status: 'upcoming',
            color: '#10b981',
            icon: '🌟',
            tags: ['Startup', 'Entrepreneurship', 'Pitching'],
            description: 'Flagship entrepreneurship summit featuring startup pitches, case studies, and networking.',
        },
    ],

    // ─── Campus Community Posts ───
    communityPosts: [
        {
            id: 'post_001',
            author: 'Priya Nair',
            avatar: '👩‍💻',
            college: 'NIT Trichy · CSE',
            time: '1h ago',
            category: 'Hackathon',
            title: 'Won HackAI 2026! Here\'s how I built my project in 24 hours',
            body: 'Used CampusForge AI to generate my entire poster and pitch deck in under 10 minutes. Let me share the process...',
            likes: 148,
            replies: 32,
            saved: false,
            tags: ['HackAI', 'Winner', 'AI Tools'],
        },
        {
            id: 'post_002',
            author: 'Rahul Gupta',
            avatar: '👨‍🎨',
            college: 'SRCC Delhi · Economics',
            time: '3h ago',
            category: 'Design',
            title: 'Created 20 event posters for our Fest using CampusForge AI in 1 hour!',
            body: 'Our design team was panicking before TechFest. Used the Creative Studio to batch-generate themed posters...',
            likes: 292,
            replies: 64,
            saved: true,
            tags: ['Poster', 'Design', 'CreativeAI'],
        },
        {
            id: 'post_003',
            author: 'Sneha Krishnamurthy',
            avatar: '👩‍🔬',
            college: 'IISc Bangalore · Research Scholar',
            time: '6h ago',
            category: 'Research',
            title: 'AI-generated research summary saved me 12 hours of work',
            body: 'Used CampusForge to summarize 30 papers for my literature review. The AI even suggested citations...',
            likes: 356,
            replies: 87,
            saved: false,
            tags: ['Research', 'AI', 'Academic'],
        },
        {
            id: 'post_004',
            author: 'Aman Thakur',
            avatar: '👨‍🎤',
            college: 'Manipal · Music Club',
            time: '1d ago',
            category: 'Music',
            title: 'Generated background score for our short film using CampusForge Voice AI',
            body: 'Our film needed original music. The audio generation module created 5 tracks in different styles...',
            likes: 203,
            replies: 41,
            saved: false,
            tags: ['Music', 'Film', 'Audio AI'],
        },
    ],

    // ─── AI Projects ───
    aiProjects: [
        {
            id: 'proj_001',
            name: 'TechFest 2026 Chatbot',
            type: 'Chatbot App',
            status: 'Live',
            runs: 1243,
            color: '#10b981',
            icon: '🤖',
            desc: 'Campus event assistant chatbot built with No-Code App Maker',
        },
        {
            id: 'proj_002',
            name: 'Attendance Tracker',
            type: 'Campus App',
            status: 'Active',
            runs: 892,
            color: '#6366f1',
            icon: '📋',
            desc: 'AI-powered attendance tracker for club meetings',
        },
        {
            id: 'proj_003',
            name: 'Research Summarizer',
            type: 'AI Tool',
            status: 'Idle',
            runs: 247,
            color: '#f59e0b',
            icon: '📚',
            desc: 'Summarizes academic papers and suggests citations',
        },
    ],

    // ─── Templates ───
    templates: [
        { id: 't1', name: 'Event Poster', category: 'Design', icon: '🎨', uses: 4230 },
        { id: 't2', name: 'Club Chatbot', category: 'App', icon: '🤖', uses: 2180 },
        { id: 't3', name: 'Fest Brochure', category: 'Design', icon: '📄', uses: 1890 },
        { id: 't4', name: 'Research Summary', category: 'Academic', icon: '📚', uses: 3100 },
        { id: 't5', name: 'Registration App', category: 'App', icon: '📝', uses: 1650 },
        { id: 't6', name: 'Resume Checker', category: 'AI Tool', icon: '✅', uses: 5200 },
    ],

    // ─── Platform Stats ───
    stats: {
        studentsActive: '1.8 Lakh',
        aiProjectsCreated: '42,000+',
        campusEventsAIPowered: '1,200+',
        clubsOnPlatform: '8,500+',
    },

    // ─── Scraper State ───
    scraperStatus: 'idle',
    scraperResults: [],
    lastScraped: '2026-03-01 09:30 AM',

    // ─── Actions ───
    setSidebarCollapsed: (val) => set({ sidebarCollapsed: val }),
    setActiveModule: (module) => set({ activeModule: module }),
    setLanguage: (lang) => set({ language: lang }),
    login: () => set({ isAuthenticated: true }),
    logout: () => set({ isAuthenticated: false }),

    markAllRead: () => set(state => ({
        notifications: state.notifications.map(n => ({ ...n, read: true })),
    })),

    toggleSavePost: (postId) => set(state => ({
        communityPosts: state.communityPosts.map(p =>
            p.id === postId ? { ...p, saved: !p.saved } : p
        ),
    })),

    likePost: (postId) => set(state => ({
        communityPosts: state.communityPosts.map(p =>
            p.id === postId ? { ...p, likes: p.likes + 1 } : p
        ),
    })),

    runScraper: async () => {
        set({ scraperStatus: 'scraping', scraperResults: [] });
        await new Promise(r => setTimeout(r, 3000));
        set(() => ({
            scraperStatus: 'done',
            lastScraped: new Date().toLocaleString('en-IN'),
            scraperResults: [
                { source: 'devfolio.co', events: 18, hackathons: 12, status: 'ok' },
                { source: 'unstop.com', events: 34, hackathons: 9, status: 'ok' },
                { source: 'mlh.io', events: 7, hackathons: 22, status: 'ok' },
                { source: 'internshala.com', events: 15, internships: 88, status: 'ok' },
            ],
        }));
    },
}));

export default useStore;
