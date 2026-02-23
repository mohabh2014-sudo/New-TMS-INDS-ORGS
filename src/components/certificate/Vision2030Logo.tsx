interface Vision2030LogoProps {
  className?: string;
  width?: number;
  height?: number;
}

export function Vision2030Logo({ className = '', width = 80, height = 40 }: Vision2030LogoProps) {
  return (
    <svg
      viewBox="0 0 200 100"
      width={width}
      height={height}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Vision 2030 Logo - Stylized representation */}
      <defs>
        <linearGradient id="vision2030Grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1B7A3D" />
          <stop offset="100%" stopColor="#2D9B4E" />
        </linearGradient>
      </defs>
      
      {/* Green circle element */}
      <circle cx="30" cy="50" r="22" fill="url(#vision2030Grad)" />
      <circle cx="30" cy="50" r="16" fill="none" stroke="white" strokeWidth="1.5" />
      <circle cx="30" cy="50" r="10" fill="white" opacity="0.3" />
      
      {/* "2030" text */}
      <text
        x="65"
        y="42"
        fontFamily="Georgia, serif"
        fontSize="28"
        fontWeight="bold"
        fill="#1B7A3D"
      >
        2030
      </text>
      
      {/* "VISION" text */}
      <text
        x="65"
        y="62"
        fontFamily="Arial, sans-serif"
        fontSize="14"
        letterSpacing="4"
        fill="#1B7A3D"
      >
        VISION
      </text>
      
      {/* رؤية text */}
      <text
        x="160"
        y="58"
        fontFamily="serif"
        fontSize="18"
        fill="#1B7A3D"
        textAnchor="end"
      >
        رؤية
      </text>
    </svg>
  );
}