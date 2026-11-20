'use client'
import { useEffect, useState } from "react";
import { motion } from "motion/react";

const steps = [
    { label: "Cloning repository", time: "1s" },
    { label: "Installing dependencies", time: "7s" },
    { label: "Building", time: "18s" },
    { label: "Optimizing", time: "3s" },
    { label: "Deploying outputs", time: "2s" },
];

export const DeployView = ({ onVisit }: { onVisit: () => void }) => {
    const [done, setDone] = useState(0);

    useEffect(() => {
        if (done >= steps.length) return;
        const t = window.setTimeout(() => setDone((d) => d + 1), 1000);
        return () => window.clearTimeout(t);
    }, [done]);

    const ready = done >= steps.length;

    return (
        <div className="absolute inset-0">
            {/* header */}
            <div className="flex h-10 items-center justify-between px-5 text-[11px] tracking-tight border-b border-neutral-200/60">
                <span className="text-neutral-400 font-inter font-medium tracking-wide text-sm">Deployment</span>
                <span className="flex items-center gap-2 text-neutral-300">
                    <span
                        className={`h-1.5 w-1.5 rounded-full ${
                            ready ? "bg-green-400/80" : "animate-pulse bg-amber-400/80"
                        }`}
                    />
                    {ready ? "Ready" : "Building"}
                </span>
            </div>

            <div className="w-full  px-6 pt-5">
                <div className="text-sm font-inter text-neutral-100">devstudio</div>
                <div className="mt-1.5 flex items-center gap-3 font-mono text-[10px] text-neutral-600">
                    <span>main</span>
                    <span>a3f9c21</span>
                    <span>Add hero section</span>
                </div>

                {/* steps */}
                <div className="mt-5 space-y-3">
                    {steps.map((step, i) => {
                        const complete = i < done;
                        const active = i === done;

                        return (
                            <div key={step.label} className="flex items-center gap-3 text-[11px]">
                                <span className="flex h-3.5 w-3.5 items-center justify-center">
                                    {complete ? (
                                        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 text-green-400/80" fill="none">
                                            <path
                                                d="M3.5 8.5L6.5 11.5L12.5 4.5"
                                                stroke="currentColor"
                                                strokeWidth="1.4"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                    ) : active ? (
                                        <motion.span
                                            animate={{ rotate: 360 }}
                                            transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
                                            className="h-3 w-3 rounded-full border border-neutral-700 border-t-neutral-200"
                                        />
                                    ) : (
                                        <span className="h-1 w-1 rounded-full bg-neutral-700" />
                                    )}
                                </span>

                                <span
                                    className={
                                        complete
                                            ? "text-neutral-400 font-inter text-sm"
                                            : active
                                            ? "text-neutral-100 font-inter text-sm"
                                            : "text-neutral-600 font-inter text-sm"
                                    }
                                >
                                    {step.label}
                                </span>

                                <span className="ml-auto font-inter text-[12px] text-neutral-600">
                                    {complete ? step.time : ""}
                                </span>
                            </div>
                        );
                    })}
                </div>

                {/* ready row */}
                <motion.div
                    initial={false}
                    animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 6 }}
                    transition={{ duration: 0.5 }}
                    className="mt-6 flex cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-[11px] shadow-border"
                    style={{ pointerEvents: ready ? "auto" : "none" }}
                    onClick={onVisit}
                >
                    <span className="flex items-center gap-2 text-neutral-300">
                        <span className="rounded-full bg-green-400/80 font-inter" />
                        devstudio.com
                    </span>
                    <span className="text-neutral-500 font-inter text-sm">Visit</span>
                </motion.div>
            </div>
        </div>
    );
};