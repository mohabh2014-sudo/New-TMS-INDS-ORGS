import { useLanguage } from '@/contexts/LanguageContext';
import { useTracks } from '@/contexts/TracksContext';
import { CreditCard, Info } from 'lucide-react';
import { motion } from 'framer-motion';

interface FeeSummaryCardProps {
  trackId: string;
}

export function FeeSummaryCard({ trackId }: FeeSummaryCardProps) {
  const { language } = useLanguage();
  const { getTrackById } = useTracks();
  const isRTL = language === 'ar';

  const track = getTrackById(trackId);
  const reviewFee = track?.reviewFee || 500;
  const certificateFee = track?.certificateFee || 300;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.35, ease: 'easeOut' }}
      className="glass-card p-6"
    >
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <CreditCard className="w-5 h-5 text-primary" />
        {isRTL ? 'ملخص الرسوم' : 'Fee Summary'}
      </h3>

      <div className="space-y-4">
        {/* Fee Breakdown */}
        <div className="space-y-3">
          <div className="flex items-center justify-between py-2">
            <span className="text-muted-foreground">
              {isRTL ? 'رسوم المراجعة' : 'Review Fee'}
            </span>
            <span className="font-medium">
              {reviewFee} {isRTL ? 'ر.س' : 'SAR'}
            </span>
          </div>

          <div className="border-t border-border" />

          <div className="flex items-center justify-between py-2">
            <span className="font-semibold">
              {isRTL ? 'المبلغ المستحق' : 'Total Due'}
            </span>
            <span className="font-bold text-lg text-primary">
              {reviewFee} {isRTL ? 'ر.س' : 'SAR'}
            </span>
          </div>
        </div>

        {/* Info Notice */}
        <div className="flex items-start gap-3 p-3 bg-info/10 rounded-lg border border-info/20">
          <Info className="w-4 h-4 text-info mt-0.5 shrink-0" />
          <p className="text-sm text-muted-foreground">
            {isRTL 
              ? `سيتم فرض رسوم الشهادة (${certificateFee} ر.س) عند الموافقة على الطلب.`
              : `Certificate fee (${certificateFee} SAR) will be charged upon approval.`
            }
          </p>
        </div>
      </div>
    </motion.div>
  );
}
