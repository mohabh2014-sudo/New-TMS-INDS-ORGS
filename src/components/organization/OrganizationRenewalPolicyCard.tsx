import { motion } from 'framer-motion';
import { RefreshCw, Clock, FileText, AlertCircle, CheckCircle2, Building2, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';

interface OrganizationRenewalPolicyCardProps {
  feeAmount: number;
  validityYears: number;
  category: string;
}

export function OrganizationRenewalPolicyCard({ feeAmount, validityYears, category }: OrganizationRenewalPolicyCardProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  
  // Renewal fee is 70% of original fee
  const renewalFee = Math.round(feeAmount * 0.7);
  
  const renewalInfo = {
    fee: {
      en: `${renewalFee} SAR`,
      ar: `${renewalFee} ريال`
    },
    timeline: {
      en: '10-15 working days',
      ar: '10-15 يوم عمل'
    },
    validity: {
      en: `${validityYears} years`,
      ar: `${validityYears} سنوات`
    }
  };

  // Category-specific requirements
  const getCategoryRequirements = () => {
    const baseRequirements = [
      {
        icon: FileText,
        en: 'Submit renewal application 60 days before expiry',
        ar: 'تقديم طلب التجديد قبل 60 يومًا من الانتهاء'
      },
      {
        icon: CheckCircle2,
        en: 'Maintain valid commercial registration',
        ar: 'الحفاظ على سجل تجاري ساري'
      }
    ];

    const categorySpecific: Record<string, { icon: typeof FileText; en: string; ar: string }[]> = {
      healthcare: [
        {
          icon: Users,
          en: 'Maintain minimum qualified safety staff',
          ar: 'الحفاظ على الحد الأدنى من موظفي السلامة المؤهلين'
        },
        {
          icon: Building2,
          en: 'Pass annual compliance audit',
          ar: 'اجتياز التدقيق السنوي للامتثال'
        }
      ],
      consulting: [
        {
          icon: Users,
          en: 'Maintain minimum of 2 accredited consultants',
          ar: 'الحفاظ على حد أدنى من استشاريين معتمدين'
        },
        {
          icon: Clock,
          en: 'Demonstrate active OSH consulting engagement',
          ar: 'إثبات المشاركة الفعالة في استشارات السلامة'
        }
      ],
      training: [
        {
          icon: FileText,
          en: 'Update curriculum to latest NCOSH standards',
          ar: 'تحديث المنهج لأحدث معايير المجلس الوطني'
        },
        {
          icon: Users,
          en: 'Maintain qualified instructors on staff',
          ar: 'الحفاظ على مدربين مؤهلين'
        }
      ],
      elearning: [
        {
          icon: Building2,
          en: 'Maintain platform security compliance',
          ar: 'الحفاظ على امتثال أمان المنصة'
        },
        {
          icon: FileText,
          en: 'Update digital content regularly',
          ar: 'تحديث المحتوى الرقمي بانتظام'
        }
      ]
    };

    return [...baseRequirements, ...(categorySpecific[category] || [])];
  };

  const requirements = getCategoryRequirements();

  const policies = [
    {
      icon: AlertCircle,
      en: 'Accreditation suspended if renewal not completed within 30 days of expiry',
      ar: 'يتم تعليق الاعتماد إذا لم يتم التجديد خلال 30 يومًا من الانتهاء'
    },
    {
      icon: RefreshCw,
      en: 'Re-audit may be required for expired accreditations',
      ar: 'قد يكون إعادة التدقيق مطلوبة للاعتمادات المنتهية'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.35 }}
    >
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <RefreshCw className="w-5 h-5 text-secondary" />
            {isRTL ? 'سياسة التجديد' : 'Renewal Policy'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Renewal Overview */}
          <div className="grid grid-cols-3 gap-4">
            <div className="p-3 rounded-lg bg-muted/30 text-center">
              <p className="text-sm text-muted-foreground mb-1">
                {isRTL ? 'رسوم التجديد' : 'Renewal Fee'}
              </p>
              <p className="font-semibold text-secondary">
                {isRTL ? renewalInfo.fee.ar : renewalInfo.fee.en}
              </p>
            </div>
            <div className="p-3 rounded-lg bg-muted/30 text-center">
              <p className="text-sm text-muted-foreground mb-1">
                {isRTL ? 'المدة' : 'Timeline'}
              </p>
              <p className="font-semibold">
                {isRTL ? renewalInfo.timeline.ar : renewalInfo.timeline.en}
              </p>
            </div>
            <div className="p-3 rounded-lg bg-muted/30 text-center">
              <p className="text-sm text-muted-foreground mb-1">
                {isRTL ? 'الصلاحية' : 'Validity'}
              </p>
              <p className="font-semibold">
                {isRTL ? renewalInfo.validity.ar : renewalInfo.validity.en}
              </p>
            </div>
          </div>

          {/* Requirements */}
          <div>
            <h4 className="font-medium mb-3">
              {isRTL ? 'متطلبات التجديد' : 'Renewal Requirements'}
            </h4>
            <div className="space-y-2">
              {requirements.map((req, index) => (
                <div 
                  key={index}
                  className={cn(
                    "flex items-start gap-3 p-2 rounded-lg bg-muted/20",
                    isRTL && "flex-row-reverse text-right"
                  )}
                >
                  <req.icon className="w-4 h-4 text-tertiary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">
                    {isRTL ? req.ar : req.en}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Policies */}
          <div>
            <h4 className="font-medium mb-3">
              {isRTL ? 'سياسات مهمة' : 'Important Policies'}
            </h4>
            <div className="space-y-2">
              {policies.map((policy, index) => (
                <div 
                  key={index}
                  className={cn(
                    "flex items-start gap-3 p-2 rounded-lg bg-secondary/10",
                    isRTL && "flex-row-reverse text-right"
                  )}
                >
                  <policy.icon className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">
                    {isRTL ? policy.ar : policy.en}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
