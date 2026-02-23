import { motion } from 'framer-motion';
import hseBackground from '@/assets/hse/hse2.webp';

export function AnimatedBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* HSE Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${hseBackground})` }}
      />
      
      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/85 to-background/90" />
      
      {/* Additional Navy to Gold Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[hsl(220,60%,8%,0.7)] via-transparent to-[hsl(40,60%,25%,0.2)]" />
      
      {/* Animated Geometric Pattern Overlay */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.04]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="geometric-pattern"
            x="0"
            y="0"
            width="60"
            height="60"
            patternUnits="userSpaceOnUse"
          >
            {/* Hexagon-like geometric shapes */}
            <path
              d="M30 5 L55 20 L55 50 L30 65 L5 50 L5 20 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
              className="text-primary"
            />
            <circle cx="30" cy="35" r="3" fill="currentColor" className="text-secondary opacity-50" />
          </pattern>
        </defs>
        <motion.rect
          width="200%"
          height="200%"
          fill="url(#geometric-pattern)"
          initial={{ x: 0, y: 0 }}
          animate={{ x: -60, y: -60 }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </svg>

      {/* Floating geometric lines */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-[1px] bg-gradient-to-r from-transparent via-primary/15 to-transparent"
            style={{
              width: `${150 + i * 50}px`,
              top: `${15 + i * 18}%`,
              left: `${-20 + i * 15}%`,
              transform: 'rotate(-15deg)',
            }}
            animate={{
              x: [0, 100, 0],
              opacity: [0.05, 0.2, 0.05],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5,
            }}
          />
        ))}
      </div>

      {/* Subtle gold accent glow spots */}
      <motion.div
        className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-secondary/3 blur-3xl"
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.2, 0.35, 0.2],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-1/3 left-1/4 w-64 h-64 rounded-full bg-primary/3 blur-3xl"
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.15, 0.3, 0.15],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />
    </div>
  );
}
