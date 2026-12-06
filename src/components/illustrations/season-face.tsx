import type { ReactNode } from "react";
import type { Season } from "@/types/season";

type SeasonFaceProps = {
  season: Season;
  className?: string;
};

// The season faces from the design system: 2.5px round pool-teal strokes, decorative.
export function SeasonFace({ season, className }: SeasonFaceProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden="true"
      fill="none"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <g className="stroke-pool-teal">{faces[season]}</g>
    </svg>
  );
}

const faces: Record<Season, ReactNode> = {
  winter: (
    <>
      <path d="M14 30h20a7 7 0 0 0 0-14a10 10 0 0 0-19-2a8 8 0 0 0-1 16Z" className="fill-pool-foam" />
      <circle cx="19.5" cy="22" r="1.6" stroke="none" className="fill-pool-teal" />
      <circle cx="28.5" cy="22" r="1.6" stroke="none" className="fill-pool-teal" />
      <path d="M21.5 25.5q2.5 2.2 5 0" />
      <g strokeWidth="2" className="fill-pool-foam">
        <circle cx="15" cy="38" r="2.2" />
        <circle cx="24" cy="42" r="2.2" />
        <circle cx="33" cy="38" r="2.2" />
      </g>
    </>
  ),
  spring: (
    <>
      <path d="M24 28v16" />
      <path d="M24 39q-7-1-9-7q7 0 9 7Z" className="fill-pool-foam" />
      <g className="fill-pool-sun">
        <circle cx="24" cy="9" r="6" />
        <circle cx="32.6" cy="15.2" r="6" />
        <circle cx="29.3" cy="25.3" r="6" />
        <circle cx="18.7" cy="25.3" r="6" />
        <circle cx="15.4" cy="15.2" r="6" />
      </g>
      <circle cx="24" cy="18" r="7" className="fill-pool-foam" />
      <circle cx="21.5" cy="17" r="1.4" stroke="none" className="fill-pool-teal" />
      <circle cx="26.5" cy="17" r="1.4" stroke="none" className="fill-pool-teal" />
    </>
  ),
  summer: (
    <>
      <path d="M24 3v5M24 40v5M3 24h5M40 24h5M9.2 9.2l3.5 3.5M35.3 35.3l3.5 3.5M9.2 38.8l3.5-3.5M35.3 12.7l3.5-3.5" />
      <circle cx="24" cy="24" r="11" className="fill-pool-sun" />
      <circle cx="20.5" cy="22.5" r="1.6" stroke="none" className="fill-pool-teal" />
      <circle cx="27.5" cy="22.5" r="1.6" stroke="none" className="fill-pool-teal" />
      <path d="M20.5 27q3.5 3 7 0" />
    </>
  ),
};
