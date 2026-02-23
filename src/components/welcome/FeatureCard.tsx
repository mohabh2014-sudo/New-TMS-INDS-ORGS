import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FeatureCardProps {
  icon: LucideIcon;
  titleAr: string;
  titleEn: string;
  isRTL: boolean;
  delay?: number;
}

export function FeatureCard({ icon: Icon, titleAr, titleEn, isRTL, delay = 0 }: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="liquid-glass p-4 rounded-xl text-center"
    >
      <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-2">
        <Icon className="w-5 h-5 text-primary" />
      </div>
      <p className="text-sm font-medium">
        {isRTL ? titleAr : titleEn}
      </p>
    </motion.div>
  );
}
