import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, ChevronRight, Lock, CheckCircle2, Star } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

interface AccreditationPathTimelineProps {
  trackId: string;
}

// Career progression paths mapping
const careerPaths: Record<string, { current: string; currentAr: string; next?: string; nextAr?: string; advanced?: string; advancedAr?: string }> = {
  'osh-technician': {
    current: 'OSH Technician',
    currentAr: 'فني سلامة وصحة مهنية',
    next: 'OSH Supervisor',
    nextAr: 'مشرف سلامة وصحة مهنية',
    advanced: 'OSH Engineer',
    advancedAr: 'مهندس سلامة وصحة مهنية',
  },
  'osh-supervisor': {
    current: 'OSH Supervisor',
    currentAr: 'مشرف سلامة وصحة مهنية',
    next: 'OSH Engineer',
    nextAr: 'مهندس سلامة وصحة مهنية',
    advanced: 'OSH Expert',
    advancedAr: 'خبير سلامة وصحة مهنية',
  },
  'osh-engineer': {
    current: 'OSH Engineer',
    currentAr: 'مهندس سلامة وصحة مهنية',
    next: 'OSH Expert',
    nextAr: 'خبير سلامة وصحة مهنية',
    advanced: 'OSH Consultant',
    advancedAr: 'استشاري سلامة وصحة مهنية',
  },
  'osh-expert': {
    current: 'OSH Expert',
    currentAr: 'خبير سلامة وصحة مهنية',
    next: 'OSH Consultant',
    nextAr: 'استشاري سلامة وصحة مهنية',
  },
  'osh-consultant': {
    current: 'OSH Consultant',
    currentAr: 'استشاري سلامة وصحة مهنية',
  },
  'incidents-investigator': {
    current: 'Incidents Investigator',
    currentAr: 'محقق حوادث',
    next: 'Senior Investigator',
    nextAr: 'محقق حوادث أول',
    advanced: 'Lead Investigator',
    advancedAr: 'محقق حوادث رئيسي',
  },
  'incidents-senior-investigator': {
    current: 'Senior Investigator',
    currentAr: 'محقق حوادث أول',
    next: 'Lead Investigator',
    nextAr: 'محقق حوادث رئيسي',
  },
  'incidents-lead-investigator': {
    current: 'Lead Investigator',
    currentAr: 'محقق حوادث رئيسي',
  },
  'osh-trainer': {
    current: 'OSH Trainer',
    currentAr: 'مدرب سلامة وصحة مهنية',
    next: 'Senior OSH Trainer',
    nextAr: 'مدرب سلامة وصحة مهنية أول',
  },
  'osh-inspector': {
    current: 'OSH Inspector',
    currentAr: 'مفتش سلامة وصحة مهنية',
    next: 'Senior Inspector',
    nextAr: 'مفتش أول',
    advanced: 'MS Auditor',
    advancedAr: 'مدقق نظم إدارة',
  },
};

export function AccreditationPathTimeline({ trackId }: AccreditationPathTimelineProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  const [showRequirements, setShowRequirements] = useState(false);

  const path = careerPaths[trackId];
  
  // If no career path defined for this track, don't show the component
  if (!path) return null;

  const levels = [
    {
      id: 'current',
      name: isRTL ? path.currentAr : path.current,
      status: 'current' as const,
      icon: CheckCircle2,
    },
    ...(path.next ? [{
      id: 'next',
      name: isRTL ? path.nextAr : path.next,
      status: 'next' as const,
      icon: Star,
    }] : []),
    ...(path.advanced ? [{
      id: 'advanced',
      name: isRTL ? path.advancedAr : path.advanced,
      status: 'locked' as const,
      icon: Lock,
    }] : []),
  ];

  // Calculate progress percentage based on current level
  const progressPercentage = Math.round((1 / levels.length) * 100);

  const getStatusStyles = (status: 'current' | 'next' | 'locked') => {
    switch (status) {
      case 'current':
        return {
          bg: 'bg-tertiary',
          text: 'text-tertiary-foreground',
          border: 'border-tertiary',
          label: isRTL ? 'المستوى الحالي' : 'Current',
          labelColor: 'text-tertiary',
        };
      case 'next':
        return {
          bg: 'bg-secondary/20',
          text: 'text-secondary',
          border: 'border-secondary/50',
          label: isRTL ? 'المستوى التالي' : 'Next Level',
          labelColor: 'text-secondary',
        };
      case 'locked':
        return {
          bg: 'bg-muted',
          text: 'text-muted-foreground',
          border: 'border-muted',
          label: isRTL ? 'متقدم' : 'Advanced',
          labelColor: 'text-muted-foreground',
        };
    }
  };

  const nodeVariants = {
    hidden: { scale: 0, opacity: 0, y: 20 },
    visible: (i: number) => ({
      scale: 1,
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.3 + i * 0.15,
        type: 'spring' as const,
        stiffness: 260,
        damping: 20
      }
    }),
  };

  const connectorVariants = {
    hidden: { scaleX: 0, opacity: 0 },
    visible: (i: number) => ({
      scaleX: 1,
      opacity: 1,
      transition: {
        delay: 0.4 + i * 0.15,
        duration: 0.4,
        ease: 'easeOut' as const
      }
    })
  };

  const handleNodeClick = (levelId: string) => {
    if (levelId === 'next') {
      setShowRequirements(!showRequirements);
    }
  };

  return (
    <motion.div 
      initial={{ y: 10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.3 }}
      className="liquid-glass-card rounded-lg p-4 border-0"
    >
      <h3 className="font-semibold mb-4 flex items-center gap-2">
        <Award className="w-4 h-4 text-primary" />
        {isRTL ? 'مسار الاعتماد المهني' : 'Your Accreditation Path'}
      </h3>
      
      <div className="relative">
        {/* Timeline */}
        <div className={cn(
          "flex items-center justify-between gap-2",
          isRTL && "flex-row-reverse"
        )}>
          <TooltipProvider delayDuration={200}>
            {levels.map((level, index) => {
              const styles = getStatusStyles(level.status);
              const Icon = level.icon;
              
              return (
                <div key={level.id} className="flex items-center flex-1">
                  {/* Node */}
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <motion.div
                        variants={nodeVariants}
                        custom={index}
                        initial="hidden"
                        animate="visible"
                        onClick={() => handleNodeClick(level.id)}
                        className={cn(
                          "flex flex-col items-center",
                          level.status === 'next' && "timeline-node-interactive"
                        )}
                      >
                        <div className={cn(
                          "w-10 h-10 rounded-full flex items-center justify-center border-2 timeline-node",
                          styles.bg,
                          styles.border,
                          level.status === 'current' && "timeline-node-current",
                          level.status === 'next' && "timeline-node-next",
                          level.status === 'locked' && "timeline-node-locked"
                        )}>
                          <Icon className={cn("w-5 h-5", styles.text)} />
                        </div>
                        <div className="mt-2 text-center">
                          <p className={cn("text-xs font-medium", styles.labelColor)}>
                            {styles.label}
                          </p>
                          <p className="text-xs text-muted-foreground mt-0.5 max-w-[80px] line-clamp-2">
                            {level.name}
                          </p>
                        </div>
                      </motion.div>
                    </TooltipTrigger>
                    <TooltipContent 
                      side="top" 
                      className="liquid-glass-card border-primary/20"
                    >
                      <p className="font-medium text-sm">{level.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {level.status === 'current' 
                          ? (isRTL ? 'مستواك الحالي' : 'Your current level')
                          : level.status === 'next'
                          ? (isRTL ? 'انقر للمتطلبات' : 'Click for requirements')
                          : (isRTL ? 'يتطلب المستوى السابق' : 'Requires previous level')
                        }
                      </p>
                    </TooltipContent>
                  </Tooltip>

                  {/* Connector */}
                  {index < levels.length - 1 && (
                    <motion.div 
                      variants={connectorVariants}
                      custom={index}
                      initial="hidden"
                      animate="visible"
                      style={{ originX: isRTL ? 1 : 0 }}
                      className={cn(
                        "flex-1 flex items-center justify-center px-1",
                        isRTL && "flex-row-reverse"
                      )}
                    >
                      <div className={cn(
                        "h-0.5 flex-1 timeline-connector",
                        index === 0 
                          ? "bg-gradient-to-r from-tertiary via-tertiary/50 to-secondary/30" 
                          : "bg-gradient-to-r from-muted to-muted/50"
                      )} />
                      <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5 + index * 0.15 }}
                      >
                        <ChevronRight className={cn(
                          "w-4 h-4 mx-1",
                          index === 0 ? "text-secondary" : "text-muted-foreground",
                          isRTL && "rotate-180"
                        )} />
                      </motion.div>
                      <div className={cn(
                        "h-0.5 flex-1",
                        "bg-muted/50"
                      )} />
                    </motion.div>
                  )}
                </div>
              );
            })}
          </TooltipProvider>
        </div>
      </div>

      {/* Expandable Requirements Section */}
      <AnimatePresence>
        {showRequirements && path.next && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="mt-4 p-3 liquid-glass-section rounded-lg">
              <h4 className="text-sm font-medium mb-2 flex items-center gap-2">
                <Star className="w-3.5 h-3.5 text-secondary" />
                {isRTL ? 'متطلبات المستوى التالي' : 'Next Level Requirements'}
              </h4>
              <ul className="text-xs text-muted-foreground space-y-1.5">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3 h-3 text-tertiary flex-shrink-0" />
                  {isRTL ? 'إكمال شهادة المستوى الحالي' : 'Complete current level certification'}
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3 h-3 text-tertiary flex-shrink-0" />
                  {isRTL ? 'اجتياز الاختبار التأهيلي' : 'Pass the qualifying examination'}
                </li>
                <li className="flex items-center gap-2">
                  <Star className="w-3 h-3 text-secondary flex-shrink-0" />
                  {isRTL ? 'خبرة عملية إضافية مطلوبة' : 'Additional work experience required'}
                </li>
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Progress Bar */}
      <motion.div 
        className="mt-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <div className="flex justify-between text-xs text-muted-foreground mb-1.5">
          <span>{isRTL ? 'التقدم' : 'Progress'}</span>
          <span>{progressPercentage}%</span>
        </div>
        <div className="timeline-progress-bar">
          <motion.div 
            className="timeline-progress-fill"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercentage}%` }}
            transition={{ delay: 0.8, duration: 0.6, ease: 'easeOut' }}
          />
        </div>
      </motion.div>

      <p className="text-xs text-muted-foreground mt-4 text-center">
        {isRTL 
          ? 'اتبع مسارك للوصول إلى المستوى المهني التالي'
          : 'Follow your path to reach your next professional accreditation level'
        }
      </p>
    </motion.div>
  );
}
