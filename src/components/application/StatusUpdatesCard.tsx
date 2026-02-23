import { motion } from 'framer-motion';
import { Bell, CheckCircle, Clock, AlertTriangle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { StatusChange, ApplicationStatus } from '@/contexts/ApplicationContext';
import { cn } from '@/lib/utils';

interface StatusUpdatesCardProps {
  statusHistory?: StatusChange[];
  submittedAt?: Date;
  currentStatus: ApplicationStatus;
  className?: string;
}

function getStatusIcon(status: ApplicationStatus) {
  switch (status) {
    case 'submitted':
    case 'under_review':
      return Clock;
    case 'approved':
    case 'exam_passed':
    case 'certified':
      return CheckCircle;
    case 'changes_required':
    case 'rejected':
      return AlertTriangle;
    default:
      return Bell;
  }
}

function getStatusColor(status: ApplicationStatus) {
  switch (status) {
    case 'approved':
    case 'exam_passed':
    case 'certified':
      return 'text-tertiary';
    case 'changes_required':
      return 'text-warning';
    case 'rejected':
      return 'text-destructive';
    default:
      return 'text-primary';
  }
}

export function StatusUpdatesCard({ 
  statusHistory, 
  submittedAt, 
  currentStatus,
  className 
}: StatusUpdatesCardProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  // Build a list of updates from status history or create default ones
  const updates = statusHistory && statusHistory.length > 0 
    ? statusHistory.map(change => ({
        date: change.changedAt,
        message: change.message || `Status changed to ${change.toStatus.replace(/_/g, ' ')}`,
        messageAr: change.message || `تم تغيير الحالة إلى ${change.toStatus}`,
        status: change.toStatus,
      }))
    : submittedAt 
      ? [
          {
            date: submittedAt,
            message: 'Application submitted',
            messageAr: 'تم إرسال الطلب',
            status: 'submitted' as ApplicationStatus,
          },
          {
            date: new Date(submittedAt.getTime() + 5 * 60 * 1000),
            message: 'Payment confirmed',
            messageAr: 'تم تأكيد الدفع',
            status: 'submitted' as ApplicationStatus,
          },
          {
            date: new Date(submittedAt.getTime() + 10 * 60 * 1000),
            message: 'Review started',
            messageAr: 'بدأت المراجعة',
            status: 'under_review' as ApplicationStatus,
          },
        ]
      : [];

  if (updates.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn('glass-card p-6', className)}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="flex items-center gap-2 mb-4">
        <Bell className="w-5 h-5 text-primary" />
        <h3 className="font-semibold">
          {isRTL ? 'تحديثات الحالة' : 'Status Updates'}
        </h3>
      </div>

      <div className="space-y-3">
        {updates.slice().reverse().map((update, index) => {
          const Icon = getStatusIcon(update.status);
          const colorClass = getStatusColor(update.status);

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: isRTL ? 10 : -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-start gap-3 text-sm"
            >
              <div className={cn('w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0', colorClass.replace('text-', 'bg-') + '/10')}>
                <Icon className={cn('w-3.5 h-3.5', colorClass)} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-foreground">
                  {isRTL ? update.messageAr : update.message}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {update.date.toLocaleDateString(isRTL ? 'ar-SA' : 'en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                  {' • '}
                  {update.date.toLocaleTimeString(isRTL ? 'ar-SA' : 'en-US', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
