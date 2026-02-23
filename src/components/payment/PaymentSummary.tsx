import { useLanguage } from '@/contexts/LanguageContext';
import { useTracks } from '@/contexts/TracksContext';
import { Receipt, FileText, CreditCard } from 'lucide-react';
import { motion } from 'framer-motion';

interface PaymentSummaryProps {
  trackId: string;
  feeType: 'review' | 'certificate';
  applicationId?: string;
  applicantName?: string;
}

export function PaymentSummary({ trackId, feeType, applicationId, applicantName }: PaymentSummaryProps) {
  const { language } = useLanguage();
  const { getTrackById } = useTracks();
  const isRTL = language === 'ar';

  const track = getTrackById(trackId);
  const amount = feeType === 'review' ? track?.reviewFee || 500 : track?.certificateFee || 1000;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="glass-card p-6"
    >
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <Receipt className="w-5 h-5 text-primary" />
        {isRTL ? 'ملخص الدفع' : 'Payment Summary'}
      </h3>

      <div className="space-y-4">
        {/* Application Details Section */}
        {(applicantName || applicationId) && (
          <div className="space-y-3 pb-4 border-b border-border">
            {applicantName && (
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">
                  {isRTL ? 'مقدم الطلب' : 'Applicant'}
                </span>
                <span className="font-medium">{applicantName}</span>
              </div>
            )}
            {applicationId && (
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">
                  {isRTL ? 'رقم الطلب' : 'Application ID'}
                </span>
                <span className="font-mono text-sm bg-muted px-2 py-1 rounded">
                  {applicationId}
                </span>
              </div>
            )}
          </div>
        )}

        <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-muted-foreground" />
            <span className="text-muted-foreground">
              {isRTL ? 'المسار' : 'Track'}
            </span>
          </div>
          <span className="font-medium">
            {track ? (isRTL ? track.titleAr : track.title) : '—'}
          </span>
        </div>

        <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
          <div className="flex items-center gap-3">
            <CreditCard className="w-5 h-5 text-muted-foreground" />
            <span className="text-muted-foreground">
              {feeType === 'review' 
                ? (isRTL ? 'رسوم المراجعة' : 'Review Fee')
                : (isRTL ? 'رسوم الشهادة' : 'Certificate Fee')
              }
            </span>
          </div>
          <span className="font-medium">
            {amount} {isRTL ? 'ر.س' : 'SAR'}
          </span>
        </div>

        <div className="border-t border-border pt-4">
          <div className="flex items-center justify-between">
            <span className="text-lg font-semibold">
              {isRTL ? 'المجموع المستحق' : 'Total Due'}
            </span>
            <span className="text-2xl font-bold text-primary">
              {amount} {isRTL ? 'ر.س' : 'SAR'}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
