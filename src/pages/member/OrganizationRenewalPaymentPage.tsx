import { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { useApplication } from '@/contexts/ApplicationContext';
import { useCertificate } from '@/contexts/CertificateContext';
import { OrgLayout } from '@/components/org/OrgLayout';
import { AnimatedBackground } from '@/components/welcome/AnimatedBackground';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { PaymentGateway } from '@/components/payment/PaymentGateway';
import { 
  ArrowLeft, 
  ArrowRight, 
  Building2, 
  CheckCircle2, 
  CreditCard,
  RefreshCw,
  Sparkles,
  Calendar,
  Award
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function OrganizationRenewalPaymentPage() {
  const { applicationId } = useParams<{ applicationId: string }>();
  const navigate = useNavigate();
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  
  const { getApplicationById, updateApplication } = useApplication();
  const { getCertificateById, renewCertificate } = useCertificate();
  
  const [paymentComplete, setPaymentComplete] = useState(false);
  const [renewedCertificateId, setRenewedCertificateId] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  
  const application = getApplicationById(applicationId || '');
  
  const originalCertificate = useMemo(() => {
    if (!application?.originalCertificateId) return null;
    return getCertificateById(application.originalCertificateId);
  }, [application, getCertificateById]);

  if (!application || !application.isRenewal) {
    return (
      <OrgLayout>
        <div className="container mx-auto px-4 py-8">
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-lg font-medium text-muted-foreground">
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
      </OrgLayout>
    );
  }

  const renewalFee = application.renewalFee || 0;
  const vat = renewalFee * 0.15;
  const totalFee = renewalFee + vat;

  const handlePaymentComplete = (result: 'success' | 'failed' | 'timeout', transactionId?: string) => {
    if (result === 'success') {
      // Update application status
      updateApplication(application.id, { status: 'certified' });
      
      // Renew the certificate
      if (application.originalCertificateId) {
        const renewed = renewCertificate(application.originalCertificateId, 3);
        if (renewed) {
          setRenewedCertificateId(renewed.id);
        }
      }
      
      setPaymentComplete(true);
    }
  };

  const handleViewCertificate = () => {
    const certId = renewedCertificateId || application.originalCertificateId;
    navigate(`/organization-certificate/${certId}`);
  };

  if (paymentComplete) {
    const renewedCert = renewedCertificateId 
      ? getCertificateById(renewedCertificateId) 
      : originalCertificate;

    return (
      <OrgLayout>
        <div className="container mx-auto px-4 py-8 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            {/* Confetti effect */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
              {[...Array(30)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ 
                    y: -20, 
                    x: Math.random() * window.innerWidth,
                    rotate: 0,
                    opacity: 1 
                  }}
                  animate={{ 
                    y: window.innerHeight + 100,
                    rotate: 360 * (Math.random() > 0.5 ? 1 : -1),
                    opacity: 0
                  }}
                  transition={{ 
                    duration: 3 + Math.random() * 2,
                    delay: Math.random() * 0.5,
                    ease: "easeOut"
                  }}
                  className="absolute w-3 h-3 rounded-sm"
                  style={{
                    backgroundColor: ['#10b981', '#14b8a6', '#06b6d4', '#0ea5e9', '#22c55e'][Math.floor(Math.random() * 5)]
                  }}
                />
              ))}
            </div>

            <Card className="border-2 border-green-500/30 bg-gradient-to-br from-green-500/5 to-teal-500/5">
              <CardContent className="pt-8 pb-8 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  className="w-20 h-20 rounded-full bg-gradient-to-br from-green-500 to-teal-500 flex items-center justify-center mx-auto mb-6"
                >
                  <CheckCircle2 className="w-10 h-10 text-white" />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Sparkles className="w-5 h-5 text-yellow-500" />
                    <h2 className="text-2xl font-bold text-green-600">
                      {isRTL ? 'تم التجديد بنجاح!' : 'Renewal Successful!'}
                    </h2>
                    <Sparkles className="w-5 h-5 text-yellow-500" />
                  </div>

                  <p className="text-muted-foreground mb-6">
                    {isRTL 
                      ? 'تم تجديد رخصة اعتماد منشأتك بنجاح'
                      : 'Your organization accreditation license has been renewed'}
                  </p>

                  <div className="bg-background rounded-lg p-4 mb-6 text-start">
                    <div className="flex items-center gap-3 mb-4">
                      <Building2 className="w-8 h-8 text-primary" />
                      <div>
                        <p className="font-semibold">
                          {isRTL 
                            ? application.organizationInfo?.nameAr 
                            : application.organizationInfo?.nameEn}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {isRTL 
                            ? application.trackNameAr 
                            : application.trackNameEn}
                        </p>
                      </div>
                    </div>

                    <Separator className="my-4" />

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">
                          {isRTL ? 'رقم الرخصة الجديد' : 'New License Number'}
                        </p>
                        <p className="font-mono font-medium">
                          {renewedCert?.certificateNumber || 'NCOSH-ORG-2026-XXXX'}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">
                          {isRTL ? 'تاريخ الانتهاء الجديد' : 'New Expiry Date'}
                        </p>
                        <div className="flex items-center gap-1 text-green-600 font-medium">
                          <Calendar className="w-4 h-4" />
                          {renewedCert?.expiryDate.toLocaleDateString(isRTL ? 'ar-SA' : 'en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </div>
                      </div>
                    </div>

                    {renewedCert?.renewalCount && renewedCert.renewalCount > 0 && (
                      <div className="mt-4">
                        <Badge variant="secondary" className="gap-1">
                          <RefreshCw className="w-3 h-3" />
                          {isRTL 
                            ? `التجديد رقم ${renewedCert.renewalCount}`
                            : `Renewal #${renewedCert.renewalCount}`}
                        </Badge>
                      </div>
                    )}
                  </div>

                  <Button
                    size="lg"
                    onClick={handleViewCertificate}
                    className="gap-2"
                  >
                    <Award className="w-5 h-5" />
                    {isRTL ? 'عرض الرخصة المجددة' : 'View Renewed License'}
                    {isRTL ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                  </Button>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </OrgLayout>
    );
  }

  return (
    <OrgLayout>
      <div className="relative min-h-[calc(100vh-200px)]">
        <AnimatedBackground />
        <div className="relative z-10 container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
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
              <h1 className="text-2xl md:text-3xl font-bold">
                {isRTL ? 'دفع رسوم التجديد' : 'Renewal Payment'}
              </h1>
              <p className="text-muted-foreground">
                {isRTL 
                  ? 'أكمل عملية الدفع لتجديد رخصة الاعتماد'
                  : 'Complete payment to renew your accreditation license'}
              </p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Payment Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2"
          >
            <PaymentGateway
              amount={totalFee}
              onPaymentComplete={handlePaymentComplete}
              isProcessing={isProcessing}
              setIsProcessing={setIsProcessing}
            />
          </motion.div>

          {/* Summary Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            {/* Organization Info */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Building2 className="w-4 h-4" />
                  {isRTL ? 'المنشأة' : 'Organization'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-medium">
                  {isRTL 
                    ? application.organizationInfo?.nameAr 
                    : application.organizationInfo?.nameEn}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  {isRTL ? application.trackNameAr : application.trackNameEn}
                </p>
                <Badge variant="secondary" className="mt-2 gap-1">
                  <RefreshCw className="w-3 h-3" />
                  {isRTL ? 'تجديد' : 'Renewal'}
                </Badge>
              </CardContent>
            </Card>

            {/* Fee Summary */}
            <Card className="border-2 border-primary/20">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">
                  {isRTL ? 'ملخص الرسوم' : 'Fee Summary'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    {isRTL ? 'رسوم التجديد (70%)' : 'Renewal Fee (70%)'}
                  </span>
                  <span>{renewalFee.toLocaleString()} SAR</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>{isRTL ? 'ضريبة القيمة المضافة (15%)' : 'VAT (15%)'}</span>
                  <span>{vat.toLocaleString()} SAR</span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-bold">
                  <span>{isRTL ? 'الإجمالي' : 'Total'}</span>
                  <span className="text-primary">{totalFee.toLocaleString()} SAR</span>
                </div>
              </CardContent>
            </Card>

            {/* Renewal Info */}
            <Card className="bg-green-500/5 border-green-500/20">
              <CardContent className="pt-4">
                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-green-600">
                      {isRTL ? 'صلاحية جديدة' : 'New Validity'}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {isRTL 
                        ? 'سيتم تمديد الرخصة لمدة 3 سنوات إضافية'
                        : 'License will be extended for 3 additional years'}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
        </div>
      </div>
    </OrgLayout>
  );
}