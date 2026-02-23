import { motion } from 'framer-motion';
import { Award, ArrowRight, Calendar, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCertificate } from '@/contexts/CertificateContext';
import { useTracks } from '@/contexts/TracksContext';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

interface IndCertificatesSectionProps {
  userId: string;
}

export function IndCertificatesSection({ userId }: IndCertificatesSectionProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  const navigate = useNavigate();
  const { getIndividualCertificatesByUser } = useCertificate();
  const { getTrackById } = useTracks();

  const certificates = getIndividualCertificatesByUser(userId);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return (
          <Badge className="bg-green-500/10 text-green-600 border-green-500/20 hover:bg-green-500/20">
            {isRTL ? 'نشط' : 'Active'}
          </Badge>
        );
      case 'expired':
        return (
          <Badge variant="destructive" className="bg-red-500/10 text-red-600 border-red-500/20">
            {isRTL ? 'منتهي' : 'Expired'}
          </Badge>
        );
      case 'revoked':
        return (
          <Badge variant="secondary" className="bg-muted text-muted-foreground">
            {isRTL ? 'ملغى' : 'Revoked'}
          </Badge>
        );
      default:
        return null;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.35 }}
      className="glass-card p-6"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center">
          <Award className="w-5 h-5 text-amber-600" />
        </div>
        <div>
          <h3 className="text-lg font-semibold">
            {isRTL ? 'شهادات الاعتماد' : 'Accreditation Certificates'}
          </h3>
          <p className="text-sm text-muted-foreground">
            {isRTL
              ? 'الشهادات الصادرة من المجلس الوطني للسلامة والصحة المهنية'
              : 'Certificates issued by the National Council for Occupational Safety and Health'}
          </p>
        </div>
      </div>

      {certificates.length === 0 ? (
        <div className="text-center py-8">
          <div className="w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center mx-auto mb-4">
            <Award className="w-8 h-8 text-muted-foreground" />
          </div>
          <p className="text-muted-foreground">
            {isRTL
              ? 'أكمل اعتمادك للحصول على الشهادات'
              : 'Complete your accreditation to receive certificates'}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {certificates.map((cert) => {
            const track = getTrackById(cert.trackId);
            const isKawader = cert.trackId?.startsWith('kawader-');
            
            return (
              <div
                key={cert.id}
                className="p-4 rounded-lg bg-gradient-to-r from-amber-50/50 to-amber-100/30 dark:from-amber-950/20 dark:to-amber-900/10 border border-amber-200/30 dark:border-amber-700/20 hover:border-amber-300/50 transition-all cursor-pointer group"
                onClick={() => navigate(`/ind/certificate/${cert.id}`)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-semibold text-sm truncate">
                        {isKawader
                          ? (isRTL ? 'شهادة كوادر' : 'Kawader Certificate')
                          : (isRTL ? 'شهادة اعتماد مهني' : 'Professional Accreditation Certificate')}
                      </p>
                      {getStatusBadge(cert.status)}
                    </div>
                    <p className="text-xs text-muted-foreground mb-1">
                      {track ? (isRTL ? track.titleAr : track.title) : (isRTL ? cert.holderNameAr : cert.holderName)}
                    </p>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Shield className="w-3 h-3" />
                        {cert.certificateNumber}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {format(cert.expiryDate, 'dd/MM/yyyy')}
                      </span>
                    </div>
                  </div>
                  <ArrowRight className={cn(
                    "w-5 h-5 text-muted-foreground group-hover:text-amber-600 transition-colors",
                    isRTL && "rotate-180"
                  )} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </motion.div>
  );
}