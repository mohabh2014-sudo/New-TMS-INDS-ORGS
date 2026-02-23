import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { CheckCircle2, XCircle, AlertTriangle, ArrowRight, RotateCcw, Home, Clock, Bell } from 'lucide-react';
import { motion } from 'framer-motion';

type PaymentStatus = 'success' | 'failed' | 'timeout';

interface PaymentStatusCardProps {
  status: PaymentStatus;
  transactionId?: string;
  onRetry: () => void;
  onProceed: () => void;
  onGoHome: () => void;
}

export function PaymentStatusCard({ 
  status, 
  transactionId, 
  onRetry, 
  onProceed,
  onGoHome 
}: PaymentStatusCardProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  const statusConfig = {
    success: {
      icon: CheckCircle2,
      iconColor: 'text-tertiary',
      bgColor: 'bg-tertiary/10',
      borderColor: 'border-tertiary/30',
      title: isRTL ? 'تم الدفع بنجاح!' : 'Payment Successful!',
      message: isRTL 
        ? 'تم استلام دفعتك وتقديم طلبك للمراجعة.' 
        : 'Your payment has been received and your application is now under review.',
    },
    failed: {
      icon: XCircle,
      iconColor: 'text-destructive',
      bgColor: 'bg-destructive/10',
      borderColor: 'border-destructive/30',
      title: isRTL ? 'فشل الدفع' : 'Payment Failed',
      message: isRTL 
        ? 'لم نتمكن من معالجة دفعتك. يرجى المحاولة مرة أخرى أو استخدام طريقة دفع مختلفة.'
        : 'We could not process your payment. Please try again or use a different payment method.',
    },
    timeout: {
      icon: AlertTriangle,
      iconColor: 'text-warning',
      bgColor: 'bg-warning/10',
      borderColor: 'border-warning/30',
      title: isRTL ? 'انتهت مهلة الاتصال' : 'Connection Timeout',
      message: isRTL 
        ? 'استغرقت العملية وقتاً أطول من المتوقع. يرجى التحقق من حسابك والمحاولة مرة أخرى إذا لزم الأمر.'
        : 'The operation took longer than expected. Please check your account and try again if needed.',
    },
  };

  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className={`glass-card p-8 text-center ${config.borderColor}`}
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
        className={`w-20 h-20 mx-auto mb-6 rounded-full ${config.bgColor} flex items-center justify-center`}
      >
        <Icon className={`w-10 h-10 ${config.iconColor}`} />
      </motion.div>

      <h2 className="text-2xl font-bold mb-3">{config.title}</h2>
      <p className="text-muted-foreground mb-6 max-w-md mx-auto">{config.message}</p>

      {status === 'success' && transactionId && (
        <div className="mb-6 p-4 bg-muted/30 rounded-lg inline-block">
          <p className="text-sm text-muted-foreground mb-1">
            {isRTL ? 'رقم المعاملة' : 'Transaction ID'}
          </p>
          <p className="font-mono font-semibold text-primary">{transactionId}</p>
        </div>
      )}

      {/* What's Next Section - Only for success */}
      {status === 'success' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-6 p-4 bg-primary/5 border border-primary/20 rounded-lg text-start"
        >
          <h3 className="font-semibold text-sm mb-3 flex items-center gap-2">
            <Bell className="w-4 h-4 text-primary" />
            {isRTL ? 'ما التالي؟' : "What's Next?"}
          </h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <Clock className="w-4 h-4 mt-0.5 text-primary shrink-0" />
              <span>
                {isRTL 
                  ? 'سيتم مراجعة مستنداتك خلال 3-5 أيام عمل.'
                  : 'Your documents will be reviewed within 3-5 business days.'
                }
              </span>
            </li>
            <li className="flex items-start gap-2">
              <Bell className="w-4 h-4 mt-0.5 text-primary shrink-0" />
              <span>
                {isRTL 
                  ? 'ستتلقى إشعاراً بمجرد اكتمال المراجعة.'
                  : "You'll receive a notification once the review is complete."
                }
              </span>
            </li>
          </ul>
        </motion.div>
      )}

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        {status === 'success' ? (
          <Button
            onClick={onProceed}
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            {isRTL ? 'عرض حالة الطلب' : 'View Application Status'}
            <ArrowRight className={`w-4 h-4 ${isRTL ? 'mr-2 rotate-180' : 'ml-2'}`} />
          </Button>
        ) : (
          <>
            <Button
              onClick={onRetry}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <RotateCcw className={`w-4 h-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
              {isRTL ? 'إعادة المحاولة' : 'Try Again'}
            </Button>
            <Button
              onClick={onGoHome}
              variant="outline"
            >
              <Home className={`w-4 h-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
              {isRTL ? 'العودة للرئيسية' : 'Go Home'}
            </Button>
          </>
        )}
      </div>
    </motion.div>
  );
}
