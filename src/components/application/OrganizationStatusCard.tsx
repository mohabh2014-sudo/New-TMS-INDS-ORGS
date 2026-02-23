import { motion } from 'framer-motion';
import { 
  Clock, 
  AlertTriangle, 
  UserCheck, 
  CheckCircle, 
  XCircle, 
  MinusCircle, 
  AlertOctagon,
  Loader2,
  Building2
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { ApplicationStatus } from '@/contexts/ApplicationContext';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';

interface OrganizationStatusCardProps {
  status: ApplicationStatus;
  organizationName?: string;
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
    descriptionEn: "Your organization's application is saved as a draft. Complete and submit when ready.",
    descriptionAr: 'تم حفظ طلب منشأتك كمسودة. أكمله وأرسله عندما تكون جاهزًا.',
    colorClass: 'text-muted-foreground',
    bgClass: 'border-muted-foreground/20',
  },
  submitted: {
    icon: Clock,
    titleEn: 'Application Submitted',
    titleAr: 'تم إرسال الطلب',
    descriptionEn: "Your organization's application has been received and will be reviewed shortly.",
    descriptionAr: 'تم استلام طلب منشأتك وسيتم مراجعته قريبًا.',
    colorClass: 'text-primary',
    bgClass: 'border-primary/20',
  },
  under_review: {
    icon: Loader2,
    titleEn: 'Organization Application Under Review',
    titleAr: 'طلب المنشأة قيد المراجعة',
    descriptionEn: "Our team is carefully reviewing your organization's accreditation application. This typically takes 5-7 business days.",
    descriptionAr: 'فريقنا يراجع طلب اعتماد منشأتك بعناية. عادة ما يستغرق ذلك 5-7 أيام عمل.',
    colorClass: 'text-primary',
    bgClass: 'border-primary/20',
    showProgress: true,
  },
  changes_required: {
    icon: AlertTriangle,
    titleEn: 'Changes Required',
    titleAr: 'التعديلات مطلوبة',
    descriptionEn: "Please review the requested changes for your organization's application and resubmit.",
    descriptionAr: 'يرجى مراجعة التعديلات المطلوبة لطلب منشأتك وإعادة إرسالها.',
    colorClass: 'text-warning',
    bgClass: 'border-warning/20',
  },
  professional_evaluation: {
    icon: UserCheck,
    titleEn: 'Professional Evaluation',
    titleAr: 'التقييم المهني',
    descriptionEn: "Your organization's application is being evaluated by professional assessors.",
    descriptionAr: 'يتم تقييم طلب منشأتك من قبل مقيمين محترفين.',
    colorClass: 'text-purple-600',
    bgClass: 'border-purple-300 dark:border-purple-700',
  },
  approved: {
    icon: CheckCircle,
    titleEn: 'Organization Accredited!',
    titleAr: 'تم اعتماد المنشأة!',
    descriptionEn: "Congratulations! Your organization has been officially accredited. Proceed to pay the certificate fee.",
    descriptionAr: 'تهانينا! تم اعتماد منشأتك رسميًا. تابع لدفع رسوم الشهادة.',
    colorClass: 'text-tertiary',
    bgClass: 'border-tertiary/20',
  },
  rejected: {
    icon: XCircle,
    titleEn: 'Accreditation Not Approved',
    titleAr: 'لم تتم الموافقة على الاعتماد',
    descriptionEn: "Unfortunately, your organization's accreditation application did not meet the requirements at this time.",
    descriptionAr: 'للأسف، طلب اعتماد منشأتك لم يستوفِ المتطلبات في الوقت الحالي.',
    colorClass: 'text-destructive',
    bgClass: 'border-destructive/20',
  },
  withdrawn: {
    icon: MinusCircle,
    titleEn: 'Application Withdrawn',
    titleAr: 'تم سحب الطلب',
    descriptionEn: 'Your organization has withdrawn this application. You may start a new application when ready.',
    descriptionAr: 'قامت منشأتك بسحب هذا الطلب. يمكنك بدء طلب جديد عندما تكون جاهزًا.',
    colorClass: 'text-muted-foreground',
    bgClass: 'border-muted-foreground/20',
  },
  expired: {
    icon: AlertOctagon,
    titleEn: 'Application Expired',
    titleAr: 'انتهت صلاحية الطلب',
    descriptionEn: "Your organization's application has expired due to inactivity. Please start a new application.",
    descriptionAr: 'انتهت صلاحية طلب منشأتك بسبب عدم النشاط. يرجى بدء طلب جديد.',
    colorClass: 'text-destructive',
    bgClass: 'border-destructive/20',
  },
  course_required: {
    icon: Clock,
    titleEn: 'Additional Requirements',
    titleAr: 'متطلبات إضافية',
    descriptionEn: 'Your organization needs to complete additional requirements.',
    descriptionAr: 'تحتاج منشأتك إلى استكمال متطلبات إضافية.',
    colorClass: 'text-primary',
    bgClass: 'border-primary/20',
  },
  exam_ready: {
    icon: Clock,
    titleEn: 'Ready for Assessment',
    titleAr: 'جاهز للتقييم',
    descriptionEn: 'Your organization is ready for the final assessment.',
    descriptionAr: 'منشأتك جاهزة للتقييم النهائي.',
    colorClass: 'text-primary',
    bgClass: 'border-primary/20',
  },
  exam_passed: {
    icon: CheckCircle,
    titleEn: 'Assessment Passed!',
    titleAr: 'تم اجتياز التقييم!',
    descriptionEn: 'Congratulations! Your organization passed the assessment.',
    descriptionAr: 'تهانينا! اجتازت منشأتك التقييم.',
    colorClass: 'text-tertiary',
    bgClass: 'border-tertiary/20',
  },
  exam_failed: {
    icon: XCircle,
    titleEn: 'Assessment Not Passed',
    titleAr: 'لم يتم اجتياز التقييم',
    descriptionEn: 'Your organization can request a reassessment after addressing the findings.',
    descriptionAr: 'يمكن لمنشأتك طلب إعادة التقييم بعد معالجة الملاحظات.',
    colorClass: 'text-destructive',
    bgClass: 'border-destructive/20',
  },
  certificate_payment: {
    icon: Clock,
    titleEn: 'Certificate Payment Required',
    titleAr: 'مطلوب دفع رسوم الشهادة',
    descriptionEn: "Complete payment to receive your organization's accreditation certificate.",
    descriptionAr: 'أكمل الدفع للحصول على شهادة اعتماد منشأتك.',
    colorClass: 'text-primary',
    bgClass: 'border-primary/20',
  },
  certified: {
    icon: Building2,
    titleEn: 'Organization Accredited!',
    titleAr: 'المنشأة معتمدة!',
    descriptionEn: 'Your organization is now officially accredited. Download your accreditation certificate.',
    descriptionAr: 'منشأتك الآن معتمدة رسميًا. قم بتنزيل شهادة الاعتماد.',
    colorClass: 'text-tertiary',
    bgClass: 'border-tertiary/20',
  },
};

export function OrganizationStatusCard({ status, organizationName, estimatedDays, className }: OrganizationStatusCardProps) {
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
          
          {organizationName && (
            <p className="font-medium text-foreground mb-1">
              {organizationName}
            </p>
          )}
          
          <p className="text-muted-foreground leading-relaxed">
            {isRTL ? content.descriptionAr : content.descriptionEn}
          </p>
          
          {content.showProgress && (
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">
                  {isRTL ? 'التقدم المقدر' : 'Estimated Progress'}
                </span>
                <span className="font-medium">40%</span>
              </div>
              <Progress value={40} className="h-2" />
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
