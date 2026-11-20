"use client";

import { motion, useReducedMotion } from "motion/react";
import Heading, { SubHeading } from "../../heading";
import { cn } from "@/app/lib/utils";


function LineJunctionGlow({
  x,
  y,
  delay,
  reduceMotion,
  lineClassName,
}: {
  x: number;
  y: number;
  delay: number;
  reduceMotion: boolean | null;
  lineClassName?: string;
}) {
  return (
    <div
      aria-hidden
      style={{ left: `${x}%`, top: `${y}%` }}
      className="absolute z-10 h-32 w-8 -translate-x-1/2 -translate-y-1/2"
    >
      <motion.div
        initial={reduceMotion ? false : { scaleY: 0, opacity: 0 }}
        whileInView={{ scaleY: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
        className="relative h-full w-full origin-center"
      >
        <div
          className={cn(
            "absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-linear-to-b from-transparent via-neutral-100 via-50% to-transparent",
            lineClassName
          )}
        />
      </motion.div>
    </div>
  );
}

function BorderJunctionGlow({
  side,
  delay,
  reduceMotion,
  className,
}: {
  side: "top" | "bottom";
  delay: number;
  reduceMotion: boolean | null;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "absolute left-1/2 h-6 w-24 -translate-x-1/2",
        side === "top"
          ? "top-0 -translate-y-1/2"
          : "bottom-0 translate-y-1/2",
        className
      )}
    >
      <motion.div
        initial={reduceMotion ? false : { scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
        className="h-full w-full origin-center"
      >
        <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-linear-to-r from-transparent via-neutral-100 via-50% to-transparent" />
      </motion.div>
    </div>
  );
}

export const TechStack = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="w-full bg-neutral-950 py-24 sm:py-32 border-b border-dashed border-neutral-700">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 sm:grid-cols-2 sm:gap-10">
        <div>
          <Heading text="Process of Build Your Dream Product" className="max-w-[28rem]" />
          <SubHeading text="No bloated stack, no abandoned plugins six months in. Every one of these is something we reach for on every build, not a logo for show." className="mt-5 max-w-md" />
        </div>

        <div className="relative flex flex-wrap items-center justify-center gap-6 pb-6 sm:justify-start">

          <div className="relative h-[460px] w-full max-w-2xl sm:h-[400px]">
            {/* Vertical lines with masked top and bottom edges */}
            <div className="absolute inset-x-8 inset-y-0 grid grid-cols-5 ">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex justify-center">

                  <motion.div
                    initial={reduceMotion ? false : { opacity: 0.3, scaleY: 0.96 }}
                    whileInView={{ opacity: 1, scaleY: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      duration: 0.8,
                      delay: i * 0.07,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="h-full w-px origin-center"
                    style={{
                      backgroundColor: "rgba(99, 97, 97, 0.4)",
                      maskImage:
                        "linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)",
                      WebkitMaskImage:
                        "linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)",
                    }}
                  />

                </div>
              ))}
            </div>

            {/* Floating labels */}
            {
              [
                {
                  label: "Design",
                  x: 14.3,
                  y: 28,
                  junctionClassName: "left-1/2 w-15",
                  lineClassName: "left-1/2",
                },
                {
                  label: "development",
                  x: 32.1,
                  y: 60,
                  junctionClassName: "left-[45%] w-20",
                  lineClassName: "left-[35%]",
                },
                {
                  label: "Auth",
                  x: 50,
                  y: 34,
                  junctionClassName: "left-[55%] w-12",
                  lineClassName: "left-auto right-1/3",
                },
                {
                  label: "Payment\nintegration",
                  x: 67.8,
                  y: 73,
                  junctionClassName: "left-1/2 w-24",
                  lineClassName: "left-1/2",
                },
                {
                  label: "Deployment",
                  x: 85.8,
                  y: 43,
                  junctionClassName: "left-[48%] w-16",
                  lineClassName: "left-auto right-[35%]",
                },
              ].map((item, i) => (
                <div key={item.label}>
                  <LineJunctionGlow
                    x={item.x}
                    y={item.y}
                    delay={i * 0.07 + 0.7}
                    reduceMotion={reduceMotion}
                  />
                  <div
                    style={{
                      left: `${item.x}%`,
                      top: `${item.y}%`,
                    }}
                    className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
                  >
                    <motion.div
                      initial={reduceMotion ? false : { opacity: 0, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{
                        duration: 0.45,
                        delay: i * 0.07 + 0.35,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="relative whitespace-pre-line rounded-md shadow-border/20 bg-neutral-900 px-3 py-1 text-center text-xs font-inter leading-tight text-neutral-100/90 sm:text-base"
                    >
                      <BorderJunctionGlow
                        side="top"
                        delay={i * 0.07 + 0.85}
                        reduceMotion={reduceMotion}
                        className={item.junctionClassName}
                      />
                      {item.label}
                      <BorderJunctionGlow
                        side="bottom"
                        delay={i * 0.07 + 0.85}
                        reduceMotion={reduceMotion}
                        className={item.junctionClassName}
                      />
                    </motion.div>
                  </div>
                </div>
              ))}
          </div>

        </div>
      </div>
    </section>
  );
};