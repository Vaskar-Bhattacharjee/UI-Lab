
'use client'

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/app/lib/utils";

interface RightProps {
    className?: string;
}

interface Project {
    src: string;
    alt: string;
    crop?: string;
}

const PROJECTS: Project[] = [
    { src: "/Devstudio.png", alt: "Devstudio" },
    { src: "/fashioneate.png", alt: "Fashioneate" },
    { src: "/cafetariast.png", alt: "Cafeteriast" },
    { src: "/half-canvas.png", alt: "Half Canvas" },
];

const COLUMN_A = [PROJECTS[0], PROJECTS[1], PROJECTS[2], PROJECTS[3]];
const COLUMN_B = [PROJECTS[2], PROJECTS[0], PROJECTS[3], PROJECTS[1]];

const Column = ({
    projects,
    duration,
    reverse,
    delay = 0,
}: {
    projects: Project[];
    duration: number;
    reverse?: boolean;
    delay?: number;
}) => {
    const reduceMotion = useReducedMotion();
    const loop = [...projects, ...projects];

    return (
        <div className="relative h-full w-1/2 overflow-hidden">
            <motion.div
                className="flex flex-col gap-6 will-change-transform opacity-20 md:opacity-100"
                animate={reduceMotion ? undefined : { y: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
                transition={reduceMotion ? undefined : { duration, delay, repeat: Infinity, ease: "linear", repeatType: "loop" }}
            >
                {loop.map((project, i) => (
                    <div
                        key={`${project.alt}-${i}`}
                        className={cn(
                            "relative w-full shrink-0 overflow-hidden rounded-lg ring-1 ring-white/10 aspect-video scale-[1.01] mask-r-from-50%",
                        )}
                    >
                        <Image
                            src={project.src}
                            alt={project.alt}
                            loading="eager"
                            fill
                            sizes="640px"
                            className="object-cover object-center grayscale"
                        />
                    </div>
                ))}
            </motion.div>
        </div>
    );
};

export const Right = ({ className }: RightProps) => {
    return (
        <div className={cn(
            "absolute inset-0 z-0 h-full w-full pointer-events-none",
            "lg:relative lg:col-span-1 lg:h-[160%] lg:-z-10",
            className
        )}>
            <div
                className={cn(
                    // Mobile and tablet background
                    "absolute inset-0 overflow-hidden opacity-[0.12] sm:opacity-[0.15] md:opacity-[0.18]",

                    // Original masks
                    "mask-t-from-90% mask-b-from-90% mask-l-from-90% mask-r-from-70%",

                    // Original desktop positioning and opacity
                    "lg:inset-y-0 lg:-left-65 lg:-top-30 lg:right-0 lg:opacity-50"
                )}
            >
                <div className="flex h-[150%] -ml-20 -mt-[25%] gap-8 scale-[1.01] rotate-y-20">
                    <Column projects={COLUMN_A} duration={30} delay={-9} />
                    <Column projects={COLUMN_B} duration={38} reverse delay={-22} />
                </div>
            </div>
        </div>
    );
};
