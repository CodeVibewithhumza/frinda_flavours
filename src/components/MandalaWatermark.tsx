import React from "react";

interface MandalaWatermarkProps {
  className?: string;
}

/**
 * Delicate sage-green lotus mandala watermark echoing the Vrinda Flavours logo.
 */
export const MandalaWatermark: React.FC<MandalaWatermarkProps> = ({
  className = "",
}) => {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none select-none text-sage opacity-[0.06] ${className}`}
    >
      <g stroke="currentColor" strokeWidth="1.2">
        <circle cx="200" cy="200" r="185" strokeDasharray="4 6" />
        <circle cx="200" cy="200" r="155" />
        <circle cx="200" cy="200" r="120" strokeDasharray="2 4" />
        <circle cx="200" cy="200" r="80" />
        <circle cx="200" cy="200" r="42" />
        {Array.from({ length: 16 }).map((_, idx) => {
          const angle = idx * 22.5;
          return (
            <g key={idx} transform={`rotate(${angle} 200 200)`}>
              <path d="M200 18 C218 55 218 95 200 120 C182 95 182 55 200 18 Z" />
              <path d="M200 48 C210 75 210 100 200 120 C190 100 190 75 200 48 Z" />
              <circle cx="200" cy="14" r="2.5" fill="currentColor" />
            </g>
          );
        })}
        {Array.from({ length: 8 }).map((_, idx) => {
          const angle = idx * 45 + 22.5;
          return (
            <g key={`inner-${idx}`} transform={`rotate(${angle} 200 200)`}>
              <path d="M200 122 C212 145 212 168 200 185 C188 168 188 145 200 122 Z" />
            </g>
          );
        })}
      </g>
    </svg>
  );
};
