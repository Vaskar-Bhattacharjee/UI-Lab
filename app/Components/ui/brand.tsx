"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useSyncExternalStore } from "react";
import type { RefObject } from "react";

const BRANDS = [
  { name: "Azure", color: "#6d8fd6", bg: "bg-[#6d8fd6]", fill: "fill-[#6d8fd6]", glow: "bg-[#6d8fd6]/20" },
  { name: "Sage", color: "#6fa88c", bg: "bg-[#6fa88c]", fill: "fill-[#6fa88c]", glow: "bg-[#6fa88c]/20" },
  { name: "Amber", color: "#c9a26b", bg: "bg-[#c9a26b]", fill: "fill-[#c9a26b]", glow: "bg-[#c9a26b]/20" },
] as const;

// Cursor path for the brand kit panel, in px from the panel's top-left.
// Must match the panel classes: p-3.5, label leading-4, mt-3, size-5 swatches, gap-2.5.
const DOT = { size: 20, gap: 10, left: 14, top: 42 };

const dotTarget = (i: number) => ({
  x: DOT.left + DOT.size / 2 + i * (DOT.size + DOT.gap) - 1,
  y: DOT.top + DOT.size / 2 - 1,
});

const GRAY = "#3a3a3a";
const GRAY_BG = "bg-[#3a3a3a]";
const GRAY_FILL = "fill-[#3a3a3a]";

/* ------------------------------ shared store -------------------------------- */
/* BrandVisual and BrandPanel both read from this one store, so they can sit
   anywhere in the tree. No props and no hook call in a parent. */

type DemoState = {
  colorIdx: number; // -1 = gray, only on the very first load
  cursor: { x: number; y: number };
  pressed: boolean;
  inView: boolean;
  reduced: boolean;
};

let state: DemoState = {
  colorIdx: -1,
  cursor: { x: -70, y: -60 },
  pressed: false,
  inView: false,
  reduced: false,
};
const listeners = new Set<() => void>();

const setDemo = (patch: Partial<DemoState>) => {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
};
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};
const getSnapshot = () => state;

function useDemoState() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

/* The loop runs while BrandVisual is on screen. */
function useDemoDriver(ref: RefObject<HTMLDivElement | null>) {
  const inView = useInView(ref, { amount: 0.4 });
  const reduced = !!useReducedMotion();

  useEffect(() => {
    setDemo({ inView, reduced });
  }, [inView, reduced]);

  useEffect(() => {
    if (reduced) {
      setDemo({ colorIdx: 0 });
      return;
    }
    if (!inView) return;

    let dead = false;
    const wait = async (ms: number) => {
      await new Promise((r) => setTimeout(r, ms));
      return !dead;
    };

    (async () => {
      if (!(await wait(200))) return;

      while (!dead) {
        // always the next color, so it never clicks the one already selected
        const c = (state.colorIdx + 1) % BRANDS.length;

        setDemo({ cursor: dotTarget(c) });
        if (!(await wait(450))) return;
        setDemo({ pressed: true });
        if (!(await wait(100))) return;
        setDemo({ pressed: false, colorIdx: c });

        if (!(await wait(950))) return;
      }
    })();

    return () => {
      dead = true;
    };
  }, [inView, reduced]);
}

/* ------------------------------- iso cube ---------------------------------- */

function IsoCube({ x, y, w, fillClass }: { x: number; y: number; w: number; fillClass: string }) {
  const h = w * 0.577;
  const d = w * 1.15;
  const top = `M${x} ${y} L${x + w} ${y + h} L${x} ${y + 2 * h} L${x - w} ${y + h} Z`;
  const left = `M${x - w} ${y + h} L${x} ${y + 2 * h} L${x} ${y + 2 * h + d} L${x - w} ${y + h + d} Z`;
  const right = `M${x} ${y + 2 * h} L${x + w} ${y + h} L${x + w} ${y + h + d} L${x} ${y + 2 * h + d} Z`;
  const face = `${fillClass} transition-[fill] duration-500`;

  return (
    <g strokeLinejoin="round" stroke="rgba(255,255,255,0.1)" strokeWidth={0.5}>
      <path d={top} className={face} />
      <path d={left} className={face} />
      <path d={left} className="fill-black/30" />
      <path d={right} className={face} />
      <path d={right} className="fill-black/50" />
    </g>
  );
}

/* ------------------------------ brand visual -------------------------------- */

export default function BrandVisual() {
  const ref = useRef<HTMLDivElement>(null);
  useDemoDriver(ref);
  const { colorIdx, reduced } = useDemoState();

  const colored = colorIdx >= 0;
  const brand = BRANDS[Math.max(colorIdx, 0)];
  const color = colored ? brand.color : GRAY;
  return (
    <div ref={ref} className="font-inter relative h-full w-full select-none overflow-hidden">
      <div className="absolute inset-x-[3.5%] top-[4.5%] bottom-0 rounded-t-xl border border-neutral-700 bg-neutral-950 mask-b-from-50%">
        <div className="flex h-7 items-center gap-1.5 border-b border-white/10 px-3">
          <span className="size-2.5 rounded-full bg-red-500/60" />
          <span className="size-2.5 rounded-full bg-yellow-500/60" />
          <span className="size-2.5 rounded-full bg-green-500/60" />
          <span className="ml-25 h-3.5 w-45 rounded-full bg-white/8" />
        </div>

        {/* nav */}
        <div className="flex items-center justify-between px-8 py-3">
          <div className="flex items-center gap-1.5">
            <span
              className={`size-3.5 rounded-[2px] transition-colors duration-500 ${colored ? brand.bg : GRAY_BG}`}
            />
            <span className="text-[10px] font-semibold text-neutral-100">DevStudio</span>
          </div>
          <div className="flex items-center gap-4">
            {["Home", "About", "Contact"].map((l) => (
              <span key={l} className="text-[10px] font-medium text-neutral-400">
                {l}
              </span>
            ))}
          </div>
        </div>
        {/* hero */}
        <div className="grid grid-cols-[1.15fr_1fr] items-center gap-6 px-8 pt-6">
          <div className="flex flex-col items-start">
            <div className="min-h-[3.6rem]">
              <motion.h3
                initial={reduced ? false : { opacity: 0, filter: "blur(6px)" }}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                transition={{ duration: 0.25 }}
                className="font-inter font-medium tracking-tight text-2xl leading-[0.9] text-neutral-100"
              >
                Built around<br /> your brand
              </motion.h3>
            </div>

            <div className="mt-0 flex flex-col gap-1.5">
              <span className=" text-[11px] font-medium text-neutral-100/60 max-w-[180px]" >
                We help you build beautiful, modern websites that stand out.
              </span>
            </div>

            <div className="mt-4 flex items-center gap-2">
              <span
                className={`rounded-md px-3 py-1.5 text-[11px] font-medium transition-colors duration-500 ${
                  colored ? `${brand.bg} text-neutral-950` : "bg-[#2a2a2a] text-[#8a8a8a]"
                }`}
              >
                Get started
              </span>
              <span className="rounded-md px-3 py-1.5 text-[11px] text-neutral-500 shadow-[0_0_0_1px_rgba(255,255,255,0.08)]">
                Learn more
              </span>
            </div>
          </div>

          <div className="relative aspect-[4/3] w-full">
            <div
              className={`absolute inset-6 rounded-full blur-2xl transition-colors duration-500 ${
                colored ? brand.glow : "bg-transparent"
              }`}
            />
            <svg viewBox="0 0 120 100" className="relative size-full overflow-visible">
              <path
                d="M60 29.5 L118 63 L60 96.5 L2 63 Z"
                fill="rgba(255,255,255,0.025)"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth={0.5}
              />
              <IsoCube x={92} y={51.5} w={13} fillClass="fill-[#262626]" />
              <motion.g
                animate={reduced ? undefined : { y: [0, -3, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <IsoCube x={60} y={18} w={26} fillClass={colored ? brand.fill : GRAY_FILL} />
              </motion.g>
            </svg>
          </div>
        </div>

        {/* skeleton cards for texture */}
        <div className="mt-7 grid grid-cols-3 gap-3 px-5">
          {[0, 1, 2].map((n) => (
            <div key={n} className="rounded-lg bg-white/[0.03] p-3">
              <span
                className={`mb-2 block h-1 w-6 rounded-full transition-colors duration-500 ${
                  n === 0 ? (colored ? brand.bg : GRAY_BG) : "bg-white/10"
                }`}
              />
              <span className="mb-1.5 block h-1.5 w-full rounded-full bg-white/10" />
              <span className="block h-1.5 w-2/3 rounded-full bg-white/10" />
            </div>
          ))}
        </div>
        
      </div>
      <BrandPanel />
    </div>
  );
}

/* ------------------------------- brand panel -------------------------------- */
/* Use anywhere inside a `relative` parent: <BrandPanel className="right-6 top-10" /> */

export function BrandPanel({ className }: { className?: string }) {
  const { colorIdx, cursor, pressed, inView, reduced } = useDemoState();

  const colored = colorIdx >= 0;
  const brand = BRANDS[Math.max(colorIdx, 0)];
  const color = colored ? brand.color : GRAY;

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 10 }}
      animate={inView || reduced ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`font-inter absolute h-28 w-60 rounded-xl border-t border-white/10 bg-neutral-950 p-3.5 shadow-2xl ring-1 shadow-black/60 ring-white/10 mask-b-from-90% mask-r-from-90% ${
        className ?? "-right-5 top-55"
      }`}
    >
      <span className="block text-[11px] leading-4 font-medium text-neutral-300">Brand kit</span>

      {/* colors */}
      <div className="mt-3 flex gap-2.5">
        {BRANDS.map((b, i) => (
          <span
            key={b.name}
            className={`size-5 rounded-full transition-shadow duration-300 ${
              colorIdx === i ? "ring-2 ring-white/80 ring-offset-2 ring-offset-neutral-950" : ""
            }`}
            style={{ backgroundColor: b.color }}
          />
        ))}
      </div>

      {/* current value */}
      <div className="mt-3 flex h-6 items-center justify-between rounded-md bg-white/[0.04] px-2 text-[10px] ring-1 ring-white/[0.06]">
        <span className="flex items-center gap-1.5 font-medium text-neutral-200">
          <span
            className={`size-2 rounded-[2px] transition-colors duration-500 ${colored ? brand.bg : GRAY_BG}`}
          />
          {colored ? brand.name : "Neutral"}
        </span>
        <span className="tabular-nums text-neutral-500">{color.toUpperCase()}</span>
      </div>

      {/* the cursor */}
      {!reduced && (
        <motion.div
          className="pointer-events-none absolute top-0 left-0 z-20"
          initial={false}
          animate={{ x: cursor.x, y: cursor.y, scale: pressed ? 0.85 : 1 }}
          transition={{
            x: { duration: 0.4, ease: [0.45, 0, 0.2, 1] },
            y: { duration: 0.4, ease: [0.45, 0, 0.2, 1] },
            scale: { duration: 0.1 },
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="drop-shadow-md">
            <path
              d="M4 3l16 7-7 2.5L10.5 20 4 3z"
              fill="#d4d0d0"
              stroke="#0a0a0a"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>
      )}
    </motion.div>
  );
}