const PROJECTS = [
    {
        slug: "adaptive-exam-platform",
        title: "Adaptive Exam & Course Platform",
        titleLines: ["Adaptive Exam", "& Course Platform"],
        accentLine: 0,
        subtitle: "For Healthcare Training Institutes",
        role: "Fullstack Developer",
        index: "Project 01",
        tags: [
            "EdTech / Healthcare Training",
            "Solo Build",
            "Built — Launch Pending",
        ],
        image:
            "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/Project-card%20(5).png",
        stack: ["Next.js", "TypeScript", "Tailwind"],
        overview: {
            heading: "A platform built for real-world use",
            body: "An exam-prep platform built for healthcare training institutes, unifying course delivery, live sessions, plan-based payments, and a self-built adaptive exam engine into one connected system — end-to-end, from signup to results.",
            image:
                "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/Editing_laptop_image_background___202609012036%201.png",
        },
        problem: {
            kicker: "Real friction, not a hypothetical one.",
            headline: ["Fragmented tools.", "With real consequences"],
            summary:
                "Institutes were stitching together separate systems for course access, payments, and testing — with nothing talking to each other.",
            details: [
                "Exam-prep institutes for healthcare training relied on disconnected tools: one platform for course content, another for payments, a separate process entirely for testing. Staff spent hours on manual work just keeping these pieces in sync.",
                "For students, that meant a confusing, inconsistent experience — switching between systems just to enroll, attend a session, and sit an exam, with no single place that reflected their actual progress.",
            ],
        },
        solves: {
            headline: ["What this platform", "Actually does"],
            items: [
                {
                    title: "Unified Course Delivery",
                    description:
                        "Every course, session, and resource lives in one platform instead of scattered tools.",
                },
                {
                    title: "Plan-Based Payments",
                    description:
                        "Subscription and enrollment handled automatically, no manual account setup.",
                },
                {
                    title: "Tamper-Resistant Exam Engine",
                    description:
                        "Server-side timing and real-time state persistence, built from scratch for integrity.",
                },
                {
                    title: "Seamless Student Journey",
                    description:
                        "One connected path from signup through live sessions to results.",
                },
                {
                    title: "Performance Analytics",
                    description:
                        "Real visibility into student performance, beyond a simple pass or fail.",
                },
            ],
        },
        architecture: {
            headline: ["One backend, three", "Connected interfaces"],
            image:
                "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/Software_architecture_flow_diagram_2K_202609012303%201.png",
        },
        walkthrough: {
            headline: ["Every Sreen ,", "One Journey"],
            subtitle:
                "Every step of the student experience, in one connected portal — no jumping between disconnected tools.",
            groups: [
                {
                    title: "Public Website",
                    images: [
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-1/image%201925.png",
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-1/image%201926.png",
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-1/image%201927.png",
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-1/Background.png",
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-1/Desktop%20-%2017%20(2).png",
                        "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/project-1/Desktop%20-%2013.png"
                    ],
                },
            ],
        },
    },
    {
        slug: "project-2",
        title: "Project 2",
        titleLines: ["Project 2"],
        accentLine: 0,
        subtitle: "A shipped build, not a concept deck.",
        role: "Fullstack Developer",
        index: "Project 02",
        tags: ["Solo Build", "Shipped"],
        image:
            "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/Project-card%20(5).png",
        stack: ["React", "Node.js", "MongoDB"],
    },
    {
        slug: "project-3",
        title: "Project 3",
        titleLines: ["Project 3"],
        accentLine: 0,
        subtitle: "A shipped build, not a concept deck.",
        role: "Fullstack Developer",
        index: "Project 03",
        tags: ["Solo Build", "Shipped"],
        image:
            "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/Project-card%20(5).png",
        stack: ["Next.js", "Prisma", "PostgreSQL"],
    },
    {
        slug: "project-4",
        title: "Project 4",
        titleLines: ["Project 4"],
        accentLine: 0,
        subtitle: "A shipped build, not a concept deck.",
        role: "Frontend Developer",
        index: "Project 04",
        tags: ["Solo Build", "Shipped"],
        image:
            "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/Project-card%20(5).png",
        stack: ["Vue", "Nuxt", "Supabase"],
    },
    {
        slug: "project-5",
        title: "Project 5",
        titleLines: ["Project 5"],
        accentLine: 0,
        subtitle: "A shipped build, not a concept deck.",
        role: "Frontend Developer",
        index: "Project 05",
        tags: ["Solo Build", "Shipped"],
        image:
            "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/Project-card%20(5).png",
        stack: ["React", "Firebase", "GSAP"],
    },
    {
        slug: "project-6",
        title: "Project 6",
        titleLines: ["Project 6"],
        accentLine: 0,
        subtitle: "A shipped build, not a concept deck.",
        role: "Fullstack Developer",
        index: "Project 06",
        tags: ["Solo Build", "Shipped"],
        image:
            "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/Project-card%20(5).png",
        stack: ["Next.js", "Stripe", "Redis"],
    },
];

export function getProjects() {
    return PROJECTS;
}

export function getProject(slug) {
    return PROJECTS.find((project) => project.slug === slug) ?? null;
}
