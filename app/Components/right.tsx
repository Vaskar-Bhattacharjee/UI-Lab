import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { DeployView } from "./deploy";
import { LiveSite } from "./live-site";
const K = "text-pink-400/80"; // keyword
const S = "text-green-400/80"; // string
const F = "text-purple-400/80"; // function / component
const T = "text-neutral-200"; // plain
const P = "text-neutral-500"; // punctuation

const codeLines: [string, string][][] = [
    [["import ", K], ["Hero ", T], ["from ", K], ['"@/components/hero"', S], [";", P]],
    [["import ", K], ["Projects ", T], ["from ", K], ['"@/components/projects"', S], [";", P]],
    [],
    [["export default function ", K], ["Page", F], ["() {", P]],
    [["  ", T], ["return", K], [" (", P]],
    [["    <main>", P]],
    [["      <", P], ["Hero", F], [" />", P]],
    [["      <", P], ["Projects", F], [" />", P]],
    [["    </main>", P]],
    [["  );", P]],
    [["}", P]],
];
const layoutLines: [string, string][][] = [
    [["import ", K], ["type ", K], ["{ Metadata } ", T], ["from ", K], ['"next"', S], [";", P]],
    [["import ", K], ["{ Inter } ", T], ["from ", K], ['"next/font/google"', S], [";", P]],
    [["import ", K], ['"./globals.css"', S], [";", P]],
    [],
    [["const ", K], ["inter ", T], ["= ", P], ["Inter", F], ["({ subsets: [", P], ['"latin"', S], ["] });", P]],
    [],
    [["export const ", K], ["metadata", T], [": Metadata = {", P]],
    [["  title", T], [": ", P], ['"DevStudio"', S], [",", P]],
    [["  description", T], [": ", P], ['"Websites that ship fast."', S], [",", P]],
    [["};", P]],
    [],
    [["export default function ", K], ["RootLayout", F], ["({ children }) {", P]],
    [["  ", T], ["return", K], [" (", P]],
    [["    <html lang=", P], ['"en"', S], [">", P]],
    [["      <body>{children}</body>", P]],
    [["    </html>", P]],
    [["  );", P]],
    [["}", P]],
];

const heroLines: [string, string][][] = [
    [['"use client"', S], [";", P]],
    [],
    [["import ", K], ["{ motion } ", T], ["from ", K], ['"motion/react"', S], [";", P]],
    [],
    [["export function ", K], ["Hero", F], ["() {", P]],
    [["  ", T], ["return", K], [" (", P]],
    [["    <section>", P]],
    [["      <motion.h1>", P]],
    [["        Websites that ship fast.", T]],
    [["      </motion.h1>", P]],
    [["    </section>", P]],
    [["  );", P]],
    [["}", P]],
];

const files: Record<string, { lines: [string, string][][]; active: number }> = {
    "page.tsx": { lines: codeLines, active: 7 },
    "layout.tsx": { lines: layoutLines, active: 8 },
    "hero.tsx": { lines: heroLines, active: 8 },
};

const ACTIVE_LINE = 7;
const AUTO_PLAY = false

export const Right = () => {
    const [stage, setStage] = useState<"code" | "deploy" | "live">("code");
    const [activeFile, setActiveFile] = useState("page.tsx");
    const { lines, active } = files[activeFile];



    return (
        <div className="relative col-span-1 h-[520px] w-full flex items-center justify-center">
            <div className="relative h-[400px] w-[500px] shrink-0">

                <AnimatePresence mode="wait">

                    {stage === "code" && (
                        <motion.div
                            key="code"
                            initial={false}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.7 }}
                            className="absolute inset-0"
                        >
                            <div className="absolute inset-0 [mask-image:linear-gradient(to_right,black_calc(100%_-_150px),transparent_calc(100%_-_15px))]">

                                <div className="absolute inset-0 flex items-center justify-center [mask-image:linear-gradient(to_bottom,black_calc(100%_-_70px),transparent_calc(100%_-_30px))]">

                                    <div
                                        className="
                                            relative
                                            h-[380px]
                                            w-[470px]
                                            overflow-hidden
                                            rounded-2xl
                                            bg-neutral-950/95
                                            shadow-border/20
                                        "
                                    >
                                        <div className="flex h-10">
                                            {["page.tsx", "layout.tsx", "hero.tsx"].map((file) => (
                                                <div
                                                    onClick={() => setActiveFile(file)}
                                                    key={file}
                                                    className={`relative flex flex-1 cursor-pointer items-center justify-center text-[11px] tracking-tight shadow-border ${activeFile === file
                                                            ? "z-10 bg-neutral-950 text-neutral-100"
                                                            : "bg-black text-neutral-500"
                                                        }`}
                                                >
                                                    {file}

                                                    {activeFile === file && (
                                                        <span className="absolute -bottom-px left-0 right-0 h-[2px] bg-neutral-950" />
                                                    )}
                                                </div>
                                            ))}
                                        </div>

                                        <div className="relative h-[calc(100%-40px)]">

                                            <div className="absolute inset-0 pt-10 font-mono text-[11px] leading-[1.9]">
                                                {lines.map((tokens, i) => (
                                                    <div
                                                        key={i}
                                                        className={`flex gap-5 whitespace-pre px-5 ${i === active ? "bg-white/[0.04]" : ""
                                                            }`}
                                                    >
                                                        <span className="w-5 shrink-0 select-none text-right text-neutral-700">
                                                            {i + 1}
                                                        </span>
                                                        <span>
                                                            {tokens.map(([text, color], j) => (
                                                                <span key={j} className={"text-sm font-inter " + color}>
                                                                    {text}
                                                                </span>
                                                            ))}
                                                            {i === active && (
                                                                <motion.span
                                                                    animate={{ opacity: [0, 1, 0] }}
                                                                    transition={{ duration: 1, repeat: Infinity }}
                                                                    className="ml-px inline-block h-3.5 w-px bg-neutral-300 align-middle"
                                                                />
                                                            )}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>

                                            {/* Deploy */}
                                            <motion.button
                                                onClick={() => setStage("deploy")}
                                                whileHover={{ opacity: 0.9 }}
                                                whileTap={{ scale: 0.98 }}
                                                className="
                                                    absolute
                                                    bottom-20
                                                    right-10
                                                    flex
                                                    items-center
                                                    gap-2
                                                    rounded-md
                                                    bg-neutral-100
                                                    px-3.5
                                                    py-2
                                                    text-[10px]
                                                    font-medium
                                                    tracking-tight
                                                    text-neutral-900
                                                    cursor-pointer
                                                    shadow-[0_8px_20px_-10px_rgba(255,255,255,0.35)]
                                                "
                                            >
                                                Deploy

                                                <svg
                                                    viewBox="0 0 16 16"
                                                    className="h-3 w-3"
                                                    fill="none"
                                                >
                                                    <path
                                                        d="M8 11V3M8 3L5 6M8 3L11 6"
                                                        stroke="currentColor"
                                                        strokeWidth="1.2"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                    />
                                                </svg>
                                            </motion.button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}


                    {stage === "deploy" && (
                        <motion.div
                            key="deploy"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="absolute inset-0"
                        >
                            <DeployView onVisit={() => setStage("live")} />
                        </motion.div>
                    )}

                    {stage === "live" && <LiveSite key="live" />}
                </AnimatePresence>


            </div>
        </div>
    );
};