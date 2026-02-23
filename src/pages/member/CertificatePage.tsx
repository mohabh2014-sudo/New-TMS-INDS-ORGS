import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { IndLayout } from '@/components/ind/IndLayout';
import { AnimatedBackground } from '@/components/welcome/AnimatedBackground';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCertificate } from '@/contexts/CertificateContext';
import { useTracks } from '@/contexts/TracksContext';
import { OfficialCertificateCard } from '@/components/certificate/OfficialCertificateCard';
import { OfficialCertificateDownload } from '@/components/certificate/OfficialCertificateDownload';
import { CertificateVerification } from '@/components/certificate/CertificateVerification';
import { RenewalBanner } from '@/components/certificate/RenewalBanner';

export default function CertificatePage() {
  const { certificateId } = useParams();
  const navigate = useNavigate();
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  const { getCertificateById } = useCertificate();
  const { getTrackById } = useTracks();

  const certificate = getCertificateById(certificateId || '');
  const track = certificate ? getTrackById(certificate.trackId) : null;

  const BackIcon = isRTL ? ArrowRight : ArrowLeft;
  const isKawader = certificate?.trackId?.startsWith('kawader-');

  if (!certificate) {
    return (
      <IndLayout>
        <div className="max-w-2xl mx-auto text-center py-12">
          <p className="text-muted-foreground">
            {isRTL ? 'الشهادة غير موجودة' : 'Certificate not found'}
          </p>
        </div>
      </IndLayout>
    );
  }

  return (
    <IndLayout>
      <div className="relative min-h-[calc(100vh-200px)]">
        <AnimatedBackground />
        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          <button
            onClick={() => navigate('/ind/profile')}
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
              {isKawader
                ? (isRTL ? '🎓 شهادة كوادر' : '🎓 Kawader Certificate')
                : (isRTL ? '🎓 شهادة الاعتماد المهني' : '🎓 Professional Accreditation Certificate')}
            </h1>
            <p className="text-muted-foreground">
              {isRTL
                ? 'صادرة من المجلس الوطني للسلامة والصحة المهنية'
                : 'Issued by the National Council for Occupational Safety and Health'}
            </p>
          </motion.div>

          <OfficialCertificateCard
            certificate={certificate}
            trackName={track?.title || ''}
            trackNameAr={track?.titleAr || ''}
          />

          <OfficialCertificateDownload
            certificate={certificate}
            trackName={track?.title || ''}
            trackNameAr={track?.titleAr || ''}
          />

          <CertificateVerification
            verificationCode={certificate.verificationCode}
            certificateNumber={certificate.certificateNumber}
          />

          <RenewalBanner
            expiryDate={certificate.expiryDate}
            onRenew={() => navigate(`/ind/renewal/${certificate.id}`)}
          />
        </div>
      </div>
    </IndLayout>
  );
}