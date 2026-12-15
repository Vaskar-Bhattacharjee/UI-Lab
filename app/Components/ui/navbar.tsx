
"use client";

import { useState } from "react";
import Link from "next/link";
import {
    AnimatePresence,
    motion,
    useReducedMotion,
} from "motion/react";
import { ArrowRight } from "lucide-react";
import { NavMenus } from "../nav-menu";
import DevstudioMark from "./devstudio";

const ease = [0.22, 1, 0.36, 1] as const;

const mobileLinks = [
    { label: "Services", href: "/#services" },
    { label: "Selected Work", href: "/#portfolio" },
    { label: "About", href: "/#about" },
    { label: "Pricing", href: "/#pricing" },
];

export const Navbar = () => {
    return (
        <div className="relative z-50 w-full border-b border-dashed border-[#404040] bg-neutral-900/30">
            <DesktopNavbar />
            <MobileNavbar />
        </div>
    );
};

/* Desktop navbar remains unchanged */
const DesktopNavbar = () => {
    return (
        <div className="mx-auto hidden w-full max-w-7xl items-center justify-between bg-transparent px-4 py-5 md:flex">

            <NavbarBrand />
            <div className="flex items-center gap-3">
                <NavMenus />

                <Link
                    href="/#about"
                    className="rounded-lg px-3 py-2 text-sm font-inter text-neutral-400 transition-colors duration-200 hover:text-neutral-500"
                >
                    About
                </Link>

                <Link
                    href="/#pricing"
                    className="rounded-lg px-3 py-2 text-sm font-inter text-neutral-400 transition-colors duration-200 hover:text-neutral-500"
                >
                    Pricing
                </Link>
            </div>
        </div>
    );
};

const MobileNavbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const reduceMotion = useReducedMotion();

    const closeMenu = () => setIsOpen(false);

    return (
        <div className="relative mx-auto w-full max-w-7xl px-4 py-3 md:hidden sm:px-6">

            {/* Compact mobile header */}
            <div className="flex items-center justify-between">

                <Link
                    href="/"
                    aria-label="Devstudio home"
                    onClick={closeMenu}
                    className="flex items-center gap-2"
                >
                    <NavIcon compact />
                    <BrandName compact />
                </Link>

                {/* Morphing menu button */}
                <button
                    type="button"
                    aria-label={isOpen ? "Close navigation" : "Open navigation"}
                    aria-expanded={isOpen}
                    aria-controls="mobile-navigation"
                    onClick={() => setIsOpen((prev) => !prev)}
                    className="group flex size-10 items-center justify-center rounded-lg text-neutral-300 transition-colors duration-200 hover:bg-neutral-800/50 hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-neutral-500"
                >
                    <svg
                        viewBox="0 0 24 24"
                        className="size-[21px]"
                        fill="none"
                        aria-hidden="true"
                    >
                        {/* Top line */}
                        <motion.line
                            x1="4"
                            x2="20"
                            y1="6"
                            y2="6"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                            style={{ originX: "50%", originY: "50%" }}
                            animate={
                                isOpen
                                    ? { y1: 12, y2: 12, rotate: 45 }
                                    : { y1: 6, y2: 6, rotate: 0 }
                            }
                            transition={{
                                duration: reduceMotion ? 0 : 0.3,
                                ease,
                            }}
                        />

                        {/* Middle line */}
                        <motion.line
                            x1="4"
                            x2="20"
                            y1="12"
                            y2="12"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                            style={{ originX: "50%", originY: "50%" }}
                            animate={{
                                opacity: isOpen ? 0 : 1,
                                scaleX: isOpen ? 0 : 1,
                            }}
                            transition={{
                                duration: reduceMotion ? 0 : 0.2,
                                ease,
                            }}
                        />

                        {/* Bottom line */}
                        <motion.line
                            x1="4"
                            x2="20"
                            y1="18"
                            y2="18"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                            style={{ originX: "50%", originY: "50%" }}
                            animate={
                                isOpen
                                    ? { y1: 12, y2: 12, rotate: -45 }
                                    : { y1: 18, y2: 18, rotate: 0 }
                            }
                            transition={{
                                duration: reduceMotion ? 0 : 0.3,
                                ease,
                            }}
                        />
                    </svg>
                </button>
            </div>

            {/* Floating glass dropdown */}
            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        id="mobile-navigation"
                        initial={
                            reduceMotion
                                ? { opacity: 0, height: 0 }
                                : { opacity: 0, height: 0, y: -8 }
                        }
                        animate={{
                            opacity: 1,
                            height: "auto",
                            y: 0,
                        }}
                        exit={{
                            opacity: 0,
                            height: 0,
                            y: -6,
                        }}
                        transition={{
                            duration: reduceMotion ? 0 : 0.28,
                            ease,
                        }}
                        className="absolute left-4 right-4 top-full z-[60] mt-3 overflow-hidden rounded-xl border border-neutral-700/60 bg-neutral-900/75 shadow-[0_20px_60px_-24px_rgba(0,0,0,0.8)] backdrop-blur-2xl sm:left-6 sm:right-6"
                    >
                        <nav
                            aria-label="Mobile navigation"
                            className="flex flex-col p-2"
                        >
                            {mobileLinks.map((link, index) => (
                                <motion.div
                                    key={link.label}
                                    initial={
                                        reduceMotion
                                            ? false
                                            : { opacity: 0, y: 8 }
                                    }
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{
                                        duration: reduceMotion ? 0 : 0.3,
                                        delay: reduceMotion
                                            ? 0
                                            : 0.06 + index * 0.07,
                                        ease,
                                    }}
                                >
                                    <Link
                                        href={link.href}
                                        onClick={closeMenu}
                                        className="group flex min-h-12 items-center justify-between rounded-lg px-3 py-3 font-inter text-sm text-neutral-300 transition-colors duration-200 hover:bg-neutral-800/60 hover:text-white focus-visible:bg-neutral-800/60 focus-visible:text-white focus-visible:outline-none"
                                    >
                                        <span>{link.label}</span>

                                        <ArrowRight
                                            aria-hidden="true"
                                            className="size-4 text-neutral-500 transition-all duration-300 group-hover:translate-x-1 group-hover:text-neutral-200"
                                        />
                                    </Link>
                                </motion.div>
                            ))}
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export const NavbarBrand = () => {
    return (
        <div
            onClick={() => window.location.href = '/'}
            className="group inline-flex items-center gap-0 cursor-pointer transition-[gap,transform] duration-300 ease-out hover:gap-1 hover:scale-102">
            <span className="inline-flex shrink-0 origin-center transition-transform duration-300 ease-out group-hover:-rotate-8">
                <DevstudioMark />
            </span>

            <BrandName />
        </div>
    );
};

const NavIcon = ({ compact = false }: { compact?: boolean }) => {
    return (
        <div
            className={
                compact
                    ? "flex size-7 shrink-0 items-center justify-center rounded-md bg-neutral-100 text-neutral-950 shadow-[0_0_16px_-6px_rgba(255,255,255,0.35)]"
                    : "flex size-8 shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-neutral-950 shadow-[0_0_20px_-6px_rgba(255,255,255,0.4)]"
            }
        >
            <svg
                viewBox="0 0 16 16"
                className={compact ? "size-3.5" : "size-4"}
                fill="none"
            >
                <path
                    d="M4.5 3.5V12.5H7a4.5 4.5 0 0 0 0-9H4.5Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                />
            </svg>
        </div>
    );
};

const BrandName = ({ compact = false }: { compact?: boolean }) => {
    return (
        <div
            className={
                compact
                    ? "font-inter text-[18px] font-semibold tracking-[-0.055em] text-neutral-100 group"
                    : "text-lg font-semibold text-neutral-100 group tracking-[-0.01em]"
            }
        >
            devstudio
        </div>
    );
};
