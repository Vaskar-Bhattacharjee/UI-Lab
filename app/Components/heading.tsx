
import { cn } from "../lib/utils"
import { motion, useReducedMotion, type Variants } from "motion/react"

const headingEase = [0.22, 1, 0.36, 1] as const;

const Heading = ({ text, className }: { text: string, className?: string }) => {
    const reduceMotion = useReducedMotion();

    return (
        <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{
                duration: 0.5,
                ease: headingEase,
            }}
            className={cn(
                "max-w-[38rem] text-heading drop-shadow-sm text-wrap font-normal font-inter tracking-[-0.03em] py-2",
                className,
                "text-[clamp(2rem,4.9vw,3.125rem)] leading-[1.08] sm:leading-[1.04] lg:leading-[1]"
            )}
        >
            {text}
        </motion.h1>
    )
}

const subHeadingContainer: Variants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.035, delayChildren: 0.1 },
    },
};

const subHeadingWord: Variants = {
    hidden: { opacity: 0, filter: "blur(4px)", y: 6 },
    visible: {
        opacity: 1,
        filter: "blur(0px)",
        y: 0,
        transition: { duration: 0.35, ease: headingEase },
    },
};

const SubHeading = ({ text, className }: { text: string, className?: string }) => {
    const reduceMotion = useReducedMotion();
    const words = text.split(" ");

    return (
        <motion.p
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={subHeadingContainer}
            className={cn(
                "text-description/60 font-inter max-w-lg tracking-[-0.01em]",
                className,
                "text-[clamp(0.875rem,1.5625vw,1rem)] mt-6 sm:mt-8 lg:mt-10"
            )}
        >
            {words.map((word, i) => (
                <span key={i}>
                    <motion.span variants={subHeadingWord} className="inline-block">
                        {word}
                    </motion.span>
                    {i < words.length - 1 && " "}
                </span>
            ))}
        </motion.p>
    )
}

export default Heading
export { SubHeading }
