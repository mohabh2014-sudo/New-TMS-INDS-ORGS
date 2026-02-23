import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { IndLayout } from '@/components/ind/IndLayout';
import { AnimatedBackground } from '@/components/welcome/AnimatedBackground';
import { useLanguage } from '@/contexts/LanguageContext';
import { useApplication } from '@/contexts/ApplicationContext';
import { usePayment } from '@/contexts/PaymentContext';
import { PaymentSummary } from '@/components/payment/PaymentSummary';
import { PaymentGateway } from '@/components/payment/PaymentGateway';
import { PaymentStatusCard } from '@/components/payment/PaymentStatusCard';
import { Button } from '@/components/ui/button';
import { ArrowLeft, CreditCard } from 'lucide-react';
import { motion } from 'framer-motion';

type PaymentResult = 'success' | 'failed' | 'timeout' | null;

export default function PaymentPage() {
  const { applicationId } = useParams<{ applicationId: string }>();
  const navigate = useNavigate();
  const { language } = useLanguage();
  const { getApplicationById, updateApplication } = useApplication();
  const { createPayment, processPayment } = usePayment();
  const isRTL = language === 'ar';

  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentResult, setPaymentResult] = useState<PaymentResult>(null);
  const [transactionId, setTransactionId] = useState<string | undefined>();

  const application = applicationId ? getApplicationById(applicationId) : null;

  const handlePaymentComplete = async (result: 'success' | 'failed' | 'timeout', txnId?: string) => {
    setPaymentResult(result);
    setTransactionId(txnId);

    if (result === 'success' && application) {
      // Update application status to under_review
      updateApplication(application.id, {
        status: 'under_review',
        reviewFeePaymentId: txnId,
      });
    }
  };

  const handleRetry = () => {
    setPaymentResult(null);
    setTransactionId(undefined);
  };

  const handleProceed = () => {
    if (application) {
      navigate(`/ind/application/${application.id}`);
    }
  };

  const handleGoHome = () => {
    navigate('/ind/dashboard');
  };

  if (!application) {
    return (
       <IndLayout>
        <div className="max-w-4xl mx-auto text-center py-12">
          <p className="text-muted-foreground">
            {isRTL ? 'الطلب غير موجود' : 'Application not found'}
          </p>
          <Button
            variant="outline"
            onClick={() => navigate('/ind/dashboard')}
            className="mt-4"
          >
            {isRTL ? 'العودة للرئيسية' : 'Go to Home'}
          </Button>
        </div>
      </IndLayout>
    );
  }

  return (
    <IndLayout>
      <div className="relative min-h-[calc(100vh-200px)]">
        <AnimatedBackground />
        <div className="relative z-10 max-w-xl mx-auto">
        {/* Header */}
        {!paymentResult && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mb-8"
          >
            <Button
              variant="ghost"
              onClick={() => navigate(-1)}
              className="mb-4"
            >
              <ArrowLeft className={`w-4 h-4 ${isRTL ? 'ml-2 rotate-180' : 'mr-2'}`} />
              {isRTL ? 'العودة' : 'Back'}
            </Button>

            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">
                  {isRTL ? 'الدفع' : 'Payment'}
                </h1>
                <p className="text-muted-foreground text-sm">
                  {isRTL 
                    ? 'أكمل الدفع لتقديم طلبك' 
                    : 'Complete payment to submit your application'
                  }
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Content */}
        {paymentResult ? (
          <PaymentStatusCard
            status={paymentResult}
            transactionId={transactionId}
            onRetry={handleRetry}
            onProceed={handleProceed}
            onGoHome={handleGoHome}
          />
        ) : (
          <div className="space-y-6">
            {/* Payment Summary */}
            <PaymentSummary 
              trackId={application.trackId} 
              feeType="review"
              applicationId={application.id}
              applicantName={application.personalInfo?.fullName}
            />

            {/* Payment Gateway */}
            <PaymentGateway
              amount={500}
              onPaymentComplete={handlePaymentComplete}
              isProcessing={isProcessing}
              setIsProcessing={setIsProcessing}
            />
          </div>
        )}
        </div>
      </div>
    </IndLayout>
  );
}
