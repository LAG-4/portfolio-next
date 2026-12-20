
/** Describes one screenshot shown in a project's detail page gallery. */
export interface ProjectScreenshot {
    src: string;
    alt: string;
    caption?: string;
    orientation?: "portrait" | "landscape";
}

/** Describes one portfolio project shown on the homepage and project detail pages. */
export interface Project {
    id: string;
    title: string;
    tagline: string;
    description: string;
    metrics: string[];
    techStack: string[];
    screenshots?: ProjectScreenshot[];
    recognition?: string;
    impactFocus?: string;
    liveLink?: string;
    liveLabel?: string;
    appStore?: string;
    githubLink?: string;
}

/** Canonical portfolio project list ordered by current relevance. */
export const projectsData: Project[] = [
    {
        id: "doer",
        title: "Doer",
        tagline: "AI agents for everyday files.",
        impactFocus: "A desktop app for working with AI agents without setting up Git or opening a terminal.",
        description: "I forked T3 Code to see how much setup I could remove for someone who just wants help with a folder of files. Doer lets you start a chat right away, choose a folder when you need one, and use OpenCode without installing it yourself.",
        metrics: [
            "Added automatic installation on macOS and Windows, including a fallback when npm is missing.",
            "Built an adapter that detects the running OpenCode version and selects the v1 or v2 API.",
            "Added regression tests for startup, API routing and file editing permissions.",
        ],
        techStack: ["TypeScript", "Node.js", "React", "OpenCode"],
        screenshots: [
            {
                src: "/images/projects/doer/hero.webp",
                alt: "Doer desktop app showing a coding task in progress with a mobile companion view alongside it.",
                caption: "The desktop app and its mobile view.",
                orientation: "landscape",
            },
        ],
        recognition: "Independent fork of T3 Code",
        liveLink: "https://github.com/LAG-4/doer/releases",
        liveLabel: "Releases",
        githubLink: "https://github.com/LAG-4/doer",
    },
    {
        id: "learnai",
        title: "LearnAI",
        tagline: "Short, practical lessons on using AI.",
        impactFocus: "An AI course for people who want to use these tools at work and at home. Available on iOS and Android.",
        description: "I built LearnAI around tasks like drafting an email, preparing for an interview and checking a model’s answer. Each lesson gives you something to try. You can listen offline, check what you remember and come back to your progress.",
        metrics: [
            "Published on the App Store and Google Play, with 100+ downloads on Google Play.",
            "Expanded the course from 12 to 20 lessons with audio and short quizzes.",
            "Built a library of 32 reusable prompts and a Firestore feed for AI updates.",
        ],
        techStack: ["Flutter", "Riverpod", "Firebase", "Dart", "Firestore"],
        screenshots: [
            {
                src: "/images/projects/learnai/screen-1.webp",
                alt: "LearnAI home screen showing a lesson in progress, time saved and lessons completed.",
                caption: "A daily lesson at a glance.",
                orientation: "portrait",
            },
            {
                src: "/images/projects/learnai/screen-2.webp",
                alt: "LearnAI personal AI plan listing work tasks and the lessons that cover them.",
                caption: "A personal AI plan built around your week.",
                orientation: "portrait",
            },
            {
                src: "/images/projects/learnai/screen-3.webp",
                alt: "LearnAI lesson screen with a bar chart example answering a spreadsheet question.",
                caption: "Short lessons you can see.",
                orientation: "portrait",
            },
        ],
        appStore: "https://apps.apple.com/in/app/id6843052353",
        liveLink: "https://play.google.com/store/apps/details?id=com.lagaryan.learnai",
        liveLabel: "Google Play",
    },
    {
        id: "littlewish",
        title: "Littlewish",
        tagline: "Cards and invitations that open in a browser.",
        impactFocus: "Make a card or invitation on your phone and share it with a link or QR code. Guests can RSVP without installing an app.",
        description: "The editor and the website share a template catalog. I bundled the catalog with the Flutter app so people can browse designs and start editing offline. Once published, the same invitation opens in a browser on any device.",
        metrics: [
            "Connected the mobile editor and website to a shared Next.js and Convex backend.",
            "Added in-app publishing passes and Polar checkout on the web.",
            "Kept photo data out of routine text autosaves so typing doesn’t resend images.",
        ],
        techStack: ["Flutter", "Next.js", "Convex", "TypeScript", "Polar"],
        screenshots: [
            {
                src: "/images/projects/littlewish/home.webp",
                alt: "Littlewish home screen with a gift link banner and sample cards.",
                caption: "Start a card or invitation from your phone.",
                orientation: "portrait",
            },
            {
                src: "/images/projects/littlewish/designs.webp",
                alt: "Littlewish design gallery with love, birthday and festive card options.",
                caption: "Find a design that feels like them.",
                orientation: "portrait",
            },
            {
                src: "/images/projects/littlewish/look.webp",
                alt: "Littlewish editor on the Look step with a bouquet preview and flower choices.",
                caption: "Pick their favourite flowers and look.",
                orientation: "portrait",
            },
        ],
        appStore: "https://apps.apple.com/in/app/id6842538727",
        liveLink: "https://littlewish.online",
    },
    {
        id: "liftmaxx",
        title: "LiftMaxx",
        tagline: "Workouts built around your gym.",
        impactFocus: "A workout planner that adapts to your equipment, training goals and previous sets. In beta on iOS and Android.",
        description: "Choose the equipment you have, how often you lift and how long you want to spend in the gym. LiftMaxx builds a routine and uses the sets you log to adjust your weight and rep targets for the next session.",
        metrics: [
            "Generated four-week plans for two to six sessions a week.",
            "Added warm-up sets, progression targets and subscription management.",
            "Distributed beta builds through TestFlight and Google Play internal testing.",
        ],
        techStack: ["Flutter", "Dart", "In-app purchases"],
        screenshots: [
            {
                src: "/images/projects/liftmaxx/workout.webp",
                alt: "LiftMaxx workout screen showing a program day and exercise list.",
                caption: "Training days built around your equipment.",
                orientation: "portrait",
            },
            {
                src: "/images/projects/liftmaxx/set-log.webp",
                alt: "LiftMaxx set logging screen with weight, reps and RIR keypad.",
                caption: "Log sets and effort as you train.",
                orientation: "portrait",
            },
            {
                src: "/images/projects/liftmaxx/levels.webp",
                alt: "LiftMaxx weekly volume screen with muscle groups and set targets.",
                caption: "Weekly volume by muscle group.",
                orientation: "portrait",
            },
            {
                src: "/images/projects/liftmaxx/summary.webp",
                alt: "LiftMaxx workout summary with duration, volume, records and muscles worked.",
                caption: "Records and volume from each session.",
                orientation: "portrait",
            },
        ],
        recognition: "Beta",
        liveLink: "https://liftmaxx.lagaryan.click",
    },
    {
        id: "hyd-cafe-finder",
        title: "Hyd Cafe Finder",
        tagline: "Data-Driven Venue Discovery & Real-Time Offers",
        description:
            "A 'NomadList-style' discovery platform for Hyderabad's best cafes and bars. Built with Next.js 15 and Convex, it features a curated ranking system based on WiFi, safety, and work-friendliness. Includes a custom 'Trivago-style' scraper that aggregates real-time food delivery offers from Zomato/Swiggy.",
        metrics: [
            "100+ Curated Venues",
            "Real-time Offer Aggregation",
            "Multi-dimensional Ranking System",
            "Custom Anti-blocking Scraper",
        ],
        techStack: [
            "Next.js 15",
            "React 19",
            "Tailwind CSS v4",
            "Convex DB",
            "TypeScript",
            "Cheerio",
        ],
        impactFocus: "Helping remote workers and foodies find the perfect venue with data-backed insights and real-time savings.",
        liveLink: "https://cafefinder-hyd.vercel.app/",
    },
    {
        id: "quantum-finance-screener",
        title: "Quantum Finance - AI Stock Screener",
        tagline: "AI-Powered Market Analysis & Financial Insights",
        description:
            "An advanced stock market analysis and financial insights platform built with Streamlit, featuring a modern glassmorphism UI. It leverages multiple AI agents (powered by Google Gemini and Groq's Llama models via the `agno` library) to provide comprehensive stock analysis, including fundamentals, analyst recommendations, technical indicators, recent news impact, and an interactive AI financial assistant. The tool integrates YFinance for financial data and DuckDuckGo for web searches, presenting all information in structured tables and interactive charts.",
        metrics: [],
        techStack: [
            "Streamlit",
            "Python",
            "agno library",
            "Google Gemini",
            "Groq API (Llama)",
            "YFinanceTools",
            "DuckDuckGoTools",
            "Custom CSS",
            "dotenv",
        ],
        impactFocus: "Empowering investors with AI-driven, real-time financial data analysis and decision support.",
        liveLink: "https://finance-agent-three.vercel.app/",
        githubLink: "https://github.com/LAG-4/finance_agent",
    },
    {
        id: "ecoroom",
        title: "EcoRoom",
        tagline: "Sustainable Living Marketplace & Renovation Wizard",
        description:
            "A modern marketplace connecting homeowners with eco-friendly interior designers and sustainable home goods. Features a complex multi-step renovation wizard for lead generation and a fully functional client-side e-commerce shop for green home upgrades.",
        metrics: [
            "Multi-step Renovation Wizard",
            "Full E-commerce Flow",
            "Sustainable Vendor Matching",
            "Modern 'Bleeding-edge' UI",
        ],
        techStack: [
            "Next.js 15.4",
            "React 19",
            "Tailwind CSS v4",
            "Shadcn/UI",
            "TypeScript",
            "Lucide React",
        ],
        impactFocus: "Making sustainable home living accessible through a streamlined digital renovation and shopping experience.",
        liveLink: "https://ecoroom.vercel.app",
        githubLink: "https://github.com/LAG-4/ecoroom.git",
    },
    {
        id: "ai-assistant-hub",
        title: "AI Assistant Hub",
        tagline: "Multi-purpose AI Interface: Finance, SQL, & Advisory",
        description:
            "A Streamlit-based multi-modal AI application integrating Gemini 2.5 Flash. Features include a real-time financial analyst with stock screening, a natural language SQL query engine for database interaction, and an 'AI Advisors Council' where 6 distinct personas provide simultaneous life advice.",
        metrics: [
            "3 Distinct AI Modes",
            "Real-time Stock Analysis",
            "Natural Language to SQL",
            "Parallel Persona Querying",
        ],
        techStack: [
            "Streamlit",
            "Python",
            "Google Gemini 2.5",
            "LangChain",
            "Agno (Phidata)",
            "SQLAlchemy",
            "Asyncio",
        ],
        impactFocus: "Ask questions about a SQL database in plain English or use a separate agent to fetch live stock data.",
        liveLink: "https://multipurpose-ai.streamlit.app/",
        githubLink: "https://github.com/LAG-4/chat-sql.git",
    },
    {
        id: "shesafe",
        title: "SheSafe",
        tagline: "Campus safety alerts from a wearable.",
        description: "Our team built SheSafe for Smart India Hackathon 2023. We connected an IoT wearable to a Flutter app so students could trigger an emergency alert and share their location with campus responders.",
        metrics: ["Real-time alerts and location sharing", "In-app chatbot", "IoT wearable integration"],
        techStack: ["Flutter", "Firebase", "Arduino", "Dart", "Google Maps API"],
        recognition: "National winner · Smart India Hackathon 2023",
        impactFocus: "A campus safety app that connects wearable alerts with real-time location sharing.",
        githubLink: "https://github.com/LAG-4/sih",
    },
    {
        id: "gaias-touch",
        title: "Gaia's Touch",
        tagline: "Connecting Hearts, Changing Lives - Bridging Volunteers & NGOs",
        description:
            "Gaia's Touch is a comprehensive mobile platform developed using Flutter for the frontend and Spring Boot for the backend, designed to seamlessly connect volunteers with NGOs. It features intuitive user registration/login, dynamic NGO discovery via SDGs and location, efficient volunteer request matching, and secure in-app donations integrated with Google Pay. The platform underwent rigorous unit, integration, and API testing.",
        metrics: [
            "50% Donation Increase",
            "Smooth User Registration & Login Flow",
            "Dynamic NGO Discovery (SDG & Location-based)",
        ],
        techStack: [
            "Flutter",
            "Dart",
            "Spring Boot",
            "Java",
            "JPA (Hibernate)",
            "MySQL",
            "Google Pay API",
            "Postman",
        ],
        impactFocus: "Seamlessly connecting volunteers with NGOs to foster community engagement and support sustainable development goals.",
        liveLink: "#",
        githubLink: "https://github.com/LAG-4/gaias-new",
    },
    {
        id: "ai-news-reporter",
        title: "AI News Reporter Agent",
        tagline: "Automated AI News, Delivered Daily",
        description:
            "A Python-based AI agent that automatically researches and compiles the top 10 latest news and breakthroughs in Artificial Intelligence. It leverages the `agno` library, Google's Gemini model for synthesis, and DuckDuckGo for comprehensive web and news searches. The agent generates a structured Markdown report daily, complete with citations.",
        metrics: [
            "Generates Top 10 AI News Items",
            "Daily Markdown Report Output",
            "Automated Research & Synthesis",
            "Proper Source Citation",
        ],
        techStack: [
            "Python",
            "agno library",
            "Google Gemini",
            "DuckDuckGo Tools",
            "Markdown",
            "dotenv",
        ],
        impactFocus: "Automated AI Trend Tracking & Reporting",
        githubLink: "https://github.com/LAG-4/ai-newsletter-via-agent",
    },
    {
        id: "health-trends-bot",
        title: "Health & Wellness Trends Discord Bot",
        tagline: "Your AI Assistant for Viral Health Content Ideas",
        description:
            "A Python-based Discord bot designed to identify trending health and wellness topics and generate engaging content ideas for Instagram Reels and YouTube Shorts. It uses the `phi-agent` library with Groq's Llama3 model for AI capabilities, DuckDuckGo for web research, and `discord.py` for bot functionality. Features include automated daily trend reports and on-demand content idea generation via commands.",
        metrics: [
            "Identifies Health/Wellness Trends",
            "Generates Instagram Reel/Short Ideas",
            "Automated Daily Discord Reports",
            "Interactive Bot Commands (`!trends`, `!video_idea`)",
            "Includes Hashtags & Source Links",
        ],
        techStack: [
            "Python",
            "discord.py",
            "phi-agent",
            "Groq API (Llama3)",
            "DuckDuckGo",
            "agno DiscordTools",
            "dotenv",
        ],
        impactFocus: "Automating Health Content Creation & Trend Spotting",
        githubLink: "https://github.com/LAG-4/ai-agent-discord-bot",
    },
    {
        id: "voice-car",
        title: "Voice-Controlled Car",
        tagline: "The Future of Transportation",
        description:
            "Innovative project integrating Google Assistant for vehicle control via voice commands, showcasing hardware-software fusion.",
        metrics: ["90% voice command accuracy"],
        techStack: ["Raspberry Pi", "IoT", "Voice AI", "IFTTT", "Google Assistant", "Relay Motors", "RaspberryPI Car Kit"],
        impactFocus: "Hardware-software fusion",
        liveLink: "#",
        githubLink: "#",
    },
    {
        id: "nailbar-by-kritika",
        title: "Nail Bar by Kritika",
        tagline: "Client Website, Local SEO & Google Business Management",
        description:
            "Designed, built, and maintain the full-stack website for Nail Bar by Kritika, a nail salon and academy in Karnal. The site includes service landing pages, original guides, WhatsApp booking, galleries, structured data, and crawlable discovery files. I also set up and manage the Google Business Profile, with the business information and website optimized for local search and discoverability.",
        metrics: [
            "6 Search-focused Service Pages",
            "6 Original Nail-care Guides",
            "Google Business Profile Setup & Management",
            "Local SEO, Structured Data & Sitemap",
            "WhatsApp Booking & Google Maps Integration",
        ],
        techStack: [
            "Next.js 16",
            "React 19",
            "TypeScript",
            "CSS",
            "JSON-LD",
            "Vercel",
            "Google Business Profile",
        ],
        recognition: "Client Project",
        impactFocus: "Giving a local salon a fast, searchable booking site and a consistent presence across Google Search and Maps.",
        liveLink: "https://nailbar-black.vercel.app",
    },
];
