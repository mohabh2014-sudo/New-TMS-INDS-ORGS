import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Building2, CheckCircle, CreditCard } from 'lucide-react';
import { OrgLayout } from '@/components/org/OrgLayout';
import { AnimatedBackground } from '@/components/welcome/AnimatedBackground';
import { useLanguage } from '@/contexts/LanguageContext';
import { useApplication } from '@/contexts/ApplicationContext';
import { useOrganizationTracks } from '@/contexts/OrganizationTracksContext';
import { useCertificate } from '@/contexts/CertificateContext';
import { usePayment } from '@/contexts/PaymentContext';
import { PaymentGateway } from '@/components/payment/PaymentGateway';
import { Button } from '@/components/ui/button';

export default function OrganizationCertificatePaymentPage() {
  const { applicationId } = useParams();
  const navigate = useNavigate();
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  const { getApplicationById, markCertified } = useApplication();
  const { getTrackById: getOrgTrackById } = useOrganizationTracks();
  const { createOrganizationCertificate } = useCertificate();
  const { createPayment, processPayment } = usePayment();

  const [paymentComplete, setPaymentComplete] = useState(false);
  const [certificate, setCertificate] = useState<{ id: string } | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const application = getApplicationById(applicationId || '');
  const orgTrack = application?.organizationTrackId 
    ? getOrgTrackById(application.organizationTrackId) 
    : null;

  const BackIcon = isRTL ? ArrowRight : ArrowLeft;

  // Calculate fees based on organization track (50% of track fee for certificate)
  const trackFee = application?.organizationTrackFee || orgTrack?.feeAmount || 2500;
  const certificateFee = Math.round(trackFee * 0.5);
  const vat = Math.round(certificateFee * 0.15);
  const totalFee = certificateFee + vat;

  const orgName = isRTL 
    ? application?.organizationInfo?.nameAr 
    : application?.organizationInfo?.nameEn;

  const trackName = isRTL
    ? (application?.organizationTrackTitleAr || orgTrack?.typeAr)
    : (application?.organizationTrackTitleEn || orgTrack?.typeEn);

  const handlePaymentComplete = async (result: 'success' | 'failed' | 'timeout', transactionId?: string) => {
    if (result !== 'success' || !application) {
      return;
    }

    // Create payment record
    const payment = createPayment(
      application.id,
      application.userId,
      'certificate_fee',
      totalFee
    );

    // Process the payment
    await processPayment(payment.id, 'credit_card');

    // Create organization certificate
    const newCertificate = createOrganizationCertificate(
      application.id,
      application.userId,
      application.organizationTrackId || '',
      {
        nameEn: application.organizationInfo?.nameEn || '',
        nameAr: application.organizationInfo?.nameAr || '',
        crNumber: application.organizationInfo?.crNumber || '',
        crExpiry: application.organizationInfo?.crExpiry || '',
        region: application.organizationInfo?.region || '',
        city: application.organizationInfo?.city || '',
      },
      {
        name: application.authorizedPerson?.name || '',
        position: application.authorizedPerson?.position || '',
      },
      application.organizationTrackTitleEn || orgTrack?.typeEn || '',
      application.organizationTrackTitleAr || orgTrack?.typeAr || '',
      application.organizationTrackValidityYears || orgTrack?.validityYears || 3
    );

    // Update application status
    markCertified(application.id, newCertificate.id);

    setCertificate(newCertificate);
    setPaymentComplete(true);
  };

  if (!application) {
    return (
      <OrgLayout>
        <div className="max-w-2xl mx-auto text-center py-12">
          <p className="text-muted-foreground">
            {isRTL ? 'الطلب غير موجود' : 'Application not found'}
          </p>
        </div>
      </OrgLayout>
    );
  }

  if (paymentComplete && certificate) {
    return (
      <OrgLayout>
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
              className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-teal-500/20 mb-6"
            >
              <CheckCircle className="h-10 w-10 text-teal-500" />
            </motion.div>

            <h1 className="text-2xl font-bold mb-2">
              {isRTL ? '🎉 تهانينا!' : '🎉 Congratulations!'}
            </h1>
            <p className="text-muted-foreground mb-6">
              {isRTL 
                ? 'تم إصدار رخصة اعتماد منشأتكم بنجاح.'
                : 'Your organization\'s accreditation license has been issued successfully.'
              }
            </p>

            <div className="p-4 rounded-lg bg-teal-500/10 mb-6">
              <Building2 className="h-8 w-8 text-teal-600 mx-auto mb-2" />
              <p className="font-semibold text-lg">{orgName}</p>
              <p className="text-muted-foreground">{trackName}</p>
            </div>

            <Button
              onClick={() => navigate(`/organization-certificate/${certificate.id}`)}
              className="w-full bg-teal-600 hover:bg-teal-700"
              size="lg"
            >
              <Building2 className="h-4 w-4 mr-2" />
              {isRTL ? 'عرض رخصة الاعتماد' : 'View Accreditation License'}
            </Button>
          </motion.div>
        </div>
      </OrgLayout>
    );
  }

  return (
    <OrgLayout>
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
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-teal-500/20 mb-4">
            <Building2 className="h-8 w-8 text-teal-600" />
          </div>
          <h1 className="text-2xl font-bold mb-2">
            {isRTL ? 'رسوم إصدار رخصة الاعتماد' : 'Accreditation License Fee'}
          </h1>
          <p className="text-lg font-semibold text-primary mb-1">{orgName}</p>
          <p className="text-muted-foreground">
            {isRTL 
              ? 'أكمل الدفع لإصدار رخصة اعتماد منشأتكم الرسمية'
              : 'Complete payment to issue your official accreditation license'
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
                {trackName}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">
                {isRTL ? 'رسوم إصدار الرخصة' : 'License Issuance Fee'}
              </span>
              <span className="font-medium">{certificateFee} SAR</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">
                {isRTL ? 'الضريبة (15%)' : 'VAT (15%)'}
              </span>
              <span className="font-medium">{vat} SAR</span>
            </div>
            <div className="border-t pt-3">
              <div className="flex justify-between items-center">
                <span className="font-bold">{isRTL ? 'الإجمالي' : 'Total'}</span>
                <span className="font-bold text-lg text-teal-600">{totalFee} SAR</span>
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
          amount={totalFee}
          onPaymentComplete={handlePaymentComplete}
          isProcessing={isProcessing}
          setIsProcessing={setIsProcessing}
        />
        </div>
      </div>
    </OrgLayout>
  );
}