import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, PartyPopper, ArrowRight, ArrowLeft, BookOpen, FileText, CreditCard } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ApprovalCelebrationProps {
  trackName: string;
  onProceed: () => void;
  requiresCourse?: boolean;
}

export function ApprovalCelebration({ trackName, onProceed, requiresCourse = true }: ApprovalCelebrationProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  const Arrow = isRTL ? ArrowLeft : ArrowRight;
  
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    setShowConfetti(true);
    const timer = setTimeout(() => setShowConfetti(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  const nextSteps = requiresCourse ? [
    {
      icon: BookOpen,
      titleEn: 'Complete Course',
      titleAr: 'أكمل الدورة',
      descriptionEn: 'Finish the required training course',
      descriptionAr: 'أنهِ الدورة التدريبية المطلوبة',
    },
    {
      icon: FileText,
      titleEn: 'Take Exam',
      titleAr: 'خذ الاختبار',
      descriptionEn: 'Pass the certification exam',
      descriptionAr: 'اجتز اختبار الشهادة',
    },
    {
      icon: CreditCard,
      titleEn: 'Get Certificate',
      titleAr: 'احصل على الشهادة',
      descriptionEn: 'Receive your professional certificate',
      descriptionAr: 'استلم شهادتك المهنية',
    },
  ] : [
    {
      icon: FileText,
      titleEn: 'Take Exam',
      titleAr: 'خذ الاختبار',
      descriptionEn: 'Pass the certification exam',
      descriptionAr: 'اجتز اختبار الشهادة',
    },
    {
      icon: CreditCard,
      titleEn: 'Get Certificate',
      titleAr: 'احصل على الشهادة',
      descriptionEn: 'Receive your professional certificate',
      descriptionAr: 'استلم شهادتك المهنية',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="relative"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      {/* Confetti Animation */}
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ 
                top: -20, 
                left: `${Math.random() * 100}%`,
                rotate: 0,
                scale: 1
              }}
              animate={{ 
                top: '100%',
                rotate: Math.random() * 360,
                scale: Math.random() * 0.5 + 0.5
              }}
              transition={{ 
                duration: Math.random() * 2 + 1,
                delay: Math.random() * 0.5,
                ease: 'easeIn'
              }}
              className={cn(
                'absolute w-3 h-3 rounded-sm',
                ['bg-primary', 'bg-tertiary', 'bg-warning', 'bg-secondary'][i % 4]
              )}
            />
          ))}
        </div>
      )}

      {/* Main Celebration Card */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
        className="glass-card border-2 border-tertiary/30 p-8 text-center mb-6"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.4, type: 'spring', stiffness: 300 }}
          className="w-24 h-24 rounded-full bg-tertiary/10 flex items-center justify-center mx-auto mb-6"
        >
          <CheckCircle className="w-14 h-14 text-tertiary" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center justify-center gap-2 mb-2">
            <PartyPopper className="w-6 h-6 text-warning" />
            <h2 className="text-2xl font-bold text-tertiary">
              {isRTL ? 'تهانينا!' : 'Congratulations!'}
            </h2>
            <PartyPopper className="w-6 h-6 text-warning scale-x-[-1]" />
          </div>
          
          <p className="text-lg text-foreground mb-2">
            {isRTL 
              ? 'تمت الموافقة على طلبك بنجاح!' 
              : 'Your application has been approved!'}
          </p>
          
          <p className="text-muted-foreground">
            {isRTL 
              ? `لقد اجتزت متطلبات مسار ${trackName}` 
              : `You have met the requirements for ${trackName}`}
          </p>
        </motion.div>
      </motion.div>

      {/* Next Steps Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="glass-card p-6 mb-6"
      >
        <h3 className="text-lg font-semibold mb-4">
          {isRTL ? 'الخطوات التالية' : 'Next Steps'}
        </h3>
        
        <div className="space-y-4">
          {nextSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                className="flex items-center gap-4"
              >
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-bold text-primary">{index + 1}</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <Icon className="w-4 h-4 text-muted-foreground" />
                    <span className="font-medium">
                      {isRTL ? step.titleAr : step.titleEn}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {isRTL ? step.descriptionAr : step.descriptionEn}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* CTA Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
      >
        <Button onClick={onProceed} size="lg" className="w-full">
          {isRTL ? 'المتابعة إلى الخطوة التالية' : 'Proceed to Next Step'}
          <Arrow className="w-4 h-4 ms-2" />
        </Button>
      </motion.div>
    </motion.div>
  );
}
