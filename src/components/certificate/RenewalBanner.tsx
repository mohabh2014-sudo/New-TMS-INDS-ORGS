import { motion } from 'framer-motion';
import { Clock, AlertTriangle, RefreshCw } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { differenceInDays } from 'date-fns';

interface RenewalBannerProps {
  expiryDate: Date;
  onRenew: () => void;
}

export function RenewalBanner({ expiryDate, onRenew }: RenewalBannerProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  const daysUntilExpiry = differenceInDays(expiryDate, new Date());
  const isExpiringSoon = daysUntilExpiry <= 90;
  const isExpired = daysUntilExpiry < 0;

  if (!isExpiringSoon && !isExpired) {
    // Normal status - certificate is valid with plenty of time
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between p-4 rounded-lg bg-green-500/10 border border-green-500/20"
      >
        <div className="flex items-center gap-3">
          <Clock className="h-5 w-5 text-green-500" />
          <div>
            <p className="font-medium text-green-600 dark:text-green-400">
              {isRTL ? 'الشهادة صالحة' : 'Certificate Valid'}
            </p>
            <p className="text-sm text-muted-foreground">
              {isRTL 
                ? `تنتهي الصلاحية خلال ${daysUntilExpiry} يوم` 
                : `Expires in ${daysUntilExpiry} days`
              }
            </p>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`p-4 rounded-lg border ${
        isExpired 
          ? 'bg-destructive/10 border-destructive/30' 
          : 'bg-yellow-500/10 border-yellow-500/30'
      }`}
    >
      <div className="flex items-start gap-3">
        <div className={`p-2 rounded-lg ${isExpired ? 'bg-destructive/20' : 'bg-yellow-500/20'}`}>
          <AlertTriangle className={`h-5 w-5 ${isExpired ? 'text-destructive' : 'text-yellow-600 dark:text-yellow-400'}`} />
        </div>
        <div className="flex-1">
          <h3 className={`font-medium mb-1 ${isExpired ? 'text-destructive' : 'text-yellow-600 dark:text-yellow-400'}`}>
            {isExpired 
              ? (isRTL ? 'انتهت صلاحية الشهادة' : 'Certificate Expired') 
              : (isRTL ? 'الشهادة على وشك الانتهاء' : 'Certificate Expiring Soon')
            }
          </h3>
          <p className="text-sm text-muted-foreground mb-4">
            {isExpired 
              ? (isRTL 
                  ? 'انتهت صلاحية شهادتك. يرجى التجديد للحفاظ على اعتمادك.' 
                  : 'Your certificate has expired. Please renew to maintain your accreditation.'
                )
              : (isRTL 
                  ? `تنتهي صلاحية شهادتك خلال ${daysUntilExpiry} يوم. قم بالتجديد الآن لتجنب الانقطاع.` 
                  : `Your certificate expires in ${daysUntilExpiry} days. Renew now to avoid interruption.`
                )
            }
          </p>
          <Button onClick={onRenew} variant={isExpired ? 'destructive' : 'default'}>
            <RefreshCw className="h-4 w-4 mr-2" />
            {isRTL ? 'تجديد الشهادة' : 'Renew Certificate'}
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
