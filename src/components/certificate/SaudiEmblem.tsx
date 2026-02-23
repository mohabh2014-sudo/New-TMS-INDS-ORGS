interface SaudiEmblemProps {
  className?: string;
  opacity?: number;
  color?: string;
}

export function SaudiEmblem({ className = '', opacity = 0.04, color = '#C8A96E' }: SaudiEmblemProps) {
  return (
    <svg
      viewBox="0 0 512 512"
      className={className}
      style={{ opacity }}
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Saudi National Emblem - Palm Tree with Crossed Swords */}
      {/* Trunk of the palm tree */}
      <rect x="246" y="180" width="20" height="200" rx="4" />
      <rect x="243" y="190" width="26" height="10" rx="2" />
      <rect x="243" y="220" width="26" height="10" rx="2" />
      <rect x="243" y="250" width="26" height="10" rx="2" />
      <rect x="243" y="280" width="26" height="10" rx="2" />
      <rect x="243" y="310" width="26" height="10" rx="2" />
      <rect x="243" y="340" width="26" height="10" rx="2" />
      
      {/* Palm fronds - left side */}
      <path d="M256 180 C230 150, 180 130, 140 120 C180 140, 220 155, 256 175" />
      <path d="M256 180 C225 140, 170 110, 120 95 C165 118, 215 145, 256 172" />
      <path d="M256 180 C220 130, 155 90, 100 70 C150 98, 210 135, 256 168" />
      <path d="M256 180 C235 155, 195 138, 155 128 C192 142, 230 158, 256 176" />
      <path d="M256 185 C240 165, 210 152, 175 145 C207 155, 238 168, 256 180" />
      
      {/* Palm fronds - right side */}
      <path d="M256 180 C282 150, 332 130, 372 120 C332 140, 292 155, 256 175" />
      <path d="M256 180 C287 140, 342 110, 392 95 C347 118, 297 145, 256 172" />
      <path d="M256 180 C292 130, 357 90, 412 70 C362 98, 302 135, 256 168" />
      <path d="M256 180 C277 155, 317 138, 357 128 C320 142, 282 158, 256 176" />
      <path d="M256 185 C272 165, 302 152, 337 145 C305 155, 274 168, 256 180" />
      
      {/* Crown/top of palm */}
      <ellipse cx="256" cy="175" rx="12" ry="8" />
      
      {/* Left sword */}
      <g transform="rotate(-30, 256, 380)">
        {/* Blade */}
        <rect x="253" y="260" width="6" height="180" rx="2" />
        {/* Guard */}
        <rect x="240" y="435" width="32" height="8" rx="3" />
        {/* Handle */}
        <rect x="250" y="443" width="12" height="30" rx="2" />
        {/* Pommel */}
        <circle cx="256" cy="478" r="8" />
        {/* Blade tip */}
        <path d="M253 260 L256 245 L259 260 Z" />
      </g>
      
      {/* Right sword */}
      <g transform="rotate(30, 256, 380)">
        {/* Blade */}
        <rect x="253" y="260" width="6" height="180" rx="2" />
        {/* Guard */}
        <rect x="240" y="435" width="32" height="8" rx="3" />
        {/* Handle */}
        <rect x="250" y="443" width="12" height="30" rx="2" />
        {/* Pommel */}
        <circle cx="256" cy="478" r="8" />
        {/* Blade tip */}
        <path d="M253 260 L256 245 L259 260 Z" />
      </g>
    </svg>
  );
}

// Export as base64 data URL for PDF embedding
export function getSaudiEmblemSVGDataURL(color: string = '#C8A96E'): string {
  const svg = `<svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg" fill="${color}">
    <rect x="246" y="180" width="20" height="200" rx="4"/>
    <rect x="243" y="190" width="26" height="10" rx="2"/>
    <rect x="243" y="220" width="26" height="10" rx="2"/>
    <rect x="243" y="250" width="26" height="10" rx="2"/>
    <rect x="243" y="280" width="26" height="10" rx="2"/>
    <rect x="243" y="310" width="26" height="10" rx="2"/>
    <rect x="243" y="340" width="26" height="10" rx="2"/>
    <path d="M256 180 C230 150,180 130,140 120 C180 140,220 155,256 175"/>
    <path d="M256 180 C225 140,170 110,120 95 C165 118,215 145,256 172"/>
    <path d="M256 180 C220 130,155 90,100 70 C150 98,210 135,256 168"/>
    <path d="M256 180 C235 155,195 138,155 128 C192 142,230 158,256 176"/>
    <path d="M256 185 C240 165,210 152,175 145 C207 155,238 168,256 180"/>
    <path d="M256 180 C282 150,332 130,372 120 C332 140,292 155,256 175"/>
    <path d="M256 180 C287 140,342 110,392 95 C347 118,297 145,256 172"/>
    <path d="M256 180 C292 130,357 90,412 70 C362 98,302 135,256 168"/>
    <path d="M256 180 C277 155,317 138,357 128 C320 142,282 158,256 176"/>
    <path d="M256 185 C272 165,302 152,337 145 C305 155,274 168,256 180"/>
    <ellipse cx="256" cy="175" rx="12" ry="8"/>
    <g transform="rotate(-30,256,380)"><rect x="253" y="260" width="6" height="180" rx="2"/><rect x="240" y="435" width="32" height="8" rx="3"/><rect x="250" y="443" width="12" height="30" rx="2"/><circle cx="256" cy="478" r="8"/><path d="M253 260 L256 245 L259 260 Z"/></g>
    <g transform="rotate(30,256,380)"><rect x="253" y="260" width="6" height="180" rx="2"/><rect x="240" y="435" width="32" height="8" rx="3"/><rect x="250" y="443" width="12" height="30" rx="2"/><circle cx="256" cy="478" r="8"/><path d="M253 260 L256 245 L259 260 Z"/></g>
  </svg>`;
  return `data:image/svg+xml;base64,${btoa(svg)}`;
}