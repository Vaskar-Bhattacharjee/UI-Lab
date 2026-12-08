"use client"

import { AnimatePresence, MotionConfig, motion } from "motion/react"
import Image from "next/image"
import { useEffect, useState } from "react"
import Heading from "../../heading"

type Project = {
    id: string
    title: string
    description: string
    tags: string[]
    image: string
    href?: string
}

// First three have a live link. The rest are image only (no href).
const PROJECTS: Project[] = [
    {
        id: "dev-studio",
        title: "Dev Studio",
        description: "Agency website with a custom dashboard.",
        tags: ["Next.js", "TypeScript", "MongoDB"],
        image: "/Devstudio.png",
        href: "https://your-dev-studio-link.com",
    },
    {
        id: "fashioneate",
        title: "Fashioneate",
        description: "Full-stack fashion store with a complete checkout.",
        tags: ["Next.js", "TypeScript", "MongoDB"],
        image: "/fashioneate.png",
        href: "https://your-fashioneate-link.com",
    },
    {
        id: "cafetariast",
        title: "Cafetariast",
        description: "Cafe website with its own management system.",
        tags: ["Next.js", "Postgres", "Drizzle"],
        image: "/cafetariast.png",
        href: "https://cafetariast.com",
    },
    {
        id: "half-canvas",
        title: "Half Canvas",
        description: "Creative portfolio showcase.",
        tags: ["Next.js", "Three.js", "GSAP"],
        image: "/half-canvas.png",
        href: "https://your-half-canvas-link.com",
    }
]

function Tile({ project, onOpen }: { project: Project; onOpen: () => void }) {
    return (
        <motion.button
            type="button"
            layoutId={`card-${project.id}`}
            onClick={onOpen}
            aria-label={`Open ${project.title}`}
            style={{ borderRadius: 16 }}
            className="group relative block w-full cursor-pointer overflow-hidden border border-white/10 bg-neutral-900 text-left"
        >
            <Image
                src={project.image}
                alt=""
                width={0}
                height={0}
                quality={90}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="block h-auto w-full"
            />
            <div className="pointer-events-none absolute inset-0 bg-neutral-900/25 transition-opacity duration-500 group-hover:opacity-0" />
            <span className="absolute bottom-4 left-4 font-inter text-sm text-neutral-300 transition-opacity duration-300 group-hover:opacity-0">
                {project.title}
            </span>
        </motion.button>
    )
}



const Work = () => {
    const [activeId, setActiveId] = useState<string | null>(null)
    const active = PROJECTS.find((p) => p.id === activeId) ?? null

    useEffect(() => {
        if (!active) return
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setActiveId(null)
        }
        window.addEventListener("keydown", onKey)
        const prevOverflow = document.body.style.overflow
        document.body.style.overflow = "hidden"
        return () => {
            window.removeEventListener("keydown", onKey)
            document.body.style.overflow = prevOverflow
        }
    }, [active])

    return (
        <MotionConfig reducedMotion="user" transition={{ type: "spring", stiffness: 260, damping: 30 }}>
            <section
                id="work"
                aria-labelledby="work-heading"
                className="relative w-full border-b border-b border-dashed border-white/[0.2] px-4 pb-24 pt-10 md:px-6 md:pb-32 md:pt-20 lg:pt-32 flex items-center"
            >
                <div className="mx-auto w-full max-w-7xl ">
                    <Heading className="max-w-4xl text-center mx-auto" text="Some selected projects" />
                    <div className="mt-2">
                        <p className="text-center text-subheading-size text-description/60">
                            From concept to completion, we bring ideas to life with precision and creativity.
                        </p>
                    </div>

                    <div className="mx-auto mt-14 grid w-full grid-cols-1 items-start gap-3 md:mt-20 md:grid-cols-2">
                        {PROJECTS.map((p) => (
                            <Tile key={p.id} project={p} onOpen={() => setActiveId(p.id)} />
                        ))}
                    </div>
                </div>

                <AnimatePresence>
                    {active && <Modal key={active.id} project={active} onClose={() => setActiveId(null)} />}
                </AnimatePresence>
            </section>
        </MotionConfig>
    )
}

export default Work

function Modal({ project, onClose }: { project: Project; onClose: () => void }) {
    return (
        <motion.div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10">
            <motion.div
                className="absolute inset-0 bg-black/70 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                onClick={onClose}
            />
            <motion.div
                layoutId={`card-${project.id}`}
                style={{ borderRadius: 16 }}
                role="dialog"
                aria-modal="true"
                aria-label={project.title}
                className="relative z-10 w-full max-w-4xl"
            >
                <div className="overflow-hidden rounded-2xl bg-neutral-900 ">
                    <div className="max-h-[calc(100vh-2rem)] overflow-y-auto md:max-h-[calc(100vh-5rem)]">
                        <div className="w-full bg-neutral-800">
                            <Image
                                src={project.image}
                                alt={`${project.title} homepage`}
                                width={0}
                                height={0}
                                quality={90}
                                sizes="(min-width: 1024px) 896px, 100vw"
                                className="block h-auto w-full"
                                priority
                            />
                        </div>
                        <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ delay: 0.15, duration: 0.3 }}
                            className="flex flex-col gap-5 p-6 md:flex-row md:items-end md:justify-between md:p-8"
                        >
                            <div>
                                <h3 className="font-inter text-[20px] font-medium tracking-tight text-neutral-200">
                                    {project.title}
                                </h3>
                                <p className="mt-2 font-inter text-lg leading-relaxed text-neutral-200/40">
                                    {project.description}
                                </p>
                                <div className="mt-4 flex flex-wrap gap-2">
                                    {project.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1 font-inter text-xs text-neutral-300"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            {project.href && (
                                <a
                                    href={project.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex shrink-0 items-center justify-center rounded-lg bg-white px-5 py-2.5 font-inter text-sm font-medium text-neutral-900 shadow-[0_0_20px_rgba(255,255,255,0.15)] transition-opacity hover:opacity-90"
                                >
                                    Visit site ↗
                                </a>
                            )}
                        </motion.div>
                    </div>
                </div>
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close"
                    className="absolute right-3 top-3 z-20 flex size-8 cursor-pointer items-center justify-center rounded-full bg-black/50 text-white backdrop-blur transition-colors hover:bg-black/70"
                >
                    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                </button>
            </motion.div>
        </motion.div>
    )
}