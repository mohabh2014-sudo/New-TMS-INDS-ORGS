import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Circle, Clock, FileText, Wifi, Shield } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';

interface PreExamChecklistProps {
  examDuration: number;
  questionCount: number;
  passingScore: number;
  onStartExam: () => void;
}

export function PreExamChecklist({
  examDuration,
  questionCount,
  passingScore,
  onStartExam,
}: PreExamChecklistProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  const [checklist, setChecklist] = useState({
    stableConnection: false,
    noInterruptions: false,
    termsAccepted: false,
  });

  const allChecked = Object.values(checklist).every(Boolean);

  const checklistItems = [
    {
      id: 'stableConnection',
      icon: Wifi,
      label: isRTL ? 'لدي اتصال إنترنت مستقر' : 'I have a stable internet connection',
    },
    {
      id: 'noInterruptions',
      icon: Clock,
      label: isRTL 
        ? `لدي الوقت الكافي لإكمال الاختبار (${examDuration} دقيقة)` 
        : `I have enough time to complete the exam (${examDuration} minutes)`,
    },
    {
      id: 'termsAccepted',
      icon: FileText,
      label: isRTL 
        ? 'أوافق على شروط وأحكام الاختبار' 
        : 'I agree to the exam terms and conditions',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="glass-card"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 rounded-xl bg-primary/10">
          <Shield className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h2 className="text-xl font-bold">
            {isRTL ? 'قبل بدء الاختبار' : 'Before You Begin'}
          </h2>
          <p className="text-sm text-muted-foreground">
            {isRTL ? 'يرجى مراجعة المعلومات التالية' : 'Please review the following information'}
          </p>
        </div>
      </div>

      {/* Exam Info */}
      <div className="grid grid-cols-3 gap-4 p-4 rounded-lg bg-muted/30 mb-6">
        <div className="text-center">
          <div className="text-2xl font-bold text-primary">{questionCount}</div>
          <div className="text-xs text-muted-foreground">
            {isRTL ? 'أسئلة' : 'Questions'}
          </div>
        </div>
        <div className="text-center border-x border-border">
          <div className="text-2xl font-bold text-primary">{examDuration}</div>
          <div className="text-xs text-muted-foreground">
            {isRTL ? 'دقيقة' : 'Minutes'}
          </div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-primary">{passingScore}%</div>
          <div className="text-xs text-muted-foreground">
            {isRTL ? 'للنجاح' : 'To Pass'}
          </div>
        </div>
      </div>

      {/* Instructions */}
      <div className="p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20 mb-6">
        <h3 className="font-medium text-yellow-600 dark:text-yellow-400 mb-2">
          {isRTL ? 'تعليمات هامة' : 'Important Instructions'}
        </h3>
        <ul className="text-sm space-y-1 text-muted-foreground">
          <li>• {isRTL ? 'بمجرد بدء الاختبار، يبدأ العد التنازلي' : 'Once you start, the timer begins counting down'}</li>
          <li>• {isRTL ? 'يمكنك التنقل بين الأسئلة' : 'You can navigate between questions'}</li>
          <li>• {isRTL ? 'سيتم إرسال الاختبار تلقائياً عند انتهاء الوقت' : 'The exam auto-submits when time expires'}</li>
          <li>• {isRTL ? 'لا يمكنك العودة بعد الإرسال' : 'You cannot return after submission'}</li>
        </ul>
      </div>

      {/* Checklist */}
      <div className="space-y-4 mb-6">
        {checklistItems.map((item, index) => {
          const Icon = item.icon;
          const isChecked = checklist[item.id as keyof typeof checklist];
          
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`flex items-center gap-3 p-4 rounded-lg border transition-colors cursor-pointer ${
                isChecked 
                  ? 'bg-green-500/10 border-green-500/30' 
                  : 'bg-muted/30 border-border hover:border-primary/30'
              }`}
              onClick={() => setChecklist(prev => ({ ...prev, [item.id]: !prev[item.id as keyof typeof checklist] }))}
            >
              <Checkbox
                checked={isChecked}
                onCheckedChange={(checked) => 
                  setChecklist(prev => ({ ...prev, [item.id]: Boolean(checked) }))
                }
              />
              <Icon className={`h-5 w-5 ${isChecked ? 'text-green-500' : 'text-muted-foreground'}`} />
              <span className={`flex-1 ${isChecked ? 'text-green-600 dark:text-green-400' : ''}`}>
                {item.label}
              </span>
              {isChecked ? (
                <CheckCircle className="h-5 w-5 text-green-500" />
              ) : (
                <Circle className="h-5 w-5 text-muted-foreground" />
              )}
            </motion.div>
          );
        })}
      </div>

      <Button
        onClick={onStartExam}
        disabled={!allChecked}
        className="w-full"
        size="lg"
      >
        {isRTL ? 'بدء الاختبار' : 'Start Exam'}
      </Button>
    </motion.div>
  );
}
