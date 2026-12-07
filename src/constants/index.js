import {
    siBlender,
    siClaude,
    siExpo,
    siGodotengine,
    siSupabase,
    siThreedotjs,
} from "simple-icons";
import {
    aftereffects,
    car,
    contact,
    css,
    estate,
    figma,
    git,
    github,
    html,
    illustrator,
    javascript,
    linkedin,
    mongodb,
    motion,
    nextjs,
    nodejs,
    photoshop,
    premierpro,
    pricewise,
    react,
    redux,
    snapgram,
    tailwindcss,
    threads,
    typescript
} from "../assets/icons";

// Brand icons from the simple-icons package, turned into image URLs.
const brandIcon = (icon) =>
    `data:image/svg+xml;utf8,${encodeURIComponent(
        icon.svg.replace("<svg ", `<svg fill="#${icon.hex}" `)
    )}`;

// Skills without an icon show a short text badge instead (`short`).
export const skills = [
    { imageUrl: react, name: "React", type: "Frontend" },
    { imageUrl: nextjs, name: "Next.js", type: "Frontend" },
    { imageUrl: typescript, name: "TypeScript", type: "Frontend" },
    { imageUrl: javascript, name: "JavaScript", type: "Frontend" },
    { imageUrl: brandIcon(siThreedotjs), name: "Three.js / WebGL", type: "3D" },
    { imageUrl: tailwindcss, name: "Tailwind CSS", type: "Frontend" },
    { imageUrl: html, name: "HTML", type: "Frontend" },
    { imageUrl: css, name: "CSS", type: "Frontend" },
    { imageUrl: redux, name: "Redux", type: "State Management" },
    { imageUrl: nodejs, name: "Node.js", type: "Backend" },
    { imageUrl: mongodb, name: "MongoDB", type: "Database" },
    { imageUrl: brandIcon(siSupabase), name: "Supabase", type: "Backend" },
    { imageUrl: brandIcon(siExpo), name: "React Native & Expo", type: "Mobile" },
    { imageUrl: brandIcon(siGodotengine), name: "Godot Engine", type: "3D Apps" },
    { imageUrl: brandIcon(siBlender), name: "Blender", type: "3D" },
    { imageUrl: figma, name: "Figma", type: "UI/UX" },
    { imageUrl: photoshop, name: "Photoshop", type: "Graphic Design" },
    { imageUrl: illustrator, name: "Illustrator", type: "Graphic Design" },
    { imageUrl: premierpro, name: "Premiere Pro", type: "Video Editing" },
    { imageUrl: aftereffects, name: "After Effects", type: "Motion" },
    { imageUrl: brandIcon(siClaude), name: "Claude Code", type: "Agentic Engineering" },
    { imageUrl: git, name: "Git", type: "Version Control" },
    { imageUrl: github, name: "GitHub", type: "Version Control" },
];

export const experiences = [
    {
        title: "Creative Technologist",
        company_name: "Aucust Inc. · Dubai, UAE",
        initials: "AU",
        iconBg: "#accbe1",
        date: "Jul 2024 - Present",
        points: [
            "Independently plan, design and build client-facing web, mobile and 3D products end-to-end, from concept through store and web deployment, using the MERN stack, Three.js, React Native/Expo and Godot.",
            "Introduced agentic engineering at Aucust: every product runs through an AI-SDLC workflow in Claude Code (scope → spec → build → test → verify → review), with custom skills, subagents and MCP integrations.",
            "Built and shipped native iOS and Android apps, including a Godot 3D configurator on the App Store and an internal field-operations app for Pro Shield Films.",
            "Built studio.aucust.com, a real-time 3D configurator platform for marine and automotive brands, used in client pitches and demo films.",
            "Lead creative and technical execution across graphic design, UI/UX and AI-assisted motion content with Premiere Pro, After Effects, Blender and Magnific AI.",
        ],
    },
    {
        title: "UI/UX Designer | Front-End Developer",
        company_name: "Yuvaasoft Technologies · Coimbatore, India",
        initials: "YS",
        iconBg: "#fbc3bc",
        date: "Jun 2022 - May 2024",
        points: [
            "Designed user interfaces for web and product applications, producing mockups, wireframes and visual assets in Photoshop and Illustrator.",
            "Built front-end components from design to code, bridging UI/UX design and functional development.",
            "Designed and developed YuvaaSpace, an internal HR and operations platform (attendance, tasks, leave requests, leaderboards) used daily by a 19-person team.",
        ],
    },
];

export const education = [
    {
        title: "MBA",
        place: "Bharathidasan University",
        date: "In progress",
    },
    {
        title: "B.E., Electrical and Electronics Engineering",
        place: "K. Ramakrishnan College of Technology",
        date: "Apr 2016 - Apr 2020",
    },
];

export const certifications = [
    {
        title: "Google AI Professional Certificate",
        place: "Google",
        date: "Jul 2026",
    },
    {
        title: "The AI Engineer Course 2026: Complete AI Engineer Bootcamp",
        place: "Udemy",
        date: "Sep 2026",
    },
];

export const socialLinks = [
    {
        name: 'Contact',
        iconUrl: contact,
        link: '/contact',
    },
    {
        name: 'GitHub',
        iconUrl: github,
        link: 'https://github.com/Dineshbabu1732',
    },
    {
        name: 'LinkedIn',
        iconUrl: linkedin,
        link: 'https://www.linkedin.com/in/dineshbabu369',
    }
];

// `link` is optional: projects without a public URL show no "Live Link".
export const projects = [
    {
        iconUrl: car,
        theme: 'btn-back-blue',
        name: 'Aucust Studio: 3D Configurator',
        description: 'A real-time Three.js configurator for yacht and car brands: live paint, film, wrap and interior finish changes, 360° interior views and studio-quality pre-rendered scenes.',
        link: 'https://studio.aucust.com',
    },
    {
        iconUrl: motion,
        theme: 'btn-back-black',
        name: '3D Car Configurator App',
        description: 'A native 3D car configurator built in Godot for previewing PPF, wraps, wheels and window tint. Exported to iOS and Android and published on the App Store.',
    },
    {
        iconUrl: threads,
        theme: 'btn-back-green',
        name: 'Pro Shield Team: Staff App',
        description: 'An iOS and Android field-operations app (Expo, Supabase): job scheduling, GPS time clock, timesheets, quotes, invoices, warranty PDFs, push notifications and offline sync, with role permissions enforced by row-level security.',
    },
    {
        iconUrl: pricewise,
        theme: 'btn-back-red',
        name: 'ProShield Films: E-Commerce',
        description: 'The core Next.js shop for a UAE automotive film brand (PPF, vinyl wrap, window tint): product catalog with colour and finish variants, shop-by-industry navigation and checkout.',
        link: 'https://proshieldfilms.com',
    },
    {
        iconUrl: snapgram,
        theme: 'btn-back-pink',
        name: 'Vinyl Graph: Design Marketplace',
        description: 'A Next.js marketplace for custom vehicle wrap designs and decals, with a design library, custom-design requests, print-ready file handling and an installer directory.',
        link: 'https://vinylgraph.com',
    },
    {
        iconUrl: estate,
        theme: 'btn-back-yellow',
        name: 'Valor Boats: Brand Website',
        description: 'An interactive React.js website for a marine brand, using motion and animation for an immersive brand presentation.',
        link: 'https://valorboats.com',
    },
];
