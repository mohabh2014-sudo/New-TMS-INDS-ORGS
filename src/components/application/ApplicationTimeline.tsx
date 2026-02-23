import { motion } from 'framer-motion';
import { Check, Clock, Circle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { ApplicationStatus } from '@/contexts/ApplicationContext';
import { cn } from '@/lib/utils';

interface TimelineStep {
  id: string;
  labelEn: string;
  labelAr: string;
  status: 'completed' | 'current' | 'pending';
  date?: Date;
  completedDate?: Date;
}

interface ApplicationTimelineProps {
  applicationStatus: ApplicationStatus;
  submittedAt?: Date;
  reviewStartedAt?: Date;
  decisionAt?: Date;
  className?: string;
}

function getTimelineSteps(
  status: ApplicationStatus, 
  submittedAt?: Date,
  reviewStartedAt?: Date,
  decisionAt?: Date
): TimelineStep[] {
  const steps: TimelineStep[] = [
    {
      id: 'submitted',
      labelEn: 'Submitted',
      labelAr: 'تم الإرسال',
      status: 'pending',
      completedDate: submittedAt,
    },
    {
      id: 'review',
      labelEn: 'Under Review',
      labelAr: 'قيد المراجعة',
      status: 'pending',
      completedDate: reviewStartedAt || (submittedAt ? new Date(submittedAt.getTime() + 5 * 60 * 1000) : undefined),
    },
    {
      id: 'decision',
      labelEn: 'Decision',
      labelAr: 'القرار',
      status: 'pending',
      completedDate: decisionAt,
    },
    {
      id: 'next-steps',
      labelEn: 'Next Steps',
      labelAr: 'الخطوات التالية',
      status: 'pending',
    },
  ];

  // Determine step statuses based on application status
  switch (status) {
    case 'draft':
      // All pending
      break;
    case 'submitted':
    case 'under_review':
      steps[0].status = 'completed';
      steps[1].status = 'current';
      break;
    case 'changes_required':
      steps[0].status = 'completed';
      steps[1].status = 'current';
      break;
    case 'professional_evaluation':
      steps[0].status = 'completed';
      steps[1].status = 'current';
      break;
    case 'approved':
    case 'course_required':
    case 'exam_ready':
    case 'exam_passed':
    case 'certificate_payment':
    case 'certified':
      steps[0].status = 'completed';
      steps[1].status = 'completed';
      steps[2].status = 'completed';
      steps[3].status = status === 'approved' ? 'current' : 'completed';
      break;
    case 'rejected':
    case 'withdrawn':
    case 'expired':
      steps[0].status = 'completed';
      steps[1].status = 'completed';
      steps[2].status = 'completed';
      break;
    case 'exam_failed':
      steps[0].status = 'completed';
      steps[1].status = 'completed';
      steps[2].status = 'completed';
      steps[3].status = 'current';
      break;
  }

  return steps;
}

export function ApplicationTimeline({ 
  applicationStatus, 
  submittedAt, 
  reviewStartedAt,
  decisionAt,
  className 
}: ApplicationTimelineProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  
  const steps = getTimelineSteps(applicationStatus, submittedAt, reviewStartedAt, decisionAt);

  return (
    <div className={cn('w-full', className)} dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center flex-1 last:flex-none">
            {/* Step Circle */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.3 }}
              className="flex flex-col items-center"
            >
              <div
                className={cn(
                  'w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300',
                  step.status === 'completed' && 'bg-tertiary border-tertiary text-tertiary-foreground',
                  step.status === 'current' && 'bg-primary border-primary text-primary-foreground animate-pulse',
                  step.status === 'pending' && 'bg-muted border-muted-foreground/30 text-muted-foreground'
                )}
              >
                {step.status === 'completed' ? (
                  <Check className="w-5 h-5" />
                ) : step.status === 'current' ? (
                  <Clock className="w-5 h-5" />
                ) : (
                  <Circle className="w-5 h-5" />
                )}
              </div>
              
              <span
                className={cn(
                  'mt-2 text-xs font-medium text-center max-w-[80px]',
                  step.status === 'completed' && 'text-tertiary',
                  step.status === 'current' && 'text-primary',
                  step.status === 'pending' && 'text-muted-foreground'
                )}
              >
                {isRTL ? step.labelAr : step.labelEn}
              </span>
              
              {step.completedDate && step.status === 'completed' && (
                <span className="text-[10px] text-muted-foreground mt-0.5">
                  {step.completedDate.toLocaleDateString(isRTL ? 'ar-SA' : 'en-US', {
                    month: 'short',
                    day: 'numeric',
                  })}
                </span>
              )}
            </motion.div>

            {/* Connector Line */}
            {index < steps.length - 1 && (
              <div
                className={cn(
                  'flex-1 h-0.5 mx-2 transition-all duration-300',
                  step.status === 'completed' ? 'bg-tertiary' : 'bg-muted-foreground/30'
                )}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
