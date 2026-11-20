"use client";

import { AnimatePresence, motion } from "motion/react";
import {
    ArrowUpRight,
    LayoutGrid,
    ShoppingBag,
    CreditCard,
    Database,
    Lock,
    PanelsTopLeft,
} from "lucide-react";
import {
    SiNextdotjs,
    SiTailwindcss,
    SiFramer,
    SiBetterauth,
    SiMongodb,
} from "react-icons/si";
import Link from "next/link";
import {
    useState,
    type ComponentType,
    type FocusEvent,
    type KeyboardEvent,
} from "react";
import Image from "next/image";

const ease = [0.22, 1, 0.36, 1] as const;

const focusRing =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-600 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950";

/* ---------- Services content ---------- */

type PreviewType = "ai" | "commerce" | "studio";

const SERVICES: {
    title: string;
    description: string;
    href: string;
    preview: PreviewType;
    tags: string[];
}[] = [
        {
            title: "Landing pages",
            description: "One page, one goal. Built to convert, live fast.",
            href: "/#pricing",
            preview: "ai",
            tags: ["Single page", "Fast turnaround", "Built to convert"],
        },
        {
            title: "Full sites",
            description: "Multiple pages, more to say. Built to grow with you.",
            href: "/#pricing",
            preview: "studio",
            tags: ["Multi-page", "CMS", "SEO-ready"],
        },
        {
            title: "Custom / Redesign",
            description: "Already have a site, or need something that doesn't fit a template.",
            href: "/#contact",
            preview: "commerce",
            tags: ["Audit", "Rebuild", "Migrate"],
        },
    ];

type Service = (typeof SERVICES)[number];

const ROW_HEIGHT = 64;

const AiMock = () => (
    <div className="flex h-full flex-col gap-2">
        <div className="relative flex-1 h-full w-full">
            <svg
                viewBox="0 0 220 80"
                className="absolute inset-0 h-full w-full"
                fill="none"
            >
                <path d="M110 40 C80 40 60 14 30 14" stroke="#404040" />
                <path d="M110 40 C80 40 60 66 30 66" stroke="#404040" />
                <path d="M110 40 C140 40 160 14 190 14" stroke="#404040" />
                <path d="M110 40 C140 40 160 66 190 66" stroke="#404040" />
                <circle cx="30" cy="14" r="5" fill="#171717" stroke="#525252" />
                <circle cx="30" cy="66" r="5" fill="#171717" stroke="#525252" />
                <circle cx="190" cy="14" r="5" fill="#171717" stroke="#525252" />
                <circle cx="190" cy="66" r="5" fill="#171717" stroke="#525252" />
                <circle cx="110" cy="40" r="14" fill="#0a0a0a" stroke="#737373" />
                <circle cx="110" cy="40" r="4" fill="#e5e5e5" />
            </svg>
        </div>

        <div className="flex items-center gap-2 rounded-full bg-neutral-900 px-3 py-1.5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)]">
            <div className="size-1.5 rounded-full bg-neutral-500" />
            <div className="h-1.5 w-[55%] rounded-full bg-neutral-700" />
            <div className="ml-auto size-3.5 rounded-full bg-neutral-200" />
        </div>
    </div>
);

const CommerceMock = () => (
    <div className="flex h-full flex-col gap-3">
        <div className="flex items-center justify-between">
            <div className="h-1.5 w-10 rounded-full bg-neutral-700" />
            <div className="h-4 w-8 rounded-full bg-neutral-900 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)]" />
        </div>

        <div className="grid flex-1 grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
                <div key={i} className="flex flex-col gap-1.5">
                    <div className="relative flex-1 rounded-md bg-neutral-900">
                        <div className="absolute bottom-1 left-1 h-2 w-6 rounded-full bg-neutral-700" />
                    </div>
                    <div className="h-1.5 w-[80%] rounded-full bg-neutral-700" />
                    <div className="h-3 w-full rounded-full bg-neutral-200" />
                </div>
            ))}
        </div>
    </div>
);

const StudioMock = () => (
    <div className="flex h-full flex-col justify-between">
        <div className="space-y-1.5">
            <div className="h-4 w-[85%] rounded-sm bg-neutral-600" />
            <div className="h-4 w-[55%] rounded-sm bg-neutral-600" />
        </div>

        <div className="space-y-1.5 pt-2">
            {[0, 1, 2].map((i) => (
                <div key={i} className="flex items-center gap-2 py-1">
                    <span className="font-mono text-[8px] text-neutral-600">
                        0{i + 1}
                    </span>
                    <div className="h-1.5 w-[40%] rounded-full bg-neutral-700" />
                    <div className="ml-auto h-1.5 w-6 rounded-full bg-neutral-800" />
                </div>
            ))}
        </div>
    </div>
);

const MOCKS: Record<PreviewType, ComponentType> = {
    ai: AiMock,
    commerce: CommerceMock,
    studio: StudioMock,
};

const ProjectPreview = ({ service }: { service: Service }) => {
    const Mock = MOCKS[service.preview];

    return (
        <div className="flex h-full w-full flex-col">
            <div className="relative flex flex-1 items-center justify-center p-5">
                <div className="absolute inset-0 opacity-[0.11] [background-image:linear-gradient(to_right,#525252_1px,transparent_1px),linear-gradient(to_bottom,#525252_1px,transparent_1px)] [background-size:32px_32px] [mask-image:radial-gradient(circle_at_center,black,transparent_72%)]" />
                <div className="relative w-[100%] overflow-hidden rounded-xl bg-neutral-950 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.85)]">
                    <div className="flex items-center gap-1 bg-white/[0.03] px-3 py-2">
                        {[0, 1, 2].map((i) => (
                            <span key={i} className="size-1.5 rounded-full bg-neutral-600" />
                        ))}
                        <span className="ml-2 font-mono text-[12px] text-neutral-500">
                            brand.com
                        </span>
                    </div>

                    <div className="h-[150px] p-3">
                        <Mock />
                    </div>
                </div>
            </div>

            <div className="px-4 py-3">
                <div className="text-[13px] text-neutral-300">
                    {service.title}
                </div>

                <div className="mt-2 flex flex-wrap gap-1.5">
                    {service.tags.map((tag) => (
                        <span
                            key={tag}
                            className="rounded-full bg-neutral-800/60 px-2 py-0.5 text-[10px] text-neutral-500"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
};

const ServicesContent = ({ onNavigate }: { onNavigate: () => void }) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const active = SERVICES[activeIndex];

    return (
        <div className="grid w-[660px] grid-cols-[1.05fr_1fr]">
            {/* Left */}
            <div className="p-5 mt-10">

                <div className="flex flex-col items-center justify-center gap-2 ">
                    {SERVICES.map((service, index) => {
                        const isActive = index === activeIndex;

                        return (
                            <Link
                                key={service.href}
                                href={service.href}
                                onClick={onNavigate}
                                onMouseEnter={() => setActiveIndex(index)}
                                onFocus={() => setActiveIndex(index)}
                                style={{ height: ROW_HEIGHT }}
                                className={`relative flex w-full flex-col justify-center rounded-lg px-2 transition-colors duration-200 border border-neutral-800 hover:border-neutral-700 ${focusRing}`}
                            >
                                <div
                                    className={`flex items-center gap-1.5 text-[15px] font-medium tracking-[-0.01em] transition-colors duration-200 ${isActive
                                            ? "text-neutral-100"
                                            : "text-neutral-400"
                                        }`}
                                >
                                    <span>{service.title}</span>

                                    <ArrowUpRight
                                        className={`size-3 transition-all duration-200 ${isActive
                                                ? "translate-x-0 opacity-100"
                                                : "-translate-x-1 opacity-0"
                                            }`}
                                    />
                                </div>

                                <p className="mt-0.5 truncate text-[12px] leading-[1.45] text-neutral-600 transition-colors duration-200 group-hover:text-neutral-500">
                                    {service.description}
                                </p>
                            </Link>
                        );
                    })}
                </div>

                <Link
                    href="/services"
                    onClick={onNavigate}
                    className={`group mt-4 flex items-center gap-1.5 px-1 text-[15px] text-neutral-500 transition-colors duration-200 hover:text-neutral-300 ${focusRing}`}
                >
                    <span>See how we build it</span>
                    <ArrowUpRight
                        className={`size-3 transition-all duration-200 ${active
                                ? "translate-x-0 text-neutral-300 opacity-100"
                                : "translate-x-[-2px] text-neutral-600 opacity-0"
                            }`}
                    />
                </Link>
            </div>

            {/* Right preview */}
            <div className="bg-white/[0.012] p-5">
                <div className="relative h-full min-h-[300px] w-full overflow-hidden rounded-2xl bg-white/[0.02] shadow-[0_0_0_1px_rgba(255,255,255,0.12),0_24px_60px_-28px_rgba(0,0,0,0.7),0_8px_20px_-14px_rgba(0,0,0,0.45)]">
                    <AnimatePresence initial={false}>
                        <motion.div
                            key={active.href}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{
                                duration: 0.16,
                                ease: "easeOut",
                            }}
                            className="absolute inset-0"
                        >
                            <ProjectPreview service={active} />
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

/* ---------- Work content ---------- */

type WorkPreviewType = "fashion" | "cafe" | "agency";
const TAG_ICONS = {
    "Next.js": SiNextdotjs,
    "E-commerce": ShoppingBag,
    "Bento UI": LayoutGrid,
    "Tailwind v4": SiTailwindcss,
    "Framer Motion": SiFramer,
    "Better Auth": SiBetterauth,
    "Dashboard": PanelsTopLeft,
};

const PROJECTS: {
    number: string;
    title: string;
    description: string;
    href: string;
    pattern: WorkPreviewType;
    accent: string;
    tags: string[];
    image: string;
}[] = [
        {
            number: "01",
            title: "Fashioneate",
            image: "/fashioneate.png",
            description: "Full-stack fashion e-commerce.",
            href: "/work/fashioneate",
            pattern: "fashion",
            accent: "#c9a227",
            tags: ["Next.js", "E-commerce", "Bento UI"],
        },
        {
            number: "02",
            title: "Cafetariast",
            image: "/cafetariast.png",
            description: "Premium café website.",
            href: "/work/cafetariast",
            pattern: "cafe",
            accent: "#6b9e78",
            tags: ["Next.js", "Tailwind v4", "Framer Motion"],
        },
        {
            number: "03",
            title: "Half-Canvas",
            image: "/half-canvas.png",
            description: "Agency site with client dashboard.",
            href: "/work/half-canvas",
            pattern: "agency",
            accent: "#a1a1aa",
            tags: ["Next.js", "Better Auth", "Dashboard"],
        },
    ];

type Project = (typeof PROJECTS)[number];

const WorkStage = ({ project, isActive }: { project: Project; isActive: boolean }) => (
    <div className="relative h-full w-full">
        <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="440px"
            className={`object-cover object-top transition-all duration-500 ${isActive ? "grayscale-0 scale-100" : "grayscale scale-[1.04]"
                }`}
        />
    </div>
);

const WorkContent = ({ onNavigate }: { onNavigate: () => void }) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const active = PROJECTS[activeIndex];

    return (
        <div className="w-[440px] p-6">
            <div className="text-[10px] font-medium uppercase tracking-[0.14em] text-neutral-500">
                Selected work
            </div>

            <div className="mt-3 flex items-center gap-5 border-b border-white/[0.06] pb-3">
                {PROJECTS.map((project, index) => {
                    const isActive = index === activeIndex;

                    return (
                        <Link
                            key={project.href}
                            href={project.href}
                            onClick={onNavigate}
                            onMouseEnter={() => setActiveIndex(index)}
                            onFocus={() => setActiveIndex(index)}
                            className={`group relative flex items-center gap-2 pb-3 ${focusRing}`}
                        >


                            <span
                                className={`text-[15px] font-medium transition-colors duration-200 ${isActive ? "text-neutral-100" : "text-neutral-500"
                                    }`}
                            >
                                {project.title}
                            </span>

                            <span
                                className="absolute inset-x-0 top-[24px] h-[1px] rounded-full transition-all duration-300"
                                style={{
                                    backgroundColor: project.accent,
                                    opacity: isActive ? 1 : 0,
                                }}
                            />
                        </Link>
                    );
                })}
            </div>

            <div className="relative mt-2 h-[200px] overflow-hidden rounded-lg bg-white/[0.02]">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={active.href}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2, ease }}
                        className="absolute inset-0"
                    >
                        <WorkStage project={active} isActive />
                    </motion.div>
                </AnimatePresence>
            </div>

            <AnimatePresence mode="wait">
                <motion.div
                    key={active.href}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15, ease }}
                    className="mt-3"
                >
                    <p className="text-[14px] leading-[1.4] text-neutral-500">
                        {active.description}
                    </p>

<div className="mt-2 flex flex-wrap gap-1.5">
    {active.tags.map((tag) => {
        const Icon = TAG_ICONS[tag as keyof typeof TAG_ICONS];

        return (
            <span
                key={tag}
                className="inline-flex items-center gap-1.5 rounded-full bg-neutral-800/20 px-2 py-1 shadow-border/20 text-[12px] text-neutral-500"
            >
                {Icon && <Icon className="size-3 shrink-0" />}
                {tag}
            </span>
        );
    })}
</div>
                </motion.div>
            </AnimatePresence>

            <Link
                href="/work"
                onClick={onNavigate}
                className={`group mt-4 flex items-center gap-1.5 text-[14px] text-neutral-500 transition-colors duration-200 hover:text-neutral-300 ${focusRing}`}
            >
                <span >View all work</span>
                <ArrowUpRight className="size-3 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
        </div>
    );
};

type MenuKey = "services" | "work";

export const NavMenus = () => {
    const [active, setActive] = useState<MenuKey | null>(null);

    const close = () => setActive(null);

    const handleBlur = (e: FocusEvent<HTMLDivElement>) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            close();
        }
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
        if (e.key === "Escape") close();
    };

    return (
        <div
            className="relative flex items-center gap-3"
            onMouseLeave={close}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
        >
            <Link
                href="/services"
                onMouseEnter={() => setActive("services")}
                onFocus={() => setActive("services")}
                onClick={close}
                aria-haspopup="true"
                aria-expanded={active === "services"}
                className={`block rounded-lg px-3 py-2 text-lg font-inter text-neutral-200 transition-colors duration-200 hover:text-neutral-500`}
            >
                Services
            </Link>

            <Link
                href="/work"
                onMouseEnter={() => setActive("work")}
                onFocus={() => setActive("work")}
                onClick={close}
                aria-haspopup="true"
                aria-expanded={active === "work"}
                className={`block rounded-lg px-3 py-2 text-lg font-inter text-neutral-200 transition-colors duration-200 hover:text-neutral-500 `}
            >
                Work
            </Link>

            {/* Hover bridge so the menu doesn't close in the gap */}
            {active && <div className="absolute inset-x-0 top-full h-4" />}

            <AnimatePresence>
                {active && (
                    <motion.div
                        layout="size"
                        key="nav-panel"
                        initial={{ opacity: 0, y: -6, scale: 0.985 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -6, scale: 0.985 }}
                        transition={{
                            layout: {
                                duration: 0.38,
                                ease,
                            },
                            opacity: {
                                duration: 0.16,
                                ease: "easeOut",
                            },
                            y: {
                                duration: 0.26,
                                ease,
                            },
                            scale: {
                                duration: 0.32,
                                ease,
                            },
                        }}
                        style={{
                            x: "-50%",
                            transformOrigin: "top center",
                        }}
                        className="
                absolute
                left-1/2
                top-[calc(100%+14px)]
                z-50
                overflow-hidden
                rounded-[20px]
                bg-neutral-950/[0.96]
                font-inter
                shadow-[0_0_0_1px_rgba(255,255,255,0.12),0_24px_60px_-28px_rgba(0,0,0,0.7),0_8px_20px_-14px_rgba(0,0,0,0.45)]
                backdrop-blur-2xl
            "
                    >
                        <motion.div
                            layout
                            className="overflow-hidden rounded-[20px] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.055)]"
                        >
                            {active === "services" ? (
                                <ServicesContent onNavigate={close} />
                            ) : (
                                <WorkContent onNavigate={close} />
                            )}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};