import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, ReactNode } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { LucideIcon } from 'lucide-react';

interface LandingSectionProps {
  titleEn: string;
  titleAr: string;
  contentEn: string | ReactNode;
  contentAr: string | ReactNode;
  icon: LucideIcon;
  index?: number;
}

export function LandingSection({ 
  titleEn, 
  titleAr, 
  contentEn, 
  contentAr, 
  icon: Icon,
  index = 0 
}: LandingSectionProps) {
  const { language } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const isRTL = language === 'ar';

  // Show only the selected language content
  const title = isRTL ? titleAr : titleEn;
  const content = isRTL ? contentAr : contentEn;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="glass-card p-6 md:p-8"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="flex items-start gap-4">
        <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 shrink-0">
          <Icon className="w-6 h-6 text-primary" />
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-semibold mb-3">{title}</h3>
          <div className="text-muted-foreground leading-relaxed">
            {content}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
