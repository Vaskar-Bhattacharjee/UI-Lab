"use client";

import createGlobe from "cobe";
import Image from "next/image";
import { useInView } from "motion/react";
import { useEffect, useRef, type CSSProperties } from "react";
import { useReduced } from "./visual-utils";

const PIN_STYLE = {
    positionAnchor: "--cobe-dhaka",
    bottom: "anchor(top)",
    left: "anchor(center)",
    opacity: "var(--cobe-visible-dhaka, 0)",
    filter: "blur(calc((1 - var(--cobe-visible-dhaka, 0)) * 8px))",
    transition: "opacity 0.3s, filter 0.3s",
} as CSSProperties;

export default function Globe() {
    const boxRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const inView = useInView(boxRef, { once: true, amount: 0.2 });
    const reduced = useReduced();

    useEffect(() => {
        if (!inView || !canvasRef.current) return;

        let phi = 3.13;

        const globe = createGlobe(canvasRef.current, {
            devicePixelRatio: 2,
            width: 1000,
            height: 1000,
            phi,
            theta: 0.25,
            dark: 5,
            diffuse: 1.2,
            mapSamples: 16000,
            mapBrightness: 6,
            baseColor: [0.3, 0.3, 0.3],
            markerColor: [0.435, 0.659, 0.549],
            glowColor: [0.12, 0.12, 0.12],
            markers: [
                {
                    location: [23.8103, 90.4125],
                    size: 0,
                    id: "dhaka",
                },
            ],
        });

        let frame = 0;

        const tick = () => {
            if (!reduced) phi += 0.0005;

            globe.update({ phi });
            frame = requestAnimationFrame(tick);
        };

        frame = requestAnimationFrame(tick);

        return () => {
            cancelAnimationFrame(frame);
            globe.destroy();
        };
    }, [inView, reduced]);

    return (
        <div
            ref={boxRef}
            className="absolute -right-16 top-[72px] size-[min(55vw,460px)] md:-right-16 md:size-[min(55vw,460px)] lg:-right-28 lg:top-[72px] lg:size-[576px]"
        >
            <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(111,168,140,0.14),transparent_65%)] blur-2xl" />

            <canvas
                ref={canvasRef}
                width={1000}
                height={1000}
                className={`relative size-full transition-opacity duration-1000 ${
                    inView ? "opacity-100" : "opacity-0"
                }`}
            />

            <div
                className="pointer-events-none absolute z-10 hidden -translate-x-1/2 supports-[position-anchor:--cobe-dhaka]:block"
                style={PIN_STYLE}
            >
                <div className="relative h-[45px] w-9 drop-shadow-lg">
                    <svg
                        viewBox="0 0 48 60"
                        className="absolute inset-0 size-full"
                    >
                        <path
                            d="M24 0C10.7 0 0 10.7 0 24c0 17 24 36 24 36s24-19 24-36C48 10.7 37.3 0 24 0z"
                            fill="#6FA88C"
                        />
                        <circle cx="24" cy="24" r="17" fill="#fff" />
                    </svg>

                    <Image
                        src="https://images.pexels.com/photos/8044085/pexels-photo-8044085.jpeg"
                        alt=""
                        width={68}
                        height={68}
                        className="absolute left-[7px] top-[7px] size-[22px] rounded-full object-cover"
                    />
                </div>
            </div>
        </div>
    );
}