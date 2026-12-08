"use client";

import Image from "next/image";
import { motion, useInView } from "motion/react";
import { useRef, type ReactNode } from "react";
import { IconArrowLeft } from "@tabler/icons-react";

export default function DeliveryVisual() {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, {
        once: true,
        amount: 0.35,
    });

    return (
        <div
            ref={ref}
            className="flex items-center justify-center font-inter relative h-full w-full min-w-0 select-none px-0 mask-b-from-50% mask-t-from-90% mask-x-from-95%"
        >
            <motion.div
                className="relative mt-80 sm:mt-90 h-auto aspect-[7/15] w-[min(17.5rem,calc(100%-1rem))] sm:h-150 sm:w-70 rounded-[2.7rem] bg-neutral-950 p-[4px] shadow-border overflow-visible hover:scale-105 transition-transform duration-300 bg-gray-600"
            >
                <div className="absolute top-[25.333%] sm:top-38 -left-[9px] z-30 flex flex-col gap-1.5">
                    <div className="h-5 w-[5px] rounded-l-sm bg-neutral-400 shadow-[0px_0px_1px_0px_var(--color-neutral-600)] dark:bg-neutral-600 dark:shadow-none" />
                    <div className="h-10 w-[5px] rounded-l-sm bg-neutral-400 shadow-[0px_0px_1px_0px_var(--color-neutral-600)] dark:bg-neutral-600 dark:shadow-none" />
                    <div className="h-10 w-[5px] rounded-l-sm bg-neutral-400 shadow-[0px_0px_1px_0px_var(--color-neutral-600)] dark:bg-neutral-600 dark:shadow-none" />
                </div>

                <div className="absolute top-[29.333%] sm:top-44 -right-[9px] z-30 flex flex-col gap-1.5">
                    <div className="h-15 w-[6px] rounded-r-sm bg-neutral-400 shadow-[0px_0px_1px_0px_var(--color-neutral-600)] dark:bg-neutral-600 dark:shadow-none" />
                </div>

                {/* screen */}
                <motion.div
                    initial={{
                        opacity: 0,
                        backgroundColor: "transparent",
                    }}
                    whileInView={{
                        opacity: 1,
                        backgroundColor: "#e0dddd",
                    }}
                    viewport={{
                        once: true,
                        amount: 0.35,
                    }}
                    transition={{
                        duration: 0.7,
                        delay: 0.8,
                    }}
                    className="relative flex flex-col items-start justify-start gap-4 w-full h-full rounded-[2.45rem] overflow-hidden bg-transparent"
                >
                    <motion.div
                        className="absolute z-20 top-2 left-1/2 -translate-x-1/2 rounded-full bg-black overflow-hidden"
                        initial={{
                            width: 58,
                            height: 18,
                        }}
                        whileInView={{
                            width: 118,
                            height: 28,
                        }}
                        viewport={{
                            once: true,
                            amount: 0.8,
                        }}
                        transition={{
                            type: "spring",
                            delay: 1.75,
                            duration: 0.65,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    >
                        <div className="relative flex h-full w-full items-center justify-center">
                            {/* activity */}
                            <motion.div
                                className="flex items-center gap-1.5"
                                initial={{
                                    x: 0,
                                }}
                                whileInView={{
                                    x: 0,
                                }}
                                viewport={{
                                    amount: 0.8,
                                }}
                            >
                                {[
                                    "bg-violet-400",
                                    "bg-cyan-400",
                                    "bg-emerald-400",
                                ].map((color, i) => (
                                    <motion.span
                                        key={color}
                                        className={`size-[8px] rounded-full ${color}`}
                                        initial={{
                                            opacity: 0,
                                            scale: 0.35,
                                        }}
                                        animate={{
                                            opacity: [0, 0.5, 1, 0.5, 0],
                                            scale: [0.35, 1, 0.35],
                                        }}
                                        transition={{
                                            duration: 0.45,
                                            delay: i * 0.08,
                                            repeat: 2,
                                            repeatDelay: 0.08,
                                            ease: [0.22, 1, 0.36, 1],
                                        }}
                                    />
                                ))}
                            </motion.div>

                            {/* TrueDepth / camera area */}
                            <motion.div
                                className="absolute right-3 size-4 rounded-full bg-neutral-800"
                                initial={{
                                    opacity: 0,
                                    scale: 0.6,
                                }}
                                animate={{
                                    opacity: 1,
                                    scale: 1,
                                }}
                                transition={{
                                    delay: 3,
                                    duration: 0.25,
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                            />
                        </div>
                    </motion.div>

                    {/* top spacing */}
                    <div className="h-10 w-full shrink-0 -mt-1 z-10" />

                    <div className="w-full px-4 pb-1.5 flex items-center gap-2">
                        <IconArrowLeft className="size-5 text-neutral-700 font-bold" />

                        <div className="size-6 rounded-full overflow-hidden relative shrink-0">
                            <Image
                                src="https://images.pexels.com/photos/34009457/pexels-photo-34009457.jpeg"
                                alt=""
                                fill
                                className="object-cover"
                            />
                        </div>

                        <div className="flex flex-col leading-tight">
                            <span className="text-[13px] font-medium text-neutral-800">
                                Sarah
                            </span>
                        </div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={
                            isInView
                                ? { opacity: 1, y: 0 }
                                : { opacity: 0, y: 8 }
                        }
                        transition={{
                            delay: 2.7,
                            duration: 0.4,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    >
                        <OtherText
                            text="Hey, just checking in. How's the website coming along?"
                            image="https://images.pexels.com/photos/34009457/pexels-photo-34009457.jpeg"
                        />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={
                            isInView
                                ? { opacity: 1, y: 0 }
                                : { opacity: 0, y: 8 }
                        }
                        transition={{
                            delay: 2.95,
                            duration: 0.4,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    >
                        <MyText
                            text={
                                <>
                                    It's coming along well. Here's the latest live preview:{" "}
                                    <a
                                        href="https://devstudio.vercel.app"
                                        className="text-blue-500 underline underline-offset-2"
                                    >
                                        devstudio.vercel.app
                                    </a>
                                </>
                            }
                            image="https://images.pexels.com/photos/38649182/pexels-photo-38649182.jpeg"
                        />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={
                            isInView
                                ? { opacity: 1, y: 0 }
                                : { opacity: 0, y: 8 }
                        }
                        transition={{
                            delay: 3.2,
                            duration: 0.4,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    >
                        <OtherText
                            text="This looks great. Thanks for keeping me updated."
                            image="https://images.pexels.com/photos/34009457/pexels-photo-34009457.jpeg"
                        />
                    </motion.div>
                </motion.div>
            </motion.div>
        </div>
    );
}

const OtherText = ({
    text,
    image,
}: {
    text: string;
    image?: string;
}) => {
    return (
        <div className="flex items-start justify-start gap-1.5 px-2 w-full z-10">
            <div className="relative size-6 shrink-0 overflow-hidden rounded-full bg-neutral-200 ring-1 ring-black/[0.04]">
                <Image
                    src={image || ""}
                    alt="image"
                    fill
                    className="absolute inset-0 object-cover rounded-full"
                />
            </div>

            <span className="ml-1 max-w-[72%] rounded-bl-[10px] rounded-br-[10px] rounded-tr-[10px] bg-neutral-100 px-2.5 py-1.5 font-inter text-[10px] leading-[1.4] tracking-[-0.01em] font-medium text-neutral-700 ring-1 ring-black/[0.05]">
                {text}
            </span>
        </div>
    );
};

const MyText = ({
    text,
    image,
}: {
    text: ReactNode;
    image?: string;
}) => {
    return (
        <div className="flex items-start justify-end gap-1.5 px-2 w-full z-10">
            <span className="ml-1 max-w-[70%] rounded-bl-[10px] rounded-br-[10px] rounded-tl-[10px] bg-[#e5f7eb] px-2.5 py-1.5 font-inter text-[10px] leading-[1.4] tracking-[-0.01em] font-medium text-neutral-700 ring-1 ring-emerald-500/[0.25]">
                {text}
            </span>

            <div className="relative size-6 shrink-0 overflow-hidden rounded-full bg-neutral-200 ring-1 ring-black/[0.04]">
                <Image
                    src={image || ""}
                    alt="image"
                    fill
                    className="absolute inset-0 object-cover rounded-full"
                />
            </div>
        </div>
    );
};