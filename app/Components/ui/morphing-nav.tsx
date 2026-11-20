"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Code, Copy, Palette, ShoppingCart, Wrench } from "lucide-react";

type Item = {
    label: string;
    href: string;
};

const HEADER = 52;
const CLOSED_WIDTH = 500;

const ease = [0.32, 0.72, 0, 1] as const;

const SERVICES = [
    {
        icon: Code,
        title: "Web development",
        desc: "Next.js apps built to scale",
    },
    {
        icon: Palette,
        title: "UI design",
        desc: "Interfaces with a premium feel",
    },
    {
        icon: ShoppingCart,
        title: "E-commerce",
        desc: "Stores that turn visitors into buyers",
    },
    {
        icon: Wrench,
        title: "Maintenance",
        desc: "Updates, fixes, and ongoing support",
    },
];

const PROJECTS = [
    {
        name: "Fashioneate",
        tag: "E-commerce",
        bars: [
            "left-2.5 top-3 w-9",
            "left-2.5 top-6 w-5 opacity-60",
            "bottom-3 left-2.5 w-14",
        ],
    },
    {
        name: "Fern & Brew",
        tag: "Café website",
        bars: [
            "left-2.5 top-3 w-11",
            "right-2.5 top-3 w-4 opacity-60",
            "bottom-3 left-2.5 w-8",
        ],
    },
    {
        name: "Half-Canvas",
        tag: "Agency site",
        bars: [
            "left-2.5 top-3 w-6",
            "left-2.5 top-6 w-12 opacity-60",
            "bottom-3 right-2.5 w-6",
        ],
    },
];

const STACK = ["Next.js", "TypeScript", "Postgres", "Tailwind"];

const PANELS: Record<
    string,
    {
        w: number;
        h: number;
        body: ReactNode;
    }
> = {
    Services: {
        w: 540,
        h: 160,
        body: (
            <div className="grid grid-cols-2 gap-1">
                {SERVICES.map(({ icon: Icon, title, desc }) => (
                    <a
                        key={title}
                        href="/services"
                        className="flex gap-2.5 rounded-xl p-2.5 transition-colors hover:bg-white/5"
                    >
                        <div className="flex size-[30px] shrink-0 items-center justify-center rounded-lg text-neutral-300 shadow-border">
                            <Icon className="size-4" />
                        </div>

                        <div>
                            <div className="text-[13px] font-medium leading-snug text-neutral-50">
                                {title}
                            </div>

                            <div className="mt-0.5 text-xs leading-snug text-neutral-500">
                                {desc}
                            </div>
                        </div>
                    </a>
                ))}
            </div>
        ),
    },

    Portfolio: {
        w: 600,
        h: 172,
        body: (
            <div className="grid grid-cols-3 gap-2.5">
                {PROJECTS.map((project) => (
                    <a
                        key={project.name}
                        href="/portfolio"
                        className="block"
                    >
                        <div className="relative h-[88px] rounded-lg bg-neutral-900 shadow-border">
                            {project.bars.map((bar) => (
                                <span
                                    key={bar}
                                    className={`absolute h-1 rounded-full bg-white/20 ${bar}`}
                                />
                            ))}
                        </div>

                        <div className="mt-2 text-[13px] font-medium text-neutral-50">
                            {project.name}
                        </div>

                        <div className="text-xs text-neutral-500">
                            {project.tag}
                        </div>
                    </a>
                ))}
            </div>
        ),
    },

    About: {
        w: 520,
        h: 124,
        body: (
            <div>
                <p className="max-w-[420px] py-2 text-[13px] leading-relaxed text-neutral-400">
                    Full-stack developer building fast, polished websites and
                    web apps.
                </p>

                <div className="mt-2 flex gap-1.5">
                    {STACK.map((tech) => (
                        <span
                            key={tech}
                            className="rounded-full px-2.5 py-1 text-xs text-neutral-300 shadow-border"
                        >
                            {tech}
                        </span>
                    ))}
                </div>
            </div>
        ),
    },

    Contact: {
        w: 520,
        h: 108,
        body: (
            <div className="flex items-center justify-between gap-5 pt-1.5">
                <div>
                    <div className="text-[15px] font-medium text-neutral-50">
                        Have a project in mind?
                    </div>

                    <div className="mt-2 flex items-center gap-2 text-xs text-neutral-500">
                        <span className="size-1.5 rounded-full bg-green-400" />
                        Available for new projects
                    </div>
                </div>

                <div className="flex w-[190px] flex-col gap-2">
                    <div className="flex items-center justify-between rounded-lg px-3 py-2 text-xs text-neutral-300 shadow-border">
                        <span>hello@devstudio.site</span>

                        <Copy className="size-3.5 text-neutral-500" />
                    </div>

                    <a
                        href="/contact"
                        className="rounded-lg bg-neutral-100 px-3 py-2 text-center text-xs font-medium text-neutral-950"
                    >
                        Start a project
                    </a>
                </div>
            </div>
        ),
    },
};

export const MorphingNav = ({
    items,
    brand,
}: {
    items: Item[];
    brand: ReactNode;
}) => {
    const [active, setActive] = useState<number | null>(null);

    const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

    const open = (index: number) => {
        if (timer.current) {
            clearTimeout(timer.current);
        }

        setActive(PANELS[items[index].label] ? index : null);
    };

    const scheduleClose = () => {
        if (timer.current) {
            clearTimeout(timer.current);
        }

        timer.current = setTimeout(() => {
            setActive(null);
        }, 140);
    };

    const current =
        active === null ? null : PANELS[items[active].label] ?? null;

    useEffect(() => {
        return () => {
            if (timer.current) {
                clearTimeout(timer.current);
            }
        };
    }, []);

    return (
        <motion.nav
            initial={false}
            animate={{
                width: current ? current.w : CLOSED_WIDTH,
                height: HEADER + (current ? current.h : 0),
                borderRadius: current ? 22 : 26,
            }}
            transition={{
                duration: 0.55,
                ease,
            }}
            onMouseEnter={() => {
                if (timer.current) {
                    clearTimeout(timer.current);
                }
            }}
            onMouseLeave={scheduleClose}
            onKeyDown={(event) => {
                if (event.key === "Escape") {
                    setActive(null);
                }
            }}
            className="pointer-events-auto relative hidden overflow-hidden bg-neutral-950 shadow-border md:block"
        >
            {/* Header */}
            <div className="mx-auto flex h-[52px] w-[460px] items-center justify-between">
                {brand}

                <div className="flex">
                    {items.map((item, index) => (
                        <a
                            key={item.href}
                            href={item.href}
                            onMouseEnter={() => open(index)}
                            onFocus={() => open(index)}
                            className={`relative rounded-full px-3 py-1.5 text-[13px] transition-colors ${
                                active === index
                                    ? "text-neutral-50"
                                    : "text-neutral-400"
                            }`}
                        >
                            <AnimatePresence>
                                {active === index && (
                                    <motion.span
                                        layoutId="nav-pill"
                                        style={{
                                            borderRadius: 9999,
                                        }}
                                        initial={{
                                            opacity: 0,
                                        }}
                                        animate={{
                                            opacity: 1,
                                        }}
                                        exit={{
                                            opacity: 0,
                                        }}
                                        transition={{
                                            duration: 0.3,
                                            ease,
                                        }}
                                        className="absolute inset-0 bg-white/[0.07]"
                                    />
                                )}
                            </AnimatePresence>

                            <span className="relative">
                                {item.label}
                            </span>
                        </a>
                    ))}
                </div>
            </div>

            {/* Panels */}
            {items.map((item, index) => {
                const panel = PANELS[item.label];

                if (!panel) {
                    return null;
                }

                const isActive = active === index;

                const dx =
                    isActive || active === null
                        ? 0
                        : index < active
                          ? -28
                          : 28;

                return (
                    <motion.div
                        key={item.label}
                        initial={false}
                        animate={{
                            opacity: isActive ? 1 : 0,
                            x: dx,
                        }}
                        transition={{
                            duration: 0.4,
                            ease,
                        }}
                        style={{
                            width: panel.w,
                            marginLeft: -panel.w / 2,
                            pointerEvents: isActive ? "auto" : "none",
                        }}
                        className="absolute left-1/2 top-[52px] px-4 pb-4 pt-1.5"
                    >
                        {panel.body}
                    </motion.div>
                );
            })}
        </motion.nav>
    );
};