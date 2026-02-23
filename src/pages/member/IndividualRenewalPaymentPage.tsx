import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { useApplication } from '@/contexts/ApplicationContext';
import { useCertificate } from '@/contexts/CertificateContext';
import { IndLayout } from '@/components/ind/IndLayout';
import { AnimatedBackground } from '@/components/welcome/AnimatedBackground';
import { PaymentGateway } from '@/components/payment/PaymentGateway';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  ArrowLeft,
  ArrowRight,
  CreditCard,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  Award,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

export default function IndividualRenewalPaymentPage() {
  const { applicationId } = useParams<{ applicationId: string }>();
  const navigate = useNavigate();
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  const { getApplicationById } = useApplication();
  const { getCertificateById, renewCertificate } = useCertificate();

  const application = getApplicationById(applicationId || '');
  const originalCertificate = application?.originalCertificateId 
    ? getCertificateById(application.originalCertificateId)
    : null;

  const [paymentComplete, setPaymentComplete] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [renewedCertificate, setRenewedCertificate] = useState<ReturnType<typeof getCertificateById>>(null);

  const renewalFee = application?.renewalFee || 350;
  const vat = renewalFee * 0.15;
  const totalFee = renewalFee + vat;

  const handlePaymentComplete = (result: 'success' | 'failed' | 'timeout', transactionId?: string) => {
    if (result === 'success' && originalCertificate) {
      const renewed = renewCertificate(originalCertificate.id, 3);
      setRenewedCertificate(renewed || undefined);
      setPaymentComplete(true);
      
      // Celebration confetti
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  };

  if (!application) {
    return (
      <IndLayout>
        <div className="container mx-auto px-4 py-8">
          <Card>
            <CardContent className="py-12 text-center">
              <AlertCircle className="w-12 h-12 text-destructive mx-auto mb-4" />
              <p className="text-lg font-medium">
                {isRTL ? 'طلب التجديد غير موجود' : 'Renewal application not found'}
              </p>
              <Button
                variant="outline"
                className="mt-4"
                onClick={() => navigate('/profile')}
              >
                {isRTL ? 'العودة للملف الشخصي' : 'Back to Profile'}
              </Button>
            </CardContent>
          </Card>
        </div>
      </IndLayout>
    );
  }

  return (
    <IndLayout>
      <div className="relative min-h-[calc(100vh-200px)]">
        <AnimatedBackground />
        <div className="relative z-10 container mx-auto px-4 py-8 max-w-2xl">
        <AnimatePresence mode="wait">
          {!paymentComplete ? (
            <motion.div
              key="payment"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Header */}
              <div className="mb-8">
                <Button
                  variant="ghost"
                  onClick={() => navigate(-1)}
                  className="mb-4"
                >
                  {isRTL ? (
                    <>
                      <ArrowRight className="w-4 h-4 mr-2" />
                      العودة
                    </>
                  ) : (
                    <>
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Back
                    </>
                  )}
                </Button>

                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-full bg-primary/10">
                    <CreditCard className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold">
                      {isRTL ? 'دفع رسوم التجديد' : 'Renewal Payment'}
                    </h1>
                    <p className="text-muted-foreground">
                      {isRTL
                        ? 'أكمل الدفع لتجديد اعتمادك'
                        : 'Complete payment to renew your accreditation'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Order Summary */}
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <RefreshCw className="w-5 h-5 text-primary" />
                    {isRTL ? 'ملخص التجديد' : 'Renewal Summary'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">
                        {isRTL ? application.trackTitleAr : application.trackTitleEn}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {originalCertificate?.certificateNumber}
                      </p>
                    </div>
                    <Badge variant="secondary">
                      {isRTL ? 'تجديد' : 'Renewal'}
                    </Badge>
                  </div>

                  <Separator />

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        {isRTL ? 'رسوم التجديد (70%)' : 'Renewal Fee (70%)'}
                      </span>
                      <span>{renewalFee.toLocaleString()} SAR</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        {isRTL ? 'ضريبة القيمة المضافة (15%)' : 'VAT (15%)'}
                      </span>
                      <span>{vat.toFixed(2)} SAR</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between font-bold text-lg">
                      <span>{isRTL ? 'الإجمالي' : 'Total'}</span>
                      <span className="text-primary">{totalFee.toFixed(2)} SAR</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Payment Gateway */}
              <PaymentGateway
                amount={totalFee}
                onPaymentComplete={handlePaymentComplete}
                isProcessing={isProcessing}
                setIsProcessing={setIsProcessing}
              />
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                className="w-24 h-24 mx-auto mb-6 rounded-full bg-green-500/10 flex items-center justify-center"
              >
                <CheckCircle2 className="w-12 h-12 text-green-500" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <h2 className="text-2xl font-bold mb-2">
                  {isRTL ? '🎉 تم التجديد بنجاح!' : '🎉 Renewal Successful!'}
                </h2>
                <p className="text-muted-foreground mb-6">
                  {isRTL
                    ? 'تم تجديد اعتمادك المهني بنجاح'
                    : 'Your professional accreditation has been renewed successfully'}
                </p>
              </motion.div>

              {renewedCertificate && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  <Card className="mb-6 text-left">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <Award className="w-8 h-8 text-primary" />
                        <div>
                          <p className="font-semibold">
                            {isRTL ? renewedCertificate.holderNameAr : renewedCertificate.holderName}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {renewedCertificate.certificateNumber}
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">
                            {isRTL ? 'تاريخ الانتهاء الجديد' : 'New Expiry Date'}
                          </p>
                          <p className="font-medium text-green-600">
                            {renewedCertificate.expiryDate.toLocaleDateString(isRTL ? 'ar-SA' : 'en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">
                            {isRTL ? 'عدد التجديدات' : 'Renewal Count'}
                          </p>
                          <p className="font-medium">
                            {renewedCertificate.renewalCount || 1}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="flex flex-col sm:flex-row gap-3 justify-center"
              >
                <Button
                  variant="outline"
                  onClick={() => navigate('/profile')}
                >
                  {isRTL ? 'العودة للملف الشخصي' : 'Back to Profile'}
                </Button>
                {renewedCertificate && (
                  <Button
                    onClick={() => navigate(`/certificate/${renewedCertificate.id}`)}
                    className="gap-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    {isRTL ? 'عرض الشهادة المجددة' : 'View Renewed Certificate'}
                  </Button>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
        </div>
      </div>
    </IndLayout>
  );
}
