import React from "react";
import { motion, useInView, type Easing } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionWithMockupProps {
  title: React.ReactNode;
  description: React.ReactNode;
  primaryImageSrc: string;
  secondaryImageSrc: string;
  reverseLayout?: boolean;
  accentColor?: 'primary' | 'secondary';
  isRTL?: boolean;
  className?: string;
  compact?: boolean;
}

const easeOut: Easing = [0.4, 0, 0.2, 1];

export const SectionWithMockup: React.FC<SectionWithMockupProps> = ({
  title,
  description,
  primaryImageSrc,
  secondaryImageSrc,
  reverseLayout = false,
  accentColor = 'primary',
  isRTL = false,
  className,
  compact = false,
}) => {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2,
      }
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.7, ease: easeOut } 
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 30 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: easeOut } 
    },
  };

  const floatVariants = {
    hidden: { opacity: 0, x: reverseLayout ? -30 : 30, y: 20 },
    visible: { 
      opacity: 1, 
      x: 0, 
      y: 0, 
      transition: { duration: 0.7, delay: 0.3, ease: easeOut } 
    },
  };

  const accentClasses = {
    primary: {
      gradient: "from-primary/40 via-primary/20 to-transparent",
      ring: "ring-primary/20",
      glow: "shadow-primary/20",
    },
    secondary: {
      gradient: "from-secondary/40 via-secondary/20 to-transparent",
      ring: "ring-secondary/20",
      glow: "shadow-secondary/20",
    },
  };

  const accent = accentClasses[accentColor];

  return (
    <section 
      ref={ref}
      className={cn("relative", compact ? "py-4" : "py-8", "overflow-hidden", className)}
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="relative z-10"
      >
        <div className={cn(
          "grid gap-6 items-center",
          compact 
            ? "grid-cols-1" 
            : reverseLayout 
              ? "lg:grid-cols-2 lg:grid-flow-col-dense" 
              : "lg:grid-cols-2"
        )}>
          {/* Text Content */}
          <motion.div
            variants={itemVariants}
            className={cn(
              compact ? "space-y-4" : "space-y-6",
              !compact && reverseLayout && "lg:col-start-2"
            )}
          >
            <motion.h2 
              variants={itemVariants}
              className="text-2xl md:text-3xl font-bold leading-tight"
            >
              {title}
            </motion.h2>

            <motion.div 
              variants={itemVariants}
              className="text-muted-foreground leading-relaxed"
            >
              {description}
            </motion.div>
          </motion.div>

          {/* App mockup/Image Content */}
          <motion.div
            variants={itemVariants}
            className={cn(
              "relative flex items-center justify-center",
              !compact && reverseLayout && "lg:col-start-1"
            )}
          >
            {/* Decorative Background Gradient */}
            <div className={cn(
              "absolute w-[80%] h-[80%] rounded-full blur-3xl opacity-60",
              `bg-gradient-to-br ${accent.gradient}`
            )} />

            {/* Main Mockup Card */}
            <motion.div 
              variants={imageVariants}
              className="relative z-10"
            >
              <div className={cn(
                "relative rounded-2xl overflow-hidden",
                "ring-1",
                accent.ring,
                "shadow-2xl",
                accent.glow
              )}>
                {/* Primary Image */}
                <img
                  src={primaryImageSrc}
                  alt="Primary visual"
                  className={cn(
                    "w-full aspect-[4/3] object-cover rounded-2xl",
                    compact ? "max-w-[360px]" : "max-w-[400px]"
                  )}
                />
              </div>

              {/* Floating Secondary Image Card */}
              <motion.div
                variants={floatVariants}
                className={cn(
                  "absolute -bottom-4 rounded-xl overflow-hidden",
                  "ring-1 ring-border/30",
                  "shadow-xl shadow-black/20",
                  "bg-card/80 backdrop-blur-sm",
                  compact
                    ? (isRTL ? "-left-2 md:-left-4" : "-right-2 md:-right-4")
                    : reverseLayout 
                      ? (isRTL ? "-right-4 md:-right-8" : "-left-4 md:-left-8")
                      : (isRTL ? "-left-4 md:-left-8" : "-right-4 md:-right-8")
                )}
              >
                <img
                  src={secondaryImageSrc}
                  alt="Secondary visual"
                  className={cn(
                    "object-cover",
                    compact ? "w-24 h-24 md:w-28 md:h-28" : "w-24 h-24 md:w-32 md:h-32"
                  )}
                />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Decorative bottom gradient line */}
      <div className={cn(
        "absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-px",
        accentColor === 'primary' 
          ? "bg-gradient-to-r from-transparent via-primary/30 to-transparent"
          : "bg-gradient-to-r from-transparent via-secondary/30 to-transparent"
      )} />
    </section>
  );
};

export default SectionWithMockup;
