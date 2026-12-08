"use client";

import Link from "next/link";
import { NavMenus } from "../nav-menu";

export const Navbar = () => {
    return (
        <div className="relative w-full h-full z-50 [border-bottom:1.5px_dashed_#404040] bg-neutral-900/30">
            <DesktopNavbar />
            <MobileNavbar />
        </div>
    );
};

const DesktopNavbar = () => {
    return (
        <div className="mx-auto hidden w-full max-w-7xl items-center justify-between bg-transparent px-4 py-5 md:flex">
            <div className="flex items-center gap-2">
                <NavIcon />
                <BrandName />
            </div>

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
    return (
        <div className="container mx-auto px-4 py-4 md:hidden">
            MobileNavbar
        </div>
    );
};

const NavIcon = () => {
    return (
        <div className="flex size-8 items-center justify-center rounded-lg bg-neutral-100 text-neutral-950 shadow-[0_0_20px_-6px_rgba(255,255,255,0.4)]">
            <svg viewBox="0 0 16 16" className="size-4" fill="none">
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

const BrandName = () => {
    return (
        <div className="text-2xl font-bold text-neutral-100">Devstudio</div>
    );
};