import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { OrgLayout } from '@/components/org/OrgLayout';
import { AnimatedBackground } from '@/components/welcome/AnimatedBackground';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCertificate } from '@/contexts/CertificateContext';
import { OrganizationCertificateCard } from '@/components/certificate/OrganizationCertificateCard';
import { OrganizationCertificateDownloadButton } from '@/components/certificate/OrganizationCertificateDownloadButton';
import { CertificateVerification } from '@/components/certificate/CertificateVerification';
import { RenewalBanner } from '@/components/certificate/RenewalBanner';

export default function OrganizationCertificatePage() {
  const { certificateId } = useParams();
  const navigate = useNavigate();
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  const { getCertificateById } = useCertificate();

  const certificate = getCertificateById(certificateId || '');

  const BackIcon = isRTL ? ArrowRight : ArrowLeft;

  if (!certificate) {
    return (
      <OrgLayout>
        <div className="max-w-2xl mx-auto text-center py-12">
          <p className="text-muted-foreground">
            {isRTL ? 'الترخيص غير موجود' : 'License not found'}
          </p>
        </div>
      </OrgLayout>
    );
  }

  const orgName = isRTL 
    ? certificate.organizationInfo?.nameAr 
    : certificate.organizationInfo?.nameEn;

  const trackName = isRTL 
    ? certificate.organizationTrackNameAr 
    : certificate.organizationTrackNameEn;

  return (
    <OrgLayout>
      <div className="relative min-h-[calc(100vh-200px)]">
        <AnimatedBackground />
        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
        <button
          onClick={() => navigate('/profile')}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <BackIcon className="h-4 w-4" />
          {isRTL ? 'العودة للملف الشخصي' : 'Back to Profile'}
        </button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="hero-glass-card text-center"
        >
          <h1 className="text-2xl font-bold mb-2">
            {isRTL ? '🏢 رخصة اعتماد المنشأة' : '🏢 Organization Accreditation License'}
          </h1>
          <p className="text-lg font-semibold text-primary mb-1">{orgName}</p>
          <p className="text-muted-foreground">{trackName}</p>
        </motion.div>

        <OrganizationCertificateCard certificate={certificate} />

        <OrganizationCertificateDownloadButton certificate={certificate} />

        <CertificateVerification
          verificationCode={certificate.verificationCode}
          certificateNumber={certificate.certificateNumber}
        />

        <RenewalBanner
          expiryDate={certificate.expiryDate}
          onRenew={() => navigate(`/organization-renewal/${certificate.id}`)}
        />
        </div>
      </div>
    </OrgLayout>
  );
}