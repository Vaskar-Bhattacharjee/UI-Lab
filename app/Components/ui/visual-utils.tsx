"use client"

import { motion, useReducedMotion } from "motion/react"
import { useEffect, useState, type ReactNode } from "react"

export type VisualProps = { active: boolean }

export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

export const tr = (reduced: boolean, duration = 0.6, delay = 0) =>
    reduced ? { duration: 0 } : { duration, delay, ease: EASE }

export const useReduced = () => !!useReducedMotion()

/**
 * Returns how many of the given timestamps (ms) have passed since `active`
 * turned true. Jumps straight to the final step with reduced motion.
 */
export function useSteps(active: boolean, delays: readonly number[]) {
    const reduced = useReduced()
    const [step, setStep] = useState(0)

    useEffect(() => {
        if (reduced) {
            setStep(delays.length)
            return
        }
        if (!active) return
        const timers = delays.map((d, i) =>
            window.setTimeout(() => setStep(i + 1), d)
        )
        return () => timers.forEach((t) => window.clearTimeout(t))
    }, [active, reduced, delays])

    return step
}

export function Fade({
    show,
    className,
    children,
}: {
    show: boolean
    className?: string
    children?: ReactNode
}) {
    const reduced = useReduced()
    return (
        <motion.div
            initial={false}
            animate={{ opacity: show ? 1 : 0, y: show ? 0 : 3 }}
            transition={tr(reduced, 0.6)}
            className={className}
        >
            {children}
        </motion.div>
    )
}