import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Award, CheckCircle, CreditCard } from 'lucide-react';
import { IndLayout } from '@/components/ind/IndLayout';
import { AnimatedBackground } from '@/components/welcome/AnimatedBackground';
import { useLanguage } from '@/contexts/LanguageContext';
import { useApplication } from '@/contexts/ApplicationContext';
import { useTracks } from '@/contexts/TracksContext';
import { useCertificate } from '@/contexts/CertificateContext';
import { usePayment } from '@/contexts/PaymentContext';
import { PaymentGateway } from '@/components/payment/PaymentGateway';
import { Button } from '@/components/ui/button';

export default function CertificatePaymentPage() {
  const { applicationId } = useParams();
  const navigate = useNavigate();
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  const { getApplicationById, markCertified } = useApplication();
  const { getTrackById } = useTracks();
  const { createCertificate } = useCertificate();
  const { createPayment, processPayment } = usePayment();

  const [paymentComplete, setPaymentComplete] = useState(false);
  const [certificate, setCertificate] = useState<{ id: string } | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const application = getApplicationById(applicationId || '');
  const track = application ? getTrackById(application.trackId) : null;

  const BackIcon = isRTL ? ArrowRight : ArrowLeft;

  const handlePaymentComplete = async (result: 'success' | 'failed' | 'timeout', transactionId?: string) => {
    if (result !== 'success' || !application) {
      // Handle failure - could show error message
      return;
    }

    // Create payment record
    const payment = createPayment(
      application.id,
      application.userId,
      'certificate_fee',
      345
    );

    // Process the payment
    await processPayment(payment.id, 'credit_card');

    // Create certificate
    const newCertificate = createCertificate(
      application.id,
      application.userId,
      application.trackId,
      application.personalInfo.fullName,
      application.personalInfo.fullName // Would be Arabic name in real app
    );

    // Update application status
    markCertified(application.id, newCertificate.id);

    setCertificate(newCertificate);
    setPaymentComplete(true);
  };

  if (!application) {
    return (
      <IndLayout>
        <div className="max-w-2xl mx-auto text-center py-12">
          <p className="text-muted-foreground">
            {isRTL ? 'الطلب غير موجود' : 'Application not found'}
          </p>
        </div>
      </IndLayout>
    );
  }

  if (paymentComplete && certificate) {
    return (
      <IndLayout>
        <div className="max-w-xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-500/20 mb-6"
            >
              <CheckCircle className="h-10 w-10 text-green-500" />
            </motion.div>

            <h1 className="text-2xl font-bold mb-2">
              {isRTL ? '🎉 تهانينا!' : '🎉 Congratulations!'}
            </h1>
            <p className="text-muted-foreground mb-6">
              {isRTL 
                ? 'تم إصدار شهادتك بنجاح. يمكنك الآن تحميلها ومشاركتها.'
                : 'Your certificate has been issued successfully. You can now download and share it.'
              }
            </p>

            <div className="p-4 rounded-lg bg-primary/10 mb-6">
              <Award className="h-8 w-8 text-primary mx-auto mb-2" />
              <p className="font-semibold">
                {isRTL ? track?.titleAr : track?.title}
              </p>
            </div>

            <Button
              onClick={() => navigate(`/certificate/${certificate.id}`)}
              className="w-full"
              size="lg"
            >
              <Award className="h-4 w-4 mr-2" />
              {isRTL ? 'عرض الشهادة' : 'View Certificate'}
            </Button>
          </motion.div>
        </div>
      </IndLayout>
    );
  }

  return (
    <IndLayout>
      <div className="relative min-h-[calc(100vh-200px)]">
        <AnimatedBackground />
        <div className="relative z-10 max-w-xl mx-auto space-y-6">
        <button
          onClick={() => navigate(`/application/${applicationId}`)}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <BackIcon className="h-4 w-4" />
          {isRTL ? 'العودة للطلب' : 'Back to Application'}
        </button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="hero-glass-card text-center"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/20 mb-4">
            <Award className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-2xl font-bold mb-2">
            {isRTL ? 'رسوم إصدار الشهادة' : 'Certificate Issuance Fee'}
          </h1>
          <p className="text-muted-foreground">
            {isRTL 
              ? 'أكمل الدفع لإصدار شهادتك الرسمية'
              : 'Complete payment to issue your official certificate'
            }
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card"
        >
          <h2 className="text-lg font-bold mb-4">
            {isRTL ? 'ملخص الرسوم' : 'Fee Summary'}
          </h2>

          <div className="space-y-3 mb-6">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">
                {isRTL ? 'المسار' : 'Track'}
              </span>
              <span className="font-medium">
                {isRTL ? track?.titleAr : track?.title}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">
                {isRTL ? 'رسوم إصدار الشهادة' : 'Certificate Issuance Fee'}
              </span>
              <span className="font-medium">300 SAR</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">
                {isRTL ? 'الضريبة (15%)' : 'VAT (15%)'}
              </span>
              <span className="font-medium">45 SAR</span>
            </div>
            <div className="border-t pt-3">
              <div className="flex justify-between items-center">
                <span className="font-bold">{isRTL ? 'الإجمالي' : 'Total'}</span>
                <span className="font-bold text-lg text-primary">345 SAR</span>
              </div>
            </div>
          </div>

          <div className="p-3 rounded-lg bg-muted/30 text-sm text-muted-foreground mb-6">
            <CreditCard className="h-4 w-4 inline mr-2" />
            {isRTL 
              ? 'الدفع الآمن عبر بوابة الدفع المعتمدة'
              : 'Secure payment via approved payment gateway'
            }
          </div>
        </motion.div>

        <PaymentGateway
          amount={345}
          onPaymentComplete={handlePaymentComplete}
          isProcessing={isProcessing}
          setIsProcessing={setIsProcessing}
        />
        </div>
      </div>
    </IndLayout>
  );
}
