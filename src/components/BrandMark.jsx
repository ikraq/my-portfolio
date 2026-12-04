import React, { useId } from 'react';

const BrandMark = ({ size = 36, className = '' }) => {
  const uid = useId().replace(/:/g, '');
  const bgGrad = `ik-bg-${uid}`;
  const strokeGrad = `ik-stroke-${uid}`;
  const colGrad = `ik-col-${uid}`;
  const wingGrad = `ik-wing-${uid}`;
  const starGrad = `ik-star-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={bgGrad} x1="4" y1="4" x2="60" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="100%" stopColor="#070b14" />
        </linearGradient>
        <linearGradient id={strokeGrad} x1="2" y1="2" x2="62" y2="62" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.7" />
          <stop offset="55%" stopColor="#818cf8" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#34d399" stopOpacity="0.65" />
        </linearGradient>
        <linearGradient id={colGrad} x1="14" y1="26" x2="23" y2="49" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
        <linearGradient id={wingGrad} x1="28" y1="15" x2="52" y2="49" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="55%" stopColor="#818cf8" />
          <stop offset="100%" stopColor="#6366f1" />
        </linearGradient>
        <linearGradient id={starGrad} x1="11" y1="11" x2="25" y2="25" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#a7f3d0" />
          <stop offset="100%" stopColor="#10b981" />
        </linearGradient>
      </defs>

      {/* Architectural Obsidian Squircle Frame */}
      <rect x="2" y="2" width="60" height="60" rx="16" fill={`url(#${bgGrad})`} />
      <rect x="2.75" y="2.75" width="58.5" height="58.5" rx="15.25" stroke={`url(#${strokeGrad})`} strokeWidth="1.5" />

      {/* Insight North-Star Node (Dot of "i" + Analytical Spark) */}
      <path
        d="M18.25 11.5C18.25 15.6 20.85 18.2 24.95 18.2C20.85 18.2 18.25 20.8 18.25 24.9C18.25 20.8 15.65 18.2 11.55 18.2C15.65 18.2 18.25 15.6 18.25 11.5Z"
        fill={`url(#${starGrad})`}
      />

      {/* "i" Foundation Column */}
      <rect x="14.5" y="27.5" width="7.5" height="21" rx="2" fill={`url(#${colGrad})`} />

      {/* "k" System Spine */}
      <rect x="27.5" y="15" width="7.5" height="33.5" rx="2" fill={`url(#${wingGrad})`} />

      {/* Precision Chamfered Trajectory Chevron ("k" wing) */}
      <path
        d="M44 15H51.6L44.6 31.75L51.6 48.5H44L36.8 31.75L44 15Z"
        fill={`url(#${wingGrad})`}
        stroke={`url(#${wingGrad})`}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default BrandMark;
