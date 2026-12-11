import * as React from "react";

type DevstudioMarkProps = {
  /**
   * Rendered width and height in pixels. The mark sits on a square
   * viewBox, so both dimensions always scale together and the glyph
   * never distorts, down to ~20px.
   */
  size?: number;
  className?: string;
} & Omit<
  React.SVGProps<SVGSVGElement>,
  "viewBox" | "width" | "height" | "className"
>;

/**
 * DevstudioMark — custom geometric "D" monogram.
 *
 * Built from two strokes only:
 *  - .devstudio-mark-stem   the vertical bar
 *  - .devstudio-mark-curve  the outer bowl
 *
 * The bowl meets the stem solidly at the bottom but is pulled back
 * slightly at the top, leaving a small intentional gap (the "opening")
 * instead of a fully closed counter.
 *
 * Both paths carry pathLength={1}, so they can be draw-animated with
 * normalized units regardless of their actual geometric length — see
 * usage notes below the component.
 */
export function DevstudioMark({
  size = 40,
  className,
  ...props
}: DevstudioMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Devstudio"
      {...props}
    >
      <path
        className="devstudio-mark-stem"
        d="M22 14 L22 50"
        stroke="currentColor"
        strokeWidth={10}
        strokeLinecap="round"
        pathLength={1}
      />
      <path
        className="devstudio-mark-curve"
        d="M33 20 C44 20 50 25 50 33 C50 42 42 50 22 50"
        stroke="currentColor"
        strokeWidth={10}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
      />
    </svg>
  );
}

export default DevstudioMark;