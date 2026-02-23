import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { Certificate } from '@/contexts/CertificateContext';
import { format } from 'date-fns';
import { ar as arLocale, enUS } from 'date-fns/locale';
import { QRCodeGenerator } from './QRCodeGenerator';
import { SaudiEmblem } from './SaudiEmblem';
import { Vision2030Logo } from './Vision2030Logo';
import ncoshLogo from '@/assets/ncosh-card-logo.png';

// Regulatory text for Certificate A - General IND
const GENERAL_BODY_AR = `استنادًا إلى قرار تنظيم المجلس الوطني للسلامة والصحة المهنية رقم 379 وتاريخ 7/7/1443 هـ، ولائحة اعتماد مزاولي خدمات السلامة والصحة المهنية رقم (……) وتاريخ 28/06/1447 هـ، بشأن وضع القواعد والضوابط والمعايير اللازمة لاعتماد ومزاولة مهن السلامة والصحة المهنية، وبعد استكمال الإجراءات النظامية واستيفاء متطلبات التأهيل والتقييم والاعتماد، فقد قرر المجلس منح:`;

const GENERAL_BODY_EN = `Based on the Regulatory Decision of the National Council for Occupational Safety and Health No. 379, dated 07/07/1443 AH, and the Regulation for the Accreditation of Practitioners of Occupational Safety and Health Services dated 28/06/1447 AH, concerning the establishment of rules, controls, and standards necessary for the accreditation and practice of Occupational Safety and Health professions, and after completing all regulatory procedures and fulfilling the requirements of qualification, assessment, and accreditation, the Council has decided to grant:`;

// Regulatory text for Certificate B - Kawader
const KAWADER_BODY_AR = `استنادًا إلى قرار تنظيم المجلس الوطني للسلامة والصحة المهنية رقم 379 بتاريخ 7/7/1443هـ، وقرار توطين مهن السلامة والصحة المهنية رقم 76509 بتاريخ 15/04/1441هـ، بشأن وضع القواعد والضوابط والمعايير اللازمة لتطوير الكادر البشري لمزاولي مهن السلامة والصحة المهنية، وبعد استكمال الإجراءات النظامية واستيفاء متطلبات التأهيل والتقييم والاعتماد، وحرصًا على تطوير قدرات الكادر البشري، قرر المجلس منح:`;

const KAWADER_BODY_EN = `Based on the Regulatory Decision of the National Council for Occupational Safety and Health No. 379, dated 07/07/1443 AH, and the Decision on the Localization of Occupational Safety and Health Professions No. 76509, dated 15/04/1441 AH, concerning the establishment of rules, controls, and standards necessary for developing the human capital of Occupational Safety and Health practitioners, and after completing all regulatory procedures and fulfilling the requirements of qualification, assessment, and accreditation, and with commitment to developing human capital capabilities, the Council has decided to grant:`;

interface OfficialCertificateCardProps {
  certificate: Certificate;
  trackName: string;
  trackNameAr: string;
}

export function OfficialCertificateCard({ certificate, trackName, trackNameAr }: OfficialCertificateCardProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  const locale = isRTL ? arLocale : enUS;

  const isKawader = certificate.trackId?.startsWith('kawader-');
  const bodyAr = isKawader ? KAWADER_BODY_AR : GENERAL_BODY_AR;
  const bodyEn = isKawader ? KAWADER_BODY_EN : GENERAL_BODY_EN;

  // Determine classification text
  const getClassification = () => {
    if (isKawader) {
      const isPractitioner = certificate.trackId === 'kawader-practitioner';
      return {
        ar: isPractitioner ? 'ممارس' : 'محترف',
        en: isPractitioner ? 'Practitioner' : 'Professional',
      };
    }
    return { ar: trackNameAr, en: trackName };
  };

  const getSpecialization = () => {
    if (isKawader) {
      return {
        ar: 'السلامة والصحة المهنية',
        en: 'Occupational Safety and Health',
      };
    }
    return {
      ar: 'السلامة والصحة المهنية',
      en: 'Occupational Safety and Health',
    };
  };

  const classification = getClassification();
  const specialization = getSpecialization();
  const verificationUrl = `https://ncosh.gov.sa/verify/${certificate.verificationCode}`;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full"
    >
      {/* A4 Landscape aspect ratio container */}
      <div
        className="relative overflow-hidden bg-gradient-to-br from-[#FDF8EF] via-[#FAF0DC] to-[#F5E6C8] rounded-lg shadow-2xl"
        style={{ aspectRatio: '297 / 210' }}
      >
        {/* Double gold border */}
        <div className="absolute inset-3 border-2 border-[#C8A96E]/40 rounded-md pointer-events-none" />
        <div className="absolute inset-5 border border-[#C8A96E]/25 rounded-sm pointer-events-none" />

        {/* Decorative corner ornaments */}
        <div className="absolute top-6 left-6 w-10 h-10 border-t-2 border-l-2 border-[#C8A96E]/60 rounded-tl-lg pointer-events-none" />
        <div className="absolute top-6 right-6 w-10 h-10 border-t-2 border-r-2 border-[#C8A96E]/60 rounded-tr-lg pointer-events-none" />
        <div className="absolute bottom-6 left-6 w-10 h-10 border-b-2 border-l-2 border-[#C8A96E]/60 rounded-bl-lg pointer-events-none" />
        <div className="absolute bottom-6 right-6 w-10 h-10 border-b-2 border-r-2 border-[#C8A96E]/60 rounded-br-lg pointer-events-none" />

        {/* Saudi Emblem Watermark - centered behind content */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <SaudiEmblem className="w-[45%] h-[45%]" opacity={0.04} color="#C8A96E" />
        </div>

        {/* Content layer */}
        <div className="relative z-10 h-full flex flex-col px-[8%] py-[5%]">
          
          {/* Header: Vision 2030 (left) | Title (center) | Council Logo (right) */}
          <div className="flex items-start justify-between mb-[3%]">
            <Vision2030Logo width={70} height={35} />
            <div className="text-center flex-1 px-4">
              <h1 className="text-xl md:text-2xl font-serif text-[#8B6914] tracking-wide">
                شهادة
              </h1>
              <h2 className="text-sm md:text-base font-serif text-[#8B6914]/80">
                اعتماد مهني
              </h2>
              <p className="text-xs md:text-sm text-[#8B6914]/60 mt-0.5">
                Certificate – Professional Accreditation
              </p>
            </div>
            <img 
              src={ncoshLogo} 
              alt="National Council for Occupational Safety and Health" 
              className="h-10 md:h-12 w-auto object-contain"
            />
          </div>

          {/* Divider line */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-[#C8A96E]/40 to-transparent mb-[3%]" />

          {/* Body content - scrollable area */}
          <div className="flex-1 flex flex-col justify-center space-y-[1.5%]">
            
            {/* Arabic regulatory text */}
            <p className="text-[0.6rem] md:text-[0.7rem] leading-snug text-[#5A4A2A] text-right" dir="rtl">
              {bodyAr}
            </p>

            {/* Arabic dynamic fields */}
            <div className="space-y-1 text-right" dir="rtl">
              <p className="text-xs md:text-sm text-[#5A4A2A]">
                <span className="text-[#8B6914] font-semibold">الاسم:</span>{' '}
                <span className="font-bold text-[#3A2A0A] border-b border-[#C8A96E]/30 pb-0.5">
                  {certificate.holderNameAr}
                </span>
              </p>
              <p className="text-xs md:text-sm text-[#5A4A2A]">
                <span className="text-[#8B6914] font-semibold">التصنيف:</span>{' '}
                <span className="font-bold text-[#3A2A0A] border-b border-[#C8A96E]/30 pb-0.5">
                  {classification.ar}
                </span>
              </p>
              <p className="text-xs md:text-sm text-[#5A4A2A]">
                <span className="text-[#8B6914] font-semibold">التخصص:</span>{' '}
                <span className="font-bold text-[#3A2A0A] border-b border-[#C8A96E]/30 pb-0.5">
                  {specialization.ar}
                </span>
              </p>
              <p className="text-xs md:text-sm text-[#5A4A2A]">
                <span className="text-[#8B6914] font-semibold">رقم العضوية / الاعتماد:</span>{' '}
                <span className="font-bold text-[#3A2A0A] font-mono border-b border-[#C8A96E]/30 pb-0.5">
                  {certificate.certificateNumber}
                </span>
              </p>
            </div>

            {/* Separator */}
            <div className="w-[60%] mx-auto h-px bg-[#C8A96E]/20" />

            {/* English regulatory text */}
            <p className="text-[0.45rem] md:text-[0.6rem] leading-snug text-[#6A5A3A]" dir="ltr">
              {bodyEn}
            </p>

            {/* English dynamic fields */}
            <div className="space-y-1" dir="ltr">
              <p className="text-[0.6rem] md:text-xs text-[#6A5A3A]">
                <span className="text-[#8B6914] font-semibold">Name:</span>{' '}
                <span className="font-bold text-[#3A2A0A] border-b border-[#C8A96E]/30 pb-0.5">
                  {certificate.holderName}
                </span>
              </p>
              <p className="text-[0.6rem] md:text-xs text-[#6A5A3A]">
                <span className="text-[#8B6914] font-semibold">Classification:</span>{' '}
                <span className="font-bold text-[#3A2A0A] border-b border-[#C8A96E]/30 pb-0.5">
                  {classification.en}
                </span>
              </p>
              <p className="text-[0.6rem] md:text-xs text-[#6A5A3A]">
                <span className="text-[#8B6914] font-semibold">Specialization:</span>{' '}
                <span className="font-bold text-[#3A2A0A] border-b border-[#C8A96E]/30 pb-0.5">
                  {specialization.en}
                </span>
              </p>
              <p className="text-[0.6rem] md:text-xs text-[#6A5A3A]">
                <span className="text-[#8B6914] font-semibold">Membership / Accreditation Number:</span>{' '}
                <span className="font-bold text-[#3A2A0A] font-mono border-b border-[#C8A96E]/30 pb-0.5">
                  {certificate.certificateNumber}
                </span>
              </p>
            </div>
          </div>

          {/* Footer: Dates, Secretary General, QR Code */}
          <div className="mt-auto pt-[2%]">
            <div className="w-full h-px bg-gradient-to-r from-transparent via-[#C8A96E]/40 to-transparent mb-[2%]" />
            
            <div className="flex items-end justify-between">
              {/* Left: Validity dates */}
              <div className="space-y-0.5">
                <p className="text-[0.5rem] md:text-[0.6rem] text-[#6A5A3A]">
                  <span className="text-[#8B6914]">تاريخ الإصدار / Issue Date:</span>{' '}
                  {format(certificate.issueDate, 'dd/MM/yyyy', { locale })}
                </p>
                <p className="text-[0.5rem] md:text-[0.6rem] text-[#6A5A3A]">
                  <span className="text-[#8B6914]">تاريخ الانتهاء / Expiry Date:</span>{' '}
                  {format(certificate.expiryDate, 'dd/MM/yyyy', { locale })}
                </p>
              </div>

              {/* Center: Secretary General */}
              <div className="text-center">
                <div className="w-20 md:w-24 border-b border-[#8B6914]/40 mb-1" />
                <p className="text-[0.5rem] md:text-[0.6rem] text-[#8B6914]" dir="rtl">
                  الأمين العام
                </p>
                <p className="text-[0.45rem] md:text-[0.55rem] text-[#8B6914]/70">
                  Secretary General
                </p>
              </div>

              {/* Right: QR Code */}
              <div className="flex flex-col items-center">
                <div className="bg-white p-1 rounded border border-[#C8A96E]/30 shadow-sm">
                  <QRCodeGenerator value={verificationUrl} size={56} />
                </div>
                <p className="text-[0.4rem] md:text-[0.5rem] text-[#8B6914]/60 mt-0.5">
                  {isRTL ? 'مسح للتحقق' : 'Scan to Verify'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}