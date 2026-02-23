import { motion } from 'framer-motion';
import { ArrowRight, LucideIcon } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';

interface HomeActionCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary' | 'accent' | 'default';
  delay?: number;
}

export function HomeActionCard({
  icon: Icon,
  title,
  description,
  onClick,
  variant = 'default',
  delay = 0,
}: HomeActionCardProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  const variantStyles = {
    primary: {
      container: 'liquid-glass-primary',
      icon: 'bg-primary/20 text-primary group-hover:bg-primary group-hover:text-primary-foreground',
      arrow: 'text-primary',
      glow: 'group-hover:shadow-[0_8px_32px_-8px_hsl(var(--primary)/0.4)]',
    },
    secondary: {
      container: 'liquid-glass-secondary',
      icon: 'bg-secondary/20 text-secondary group-hover:bg-secondary group-hover:text-secondary-foreground',
      arrow: 'text-secondary',
      glow: 'group-hover:shadow-[0_8px_32px_-8px_hsl(var(--secondary)/0.4)]',
    },
    accent: {
      container: 'liquid-glass-accent',
      icon: 'bg-tertiary/20 text-tertiary group-hover:bg-tertiary group-hover:text-tertiary-foreground',
      arrow: 'text-tertiary',
      glow: 'group-hover:shadow-[0_8px_32px_-8px_hsl(var(--tertiary)/0.4)]',
    },
    default: {
      container: '',
      icon: 'bg-white/10 text-muted-foreground group-hover:bg-primary/20 group-hover:text-primary',
      arrow: 'text-muted-foreground group-hover:text-primary',
      glow: 'group-hover:shadow-[0_8px_32px_-8px_hsl(0_0%_100%/0.1)]',
    },
  };

  const styles = variantStyles[variant];

  return (
    <motion.button
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay }}
      whileHover={{ scale: 1.01, y: -2 }}
      whileTap={{ scale: 0.99 }}
      onClick={onClick}
      className={cn(
        "group p-6 w-full text-left transition-all duration-300 rounded-xl",
        "liquid-glass-card",
        styles.container,
        styles.glow
      )}
    >
      <div className="flex items-start gap-4">
        <div className={cn(
          "w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300",
          styles.icon
        )}>
          <Icon className="w-6 h-6" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-lg mb-1 flex items-center gap-2 text-foreground">
            {title}
            <ArrowRight className={cn(
              "w-4 h-4 transition-transform duration-300 group-hover:translate-x-1",
              isRTL && "rotate-180 group-hover:-translate-x-1",
              styles.arrow
            )} />
          </h3>
          <p className="text-muted-foreground text-sm line-clamp-2">
            {description}
          </p>
        </div>
      </div>
    </motion.button>
  );
}
