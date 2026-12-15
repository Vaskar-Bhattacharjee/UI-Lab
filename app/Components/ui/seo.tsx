"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import Graph from "./graph";

export const SEO = () => {
    const cards = [
        {
            title: "Performance",
            x: 0,
            y: 0,
            zIndex: 10,
            children: (
                <Graph
                    delay={1.1}
                    activeIndex={3}
                    label="growth"
                    className="-mb-3 mt-4"
                />
            ),
        },
    ];

    return (
        <div
            className="relative flex h-full min-h-0 w-full min-w-0 items-center justify-center overflow-hidden"
            style={{ containerType: "size" }}
        >
            {cards.map((card, index) => (
                <Card
                    key={card.title}
                    {...card}
                    delay={index * 0.18}
                />
            ))}
        </div>
    );
};

export default SEO;

const Card = ({
    title,
    x,
    y,
    zIndex,
    delay,
    children,
}: {
    title: string;
    x: number;
    y: number;
    zIndex: number;
    delay: number;
    children?: ReactNode;
}) => {
    return (
        <motion.div
            initial={{
                opacity: 0,
                x: x + 40,
                y: y - 30,
            }}
            animate={{
                opacity: 1,
                x,
                y,
            }}
            transition={{
                duration: 0.7,
                delay,
                ease: [0.22, 1, 0.36, 1],
            }}
            style={{
                zIndex,
            }}
            className="absolute isolate flex h-[min(17.5rem,calc(100cqh-1rem))] w-[min(30rem,calc(100cqw-1rem))] min-w-0 flex-col items-center justify-start overflow-hidden rounded-xl p-2.5 ml-2 sm:ml-4 sm:p-3 lg:ml-10 lg:h-70 lg:w-120"
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 rounded-xl border border-neutral-700 bg-neutral-950 mask-b-from-70% mask-r-from-50%"
            />

            <div
                aria-hidden
                className="pointer-events-none absolute left-0 -top-10 z-10 h-[58%] w-[42%] rounded-full bg-neutral-400/20 blur-[60px] lg:h-40 lg:w-50 lg:blur-[80px]"
            />

            <div className="relative z-20 flex w-full min-w-0 items-center justify-between">
                <h2 className="rounded-md border border-neutral-700 px-3 py-1 text-sm font-medium text-neutral-500">
                    {title}
                </h2>
            </div>

            <div className="relative z-20 w-full min-w-0 flex-1">
                {children}
            </div>
        </motion.div>
    );
};