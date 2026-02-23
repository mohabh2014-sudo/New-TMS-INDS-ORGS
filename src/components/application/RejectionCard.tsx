import { motion } from 'framer-motion';
import { XCircle, HelpCircle, ArrowRight, ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface RejectionCardProps {
  reason: string;
  onBrowseTracks: () => void;
  onContactSupport: () => void;
}

export function RejectionCard({ reason, onBrowseTracks, onContactSupport }: RejectionCardProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  const Arrow = isRTL ? ArrowLeft : ArrowRight;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="glass-card border-2 border-destructive/20 p-6"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="text-center mb-6">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="w-20 h-20 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-4"
        >
          <XCircle className="w-10 h-10 text-destructive" />
        </motion.div>
        <h3 className="text-xl font-bold text-destructive mb-2">
          {isRTL ? 'نأسف، لم تتم الموافقة على طلبك' : "We're Sorry, Your Application Was Not Approved"}
        </h3>
        <p className="text-muted-foreground">
          {isRTL 
            ? 'نقدر اهتمامك ونشجعك على التقدم مرة أخرى في المستقبل' 
            : 'We appreciate your interest and encourage you to apply again in the future'}
        </p>
      </div>

      <div className="bg-muted/50 rounded-lg p-4 mb-6">
        <h4 className="font-medium mb-2 flex items-center gap-2">
          <HelpCircle className="w-4 h-4" />
          {isRTL ? 'سبب الرفض' : 'Reason for Decision'}
        </h4>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {reason || (isRTL 
            ? 'لم يتم تقديم سبب محدد. يرجى التواصل مع الدعم لمزيد من المعلومات.' 
            : 'No specific reason was provided. Please contact support for more information.')}
        </p>
      </div>

      <div className="space-y-3">
        <Button 
          onClick={onBrowseTracks} 
          className="w-full" 
          size="lg"
        >
          {isRTL ? 'تصفح المسارات الأخرى' : 'Browse Other Tracks'}
          <Arrow className="w-4 h-4 ms-2" />
        </Button>
        
        <Button 
          variant="outline" 
          onClick={onContactSupport} 
          className="w-full"
          size="lg"
        >
          <HelpCircle className="w-4 h-4 me-2" />
          {isRTL ? 'تواصل مع الدعم' : 'Contact Support'}
        </Button>
      </div>

      <p className="text-xs text-muted-foreground text-center mt-4">
        {isRTL 
          ? 'إذا كنت تعتقد أن هذا القرار خاطئ، يرجى التواصل مع فريق الدعم لدينا.' 
          : 'If you believe this decision was made in error, please contact our support team.'}
      </p>
    </motion.div>
  );
}
