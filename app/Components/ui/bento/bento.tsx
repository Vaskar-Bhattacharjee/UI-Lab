
"use client"

import { motion, useInView } from "motion/react"
import {
    useEffect,
    useMemo,
    useRef,
    useState,
    type ComponentType,
} from "react"

import BrandVisual from "../brand"
import DeliveryVisual from "../preview"
import { tr, useReduced, type VisualProps } from "../visual-utils"
import GridFrame from "../details-visual"
import Image from "next/image"
import SEO from "../seo"
import Globe from "../globe"
import Heading from "../../heading"

function SEOVisual() {
    return <SEO />
}

function RevealImage({
    src,
    show,
    delay = 0,
    name,
}: {
    src: string
    show: boolean
    delay?: number
    name: string
}) {
    const reduced = useReduced()
    const duration = 1.6
    const [hovered, setHovered] = useState(false)

    return (
        <div className="group absolute inset-0">
            <motion.div
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                className="group absolute inset-0 cursor-pointer"
                initial={{ clipPath: "inset(0 0 100% 0)" }}
                animate={{
                    clipPath:
                        show || reduced
                            ? "inset(0 0 0% 0)"
                            : "inset(0 0 100% 0)",
                }}
                transition={{
                    duration: reduced ? 0 : duration,
                    delay,
                    ease: "linear",
                }}
            >
                <Image
                    src={src}
                    alt=""
                    fill
                    sizes="80px"
                    className="object-cover"
                />

                <motion.p
                    initial={{ y: 10 }}
                    animate={{ y: hovered ? 0 : 10 }}
                    transition={{ duration: 0.1 }}
                    className="absolute bottom-2 left-4 hidden rounded border border-white/30 bg-neutral-800 px-2 py-1 text-xs text-white group-hover:block"
                >
                    {name}
                </motion.p>
            </motion.div>

            {!reduced && (
                <motion.div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 h-10 -translate-y-full border-b border-white/60 bg-gradient-to-b from-transparent to-white/25 shadow-[0_6px_14px_rgba(255,255,255,0.25)]"
                    initial={{ top: "0%", opacity: 0 }}
                    animate={
                        show
                            ? { top: "100%", opacity: [0, 1, 1, 0] }
                            : { top: "0%", opacity: 0 }
                    }
                    transition={{
                        top: {
                            duration,
                            delay,
                            ease: "linear",
                        },
                        opacity: {
                            duration,
                            delay,
                            ease: "linear",
                            times: [0, 0.1, 0.85, 1],
                        },
                    }}
                />
            )}
        </div>
    )
}

function DetailsVisual() {
    const ref = useRef<HTMLDivElement>(null)
    const inView = useInView(ref, {
        once: true,
        amount: 0.8,
    })

    const delays = useMemo(
        () => [
            0.5,
            ...[1, 2, 3].map(
                (i) => 0.5 + i * 0.8 + Math.random() * 0.6
            ),
        ],
        []
    )

    return (
        <div ref={ref} className="h-full w-full">
            <GridFrame
                cells={[
                    <RevealImage
                        key="a"
                        show={inView}
                        delay={delays[0]}
                        src="https://images.pexels.com/photos/10657877/pexels-photo-10657877.jpeg"
                        name="Andrew"
                    />,
                    <RevealImage
                        key="b"
                        show={inView}
                        delay={delays[1]}
                        src="https://images.pexels.com/photos/34009457/pexels-photo-34009457.jpeg"
                        name="Sarah"
                    />,
                    <RevealImage
                        key="c"
                        show={inView}
                        delay={delays[2]}
                        src="https://images.pexels.com/photos/38649182/pexels-photo-38649182.jpeg"
                        name="Mike"
                    />,
                    <RevealImage
                        key="d"
                        show={inView}
                        delay={delays[3]}
                        src="https://images.pexels.com/photos/37148282/pexels-photo-37148282.jpeg"
                        name="Emma"
                    />,
                ]}
            />
        </div>
    )
}

type Step = {
    title: string
    description: string
    label: string
    Visual: ComponentType<VisualProps>
}

const STEPS: readonly Step[] = [
    {
        title: "Your brand, on screen",
        description:
            "Your colors, fonts and logo, applied with care across every page.",
        label: "A project brief connected to goals, audience, scope and milestones",
        Visual: BrandVisual,
    },
    {
        title: "Live previews from day one",
        description:
            "Every update gets its own link, so you watch your site grow live.",
        label: "A wireframe being refined into a finished interface",
        Visual: DeliveryVisual,
    },
    {
        title: "Details you can feel",
        description:
            "Hover, click and scroll responses that make the whole site feel alive.",
        label: "A code editor with a file tree, code and a live preview",
        Visual: DetailsVisual,
    },
    {
        title: "SEO Optimized",
        description:
            "Fast, accessible and structured with search engines in mind from the start.",
        label: "A deployment pipeline moving from build to test to deploy to live",
        Visual: SEOVisual,
    },
]

function ProcessCard({ step }: { step: Step }) {
    const ref = useRef<HTMLLIElement>(null)
    const inView = useInView(ref, {
        once: true,
        amount: 0.4,
    })

    const reduced = useReduced()
    const show = inView || reduced
    const { Visual } = step

    return (
        <motion.li
            ref={ref}
            initial={{ opacity: 0, y: 12 }}
            animate={{
                opacity: show ? 1 : 0,
                y: show ? 0 : 12,
            }}
            transition={tr(reduced, 0.7)}
            className="relative flex min-w-0 flex-col overflow-hidden rounded-2xl bg-neutral-950/10 shadow-border/20"
        >
            {/* Visual area */}
            <div
                role="img"
                aria-label={step.label}
                className="@container mt-auto flex h-[280px] w-full items-center justify-center border-t border-white/[0.06] min-[400px]:h-[310px] sm:h-[350px]"
            >
                <Visual active={inView} />
            </div>

            {/* Card content */}
            <div className="mt-6 p-5 sm:mt-10 sm:p-6 md:p-7">
                <div className="flex items-baseline gap-3">
                    <h3 className="text-subheading-size font-inter font-medium tracking-tight text-subheading">
                        {step.title}
                    </h3>
                </div>

                <p className="mt-2 max-w-[20rem] text-description-size font-inter leading-[1.5] text-description/60">
                    {step.description}
                </p>
            </div>
        </motion.li>
    )
}

export const Bento = () => {
    const reduced = useReduced()

    return (
        <section
            aria-labelledby="process-heading"
            className="relative w-full border-b border-dashed border-white/[0.2] px-4 pb-20 pt-10 sm:px-6 sm:pb-24 md:pb-32 md:pt-20 lg:pt-32"
        >
            {/* Section heading */}
            <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{
                    once: true,
                    amount: 0.5,
                }}
                transition={tr(reduced, 0.7)}
                className="mx-auto flex max-w-2xl flex-col items-center px-2 text-center sm:px-0"
            >
                <Heading text="Best possible proccess to Make web app suitable" />
            </motion.div>

            {/* Process cards */}
            <ol className="mx-auto mt-10 grid w-full max-w-5xl list-none grid-cols-1 gap-4 p-0 sm:mt-14 sm:gap-5 md:mt-20 md:grid-cols-2 md:gap-4">
                {STEPS.map((step, index) => (
                    <ProcessCard
                        key={index}
                        step={step}
                    />
                ))}
            </ol>

            {/* Worldwide service card */}
            <BottomCard />
        </section>
    )
}

const BottomCard = () => {
    const [time, setTime] = useState("")

    useEffect(() => {
        const update = () =>
            setTime(
                new Date().toLocaleTimeString("en-GB", {
                    timeZone: "Asia/Dhaka",
                    hour: "2-digit",
                    minute: "2-digit",
                })
            )

        update()

        const id = setInterval(update, 30_000)

        return () => clearInterval(id)
    }, [])

    return (
        <div className="relative mx-auto mt-4 grid w-full max-w-5xl grid-cols-1 overflow-hidden rounded-2xl bg-neutral-950 shadow-border/20 md:h-100 md:grid-cols-2">

            {/* Location information */}
            <div className="relative z-10 col-span-1 flex min-w-0 flex-col items-start justify-start p-6 sm:p-8 md:pl-8 md:pt-14">
                <h3 className="text-subheading-size font-inter font-medium tracking-tight text-subheading">
                    Worldwide service center
                </h3>

                <p className="mt-2 max-w-[24rem] text-description-size font-inter leading-[1.5] text-description/60">
                    Based in Bangladesh, working with clients in any time zone. Every update and preview link reaches you wherever you are.
                </p>

                <div className="mt-8 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 font-inter text-sm text-neutral-300">
                        <span className="relative flex size-1.5">
                            <span className="absolute inline-flex size-full animate-ping rounded-full bg-green-800 opacity-60" />
                            <span className="relative inline-flex size-2 rounded-full bg-green-800" />
                        </span>

                        Chattogram, Bangladesh
                    </span>

                    <span className="inline-flex items-center rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 font-inter text-sm tabular-nums text-neutral-300">
                        {time || "--:--"} GMT+6
                    </span>
                </div>
            </div>

            {/* Globe visual */}
            <div className="relative col-span-1 hidden min-w-0 md:block">
                <Globe />
            </div>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-neutral-900 to-transparent" />
        </div>
    )
}
