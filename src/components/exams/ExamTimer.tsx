import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, AlertTriangle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface ExamTimerProps {
  durationMinutes: number;
  startedAt: Date;
  onTimeUp: () => void;
}

export function ExamTimer({ durationMinutes, startedAt, onTimeUp }: ExamTimerProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  const [timeLeft, setTimeLeft] = useState<number>(() => {
    const elapsed = Math.floor((Date.now() - startedAt.getTime()) / 1000);
    const total = durationMinutes * 60;
    return Math.max(0, total - elapsed);
  });

  const isLowTime = timeLeft <= 300; // 5 minutes warning
  const isCritical = timeLeft <= 60; // 1 minute critical

  useEffect(() => {
    if (timeLeft <= 0) {
      onTimeUp();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          onTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, onTimeUp]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

  return (
    <motion.div
      className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
        isCritical 
          ? 'bg-destructive/20 text-destructive' 
          : isLowTime 
            ? 'bg-yellow-500/20 text-yellow-600 dark:text-yellow-400' 
            : 'bg-muted'
      }`}
      animate={isCritical ? { scale: [1, 1.02, 1] } : {}}
      transition={{ repeat: isCritical ? Infinity : 0, duration: 1 }}
    >
      <AnimatePresence mode="wait">
        {isLowTime ? (
          <motion.div
            key="warning"
            initial={{ rotate: 0 }}
            animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
            transition={{ repeat: Infinity, duration: 0.5, repeatDelay: 2 }}
          >
            <AlertTriangle className="h-5 w-5" />
          </motion.div>
        ) : (
          <Clock className="h-5 w-5" />
        )}
      </AnimatePresence>
      <div>
        <span className="text-xs text-muted-foreground block">
          {isRTL ? 'الوقت المتبقي' : 'Time Left'}
        </span>
        <span className="font-mono text-lg font-bold">{formattedTime}</span>
      </div>
    </motion.div>
  );
}
