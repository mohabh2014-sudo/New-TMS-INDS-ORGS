import { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Loader2, CheckCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Certificate } from '@/contexts/CertificateContext';
import { jsPDF } from 'jspdf';
import { format } from 'date-fns';
import { generateQRCodeDataURL } from './QRCodeGenerator';
import { getSaudiEmblemSVGDataURL } from './SaudiEmblem';

// Regulatory text for Certificate A - General IND
const GENERAL_BODY_AR = 'استنادًا إلى قرار تنظيم المجلس الوطني للسلامة والصحة المهنية رقم 379 وتاريخ 7/7/1443 هـ، ولائحة اعتماد مزاولي خدمات السلامة والصحة المهنية رقم (……) وتاريخ 28/06/1447 هـ، بشأن وضع القواعد والضوابط والمعايير اللازمة لاعتماد ومزاولة مهن السلامة والصحة المهنية، وبعد استكمال الإجراءات النظامية واستيفاء متطلبات التأهيل والتقييم والاعتماد، فقد قرر المجلس منح:';

const GENERAL_BODY_EN = 'Based on the Regulatory Decision of the National Council for Occupational Safety and Health No. 379, dated 07/07/1443 AH, and the Regulation for the Accreditation of Practitioners of Occupational Safety and Health Services dated 28/06/1447 AH, concerning the establishment of rules, controls, and standards necessary for the accreditation and practice of Occupational Safety and Health professions, and after completing all regulatory procedures and fulfilling the requirements of qualification, assessment, and accreditation, the Council has decided to grant:';

const KAWADER_BODY_EN = 'Based on the Regulatory Decision of the National Council for Occupational Safety and Health No. 379, dated 07/07/1443 AH, and the Decision on the Localization of Occupational Safety and Health Professions No. 76509, dated 15/04/1441 AH, concerning the establishment of rules, controls, and standards necessary for the development of human capital practicing Occupational Safety and Health professions, and after completing all regulatory procedures and fulfilling the requirements of qualification, assessment, and accreditation, and in pursuit of enhancing human capital capabilities, the Council has decided to grant:';

interface OfficialCertificateDownloadProps {
  certificate: Certificate;
  trackName: string;
  trackNameAr: string;
}

export function OfficialCertificateDownload({ certificate, trackName, trackNameAr }: OfficialCertificateDownloadProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  const [isGenerating, setIsGenerating] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const isKawader = certificate.trackId?.startsWith('kawader-');

  const getClassification = () => {
    if (isKawader) {
      const isPractitioner = certificate.trackId === 'kawader-practitioner';
      return isPractitioner ? 'Practitioner' : 'Professional';
    }
    return trackName;
  };

  const generatePDF = async () => {
    setIsGenerating(true);
    try {
      const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
      const W = 297, H = 210;

      // Background - light beige
      doc.setFillColor(253, 248, 239);
      doc.rect(0, 0, W, H, 'F');

      // Double gold border
      doc.setDrawColor(200, 169, 110);
      doc.setLineWidth(1.5);
      doc.rect(8, 8, W - 16, H - 16);
      doc.setLineWidth(0.5);
      doc.rect(12, 12, W - 24, H - 24);

      // Corner ornaments
      const cornerSize = 8;
      doc.setLineWidth(1);
      // Top-left
      doc.line(14, 14, 14 + cornerSize, 14);
      doc.line(14, 14, 14, 14 + cornerSize);
      // Top-right
      doc.line(W - 14, 14, W - 14 - cornerSize, 14);
      doc.line(W - 14, 14, W - 14, 14 + cornerSize);
      // Bottom-left
      doc.line(14, H - 14, 14 + cornerSize, H - 14);
      doc.line(14, H - 14, 14, H - 14 - cornerSize);
      // Bottom-right
      doc.line(W - 14, H - 14, W - 14 - cornerSize, H - 14);
      doc.line(W - 14, H - 14, W - 14, H - 14 - cornerSize);

      // Saudi Emblem watermark (faint, center)
      try {
        const emblemDataUrl = getSaudiEmblemSVGDataURL('#D4C4A0');
        doc.addImage(emblemDataUrl, 'SVG', W / 2 - 40, H / 2 - 40, 80, 80);
      } catch (e) {
        // Watermark is optional
      }

      // Title block - centered
      // NOTE: Arabic text rendering in jsPDF requires embedded Arabic fonts for production.
      // This uses English text labels with Arabic field names for demonstration.
      doc.setFontSize(24);
      doc.setTextColor(139, 105, 20);
      doc.text('Certificate', W / 2, 32, { align: 'center' });

      doc.setFontSize(14);
      doc.setTextColor(139, 105, 20);
      doc.text('Professional Accreditation', W / 2, 42, { align: 'center' });

      // Divider
      doc.setDrawColor(200, 169, 110);
      doc.setLineWidth(0.3);
      doc.line(50, 48, W - 50, 48);

      // Council name
      doc.setFontSize(10);
      doc.setTextColor(106, 90, 58);
      doc.text('National Council for Occupational Safety and Health', W / 2, 56, { align: 'center' });

      // English body text
      const bodyText = isKawader ? KAWADER_BODY_EN : GENERAL_BODY_EN;
      doc.setFontSize(8);
      doc.setTextColor(90, 74, 42);
      const bodyLines = doc.splitTextToSize(bodyText, W - 60);
      doc.text(bodyLines, 30, 68);

      // Dynamic fields
      const fieldsStartY = 68 + bodyLines.length * 4 + 8;
      doc.setFontSize(11);
      doc.setTextColor(58, 42, 10);

      doc.setFont('helvetica', 'bold');
      doc.text(`Name: ${certificate.holderName}`, 30, fieldsStartY);
      doc.text(`Classification: ${getClassification()}`, 30, fieldsStartY + 8);
      doc.text(`Specialization: Occupational Safety and Health`, 30, fieldsStartY + 16);
      doc.text(`Membership / Accreditation Number: ${certificate.certificateNumber}`, 30, fieldsStartY + 24);
      doc.setFont('helvetica', 'normal');

      // Footer divider
      doc.setDrawColor(200, 169, 110);
      doc.setLineWidth(0.3);
      doc.line(30, H - 45, W - 30, H - 45);

      // Footer: Dates
      doc.setFontSize(8);
      doc.setTextColor(106, 90, 58);
      doc.text(`Issue Date: ${format(certificate.issueDate, 'dd/MM/yyyy')}`, 30, H - 38);
      doc.text(`Expiry Date: ${format(certificate.expiryDate, 'dd/MM/yyyy')}`, 30, H - 32);

      // Secretary General
      doc.setFontSize(8);
      doc.text('Secretary General', W / 2, H - 28, { align: 'center' });
      doc.setLineWidth(0.3);
      doc.line(W / 2 - 20, H - 32, W / 2 + 20, H - 32);

      // QR Code
      const verificationUrl = `https://ncosh.gov.sa/verify/${certificate.verificationCode}`;
      const qrDataUrl = await generateQRCodeDataURL(verificationUrl, 200);
      if (qrDataUrl) {
        doc.addImage(qrDataUrl, 'PNG', W - 55, H - 50, 22, 22);
        doc.setFontSize(6);
        doc.text('Scan to Verify', W - 44, H - 26, { align: 'center' });
      }

      // Verification code
      doc.setFontSize(6);
      doc.setTextColor(139, 105, 20);
      doc.text(`Verification: ${certificate.verificationCode}`, W / 2, H - 18, { align: 'center' });

      doc.save(`Certificate-${certificate.certificateNumber}.pdf`);
      setIsComplete(true);
      setTimeout(() => setIsComplete(false), 2000);
    } catch (error) {
      console.error('Failed to generate PDF:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <Button onClick={generatePDF} disabled={isGenerating} className="w-full" size="lg">
        {isGenerating ? (
          <>
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            {isRTL ? 'جاري إنشاء PDF...' : 'Generating PDF...'}
          </>
        ) : isComplete ? (
          <>
            <CheckCircle className="h-4 w-4 mr-2" />
            {isRTL ? 'تم التحميل!' : 'Downloaded!'}
          </>
        ) : (
          <>
            <Download className="h-4 w-4 mr-2" />
            {isRTL ? 'تحميل الشهادة PDF' : 'Download Certificate PDF'}
          </>
        )}
      </Button>
    </motion.div>
  );
}