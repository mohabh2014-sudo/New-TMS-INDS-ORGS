import { motion } from 'framer-motion';
import { CheckCircle, XCircle, Trophy, Clock, Target, RotateCcw, CreditCard } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';

interface ExamResultCardProps {
  passed: boolean;
  score: number;
  passingScore: number;
  timeTaken: number; // in minutes
  onProceedToPayment?: () => void;
  onRetake?: () => void;
  onReviewMaterial?: () => void;
  retakeAvailableIn?: number; // days
}

export function ExamResultCard({
  passed,
  score,
  passingScore,
  timeTaken,
  onProceedToPayment,
  onRetake,
  onReviewMaterial,
  retakeAvailableIn = 7,
}: ExamResultCardProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="glass-card text-center"
    >
      {/* Result Icon */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", duration: 0.8, delay: 0.2 }}
        className="mb-6"
      >
        {passed ? (
          <div className="relative inline-block">
            <div className="w-24 h-24 rounded-full bg-green-500/20 flex items-center justify-center mx-auto">
              <CheckCircle className="h-12 w-12 text-green-500" />
            </div>
            <motion.div
              initial={{ scale: 0, rotate: -30 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.5 }}
              className="absolute -top-2 -right-2"
            >
              <Trophy className="h-8 w-8 text-yellow-500" />
            </motion.div>
          </div>
        ) : (
          <div className="w-24 h-24 rounded-full bg-destructive/20 flex items-center justify-center mx-auto">
            <XCircle className="h-12 w-12 text-destructive" />
          </div>
        )}
      </motion.div>

      {/* Result Title */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className={`text-2xl font-bold mb-2 ${passed ? 'text-green-600 dark:text-green-400' : 'text-destructive'}`}
      >
        {passed 
          ? (isRTL ? 'تهانينا!' : 'Congratulations!') 
          : (isRTL ? 'لم تنجح هذه المرة' : 'Not Quite There')
        }
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-muted-foreground mb-8"
      >
        {passed
          ? (isRTL ? 'لقد اجتزت الاختبار بنجاح' : 'You have successfully passed your exam')
          : (isRTL ? 'يمكنك إعادة الاختبار بعد مراجعة المادة' : 'You can retake the exam after reviewing the material')
        }
      </motion.p>

      {/* Score Display */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="grid grid-cols-3 gap-4 p-6 rounded-xl bg-muted/30 mb-8"
      >
        <div className="text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Target className="h-4 w-4 text-primary" />
          </div>
          <div className={`text-3xl font-bold ${passed ? 'text-green-600 dark:text-green-400' : 'text-destructive'}`}>
            {score}%
          </div>
          <div className="text-xs text-muted-foreground">
            {isRTL ? 'درجتك' : 'Your Score'}
          </div>
        </div>
        <div className="text-center border-x border-border">
          <div className="flex items-center justify-center gap-1 mb-1">
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </div>
          <div className="text-3xl font-bold text-muted-foreground">
            {passingScore}%
          </div>
          <div className="text-xs text-muted-foreground">
            {isRTL ? 'درجة النجاح' : 'Passing Score'}
          </div>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Clock className="h-4 w-4 text-muted-foreground" />
          </div>
          <div className="text-3xl font-bold text-muted-foreground">
            {timeTaken}
          </div>
          <div className="text-xs text-muted-foreground">
            {isRTL ? 'دقيقة' : 'Minutes'}
          </div>
        </div>
      </motion.div>

      {/* Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="space-y-3"
      >
        {passed ? (
          <>
            <div className="p-4 rounded-lg bg-primary/10 border border-primary/20 mb-4">
              <h3 className="font-medium mb-1">
                {isRTL ? 'الخطوة التالية' : 'Next Step'}
              </h3>
              <p className="text-sm text-muted-foreground">
                {isRTL 
                  ? 'ادفع رسوم إصدار الشهادة (300 ريال)' 
                  : 'Pay certificate issuance fee (300 SAR)'
                }
              </p>
            </div>
            <Button onClick={onProceedToPayment} className="w-full" size="lg">
              <CreditCard className="h-4 w-4 mr-2" />
              {isRTL ? 'المتابعة للدفع' : 'Proceed to Payment'}
            </Button>
          </>
        ) : (
          <>
            <div className="p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20 mb-4">
              <p className="text-sm text-muted-foreground">
                {isRTL 
                  ? `يمكنك إعادة الاختبار بعد ${retakeAvailableIn} أيام` 
                  : `You can retake the exam in ${retakeAvailableIn} days`
                }
              </p>
            </div>
            <Button onClick={onReviewMaterial} variant="outline" className="w-full">
              {isRTL ? 'مراجعة المادة' : 'Review Study Material'}
            </Button>
            <Button onClick={onRetake} variant="secondary" className="w-full">
              <RotateCcw className="h-4 w-4 mr-2" />
              {isRTL ? 'جدولة إعادة الاختبار' : 'Schedule Retake'}
            </Button>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}
