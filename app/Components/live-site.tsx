import { motion } from "motion/react";

const NAV = ["Work", "Services", "Pricing"];

const PROJECTS = [
    { name: "Northwind", tag: "Dashboard" },
    { name: "Lumen Studio", tag: "Agency site" },
    { name: "Kite", tag: "E-commerce" },
];

const rise = (i: number) => ({
    initial: { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay: 0.3 + i * 0.09, ease: "easeOut" as const },
});

export const LiveSite = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
        >
            {/* right fade only */}
            <div className="absolute inset-0 [mask-image:linear-gradient(to_right,black_calc(100%_-_150px),transparent_calc(100%_-_15px))]">

                {/* bottom fade only */}
                <div className="absolute inset-0 flex items-center justify-center [mask-image:linear-gradient(to_bottom,black_calc(100%_-_70px),transparent_calc(100%_-_30px))]">

                    {/* frame */}
                    <div
                        className="
                            relative
                            h-[380px]
                            w-[470px]
                            overflow-hidden
                            rounded-2xl
                            bg-neutral-950/95
                            shadow-border
                        "
                    >
                        {/* address bar */}
                        <div className="relative flex h-10 items-center justify-start bg-black shadow-border gap-20">
                            <div className="flex items-center justify-center gap-1 ml-5">
                                <div className="h-2 w-2 rounded-full bg-red-600"></div>
                                <div className="h-2 w-2 rounded-full bg-yellow-600"></div>
                                <div className="h-2 w-2 rounded-full bg-green-600"></div>
                            </div>
                            <div className="flex h-6 w-[200px] items-center gap-2 rounded-md bg-neutral-900/80 px-2.5 text-[10px] tracking-tight text-neutral-400 shadow-border flex items-center justify-center">
                                <svg viewBox="0 0 16 16" className="h-2.5 w-2.5 shrink-0" fill="none">
                                    <rect x="3.5" y="7" width="9" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
                                    <path d="M5.5 7V5.5a2.5 2.5 0 0 1 5 0V7" stroke="currentColor" strokeWidth="1.2" />
                                </svg>
                                devstudio.com
                            </div>

                            {/* page load line */}
                            <motion.span
                                initial={{ scaleX: 0, opacity: 1 }}
                                animate={{ scaleX: 1, opacity: 0 }}
                                transition={{
                                    scaleX: { duration: 0.8, ease: "easeOut" },
                                    opacity: { delay: 0.8, duration: 0.3 },
                                }}
                                className="absolute bottom-0 left-0 h-px w-full origin-left bg-neutral-300"
                            />
                        </div>

                        {/* site */}
                        <div className="relative h-[calc(100%-40px)] overflow-hidden">
                            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(255,255,255,0.06),transparent_60%)]" />

                            <div className="relative px-6 pt-5">
                                {/* nav */}
                                <motion.div
                                    {...rise(0)}
                                    className="flex items-center gap-20 text-[10px] tracking-tight"
                                >
                                    <span className="flex items-center gap-1.5 font-medium text-neutral-100">
                                        <span className="h-2.5 w-2.5 rounded-sm bg-neutral-100" />
                                        devstudio
                                    </span>
                                    <div className="flex gap-4">
                                        {NAV.map((item) => (
                                            <span key={item} className="text-neutral-500">
                                                {item}
                                            </span>
                                        ))}
                                    </div>
                                    <button className="shadow-border rounded-sm px-3 py-0 text-[10px]">
                                        Contact
                                    </button>
                                </motion.div>

                                {/* badge */}
                                <motion.div
                                    {...rise(1)}
                                    className="mt-7 inline-flex items-center gap-2 rounded-full px-2.5 py-1 text-[9px] text-neutral-400 shadow-border"
                                >
                                    <span className="h-1.5 w-1.5 rounded-full bg-green-400/80" />
                                    Available for new projects
                                </motion.div>

                                {/* headline */}
                                <motion.h1
                                    {...rise(2)}
                                    className="mt-4 text-[24px] font-semibold leading-[1.12] tracking-tight"
                                >
                                    <span className="text-neutral-50">Built to last for longer</span>
                                    <br />
                                    <span className="text-neutral-500">Launched in days</span>
                                </motion.h1>

                                <motion.p
                                    {...rise(3)}
                                    className="mt-3 max-w-[230px] text-[10.5px] leading-relaxed text-neutral-500"
                                >
                                    Design and full-stack development for teams that care about the details.
                                </motion.p>

                                {/* buttons */}
                                <motion.div {...rise(4)} className="mt-5 flex items-center gap-2.5">
                                    <span className="rounded-md bg-neutral-100 px-3 py-1 text-[10px] font-medium tracking-tight text-neutral-900 cursor-pointer">
                                        Start a project
                                    </span>
                                    <span className="rounded-md px-3 py-1 text-[10px] tracking-tight text-neutral-300 shadow-border cursor-pointer">
                                        See work
                                    </span>
                                </motion.div>

                                {/* projects, cut off by the fades */}
                                <motion.div {...rise(5)} className="mt-6 flex gap-3">
                                    {PROJECTS.map((project) => (
                                        <div
                                            key={project.name}
                                            className="w-[132px] shrink-0 rounded-lg bg-neutral-900/30 p-2.5 shadow-border"
                                        >
                                            <div className="relative h-14 rounded-md bg-neutral-900">
                                                <div className="absolute left-2.5 top-2.5 h-1 w-10 rounded-full bg-neutral-700" />
                                                <div className="absolute left-2.5 top-5 h-1 w-6 rounded-full bg-neutral-800" />
                                            </div>
                                            <div className="mt-2 text-[10px] text-neutral-200">
                                                {project.name}
                                            </div>
                                            <div className="text-[9px] text-neutral-600">
                                                {project.tag}
                                            </div>
                                        </div>
                                    ))}
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};