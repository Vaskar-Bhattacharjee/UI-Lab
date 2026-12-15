"use client";

import { useState } from "react";
import { TrendingDown, TrendingUp } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export type GraphBar = {
    height: number;
    label: string;
    value: number;
};

const performanceBars: GraphBar[] = [
    { height: 35, label: "Week 1", value: 54 },
    { height: 50, label: "Week 2", value: 67 },
    { height: 80, label: "Week 3", value: 94 },
    { height: 60, label: "Week 4", value: 78 },
    { height: 70, label: "Week 5", value: 86 },
    { height: 90, label: "Week 6", value: 98 },
];

export const Graph = ({
    bars = performanceBars,
    delay = 0,
    className = "",
}: {
    bars?: GraphBar[];
    delay?: number;
    className?: string;
    activeIndex?: number;
    label?: string;
}) => {
    return (
        <div
            className={`relative flex h-full min-h-0 w-full min-w-0 flex-1 items-end gap-2.5 sm:gap-3 md:gap-4 ${className}`}
        >
            <div className="pointer-events-none absolute inset-0 z-0 flex flex-col justify-between">
                {[0, 1, 2, 3, 4].map((line) => (
                    <div
                        key={line}
                        className="w-full scale-110 border-t border-dashed border-teal-200/20"
                    />
                ))}
            </div>

            {bars.map((bar, index) => (
                <Bar
                    key={bar.label}
                    {...bar}
                    delay={delay + index * 0.1}
                    trend={
                        index > 0
                            ? bar.value < bars[index - 1].value
                                ? "down"
                                : "up"
                            : undefined
                    }
                />
            ))}

            {/* Fade bars into the card's own background tone, bottom edge */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-2/5 bg-linear-to-t from-neutral-950 to-transparent"
            />

            {/* Fade only the right portion (last bar), same background tone */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 z-20 w-1/5 bg-linear-to-l from-neutral-950 to-transparent"
            />
        </div>
    );
};

export const Bar = ({
    height,
    label,
    value,
    delay = 0,
    trend,
}: {
    height: number;
    label: string;
    value: number;
    delay?: number;
    trend?: "up" | "down";
}) => {
    const reduceMotion = useReducedMotion();
    const [hovered, setHovered] = useState(false);
    const offset = reduceMotion ? 0 : 8;

    return (
        <div
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className="group relative z-10 flex h-full min-w-0 flex-1 cursor-pointer items-end"
        >
            <div style={{ height: `${height}%` }} className="relative w-full">
                <motion.div
                    initial={{ scaleY: 0, opacity: 0 }}
                    animate={{ scaleY: 1, opacity: 1 }}
                    transition={{
                        duration: reduceMotion ? 0 : 0.8,
                        delay: reduceMotion ? 0 : delay,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute inset-0 origin-bottom rounded-t-md border border-b-0 border-neutral-700 bg-neutral-300 transition-colors duration-300 ease-out group-hover:bg-neutral-100"
                />

                <div className="pointer-events-none absolute inset-x-0 bottom-full flex justify-center pb-2">
                    <AnimatePresence>
                        {hovered && (
                            <motion.div
                                initial={{ opacity: 0, y: offset }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{
                                    opacity: 0,
                                    y: offset,
                                    transition: { duration: 0.12 },
                                }}
                                transition={{
                                    y: {
                                        type: "spring",
                                        stiffness: 500,
                                        damping: 34,
                                    },
                                    opacity: { duration: 0.15 },
                                }}
                                className="flex flex-col items-center gap-1 whitespace-nowrap rounded-md border border-neutral-700 bg-neutral-900 px-2.5 py-1.5 sm:px-4"
                            >
                                <span className="text-[10px] leading-none text-neutral-500">
                                    {label}
                                </span>

                                <span className="flex items-center gap-1 text-xs leading-none font-medium text-neutral-100">
                                    {value}

                                    {trend === "up" && (
                                        <TrendingUp
                                            size={13}
                                            className="text-green-500"
                                        />
                                    )}

                                    {trend === "down" && (
                                        <TrendingDown
                                            size={13}
                                            className="text-red-400"
                                        />
                                    )}
                                </span>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default Graph;