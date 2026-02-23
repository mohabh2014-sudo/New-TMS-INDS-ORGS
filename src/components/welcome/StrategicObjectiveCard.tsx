import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StrategicObjectiveCardProps {
  icon: LucideIcon;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  isRTL: boolean;
  delay?: number;
}

export function StrategicObjectiveCard({
  icon: Icon,
  titleAr,
  titleEn,
  descAr,
  descEn,
  isRTL,
  delay = 0,
}: StrategicObjectiveCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className={cn(
        "strategic-card p-4 rounded-xl text-center",
        "bg-card/60 backdrop-blur-sm border border-border/30",
        "hover:bg-card/80 hover:border-primary/20 transition-all duration-300"
      )}
      whileHover={{ y: -2 }}
    >
      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
        <Icon className="w-6 h-6 text-primary" />
      </div>
      <h4 className="font-semibold text-sm mb-1">
        {isRTL ? titleAr : titleEn}
      </h4>
      <p className="text-xs text-muted-foreground leading-relaxed">
        {isRTL ? descAr : descEn}
      </p>
    </motion.div>
  );
}
