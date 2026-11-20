"use client"

import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import Heading from "../../heading"

type PricingPlan = {
  name: string;
  badge?: string;
  price: number;
  cadence: string;
  description: string;
  featuresEyebrow?: string;
  features: string[];
  addOnLabel: string;
  addOnPrice: string;
  cta: string;
};

const plans: PricingPlan[] = [
  {
    name: "One-page site",
    price: 250,
    cadence: "one-time",
    description:
      "A single, focused landing page built to convert. Live in about a week.",
    features: [
      "Custom design, not a template",
      "Up to 5 sections",
      "Mobile responsive",
      "Contact form",
      "1 round of revisions",
    ],
    addOnLabel: "Add-on: extra section for",
    addOnPrice: "$40",
    cta: "Start your landing page",
  },
  {
    name: "Multi-page site",
    badge: "Most popular",
    price: 600,
    cadence: "one-time",
    description:
      "A full site across several pages, for businesses that need more than one page can hold.",
    featuresEyebrow: "Everything in One-page, plus",
    features: [
      "Up to 6 pages",
      "Blog or CMS setup",
      "Basic SEO setup",
      "2 rounds of revisions",
    ],
    addOnLabel: "Add-on: extra page for",
    addOnPrice: "$80",
    cta: "Start your site",
  },
];

function AnimatedPrice({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const reduceMotion = useReducedMotion();
  const count = useMotionValue(0);
  const display = useTransform(count, (v) => `$${Math.round(v).toLocaleString()}`);

  useEffect(() => {
    if (!isInView) return;
    if (reduceMotion) {
      count.set(value);
      return;
    }
    const controls = animate(count, value, { duration: 0.8, ease: "easeOut" });
    return () => controls.stop();
  }, [isInView, value, reduceMotion, count]);

  return <motion.span ref={ref}>{display}</motion.span>;
}

function Check() {
  return (
    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-neutral-700 text-neutral-500">
      <svg
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-2.5 w-2.5"
      >
        <path d="M3 8.5l3 3 7-7" />
      </svg>
    </span>
  );
}

export const Pricing = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="w-full bg-neutral-950 py-24 sm:py-32 border-b border-dashed border-neutral-700">
      <div className="w-full max-w-7xl mx-auto flex flex-col items-center justify-center">
        <Heading className="text-balance ml-26 -mb-3" text="Pricing & Plans for your Business and Projects." />
      </div>

      <div className="relative mx-auto mt-16 max-w-5xl sm:mt-20">
        {/* two horizontal lines, overshooting past the outer verticals */}
        <div className="pointer-events-none absolute -left-15 -right-15 top-0 hidden border-t border-dashed border-neutral-700 sm:block mask-x-from-95%" />
        <div className="pointer-events-none absolute -left-15 -right-15 bottom-0 hidden border-t border-dashed border-neutral-700 sm:block mask-x-from-95%" />

        {/* three straight verticals, overshooting past the horizontal lines */}
        <div className="pointer-events-none absolute -top-15 -bottom-15 left-0 hidden border-l border-dashed border-neutral-700 sm:block mask-y-from-95%" />
        <div className="pointer-events-none absolute -top-15 -bottom-15 left-1/2 hidden border-l border-dashed border-neutral-700 sm:block mask-y-from-95%" />
        <div className="pointer-events-none absolute -top-15 -bottom-15 right-0 hidden border-l border-dashed border-neutral-700 sm:block mask-y-from-95%" />

        <div className="grid grid-cols-1 divide-y divide-dashed divide-neutral-700 sm:grid-cols-2 sm:divide-y-0">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.5,
                delay: reduceMotion ? 0 : i * 0.1,
                ease: "easeOut",
              }}
              className="group relative overflow-hidden px-8 pt-10 pb-12 sm:px-12 sm:pt-14 sm:pb-16"
            >


              <div className="relative z-10 flex items-center justify-between gap-3">
                {plan.badge && (
                  <div
                    aria-hidden
                    className="pointer-events-none absolute left-1/2 top-0 h-60 w-80 translate-x-30 -translate-y-20 rounded-full bg-neutral-400/20 blur-[80px]"
                  />
                )}
                <h3 className="text-lg font-medium text-white">{plan.name}</h3>
                {plan.badge && (
                  <span className="rounded-full border border-neutral-700 bg-neutral-900 px-2.5 py-0.5 text-xs text-neutral-300">
                    {plan.badge}
                  </span>
                )}
              </div>
              <p className="relative z-10 mt-2 text-sm text-neutral-400">
                {plan.description}
              </p>

              <p className="relative z-10 mt-6 text-xs uppercase tracking-wide text-neutral-500">
                Starting at
              </p>
              <div className="relative z-10 mt-1 flex items-baseline gap-2">
                <span className="text-4xl font-medium text-white">
                  <AnimatedPrice value={plan.price} />
                </span>
                <span className="text-sm text-neutral-500">{plan.cadence}</span>
              </div>

              {plan.featuresEyebrow && (
                <p className="relative z-10 mt-8 text-xs uppercase tracking-wide text-neutral-500">
                  {plan.featuresEyebrow}
                </p>
              )}
              <ul
                className={`relative z-10 space-y-3 ${
                  plan.featuresEyebrow ? "mt-4" : "mt-8"
                }`}
              >
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-neutral-300"
                  >
                    <Check />
                    {feature}
                  </li>
                ))}
                <li className="flex items-start gap-2.5 text-sm text-neutral-300">
                  <Check />
                  <span>
                    {plan.addOnLabel}{" "}
                    <span className="font-medium text-white">{plan.addOnPrice}</span>
                  </span>
                </li>
              </ul>
            </motion.div>
          ))}
        </div>

        {/* shared CTA bar, split by the same line that divides the two cards */}
        <div className="grid grid-cols-1 divide-y divide-dashed divide-neutral-700 border-t border-dashed border-neutral-700 sm:grid-cols-2 sm:divide-y-0 sm:divide-x">
          {plans.map((plan) => (
            <button
              key={plan.cta}
              type="button"
              className="relative overflow-hidden py-4 text-sm font-medium text-white transition-colors duration-300 hover:bg-neutral-900 cursor-pointer"
            >
              <Pattern />
              <span className="relative z-10 text-md font-inter ">{plan.cta}</span>
            </button>
          ))}
        </div>
      </div>

      <motion.p
        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto mt-10 max-w-xl text-center text-sm text-neutral-500"
      >
        Fixed scope, fixed price. No hourly billing, no surprises.
      </motion.p>
    </section>
  );
};


function Pattern() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 [--pattern-fg:var(--color-neutral-900)] bg-[image:repeating-linear-gradient(315deg,_var(--pattern-fg)_0,_var(--pattern-fg)_1px,_transparent_0,_transparent_50%)] bg-[size:10px_10px] "
    />
  );
}