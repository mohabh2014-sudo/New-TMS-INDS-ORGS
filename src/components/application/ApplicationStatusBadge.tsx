import { motion } from 'framer-motion';
import { 
  Clock, 
  AlertTriangle, 
  UserCheck, 
  CheckCircle, 
  XCircle, 
  MinusCircle, 
  AlertOctagon,
  FileText,
  Loader2
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { ApplicationStatus } from '@/contexts/ApplicationContext';
import { cn } from '@/lib/utils';

interface ApplicationStatusBadgeProps {
  status: ApplicationStatus;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  animate?: boolean;
}

const statusConfig: Record<ApplicationStatus, {
  icon: React.ComponentType<{ className?: string }>;
  colorClass: string;
  bgClass: string;
  labelEn: string;
  labelAr: string;
}> = {
  draft: {
    icon: FileText,
    colorClass: 'text-muted-foreground',
    bgClass: 'bg-muted/50',
    labelEn: 'Draft',
    labelAr: 'مسودة',
  },
  submitted: {
    icon: Clock,
    colorClass: 'text-primary',
    bgClass: 'bg-primary/10',
    labelEn: 'Submitted',
    labelAr: 'تم الإرسال',
  },
  under_review: {
    icon: Loader2,
    colorClass: 'text-primary',
    bgClass: 'bg-primary/10',
    labelEn: 'Under Review',
    labelAr: 'قيد المراجعة',
  },
  changes_required: {
    icon: AlertTriangle,
    colorClass: 'text-warning',
    bgClass: 'bg-warning/10',
    labelEn: 'Changes Required',
    labelAr: 'التعديلات مطلوبة',
  },
  professional_evaluation: {
    icon: UserCheck,
    colorClass: 'text-purple-600',
    bgClass: 'bg-purple-100 dark:bg-purple-900/30',
    labelEn: 'Professional Evaluation',
    labelAr: 'التقييم المهني',
  },
  approved: {
    icon: CheckCircle,
    colorClass: 'text-tertiary',
    bgClass: 'bg-tertiary/10',
    labelEn: 'Approved',
    labelAr: 'تمت الموافقة',
  },
  rejected: {
    icon: XCircle,
    colorClass: 'text-destructive',
    bgClass: 'bg-destructive/10',
    labelEn: 'Rejected',
    labelAr: 'مرفوض',
  },
  withdrawn: {
    icon: MinusCircle,
    colorClass: 'text-muted-foreground',
    bgClass: 'bg-muted/50',
    labelEn: 'Withdrawn',
    labelAr: 'تم السحب',
  },
  expired: {
    icon: AlertOctagon,
    colorClass: 'text-destructive',
    bgClass: 'bg-destructive/10',
    labelEn: 'Expired',
    labelAr: 'منتهي الصلاحية',
  },
  course_required: {
    icon: FileText,
    colorClass: 'text-primary',
    bgClass: 'bg-primary/10',
    labelEn: 'Course Required',
    labelAr: 'الدورة مطلوبة',
  },
  exam_ready: {
    icon: FileText,
    colorClass: 'text-primary',
    bgClass: 'bg-primary/10',
    labelEn: 'Exam Ready',
    labelAr: 'جاهز للاختبار',
  },
  exam_passed: {
    icon: CheckCircle,
    colorClass: 'text-tertiary',
    bgClass: 'bg-tertiary/10',
    labelEn: 'Exam Passed',
    labelAr: 'اجتاز الاختبار',
  },
  exam_failed: {
    icon: XCircle,
    colorClass: 'text-destructive',
    bgClass: 'bg-destructive/10',
    labelEn: 'Exam Failed',
    labelAr: 'لم يجتز الاختبار',
  },
  certificate_payment: {
    icon: FileText,
    colorClass: 'text-primary',
    bgClass: 'bg-primary/10',
    labelEn: 'Certificate Payment',
    labelAr: 'دفع الشهادة',
  },
  certified: {
    icon: CheckCircle,
    colorClass: 'text-tertiary',
    bgClass: 'bg-tertiary/10',
    labelEn: 'Certified',
    labelAr: 'معتمد',
  },
};

const sizeConfig = {
  sm: {
    iconSize: 'w-3.5 h-3.5',
    padding: 'px-2 py-1',
    text: 'text-xs',
    gap: 'gap-1',
  },
  md: {
    iconSize: 'w-4 h-4',
    padding: 'px-3 py-1.5',
    text: 'text-sm',
    gap: 'gap-1.5',
  },
  lg: {
    iconSize: 'w-5 h-5',
    padding: 'px-4 py-2',
    text: 'text-base',
    gap: 'gap-2',
  },
};

export function ApplicationStatusBadge({ 
  status, 
  size = 'md', 
  showLabel = true,
  animate = true 
}: ApplicationStatusBadgeProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  
  const config = statusConfig[status];
  const sizeStyles = sizeConfig[size];
  const Icon = config.icon;
  
  const isSpinning = status === 'under_review' && animate;
  
  return (
    <motion.div
      initial={animate ? { opacity: 0, scale: 0.9 } : false}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className={cn(
        'inline-flex items-center rounded-full font-medium',
        config.bgClass,
        config.colorClass,
        sizeStyles.padding,
        sizeStyles.text,
        sizeStyles.gap
      )}
    >
      <Icon className={cn(sizeStyles.iconSize, isSpinning && 'animate-spin')} />
      {showLabel && (
        <span>{isRTL ? config.labelAr : config.labelEn}</span>
      )}
    </motion.div>
  );
}
