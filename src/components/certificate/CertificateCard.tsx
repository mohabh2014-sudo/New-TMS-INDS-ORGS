import { motion } from 'framer-motion';
import { Award, Calendar, Shield } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Certificate } from '@/contexts/CertificateContext';
import { format } from 'date-fns';
import { ar, enUS } from 'date-fns/locale';
import { QRCodeGenerator } from './QRCodeGenerator';

interface CertificateCardProps {
  certificate: Certificate;
  trackName: string;
  trackNameAr: string;
}

export function CertificateCard({ certificate, trackName, trackNameAr }: CertificateCardProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  const locale = isRTL ? ar : enUS;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden"
    >
      {/* Certificate Frame */}
      <div className="relative bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-950/30 dark:to-amber-900/20 border-8 border-double border-amber-600/30 rounded-xl p-8 shadow-2xl">
        {/* Decorative Corners */}
        <div className="absolute top-4 left-4 w-16 h-16 border-t-4 border-l-4 border-amber-600/50 rounded-tl-xl" />
        <div className="absolute top-4 right-4 w-16 h-16 border-t-4 border-r-4 border-amber-600/50 rounded-tr-xl" />
        <div className="absolute bottom-4 left-4 w-16 h-16 border-b-4 border-l-4 border-amber-600/50 rounded-bl-xl" />
        <div className="absolute bottom-4 right-4 w-16 h-16 border-b-4 border-r-4 border-amber-600/50 rounded-br-xl" />

        {/* Header */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 mb-4"
          >
            <Award className="h-10 w-10 text-white" />
          </motion.div>
          <h1 className="text-2xl font-serif text-amber-800 dark:text-amber-300">
            NCOSH
          </h1>
          <h2 className="text-lg font-serif text-amber-700/80 dark:text-amber-400/80">
            National Center of Occupational Safety and Health
          </h2>
        </div>

        {/* Certificate Title */}
        <div className="text-center mb-8">
          <h3 className="text-3xl font-serif font-bold text-amber-900 dark:text-amber-200 mb-2">
            Certificate of Accreditation
          </h3>
          <h4 className="text-2xl font-serif text-amber-800/80 dark:text-amber-300/80">
            شهادة اعتماد
          </h4>
        </div>

        {/* Holder Name */}
        <div className="text-center mb-8">
          <p className="text-sm text-amber-700/70 dark:text-amber-400/70 mb-2">
            {isRTL ? 'يشهد بأن' : 'This is to certify that'}
          </p>
          <p className="text-3xl font-bold text-amber-900 dark:text-amber-200 mb-1">
            {certificate.holderName}
          </p>
          <p className="text-2xl font-bold text-amber-800/80 dark:text-amber-300/80">
            {certificate.holderNameAr}
          </p>
        </div>

        {/* Track */}
        <div className="text-center mb-8">
          <p className="text-sm text-amber-700/70 dark:text-amber-400/70 mb-2">
            {isRTL ? 'قد استكمل بنجاح متطلبات' : 'has successfully completed the requirements for'}
          </p>
          <p className="text-xl font-semibold text-amber-800 dark:text-amber-300">
            {isRTL ? trackNameAr : trackName}
          </p>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-2 gap-4 mb-8 text-center">
          <div className="p-4 rounded-lg bg-white/50 dark:bg-black/20">
            <div className="flex items-center justify-center gap-2 text-sm text-amber-700/70 dark:text-amber-400/70 mb-1">
              <Calendar className="h-4 w-4" />
              {isRTL ? 'تاريخ الإصدار' : 'Issue Date'}
            </div>
            <p className="font-semibold text-amber-900 dark:text-amber-200">
              {format(certificate.issueDate, 'MMMM d, yyyy', { locale })}
            </p>
          </div>
          <div className="p-4 rounded-lg bg-white/50 dark:bg-black/20">
            <div className="flex items-center justify-center gap-2 text-sm text-amber-700/70 dark:text-amber-400/70 mb-1">
              <Calendar className="h-4 w-4" />
              {isRTL ? 'تاريخ الانتهاء' : 'Expiry Date'}
            </div>
            <p className="font-semibold text-amber-900 dark:text-amber-200">
              {format(certificate.expiryDate, 'MMMM d, yyyy', { locale })}
            </p>
          </div>
        </div>

        {/* Certificate Number & QR */}
        <div className="flex items-end justify-between">
          <div>
            <div className="flex items-center gap-2 text-sm text-amber-700/70 dark:text-amber-400/70 mb-1">
              <Shield className="h-4 w-4" />
              {isRTL ? 'رقم الشهادة' : 'Certificate No.'}
            </div>
            <p className="font-mono font-bold text-amber-900 dark:text-amber-200">
              {certificate.certificateNumber}
            </p>
          </div>
          <div className="text-center">
            <div className="w-20 h-20 rounded-lg bg-white flex items-center justify-center border-2 border-amber-600/30 overflow-hidden">
              <QRCodeGenerator 
                value={`https://ncosh.gov.sa/verify/${certificate.verificationCode}`}
                size={72}
              />
            </div>
            <p className="text-xs text-amber-700/70 dark:text-amber-400/70 mt-1">
              {isRTL ? 'مسح للتحقق' : 'Scan to Verify'}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
