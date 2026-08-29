import React from 'react';

interface ShutterRLogoProps {
  className?: string;
  size?: number;
}

export const ShutterRLogo: React.FC<ShutterRLogoProps> = ({
  className = 'w-5 h-5',
  size = 20,
}) => {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Shutter R Logo"
    >
      {/* Outer subtle circular rim */}
      <circle
        cx="50"
        cy="50"
        r="46"
        stroke="url(#shutterGrad)"
        strokeWidth="3.5"
        strokeOpacity="0.75"
      />

      {/* Geometric Camera Shutter / Aperture Blade segments */}
      <path
        d="M50 6 L35 34"
        stroke="#a855f7"
        strokeWidth="2"
        strokeOpacity="0.5"
      />
      <path
        d="M88 28 L58 45"
        stroke="#a855f7"
        strokeWidth="2"
        strokeOpacity="0.5"
      />
      <path
        d="M88 72 L58 55"
        stroke="#818cf8"
        strokeWidth="2"
        strokeOpacity="0.5"
      />
      <path
        d="M50 94 L65 66"
        stroke="#818cf8"
        strokeWidth="2"
        strokeOpacity="0.5"
      />
      <path
        d="M12 72 L42 55"
        stroke="#a855f7"
        strokeWidth="2"
        strokeOpacity="0.5"
      />
      <path
        d="M12 28 L42 45"
        stroke="#a855f7"
        strokeWidth="2"
        strokeOpacity="0.5"
      />

      {/* Stylized Modern Geometric 'R' Core */}
      {/* Vertical Spine */}
      <path
        d="M34 26 L34 74"
        stroke="url(#rGrad)"
        strokeWidth="8.5"
        strokeLinecap="round"
      />
      {/* Upper Loop */}
      <path
        d="M34 32 H53 C63 32 63 48 53 48 H34"
        stroke="url(#rGrad)"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Dynamic Diagonal Leg */}
      <path
        d="M47 48 L65 74"
        stroke="url(#rGrad)"
        strokeWidth="8.5"
        strokeLinecap="round"
      />

      {/* Lens reflection focal accent */}
      <circle cx="43" cy="40" r="2.8" fill="#FFFFFF" opacity="0.9" />

      {/* Gradient Definitions */}
      <defs>
        <linearGradient
          id="shutterGrad"
          x1="0"
          y1="0"
          x2="100"
          y2="100"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#a855f7" />
          <stop offset="1" stopColor="#6366f1" />
        </linearGradient>
        <linearGradient
          id="rGrad"
          x1="30"
          y1="25"
          x2="70"
          y2="75"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#c084fc" />
          <stop offset="0.5" stopColor="#a855f7" />
          <stop offset="1" stopColor="#818cf8" />
        </linearGradient>
      </defs>
    </svg>
  );
};
