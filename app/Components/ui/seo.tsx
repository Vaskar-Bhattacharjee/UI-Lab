'use client';

import { motion } from "motion/react";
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
                    //heights={[35, 50, 80, 60, 70, 90]}
                    delay={1.1}
                    activeIndex={3}
                    label="growth"
                    className="-mb-3 mt-4"
                />
            ),
        },
        
    ];

    return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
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
    children?: React.ReactNode;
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
            className="absolute flex h-70 w-120 flex-col items-center justify-start rounded-xl border border-neutral-700 bg-neutral-900 p-3 mask-b-from-70% ml-10 mask-r-from-50%"
        >
            <div className="flex w-full items-center justify-between">
                <h2 className="rounded-md border border-neutral-700 px-3 py-1 text-sm font-medium text-neutral-500">
                    {title}
                </h2>

            </div>
            {children}
        </motion.div>
    );
};