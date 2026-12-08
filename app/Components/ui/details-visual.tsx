"use client";

import type { CSSProperties, ReactNode } from "react";

type GridFrameProps = {
    cols?: number;
    rows?: number;
    cellWidth?: number;
    cellHeight?: number;
    gap?: number;
    lineColor?: string;
    lineWidth?: number;
    cellBg?: string;
    radius?: number;
    extend?: number;
    mask?: boolean;
    maskInner?: number;
    maskOuter?: number;
    cells?: ReactNode[];
    className?: string;
};

export default function GridFrame({
    cols = 2,
    rows = 2,
    cellWidth = 89,
    cellHeight = 93,
    gap = 40,
    lineColor = "border-neutral-700",
    cellBg = "transparent",
    radius = 0,
    extend = 600,
    cells = [],
    className = "",
}: GridFrameProps) {
    const gridWidth = cols * cellWidth + (cols - 1) * gap;
    const gridHeight = rows * cellHeight + (rows - 1) * gap;
    const aspectRatio = gridWidth / gridHeight;

    const template: CSSProperties = {
        display: "grid",
        gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
        gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
        gap: `min(${gap}px, ${(gap / gridWidth) * 100}cqw)`,
    };

    const gridStyle: CSSProperties = {
        ...template,
        width: `min(100%, ${gridWidth}px, calc(100cqh * ${aspectRatio}))`,
        aspectRatio: `${gridWidth} / ${gridHeight}`,
    };

    return (
        <div
            className={`relative flex h-full min-h-0 w-full min-w-0 items-center justify-center overflow-hidden mask-t-from-80% mask-r-from-80% mask-b-from-80% mask-l-from-80% ${className}`}
            style={{ containerType: "size" }}
        >
            <div
                className="relative max-h-full max-w-full"
                style={gridStyle}
            >
                {/* Line layer */}
                <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 z-20"
                    style={template}
                >
                    {Array.from({ length: cols }).map((_, c) => (
                        <div
                            key={`v-${c}`}
                            className={`border-x-1 border-solid ${lineColor}`}
                            style={{
                                gridColumn: c + 1,
                                gridRow: "1 / -1",
                                margin: `-${extend}px 0`,
                            }}
                        />
                    ))}

                    {Array.from({ length: rows }).map((_, r) => (
                        <div
                            key={`h-${r}`}
                            className={`border-y-1 border-solid ${lineColor}`}
                            style={{
                                gridRow: r + 1,
                                gridColumn: "1 / -1",
                                margin: `0 -${extend}px`,
                            }}
                        />
                    ))}
                </div>

                {/* Cells */}
                {Array.from({ length: cols * rows }).map((_, i) => (
                    <div
                        key={i}
                        className="relative z-10 min-h-0 min-w-0 overflow-hidden [--pattern-fg:var(--color-gray-950)]/5 bg-neutral-950 [--pattern-fg:var(--color-neutral-400)]/10"
                        style={{
                            background: cellBg,
                            borderRadius: radius,
                        }}
                    >
                        <Pattern />
                        {cells[i]}
                    </div>
                ))}
            </div>
        </div>
    );
}

const Pattern = () => {
    return (
        <div className="absolute inset-0.5 bg-[image:repeating-linear-gradient(315deg,_var(--pattern-fg)_0,_var(--pattern-fg)_1px,_transparent_0,_transparent_50%)] bg-[size:10px_10px] bg-fixed" />
    );
};