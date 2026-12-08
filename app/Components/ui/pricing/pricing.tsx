"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import Heading from "../../heading";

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
  const display = useTransform(
    count,
    (v) => `$${Math.round(v).toLocaleString()}`
  );

  useEffect(() => {
    if (!isInView) return;

    if (reduceMotion) {
      count.set(value);
      return;
    }

    const controls = animate(count, value, {
      duration: 0.8,
      ease: "easeOut",
    });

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
    <section
      id="pricing"
      className="w-full border-b border-dashed border-neutral-700 bg-neutral-950 py-16 sm:py-24 lg:py-32"
    >
      {/* Heading */}
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-center px-4 sm:px-0">
        <Heading
          className="text-balance -mb-3 sm:ml-26"
          text="Pricing & Plans for your Business and Projects."
        />
      </div>

      {/* Pricing grid */}
      <div className="relative mx-auto mt-12 max-w-5xl px-4 sm:mt-20 sm:px-0">
        {/* Horizontal borders */}
        <div className="pointer-events-none absolute -left-15 -right-15 top-0 hidden border-t border-dashed border-neutral-700 sm:block mask-x-from-95%" />
        <div className="pointer-events-none absolute -left-15 -right-15 bottom-0 hidden border-t border-dashed border-neutral-700 sm:block mask-x-from-95%" />

        {/* Vertical borders */}
        <div className="pointer-events-none absolute -top-15 -bottom-15 left-0 hidden border-l border-dashed border-neutral-700 sm:block mask-y-from-95%" />
        <div className="pointer-events-none absolute -top-15 -bottom-15 left-1/2 hidden border-l border-dashed border-neutral-700 sm:block mask-y-from-95%" />
        <div className="pointer-events-none absolute -top-15 -bottom-15 right-0 hidden border-l border-dashed border-neutral-700 sm:block mask-y-from-95%" />

        <div className="grid min-w-0 grid-cols-1 items-stretch divide-y divide-dashed divide-neutral-700 sm:grid-cols-2 sm:divide-y-0">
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
              className="flex h-full min-w-0 flex-col overflow-hidden"
            >
              {/* Plan content */}
              <div className="relative flex-1 px-6 pt-9 pb-12 sm:px-12 sm:pt-14 sm:pb-16">
                <div className="relative z-10 flex min-w-0 items-center justify-between gap-3">
                  {plan.badge && (
                    <div
                      aria-hidden
                      className="pointer-events-none absolute left-1/2 top-0 h-60 w-80 translate-x-30 -translate-y-20 rounded-full bg-neutral-400/20 blur-[80px]"
                    />
                  )}

                  <h3 className="min-w-0 text-subheading-size font-medium text-subheading">
                    {plan.name}
                  </h3>

                  {plan.badge && (
                    <span className="shrink-0 rounded-full border border-neutral-700 bg-neutral-900 px-2.5 py-0.5 text-xs text-neutral-300">
                      {plan.badge}
                    </span>
                  )}
                </div>

                {/* Description */}
                <p className="relative z-10 mt-2 text-description-size text-description">
                  {plan.description}
                </p>

                {/* Price */}
                <p className="relative z-10 mt-6 text-xs uppercase tracking-wide text-neutral-500">
                  Starting at
                </p>

                <div className="relative z-10 mt-1 flex items-baseline gap-2">
                  <span className="text-4xl font-medium text-white">
                    <AnimatedPrice value={plan.price} />
                  </span>

                  <span className="text-sm text-neutral-500">
                    {plan.cadence}
                  </span>
                </div>

                {/* Features */}
                {plan.featuresEyebrow && (
                  <p className="relative z-10 mt-8 text-xs uppercase tracking-[-0.01em] text-neutral-500">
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
                      <span className="min-w-0">{feature}</span>
                    </li>
                  ))}

                  <li className="flex items-start gap-2.5 text-sm text-neutral-300">
                    <Check />
                    <span className="min-w-0">
                      {plan.addOnLabel}{" "}
                      <span className="font-medium text-white">
                        {plan.addOnPrice}
                      </span>
                    </span>
                  </li>
                </ul>
              </div>

              {/* Individual CTA */}
              <button
                key={plan.cta}
                type="button"
                className="relative mt-auto w-full shrink-0 cursor-pointer overflow-hidden border-t border-dashed border-neutral-700 py-4 text-sm font-medium text-white transition-colors duration-300 hover:bg-neutral-900"
              >
                <Pattern />
                <span className="relative z-10 font-inter text-md">
                  {plan.cta}
                </span>
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Pricing note */}
      <motion.p
        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{
          duration: 0.4,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative z-10 mx-auto mt-8 max-w-xl px-5 text-center text-sm text-neutral-500 sm:mt-10"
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
      className="pointer-events-none absolute inset-0 [--pattern-fg:var(--color-neutral-900)] bg-[image:repeating-linear-gradient(315deg,_var(--pattern-fg)_0,_var(--pattern-fg)_1px,_transparent_0,_transparent_50%)] bg-[size:10px_10px]"
    />
  );
}