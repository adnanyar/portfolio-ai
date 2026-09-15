const PROJECTS = [
    {
        slug: "psx-analyst",
        title: "PSX Analyst",
        titleLines: ["PSX Analyst", "Equity Desk & AI Copilot"],
        accentLine: 0,
        subtitle:
            "An institutional research terminal for the Pakistan Stock Exchange — daily OHLCV, filing OCR, and a tool-calling market copilot.",
        role: "Full-Stack Architect & AI Engineer",
        index: "Project 01",
        tags: ["Fintech / PSX", "SysMalla", "AI Copilot"],
        image:
            "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/psx-cover.png",
        stack: ["Next.js", "Django", "Celery", "pgvector"],
        overview: {
            heading: "Raw filings, turned into a desk",
            body: "PSX Analyst is an institutional equity research and market intelligence terminal for Pakistan Stock Exchange listings. It bridges unstructured exchange filings with quantitative modeling — market depth, multi-factor risk, and an agentic AI copilot in one place.",
        },
        problem: {
            kicker: "Raw market data is not a desk.",
            headline: ["Unstructured filings.", "No single terminal"],
            summary:
                "Analysts were stitching OHLCV, board states, and scanned corporate reports by hand — with no shared engine for risk, stress, or cited retrieval.",
            details: [
                "Daily prices, live boards, and disclosures lived in separate pipelines. Restarting a scraper during a busy session meant gaps. Scanned annual reports were not searchable.",
                "There was no institutional terminal that could score risk, run shock scenarios, and answer ticker-bound questions against live financials in one place.",
            ],
        },
        solves: {
            headline: ["What this desk", "Actually does"],
            items: [
                {
                    title: "Data Pipeline",
                    description:
                        "Celery and Redis collectors ingest listings, board states, and OHLCV back to 2022 — resumable workers, checkpoints, and late ack so a busy session does not drop data.",
                },
                {
                    title: "OCR & Vector Search",
                    description:
                        "Filings land in Cloudflare R2, then PyMuPDF and Tesseract extract text. Chunks embed into pgvector for cited semantic search across audited packs.",
                },
                {
                    title: "Risk & Stress Engines",
                    description:
                        "A 0–100 composite score (market, balance sheet, disclosure tone), shock scenarios, SMA desks, and HHI portfolio concentration.",
                },
                {
                    title: "Pulse AI Copilot",
                    description:
                        "An in-terminal OpenAI agent with 50+ database tools — not a free-chat bot. It binds to the active ticker, screen, and date.",
                },
                {
                    title: "Ops Control Room",
                    description:
                        "Live Celery, Redis, and collector telemetry, plus runtime throttles and API keys without a redeploy.",
                },
            ],
        },
        architecture: {
            headline: ["One desk,", "Live market intelligence"],
            image:
                "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-4/Software_architecture_flow_diagram_2K_20260913030407.jpeg",
        },
        walkthrough: {
            headline: ["Every screen,", "One desk"],
            subtitle:
                "Markets, filings, risk, and Pulse — the institutional terminal from daily summary to sector scorecards.",
            groups: [
                {
                    title: "Terminal",
                    images: [
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-4/summary.jpeg",
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-4/trading-panel.jpeg",
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-4/market-watch.jpeg",
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-4/sector-watch.jpeg",
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-4/listed-company.jpeg",
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-4/company-announcements.jpeg",
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-4/financial-reports.jpeg",
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-4/session-heat.jpeg",
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-4/company-risk.jpeg",
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-4/historical.jpeg",
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-4/sector.jpeg",
                    ],
                },
            ],
        },
    },
    {
        slug: "soma",
        title: "SOMA",
        titleLines: ["SOMA", "On-Demand Marketplace"],
        accentLine: 0,
        subtitle:
            "A Ghana-focused marketplace for errands, local shops, social commerce, wallet escrow, and a live ops war room.",
        role: "Fullstack Developer",
        index: "Project 02",
        tags: ["Marketplace / Ghana", "Monorepo", "Fullstack"],
        image:
            "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-5/soma-cover.png",
        stack: ["Expo","React Native", "Supabase", "Tailwind CSS", "Next.js", "Koa", "Socket.IO", "MongoDB"],
        overview: {
            heading: "Four apps, one marketplace",
            body: "I built SOMA as a monorepo — Expo for iOS, Android, and web; a Next.js ops panel; a Koa API; and a dedicated Socket.IO process. Customers, helpers, sellers, and staff share one account model and talk over HTTP plus realtime.",
        },
        problem: {
            kicker: "The market was already moving. The rails were not.",
            headline: ["Errands, shops, cash.", "No shared system"],
            summary:
                "Helpers, neighborhood shops, and mobile money were already everyday in Ghana — hire, checkout, escrow, and live tracking still lived in chats and cash.",
            details: [
                "Task work was bid-based and informal. There was no contract, no wallet hold, and no confirm-release — so disputes had nowhere to freeze money or evidence.",
                "Shops, directory places, and deliveries sat in separate habits. Staff had no map-first war room for KYC, SOS, and live GPS — just scattered tools and no shared identity across customer and provider.",
            ],
        },
        solves: {
            headline: ["What this marketplace", "Actually does"],
            items: [
                {
                    title: "Dual Identity",
                    description:
                        "One phone account can be customer and approved provider. Helpers deliver, sell, or both. Places are selling shops or directory-only — admin verifies before anything goes live.",
                },
                {
                    title: "Hire & Escrow",
                    description:
                        "AI or manual task create, bids, both-ack contracts, wallet escrow, visits and milestones. Helper complete does not pay — the customer must confirm-release. Disputes freeze the hold.",
                },
                {
                    title: "Shops & Live GPS",
                    description:
                        "Browse places and products, cart, wallet checkout, packing video, courier assign, same-city live tracking. SOS from the map. Unified orders for shop and task work.",
                },
                {
                    title: "Social Commerce",
                    description:
                        "For You and Following — photo, video, likes, comments, follows, product links, boost, and report — moderated from the ops panel.",
                },
                {
                    title: "Ops War Room",
                    description:
                        "Map-first admin with KYC, escrow, and wallet overlays. Support is allowlisted — disputes, SOS, KYC, live ops — not finance or config. Socket push for presence, context chat, and the live map.",
                },
            ],
        },
        walkthrough: {
            headline: ["Every screen,", "One ops panel"],
            subtitle:
                "Live map, usage, sales, helpdesk, and account ops — the SOMA admin from war room to settings.",
            groups: [
                {
                    title: "Ops Panel",
                    images: [
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-5/soma-1.jpeg",
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-5/soma-2.jpeg",
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-5/soma-3.jpeg",
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-5/soma-4.jpeg",
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-5/soma-5.jpeg",
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-5/soma-6.jpeg",
                    ],
                },
            ],
        },
    },
    {
        slug: "adaptive-exam-platform",
        title: "Adaptive Exam & Course Platform",
        titleLines: ["Adaptive Exam", "& Course Platform"],
        accentLine: 0,
        subtitle:
            "An all-in-one NCLEX medical prep platform that replaced Zoom, spreadsheets, and manual grading.",
        role: "Fullstack Developer",
        index: "Project 03",
        tags: ["EdTech / NCLEX", "Solo Build", "Fullstack"],
        image:
            "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/exam-cover.png",
        stack: [
            "Vue.js",
            "Laravel",
            "MySQL",
            "Bootstrap",
            "Agora",
            "Authorize.Net",
        ],
        overview: {
            heading: "A platform built for real-world use",
            body: "I built a single full-stack NCLEX prep platform with three areas: a public marketing site, a student learning dashboard, and an admin portal — a Vue.js SPA on a decoupled Laravel REST API.",
            image:
                "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/Editing_laptop_image_background___202609012036%201.png",
        },
        problem: {
            kicker: "Real friction, not a hypothetical one.",
            headline: ["Fragmented tools.", "With real consequences"],
            summary:
                "The institute was running live classes on Zoom, taking questions on WhatsApp, and tracking grades on spreadsheets — with course access unlocked by hand after every sale.",
            details: [
                "Live classes, question banks, and grading lived in different tools. Nothing talked to each other, so staff spent hours keeping Zoom, WhatsApp, and spreadsheets in sync.",
                "Course access was not automated. Whenever a student bought a plan, someone had to grant it manually — and students had no single place for classes, exams, and progress.",
            ],
        },
        solves: {
            headline: ["What this platform", "Actually does"],
            items: [
                {
                    title: "Exam Engine",
                    description:
                        "Server-side timers, randomized seeds, auto-saves on every click, and tab-switch tracking so the clock and answers cannot be gamed in the browser.",
                },
                {
                    title: "Student Hub",
                    description:
                        "Live score analytics, weakness tracking, and practice dashboards — with heavy aggregation offloaded to Laravel Queues and Redis.",
                },
                {
                    title: "Live Classes",
                    description:
                        "Agora WebRTC streams with Laravel-issued tokens, so lectures stay inside the platform instead of on Zoom.",
                },
                {
                    title: "Billing & Access",
                    description:
                        "Authorize.Net payments and webhooks unlock courses and QBanks the moment a charge clears — no manual enrollment.",
                },
            ],
        },
        architecture: {
            headline: ["One backend, three", "Connected interfaces"],
            image:
                "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/Software_architecture_flow_diagram_2K_202609012303%201.png",
        },
        walkthrough: {
            headline: ["Every screen,", "One journey"],
            subtitle:
                "Marketing site, student hub, and admin portal — one path from signup to results.",
            groups: [
                {
                    title: "Public Website",
                    images: [
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-1/exam-1.png",
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-1/exam-2.png",
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-1/exam-3.png",
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-1/exam-5.png",
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-1/exam-8.png",
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-1/exam-9.png",
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-1/exam-10.png",
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-1/exam-11.png",
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-1/exam-12.png",
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-1/examp-13.png",
                    ],
                },
            ],
        },
    },
    {
        slug: "enaara",
        title: "Enaara Enterprise HRMS",
        titleLines: ["Enaara", "Enterprise HRMS"],
        accentLine: 0,
        subtitle:
            "A 19-module, location-verified platform that replaced spreadsheets, paper logs, and unverified check-ins.",
        role: "Fullstack Developer",
        index: "Project 04",
        tags: ["HRMS / Enterprise", "Solo Build", "Fullstack"],
        image:
            "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-3/enaara-cover.png",
        stack: ["Laravel", "Leaflet.js", "Apex Charts"],
        overview: {
            heading: "One platform for the whole workforce",
            body: "I architected and built a 19-module, location-verified HRMS connecting employees, HR managers, and administrators through a decoupled Laravel REST API backend and a responsive frontend.",
        },
        solves: {
            headline: ["What this platform", "Actually does"],
            items: [
                {
                    title: "GPS Geofencing",
                    description:
                        "Encrypted geolocation payloads via Leaflet.js, validated server-side against office and site radii. Check-ins outside the approved radius are rejected or flagged.",
                },
                {
                    title: "Shift Planner",
                    description:
                        "A weekly and monthly roster scheduler that detects overlaps and calculates overtime hours from raw check-in timestamps.",
                },
                {
                    title: "Leave Engine",
                    description:
                        "Self-service requests, regularization inbox, team calendars, accrued balances, and multi-tier manager routing — no more email chains.",
                },
                {
                    title: "Role-Based Access",
                    description:
                        "Hierarchical control for Users, Employees, SBUs, and Departments, with audit logs across the system.",
                },
            ],
        },
        architecture: {
            headline: ["One API,", "Connected workforce"],
            image:
                "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-3/Laravel_REST_API_architecture_di__2K_20260913000537.jpeg",
        },
        walkthrough: {
            headline: ["Every screen,", "One system"],
            subtitle:
                "Workforce presence, geofencing, leave, and compliance — one dashboard instead of scattered tools.",
            groups: [
                {
                    title: "Dashboard",
                    images: [
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-3/enaara-1.png",
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-3/enaara-2.png",
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-3/enaara-3.png",
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-3/enaara-4.png",
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-3/enaara-5.png",
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-3/enaara-6.png",
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-3/enaara-7.png",
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-3/enaara-8.png",
                    ],
                },
            ],
        },
    },
    {
        slug: "jindoge",
        title: "Jindoge Web3 AI Landing",
        titleLines: ["Jindoge", "Web3 AI Landing"],
        accentLine: 0,
        subtitle:
            "An interactive landing focused on high-performance motion and custom scroll animations.",
        role: "Frontend Developer",
        index: "Project 05",
        tags: ["Web3 / AI", "Solo Build", "Motion Design"],
        image:
            "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/jindo-cover.png",
        stack: ["React", "Tailwind CSS", "GSAP", "Lenis"],
        overview: {
            heading: "Built for high-performance motion",
            body: "I built an interactive Web3 AI landing page focused on high-performance motion design and custom scroll animations.",
        },
        solves: {
            headline: ["What this site", "Actually does"],
            items: [
                {
                    title: "GSAP Motion Architecture",
                    description:
                        "ScrollTrigger-driven animations, parallax section reveals, and smooth inertial scrolling via Lenis.",
                },
                {
                    title: "Web3 Tokenomics & Utility",
                    description:
                        "Interactive tokenomics breakdowns ($JINDOGE 1B supply), roadmap timelines, and audio lyric feeds.",
                },
                {
                    title: "Responsive React UI",
                    description:
                        "Fluid layouts built with React and Tailwind CSS, maintaining steady 60fps visual rendering across mobile and desktop.",
                },
            ],
        },
        walkthrough: {
            headline: ["Every screen,", "One journey"],
            subtitle:
                "Hero, lore, tokenomics, roadmap, and community — the full landing in one scroll.",
            groups: [
                {
                    title: "Landing",
                    images: [
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-2/jindo-7.png",
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-2/image.png",
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-2/jindo-2.png",
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-2/jindo-3.png",
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-2/jindo-4.png",
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-2/jindo-8.png",
                    ],
                },
            ],
        },
    },
    {
        slug: "firebase-project",
        title: "Firebase Project",
        titleLines: ["Firebase", "Project"],
        accentLine: 0,
        subtitle: "A React + Firebase build currently in development.",
        role: "Fullstack Developer",
        index: "Project 06",
        tags: ["Under Development"],
        comingSoon: true,
        image:
            "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/Project-card%20(5).png",
        stack: ["React", "Firebase"],
    },
];

export function getProjects() {
    return PROJECTS;
}

export function getProject(slug) {
    const project = PROJECTS.find((entry) => entry.slug === slug) ?? null;
    if (!project || project.comingSoon) return null;
    return project;
}
