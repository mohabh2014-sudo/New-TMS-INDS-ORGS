import { motion } from 'framer-motion';
import { 
  Clock, 
  AlertTriangle, 
  UserCheck, 
  CheckCircle, 
  XCircle, 
  MinusCircle, 
  AlertOctagon,
  Loader2
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { ApplicationStatus } from '@/contexts/ApplicationContext';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';

interface StatusCardProps {
  status: ApplicationStatus;
  estimatedDays?: number;
  className?: string;
}

const statusContent: Record<ApplicationStatus, {
  icon: React.ComponentType<{ className?: string }>;
  titleEn: string;
  titleAr: string;
  descriptionEn: string;
  descriptionAr: string;
  colorClass: string;
  bgClass: string;
  showProgress?: boolean;
}> = {
  draft: {
    icon: Clock,
    titleEn: 'Draft Application',
    titleAr: 'طلب مسودة',
    descriptionEn: 'Your application is saved as a draft. Complete and submit when ready.',
    descriptionAr: 'تم حفظ طلبك كمسودة. أكمله وأرسله عندما تكون جاهزًا.',
    colorClass: 'text-muted-foreground',
    bgClass: 'border-muted-foreground/20',
  },
  submitted: {
    icon: Clock,
    titleEn: 'Application Submitted',
    titleAr: 'تم إرسال الطلب',
    descriptionEn: 'Your application has been received and will be reviewed shortly.',
    descriptionAr: 'تم استلام طلبك وسيتم مراجعته قريبًا.',
    colorClass: 'text-primary',
    bgClass: 'border-primary/20',
  },
  under_review: {
    icon: Loader2,
    titleEn: 'Application Under Review',
    titleAr: 'الطلب قيد المراجعة',
    descriptionEn: 'Our team is carefully reviewing your application. This typically takes 3-5 business days.',
    descriptionAr: 'فريقنا يراجع طلبك بعناية. عادة ما يستغرق ذلك 3-5 أيام عمل.',
    colorClass: 'text-primary',
    bgClass: 'border-primary/20',
    showProgress: true,
  },
  changes_required: {
    icon: AlertTriangle,
    titleEn: 'Changes Required',
    titleAr: 'التعديلات مطلوبة',
    descriptionEn: 'Please review the requested changes below and resubmit your application.',
    descriptionAr: 'يرجى مراجعة التعديلات المطلوبة أدناه وإعادة إرسال طلبك.',
    colorClass: 'text-warning',
    bgClass: 'border-warning/20',
  },
  professional_evaluation: {
    icon: UserCheck,
    titleEn: 'Professional Evaluation',
    titleAr: 'التقييم المهني',
    descriptionEn: 'Your application is being evaluated by a professional assessor.',
    descriptionAr: 'يتم تقييم طلبك من قبل مقيم محترف.',
    colorClass: 'text-purple-600',
    bgClass: 'border-purple-300 dark:border-purple-700',
  },
  approved: {
    icon: CheckCircle,
    titleEn: 'Application Approved!',
    titleAr: 'تمت الموافقة على الطلب!',
    descriptionEn: 'Congratulations! Your application has been approved. You can now proceed to the next steps.',
    descriptionAr: 'تهانينا! تمت الموافقة على طلبك. يمكنك الآن المتابعة إلى الخطوات التالية.',
    colorClass: 'text-tertiary',
    bgClass: 'border-tertiary/20',
  },
  rejected: {
    icon: XCircle,
    titleEn: 'Application Not Approved',
    titleAr: 'لم تتم الموافقة على الطلب',
    descriptionEn: 'Unfortunately, your application did not meet the requirements at this time.',
    descriptionAr: 'للأسف، طلبك لم يستوفِ المتطلبات في الوقت الحالي.',
    colorClass: 'text-destructive',
    bgClass: 'border-destructive/20',
  },
  withdrawn: {
    icon: MinusCircle,
    titleEn: 'Application Withdrawn',
    titleAr: 'تم سحب الطلب',
    descriptionEn: 'You have withdrawn this application. You may start a new application when ready.',
    descriptionAr: 'لقد قمت بسحب هذا الطلب. يمكنك بدء طلب جديد عندما تكون جاهزًا.',
    colorClass: 'text-muted-foreground',
    bgClass: 'border-muted-foreground/20',
  },
  expired: {
    icon: AlertOctagon,
    titleEn: 'Application Expired',
    titleAr: 'انتهت صلاحية الطلب',
    descriptionEn: 'This application has expired due to inactivity. Please start a new application.',
    descriptionAr: 'انتهت صلاحية هذا الطلب بسبب عدم النشاط. يرجى بدء طلب جديد.',
    colorClass: 'text-destructive',
    bgClass: 'border-destructive/20',
  },
  course_required: {
    icon: Clock,
    titleEn: 'Course Required',
    titleAr: 'الدورة مطلوبة',
    descriptionEn: 'Complete the required course to proceed.',
    descriptionAr: 'أكمل الدورة المطلوبة للمتابعة.',
    colorClass: 'text-primary',
    bgClass: 'border-primary/20',
  },
  exam_ready: {
    icon: Clock,
    titleEn: 'Ready for Exam',
    titleAr: 'جاهز للاختبار',
    descriptionEn: 'You can now book and take your certification exam.',
    descriptionAr: 'يمكنك الآن حجز وإجراء اختبار الشهادة.',
    colorClass: 'text-primary',
    bgClass: 'border-primary/20',
  },
  exam_passed: {
    icon: CheckCircle,
    titleEn: 'Exam Passed!',
    titleAr: 'اجتزت الاختبار!',
    descriptionEn: 'Congratulations! You passed the exam.',
    descriptionAr: 'تهانينا! لقد اجتزت الاختبار.',
    colorClass: 'text-tertiary',
    bgClass: 'border-tertiary/20',
  },
  exam_failed: {
    icon: XCircle,
    titleEn: 'Exam Not Passed',
    titleAr: 'لم يتم اجتياز الاختبار',
    descriptionEn: 'You can retake the exam after a waiting period.',
    descriptionAr: 'يمكنك إعادة الاختبار بعد فترة انتظار.',
    colorClass: 'text-destructive',
    bgClass: 'border-destructive/20',
  },
  certificate_payment: {
    icon: Clock,
    titleEn: 'Certificate Payment Required',
    titleAr: 'مطلوب دفع الشهادة',
    descriptionEn: 'Complete payment to receive your certificate.',
    descriptionAr: 'أكمل الدفع للحصول على شهادتك.',
    colorClass: 'text-primary',
    bgClass: 'border-primary/20',
  },
  certified: {
    icon: CheckCircle,
    titleEn: 'Certified!',
    titleAr: 'معتمد!',
    descriptionEn: 'You are now certified. Download your certificate.',
    descriptionAr: 'أنت الآن معتمد. قم بتنزيل شهادتك.',
    colorClass: 'text-tertiary',
    bgClass: 'border-tertiary/20',
  },
};

export function StatusCard({ status, estimatedDays, className }: StatusCardProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  
  const content = statusContent[status];
  const Icon = content.icon;
  const isSpinning = status === 'under_review';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className={cn(
        'glass-card border-2 p-6',
        content.bgClass,
        className
      )}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="flex items-start gap-4">
        <div className={cn(
          'w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0',
          content.colorClass.replace('text-', 'bg-') + '/10'
        )}>
          <Icon className={cn('w-7 h-7', content.colorClass, isSpinning && 'animate-spin')} />
        </div>
        
        <div className="flex-1 min-w-0">
          <h2 className={cn('text-xl font-bold mb-2', content.colorClass)}>
            {isRTL ? content.titleAr : content.titleEn}
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            {isRTL ? content.descriptionAr : content.descriptionEn}
          </p>
          
          {content.showProgress && (
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">
                  {isRTL ? 'التقدم المقدر' : 'Estimated Progress'}
                </span>
                <span className="font-medium">50%</span>
              </div>
              <Progress value={50} className="h-2" />
              {estimatedDays && (
                <p className="text-xs text-muted-foreground">
                  {isRTL 
                    ? `الوقت المتوقع المتبقي: ${estimatedDays} أيام عمل` 
                    : `Estimated time remaining: ${estimatedDays} business days`}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
