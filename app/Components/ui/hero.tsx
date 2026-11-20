'use client'
import { cn } from "@/app/lib/utils";
import { Right } from "../right";
import Heading, { SubHeading } from "../heading";

interface HeroProps {
    className?: string;
    title?: string;
    description?: string;
    primaryAction?: string;
    secondaryAction?: string;
}

export const Hero = ({
    className,
    title = "We build web products needs for your business",
    description = "Devstudio designs and ships fast, scalable websites and web apps for startups and growing businesses. No templates, no bloat, just clean code that works.",
    primaryAction = "Start a Project",
    secondaryAction = "View Our Work",
}: HeroProps) => {
    return (
        <section
            className={cn(
                "relative min-h-[80vh] max-h-[80vh] w-full flex items-center justify-center overflow-hidden  [border-bottom:1.5px_dashed_#404040]",
                className
            )}
        >
            <div className="w-full max-w-7xl px-4 py-10 -mt-0 z-10 relative grid grid-cols-3">

                <Left title={title} description={description} primaryAction={primaryAction} secondaryAction={secondaryAction} />
                <Right />

            </div>
        </section>
    );
};

const Left = ({ title, description, primaryAction, secondaryAction }: HeroProps) => {
    return (
        <div className="flex flex-col justify-center items-start w-full col-span-2">
            <Heading text={title || ""} className="bg-clip-text text-transparent bg-gradient-to-r from-neutral-100 via-neutral-200 to-neutral-400" />
            <SubHeading text={description || ""} className="text-neutral-200/60 text-lg font-inter max-w-xl mt-10" />

            <div className="flex items-center gap-4 mt-10">
                <button className="group inline-flex h-11 items-center gap-2 rounded-lg bg-neutral-900 px-6 text-sm font-medium text-white shadow-[0px_0px_10px_0px_rgba(255,255,255,0.2)_inset] ring ring-white/20 ring-offset-2 ring-offset-neutral-900 transition-all duration-200 ring-inset hover:ring-white/40 active:scale-[0.98] dark:bg-white dark:text-black dark:shadow-[0px_0px_10px_0px_rgba(0,0,0,0.2)_inset] dark:ring-black/20 dark:ring-offset-white dark:hover:ring-black/50 cursor-pointer">
                    <span>{primaryAction}</span>
                </button>

                <button className="bg-transparent backdrop-blur-md shadow-border text-neutral-100 px-6 py-3 rounded-lg font-inter text-sm cursor-pointer font-normal tracking-tight">
                    {secondaryAction}
                </button>
            </div>
        </div>
    )
}
