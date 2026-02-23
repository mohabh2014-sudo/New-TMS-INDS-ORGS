import { motion } from 'framer-motion';
import { RefreshCw, Clock, FileText, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';

interface RenewalPolicyCardProps {
  feeAmount: number;
  validityYears: number;
}

export function RenewalPolicyCard({ feeAmount, validityYears }: RenewalPolicyCardProps) {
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
      en: '5-7 working days',
      ar: '5-7 أيام عمل'
    },
    validity: {
      en: `${validityYears} years`,
      ar: `${validityYears} سنوات`
    }
  };

  const requirements = [
    {
      icon: FileText,
      en: 'Submit renewal application before expiry date',
      ar: 'تقديم طلب التجديد قبل تاريخ الانتهاء'
    },
    {
      icon: CheckCircle2,
      en: 'Maintain valid professional status',
      ar: 'الحفاظ على الحالة المهنية السارية'
    },
    {
      icon: Clock,
      en: 'Complete any required continuing education',
      ar: 'إكمال أي تعليم مستمر مطلوب'
    }
  ];

  const policies = [
    {
      icon: AlertCircle,
      en: 'Accreditation may be suspended if renewal is not completed within 30 days of expiry',
      ar: 'قد يتم تعليق الاعتماد إذا لم يتم التجديد خلال 30 يومًا من الانتهاء'
    },
    {
      icon: RefreshCw,
      en: 'Appeals can be submitted within 15 days of suspension notice',
      ar: 'يمكن تقديم الاستئناف خلال 15 يومًا من إشعار التعليق'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.3 }}
    >
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <RefreshCw className="w-5 h-5 text-primary" />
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
              <p className="font-semibold text-primary">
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
