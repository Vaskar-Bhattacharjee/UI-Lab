"use client";

import { useState } from "react";
import {
    AnimatePresence,
    motion,
    useReducedMotion,
} from "motion/react";
import { cn } from "@/app/lib/utils";
import Heading, { SubHeading } from "../../heading";

const ease = [0.22, 1, 0.36, 1] as const;

const faqs = [
    {
        question: "What kind of projects does Devstudio take on?",
        answer:
            "Devstudio focuses on websites and web applications for startups and growing businesses. The scope is shaped around what the product needs, from a focused business website to a more complex web application.",
    },
    {
        question: "Do you handle both design and development?",
        answer:
            "Yes. I work across interface design, frontend, and backend development. This means the visual experience and the systems behind it are considered together, rather than treated as separate handoffs.",
    },
    {
        question: "What if I only have an idea and no design?",
        answer:
            "That's enough to start. We can clarify your goals, core pages, and functionality, then shape the interface as part of the build. If you already have a design, it can guide the implementation.",
    },
    {
        question: "Can you build authentication, databases, and payments?",
        answer:
            "Yes. Depending on the project, development can include backend APIs, database integration, user authentication, and payment integration. The technical approach is chosen around what your product actually needs.",
    },
    {
        question: "How long does a project usually take?",
        answer:
            "It depends on the scope, complexity, and integrations involved. Once the requirements are clear, I can establish a realistic project timeline before development begins.",
    },
    {
        question: "How is the project cost determined?",
        answer:
            "Pricing depends on the scope of the project, its functionality, and the integrations required. A useful estimate starts with understanding exactly what needs to be designed and built.",
    },
];

interface FAQProps {
    className?: string;
}

export const FAQ = ({ className }: FAQProps) => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    const reduceMotion = useReducedMotion();

    return (
        <section
            id="faq"
            aria-labelledby="faq-heading"
            className={cn(
                "relative w-full overflow-hidden [border-bottom:1.5px_dashed_#404040]",
                className
            )}
        >
            <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 px-4 py-20 sm:gap-14 sm:px-6 sm:py-28 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16 lg:py-32 xl:gap-24">

                {/* Section introduction */}
                <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.5, ease }}
                    className="flex flex-col items-start lg:pt-2"
                >
                    <span className="font-inter text-[11px] font-medium uppercase tracking-[0.18em] text-neutral-500">
                        FAQ / The details
                    </span>

                    <Heading
                        text="Before we begin."
                        className="max-w-none"
                    />

                    <SubHeading
                        text="The practical details of working with Devstudio: what I build, how projects move forward, and what you can expect at delivery."
                        className="mt-5 max-w-[38ch]"
                    />
                </motion.div>

                {/* Questions and answers */}
                <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.5, delay: 0.12, ease }}
                    className="min-w-0 border-t border-neutral-800"
                >
                    {faqs.map((faq, index) => {
                        const isOpen = openIndex === index;
                        const answerId = `faq-answer-${index}`;
                        const questionId = `faq-question-${index}`;

                        return (
                            <div
                                key={faq.question}
                                className="border-b border-neutral-800"
                            >
                                <button
                                    id={questionId}
                                    type="button"
                                    aria-expanded={isOpen}
                                    aria-controls={answerId}
                                    onClick={() =>
                                        setOpenIndex(isOpen ? null : index)
                                    }
                                    className="group flex w-full items-start gap-4 py-6 text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-neutral-500 focus-visible:ring-offset-4 focus-visible:ring-offset-neutral-950 sm:gap-6 sm:py-7"
                                >
                                    {/* Number */}
                                    <span className="w-5 shrink-0 font-inter text-[16px] text-neutral-600 transition-colors duration-300 group-hover:text-neutral-400">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>

                                    {/* Question */}
                                    <div className="min-w-0 flex-1">
                                        <SubHeading
                                            className="!mt-0 leading-[1.4] text-neutral-100 cursor-pointer"
                                            text={faq.question}
                                        />
                                    </div>

                                    {/* Plus icon */}
                                    <motion.span
                                        animate={{ rotate: isOpen ? 45 : 0 }}
                                        transition={{
                                            duration: 0.25,
                                            ease,
                                        }}
                                        aria-hidden="true"
                                        className="shrink-0 text-xl font-inter text-neutral-200/60"
                                    >
                                        +
                                    </motion.span>
                                </button>

                                <AnimatePresence initial={false}>
                                    {isOpen && (
                                        <motion.div
                                            key="answer"
                                            id={answerId}
                                            role="region"
                                            aria-labelledby={questionId}
                                            initial={
                                                reduceMotion
                                                    ? false
                                                    : {
                                                          height: 0,
                                                          opacity: 0,
                                                      }
                                            }
                                            animate={{
                                                height: "auto",
                                                opacity: 1,
                                            }}
                                            exit={{
                                                height: 0,
                                                opacity: 0,
                                            }}
                                            transition={{
                                                duration: reduceMotion ? 0 : 0.3,
                                                ease,
                                            }}
                                            className="overflow-hidden"
                                        >
                                            <p className="ml-9 max-w-lg pb-5 font-inter text-description-size leading-[1.7] tracking-wide text-description/80 sm:ml-11">
                                                {faq.answer}
                                            </p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
};