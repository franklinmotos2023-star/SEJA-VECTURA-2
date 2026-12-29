interface VecturaLogoProps {
  className?: string;
  size?: number;
}

export function VecturaLogo({ className = "", size = 22 }: VecturaLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="vectura-blade-left"
          x1="4"
          y1="5"
          x2="17"
          y2="27"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="72%" stopColor="#D4D4D8" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
        <linearGradient
          id="vectura-blade-right"
          x1="28"
          y1="5"
          x2="15"
          y2="27"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#E4E4E7" />
          <stop offset="100%" stopColor="#A78BFA" />
        </linearGradient>
      </defs>
      {/* Left faceted geometric blade forming the V prism */}
      <path
        d="M3.5 5.5H10.2L16.2 19.6L13.1 26.8L3.5 5.5Z"
        fill="url(#vectura-blade-left)"
      />
      {/* Right precision blade creating sharp architectural fold */}
      <path
        d="M21.8 5.5H28.5L18.1 26.8H13.1L21.8 5.5Z"
        fill="url(#vectura-blade-right)"
      />
      {/* Subtle central specular notch */}
      <path
        d="M16.2 19.6L18.1 26.8H13.1L16.2 19.6Z"
        fill="#FFFFFF"
        fillOpacity="0.28"
      />
    </svg>
  );
}
