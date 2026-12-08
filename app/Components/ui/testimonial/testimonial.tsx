"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import Heading from "../../heading";
import Image from "next/image";

type Testimonial = {
    quote: string;
    name: string;
    role: string;
    img: string;
};

const testimonials: Testimonial[] = [
    {
        quote:
            "They shipped our site in three weeks and it still looks sharper than anything our old agency built in three months.",
        name: "Sarah",
        role: "Founder, Lumen Studio",
        img: "https://images.pexels.com/photos/36733396/pexels-photo-36733396.jpeg",
    },
    {
        quote:
            "Clear communication, fast previews, zero surprises. Exactly how a build should feel.",
        name: "Marcus Webb",
        role: "CEO, Northfield",
        img: "https://images.pexels.com/photos/10699843/pexels-photo-10699843.jpeg",
    },
    {
        quote:
            "The kind of attention to detail you only get from someone who actually cares about the craft.",
        name: "Priya Nair",
        role: "Product Lead, Arcform",
        img: "https://images.pexels.com/photos/38213595/pexels-photo-38213595.jpeg",
    },
    {
        quote:
            "We went from a rough idea to a live site we were proud to share with investors in under a month.",
        name: "David Okafor",
        role: "Founder, Driftwood",
        img: "https://images.pexels.com/photos/35964702/pexels-photo-35964702.jpeg",
    },
    {
        quote:
            "Every change request came back the same day. No agency we worked with before moved that fast.",
        name: "Elena",
        role: "Marketing Lead, Haus & Co",
        img: "https://images.pexels.com/photos/5917584/pexels-photo-5917584.jpeg",
    },
    {
        quote:
            "Handed over a messy brief and got back exactly what we needed, built properly under the hood.",
        name: "Tomás Reyes",
        role: "CTO, Fieldwork",
        img: "https://images.pexels.com/photos/28186643/pexels-photo-28186643.jpeg",
    },
];

export default function Testimonials() {
    const reduceMotion = useReducedMotion();

    return (
        <section className="w-full border-b border-dashed border-neutral-700 bg-neutral-950 py-16 sm:py-24 lg:py-32">
            <div className="mx-auto max-w-2xl px-6 text-center">
                <Heading text="What our clients say" />

                <div className="mt-2">
                    <motion.p
                        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{
                            duration: 0.5,
                            delay: 0.2,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        className="text-center text-subheading-size text-description/60"
                    >
                        From concept to completion, we bring ideas to life with creativity.
                    </motion.p>
                </div>
            </div>

            <div className="relative mx-auto mt-12 max-w-6xl px-4 sm:mt-16 sm:px-0 lg:mt-20">
                {/* Horizontal grid lines */}

                <div className="pointer-events-none absolute -left-15 -right-15 top-0 hidden border-t border-dashed border-neutral-700 sm:block mask-x-from-95%" />

                {/* Tablet: three rows */}
                <div className="pointer-events-none absolute -left-15 -right-15 top-1/3 hidden border-t border-dashed border-neutral-700 sm:block lg:hidden mask-x-from-95%" />
                <div className="pointer-events-none absolute -left-15 -right-15 top-2/3 hidden border-t border-dashed border-neutral-700 sm:block lg:hidden mask-x-from-95%" />

                {/* Desktop: two rows */}
                <div className="pointer-events-none absolute -left-15 -right-15 top-1/2 hidden border-t border-dashed border-neutral-700 lg:block mask-x-from-95%" />

                <div className="pointer-events-none absolute -left-15 -right-15 bottom-0 hidden border-t border-dashed border-neutral-700 sm:block mask-x-from-95%" />

                {/* Vertical grid lines */}

                <div className="pointer-events-none absolute -top-15 -bottom-15 left-0 hidden border-l border-dashed border-neutral-700 sm:block mask-y-from-95%" />

                {/* Tablet: two columns */}
                <div className="pointer-events-none absolute -top-15 -bottom-15 left-1/2 hidden border-l border-dashed border-neutral-700 sm:block lg:hidden mask-y-from-95%" />

                {/* Desktop: three columns */}
                <div className="pointer-events-none absolute -top-15 -bottom-15 left-1/3 hidden border-l border-dashed border-neutral-700 lg:block mask-y-from-95%" />
                <div className="pointer-events-none absolute -top-15 -bottom-15 left-2/3 hidden border-l border-dashed border-neutral-700 lg:block mask-y-from-95%" />

                <div className="pointer-events-none absolute -top-15 -bottom-15 right-0 hidden border-l border-dashed border-neutral-700 sm:block mask-y-from-95%" />

                {/* Testimonial cards */}
                <div className="grid grid-cols-1 divide-y divide-dashed divide-neutral-800 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-3">
                    {testimonials.map((t, i) => (
                        <motion.figure
                            key={t.name}
                            className="group relative min-w-0 overflow-hidden border border-transparent px-6 py-9 transition-colors duration-300 hover:border-white/15 sm:px-7 sm:py-10 lg:px-10 lg:py-14"
                        >
                            <div
                                aria-hidden
                                className="pointer-events-none absolute left-1/2 top-0 h-40 w-[min(23.5rem,130%)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-neutral-400/10 blur-[80px] transition-all duration-700 group-hover:bg-neutral-400/25 lg:w-94"
                            />

                            <AnimatedQuote
                                text={t.quote}
                                startDelay={(i % 3) * 0.1 + 0.2}
                            />

                            <motion.figcaption
                                initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-80px" }}
                                transition={{
                                    duration: 0.4,
                                    delay: (i % 3) * 0.1 + 0.6,
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                                className="relative z-10 mt-6 flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1"
                            >
                                <div className="relative size-9 shrink-0 overflow-hidden rounded-full border border-neutral-700 p-0.5">
                                    <div className="relative size-full overflow-hidden rounded-full border border-neutral-700">
                                        <Image
                                            src={t.img}
                                            alt={t.name}
                                            fill
                                            sizes="36px"
                                            className="object-cover"
                                        />
                                    </div>
                                </div>

                                <span className="text-sm font-medium text-neutral-200">
                                    {t.name}
                                </span>

                                <span className="size-1 shrink-0 rounded-full bg-neutral-600" />

                                <span className="min-w-0 text-sm text-neutral-200/50">
                                    {t.role}
                                </span>
                            </motion.figcaption>
                        </motion.figure>
                    ))}
                </div>
            </div>
        </section>
    );
}

const quoteContainer: Variants = {
    hidden: {},
    visible: (startDelay: number) => ({
        transition: {
            staggerChildren: 0.045,
            delayChildren: startDelay,
        },
    }),
};

const quoteWord: Variants = {
    hidden: {
        opacity: 0,
        filter: "blur(4px)",
        y: 6,
    },
    visible: {
        opacity: 1,
        filter: "blur(0px)",
        y: 0,
        transition: {
            duration: 0.35,
            ease: "easeOut",
        },
    },
};

function AnimatedQuote({
    text,
    startDelay = 0,
}: {
    text: string;
    startDelay?: number;
}) {
    const reduceMotion = useReducedMotion();
    const words = text.split(" ");

    return (
        <motion.blockquote
            custom={startDelay}
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={quoteContainer}
            className="relative z-10 text-description-size leading-[1.6] text-description/80"
        >
            {words.map((w, i) => (
                <span key={i}>
                    <motion.span variants={quoteWord} className="inline-block">
                        {w}
                    </motion.span>
                    {i < words.length - 1 && " "}
                </span>
            ))}
        </motion.blockquote>
    );
}