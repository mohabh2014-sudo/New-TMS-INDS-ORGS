import { motion } from 'framer-motion';
import { Building2, Calendar, Shield, User } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Certificate } from '@/contexts/CertificateContext';
import { format } from 'date-fns';
import { ar, enUS } from 'date-fns/locale';
import { QRCodeGenerator } from './QRCodeGenerator';

interface OrganizationCertificateCardProps {
  certificate: Certificate;
}

export function OrganizationCertificateCard({ certificate }: OrganizationCertificateCardProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  const locale = isRTL ? ar : enUS;

  const trackName = isRTL 
    ? certificate.organizationTrackNameAr 
    : certificate.organizationTrackNameEn;

  const orgName = isRTL 
    ? certificate.organizationInfo?.nameAr 
    : certificate.organizationInfo?.nameEn;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden"
    >
      {/* Certificate Frame - Teal theme for organizations */}
      <div className="relative bg-gradient-to-br from-teal-50 to-teal-100 dark:from-teal-950/30 dark:to-teal-900/20 border-8 border-double border-teal-600/30 rounded-xl p-8 shadow-2xl">
        {/* Decorative Corners */}
        <div className="absolute top-4 left-4 w-16 h-16 border-t-4 border-l-4 border-teal-600/50 rounded-tl-xl" />
        <div className="absolute top-4 right-4 w-16 h-16 border-t-4 border-r-4 border-teal-600/50 rounded-tr-xl" />
        <div className="absolute bottom-4 left-4 w-16 h-16 border-b-4 border-l-4 border-teal-600/50 rounded-bl-xl" />
        <div className="absolute bottom-4 right-4 w-16 h-16 border-b-4 border-r-4 border-teal-600/50 rounded-br-xl" />

        {/* Header */}
        <div className="text-center mb-6">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-teal-500 to-teal-700 mb-4"
          >
            <Building2 className="h-10 w-10 text-white" />
          </motion.div>
          <h1 className="text-2xl font-serif text-teal-800 dark:text-teal-300">
            NCOSH
          </h1>
          <h2 className="text-lg font-serif text-teal-700/80 dark:text-teal-400/80">
            National Center of Occupational Safety and Health
          </h2>
        </div>

        {/* Certificate Title */}
        <div className="text-center mb-6">
          <h3 className="text-3xl font-serif font-bold text-teal-900 dark:text-teal-200 mb-2">
            Accreditation License
          </h3>
          <h4 className="text-2xl font-serif text-teal-800/80 dark:text-teal-300/80">
            رخصة اعتماد
          </h4>
        </div>

        {/* Organization Name */}
        <div className="text-center mb-6">
          <p className="text-sm text-teal-700/70 dark:text-teal-400/70 mb-2">
            {isRTL ? 'يشهد بأن المنشأة' : 'This is to certify that the establishment'}
          </p>
          <p className="text-3xl font-bold text-teal-900 dark:text-teal-200 mb-1">
            {certificate.organizationInfo?.nameEn}
          </p>
          <p className="text-2xl font-bold text-teal-800/80 dark:text-teal-300/80 mb-3">
            {certificate.organizationInfo?.nameAr}
          </p>
          <div className="flex items-center justify-center gap-4 text-sm text-teal-700/70 dark:text-teal-400/70">
            <span>CR: {certificate.organizationInfo?.crNumber}</span>
            <span>|</span>
            <span>{certificate.organizationInfo?.region}, {certificate.organizationInfo?.city}</span>
          </div>
        </div>

        {/* Track */}
        <div className="text-center mb-6">
          <p className="text-sm text-teal-700/70 dark:text-teal-400/70 mb-2">
            {isRTL ? 'قد تم اعتمادها رسمياً في' : 'has been officially accredited for'}
          </p>
          <p className="text-xl font-semibold text-teal-800 dark:text-teal-300">
            {trackName}
          </p>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6 text-center">
          <div className="p-4 rounded-lg bg-white/50 dark:bg-black/20">
            <div className="flex items-center justify-center gap-2 text-sm text-teal-700/70 dark:text-teal-400/70 mb-1">
              <Calendar className="h-4 w-4" />
              {isRTL ? 'تاريخ الإصدار' : 'Issue Date'}
            </div>
            <p className="font-semibold text-teal-900 dark:text-teal-200">
              {format(certificate.issueDate, 'MMMM d, yyyy', { locale })}
            </p>
          </div>
          <div className="p-4 rounded-lg bg-white/50 dark:bg-black/20">
            <div className="flex items-center justify-center gap-2 text-sm text-teal-700/70 dark:text-teal-400/70 mb-1">
              <Calendar className="h-4 w-4" />
              {isRTL ? 'تاريخ الانتهاء' : 'Expiry Date'}
            </div>
            <p className="font-semibold text-teal-900 dark:text-teal-200">
              {format(certificate.expiryDate, 'MMMM d, yyyy', { locale })}
            </p>
          </div>
        </div>

        {/* Certificate Number, Authorized Person & QR */}
        <div className="flex items-end justify-between">
          <div className="space-y-3">
            <div>
              <div className="flex items-center gap-2 text-sm text-teal-700/70 dark:text-teal-400/70 mb-1">
                <Shield className="h-4 w-4" />
                {isRTL ? 'رقم الترخيص' : 'License No.'}
              </div>
              <p className="font-mono font-bold text-teal-900 dark:text-teal-200">
                {certificate.certificateNumber}
              </p>
            </div>
            {certificate.authorizedPerson && (
              <div>
                <div className="flex items-center gap-2 text-sm text-teal-700/70 dark:text-teal-400/70 mb-1">
                  <User className="h-4 w-4" />
                  {isRTL ? 'المفوض' : 'Authorized Person'}
                </div>
                <p className="font-semibold text-teal-900 dark:text-teal-200">
                  {certificate.authorizedPerson.name}
                </p>
                <p className="text-sm text-teal-700/70 dark:text-teal-400/70">
                  {certificate.authorizedPerson.position}
                </p>
              </div>
            )}
          </div>
          <div className="text-center">
            <div className="w-20 h-20 rounded-lg bg-white flex items-center justify-center border-2 border-teal-600/30 overflow-hidden">
              <QRCodeGenerator 
                value={`https://ncosh.gov.sa/verify/${certificate.verificationCode}`}
                size={72}
              />
            </div>
            <p className="text-xs text-teal-700/70 dark:text-teal-400/70 mt-1">
              {isRTL ? 'مسح للتحقق' : 'Scan to Verify'}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}