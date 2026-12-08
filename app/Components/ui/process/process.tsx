"use client";

import { motion, useReducedMotion } from "motion/react";
import Heading, { SubHeading } from "../../heading";
import { cn } from "@/app/lib/utils";

const STACK_ITEMS = [
  { label: "Design", x: 14.3, y: 28 },
  { label: "development", x: 32.1, y: 60 },
  { label: "Auth", x: 50, y: 34 },
  { label: "Payment\nintegration", x: 67.8, y: 73 },
  { label: "Deployment", x: 85.8, y: 43 },
] as const;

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
}: {
  side: "top" | "bottom";
  delay: number;
  reduceMotion: boolean | null;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-x-0 h-6",
        side === "top"
          ? "top-0 -translate-y-1/2"
          : "bottom-0 translate-y-1/2"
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
          <Heading
            text="Process of Build Your Dream Product"
            
          />

          <SubHeading
            text="No bloated stack, no abandoned plugins six months in. Every one of these is something we reach for on every build, not a logo for show."
            className="mt-5 max-w-md"
          />
        </div>

        <div className="relative flex flex-wrap items-center justify-center gap-6 pb-6 sm:justify-start">
          <div className="relative h-[460px] w-full max-w-2xl sm:h-[400px]">

            {/* Mobile and tablet vertical lines: exact badge alignment */}
            <div className="absolute inset-0 lg:hidden">
              {STACK_ITEMS.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0.3, scaleY: 0.96 }
                  }
                  whileInView={{ opacity: 1, scaleY: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: 0.8,
                    delay: i * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute inset-y-0 w-px origin-center -translate-x-1/2"
                  style={{
                    left: `${item.x}%`,
                    backgroundColor: "rgba(99, 97, 97, 0.4)",
                    maskImage:
                      "linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)",
                    WebkitMaskImage:
                      "linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)",
                  }}
                />
              ))}
            </div>

            {/* Desktop vertical lines: original five-column grid */}
            <div className="absolute inset-x-8 inset-y-0 hidden grid-cols-5 lg:grid">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex justify-center">
                  <motion.div
                    initial={
                      reduceMotion
                        ? false
                        : { opacity: 0.3, scaleY: 0.96 }
                    }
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
            {STACK_ITEMS.map((item, i) => (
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
                    initial={
                      reduceMotion
                        ? false
                        : { opacity: 0, scale: 0.85 }
                    }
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
                    />

                    {item.label}

                    <BorderJunctionGlow
                      side="bottom"
                      delay={i * 0.07 + 0.85}
                      reduceMotion={reduceMotion}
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