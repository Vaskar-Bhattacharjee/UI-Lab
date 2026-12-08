"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/app/lib/utils";
import { SubHeading } from "../../heading";

const ease = [0.22, 1, 0.36, 1] as const;

interface AboutProps {
    className?: string;
    imageSrc: string;
    imageAlt: string;
}

export const About = ({
    className,
    imageSrc,
    imageAlt,
}: AboutProps) => {
    const reduceMotion = useReducedMotion();

    const reveal = {
        initial: reduceMotion ? false : { opacity: 0, y: 16 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-80px" },
        transition: { duration: 0.5, ease },
    };

    return (
        <section
            id="about"
            aria-labelledby="about-heading"
            className={cn(
                "relative w-full overflow-hidden [border-bottom:1.5px_dashed_#404040]",
                className
            )}
        >
            <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 overflow-hidden px-4 py-16 sm:gap-14 sm:px-6 sm:py-24 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-16 lg:px-0 lg:py-24">

                {/* Project visual */}
                <motion.figure className="w-full min-w-0">
                    <div className="relative aspect-[8/5] w-full max-w-[40rem] overflow-hidden rounded-lg bg-neutral-900 grayscale transition-all duration-300 hover:grayscale-0">
                        <Image
                            src={imageSrc}
                            alt={imageAlt}
                            fill
                            sizes="(min-width: 1280px) 640px, (min-width: 1024px) 55vw, (min-width: 640px) calc(100vw - 3rem), calc(100vw - 2rem)"
                            className="object-cover object-top"
                            draggable={false}
                        />
                    </div>
                </motion.figure>

                {/* Studio introduction */}
                <div className="flex min-w-0 flex-col items-start">
                    <motion.h2
                        {...reveal}
                        id="about-heading"
                        className="mt-0 max-w-[17ch] font-inter text-[clamp(2rem,3.2vw,2.8rem)] font-medium leading-[1.1] tracking-[-0.05em] text-neutral-100 lg:mt-6"
                    >
                        <span className="block">An interface is</span>
                        <span className="block text-neutral-500">
                            only one layer.
                        </span>
                    </motion.h2>

                    <motion.div
                        {...reveal}
                        transition={{
                            ...reveal.transition,
                            delay: 0.12,
                        }}
                        className="mt-4 sm:mt-5"
                    >
                        <SubHeading
                            text="Devstudio is built around a simple idea: a great digital product needs more than a polished interface. It needs thoughtful design, reliable engineering, and attention to the details that make everything work together."
                            className="leading-[1.6]"
                        />
                    </motion.div>

                    {/* Approach */}
                    <motion.div
                        {...reveal}
                        transition={{
                            ...reveal.transition,
                            delay: 0.2,
                        }}
                        className="relative mt-6 w-full max-w-130 overflow-hidden border-l border-neutral-800 py-5 pl-5 sm:mt-8 sm:py-6"
                    >
                        <motion.div
                            initial={{
                                opacity: 0,
                                scaleX: 0,
                            }}
                            whileInView={{
                                opacity: 1,
                                scaleX: 1,
                            }}
                            viewport={{
                                once: true,
                                margin: "-80px",
                                amount: 0.5,
                            }}
                            transition={{
                                duration: 1.2,
                                delay: 1.6,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            style={{
                                transformOrigin: "left",
                            }}
                            className="pointer-events-none absolute left-0 top-0 h-full w-full bg-linear-to-r from-gray-800/20 via-gray-500/20 to-transparent mask-r-from-30% mask-t-from-99% mask-b-from-99%"
                        />

                        <p className="font-inter text-description-size leading-[1.8] text-description">
                            I work across the entire process, from shaping the
                            interface to engineering the systems behind it.
                            Every decision is made with usability,
                            performance, and maintainability in mind.
                        </p>
                    </motion.div>

                    {/* Studio signature */}
                    <motion.p
                        {...reveal}
                        transition={{
                            ...reveal.transition,
                            delay: 0.28,
                        }}
                        className="mt-6 font-inter text-xs font-medium uppercase tracking-[0.18em] text-neutral-500 sm:mt-8"
                    >
                        Independent studio. Thoughtful by design.
                    </motion.p>
                </div>
            </div>
        </section>
    );
};