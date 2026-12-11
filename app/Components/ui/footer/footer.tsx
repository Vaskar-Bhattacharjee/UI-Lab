
"use client";

import { cn } from "@/app/lib/utils";

interface FooterProps {
    className?: string;
}

const footerLinks = {
    navigation: [
        { label: "Home", href: "#home" },
        { label: "Services", href: "#services" },
        { label: "Selected Work", href: "#portfolio" },
        { label: "About", href: "#about" },
        { label: "Contact", href: "#contact" },
    ],
    services: [
        "UI/UX Design",
        "Frontend Development",
        "Backend Development",
        "Authentication & Payments",
        "Deployment",
    ],
};

const columnHeading =
    "font-inter text-[14px] font-medium uppercase tracking-[-0.01em] text-neutral-100";

const linkStyle =
    "py-0.5 font-inter text-sm text-description/80 transition-colors duration-200 hover:text-neutral-100";

export const Footer = ({ className }: FooterProps) => {
    return (
        <footer
            className={cn(
                "relative isolate w-full overflow-hidden border-t border-neutral-800 bg-neutral-950",
                className
            )}
        >
            <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">

                {/* Main footer content */}
                <div className="grid grid-cols-1 gap-y-10 py-12 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-14 sm:py-14 lg:grid-cols-[1.4fr_0.8fr_1fr_1fr] lg:gap-x-16 lg:gap-y-0 lg:py-16">

                    {/* Brand */}
                    <div className="flex min-w-0 flex-col items-start gap-4">
                        <a
                            href="#home"
                            aria-label="Devstudio home"
                            className="font-inter text-2xl font-semibold tracking-[-0.06em] text-neutral-100"
                        >
                            devstudio<span className="text-neutral-500">.</span>
                        </a>

                        <p className="max-w-[32ch] font-inter text-description-size leading-[1.6] text-description/80">
                            An independent web development studio building
                            websites and digital products for startups and
                            growing businesses.
                        </p>
                    </div>

                    {/* Navigation */}
                    <div className="flex min-w-0 flex-col items-start gap-5">
                        <h3 className={columnHeading}>
                            Navigation
                        </h3>

                        <nav
                            aria-label="Footer navigation"
                            className="flex flex-col items-start gap-2 sm:gap-3"
                        >
                            {footerLinks.navigation.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    className={linkStyle}
                                >
                                    {link.label}
                                </a>
                            ))}
                        </nav>
                    </div>

                    {/* Services */}
                    <div className="flex min-w-0 flex-col items-start gap-5">
                        <h3 className={columnHeading}>
                            Services
                        </h3>

                        <div className="flex flex-col items-start gap-2 sm:gap-3">
                            {footerLinks.services.map((service) => (
                                <span
                                    key={service}
                                    className="font-inter text-description-size text-description/80"
                                >
                                    {service}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Get in touch */}
                    <div className="relative isolate flex min-w-0 flex-col items-start gap-5">
                        {/* Subtle corner illumination */}
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -right-8 -top-10 -z-10 size-40 rounded-full bg-neutral-700/15 blur-[75px]"
                        />

                        <h3 className={columnHeading}>
                            Get in touch
                        </h3>

                        <p className="max-w-[25ch] font-inter text-description-size leading-[1.6] tracking-[-0.02em] text-description/80">
                            Have a project in mind? Let's talk about what
                            you're building.
                        </p>

                        <a
                            href="#contact"
                            className="group inline-flex items-center gap-2 border-b border-neutral-700 pb-2 font-inter text-sm font-medium text-neutral-300 transition-colors duration-300 hover:border-neutral-300 hover:text-white"
                        >
                            Start a project
                            <span
                                aria-hidden="true"
                                className="transition-transform duration-300 group-hover:translate-x-1"
                            >
                                →
                            </span>
                        </a>
                    </div>

                </div>

                {/* Bottom bar */}
                <div className="flex flex-col gap-2 border-t border-neutral-800 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:py-6">
                    <p className="font-inter text-xs tracking-[-0.01em] text-neutral-500">
                        © {new Date().getFullYear()} Devstudio. All rights reserved.
                    </p>

                    <p className="font-inter text-xs tracking-[-0.01em] text-neutral-500">
                        Built with care.
                    </p>
                </div>

            </div>
        </footer>
    );
};
