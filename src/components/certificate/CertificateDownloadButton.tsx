import { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Loader2, CheckCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Certificate } from '@/contexts/CertificateContext';
import { jsPDF } from 'jspdf';
import { format } from 'date-fns';
import { generateQRCodeDataURL } from './QRCodeGenerator';

interface CertificateDownloadButtonProps {
  certificate: Certificate;
  trackName: string;
  trackNameAr: string;
}

export function CertificateDownloadButton({ 
  certificate, 
  trackName,
  trackNameAr,
}: CertificateDownloadButtonProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  const [isGenerating, setIsGenerating] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const generatePDF = async () => {
    setIsGenerating(true);
    
    try {
      // Create PDF document (A4 landscape for certificate)
      const doc = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4',
      });

      // Set background
      doc.setFillColor(255, 251, 235); // Amber-50 equivalent
      doc.rect(0, 0, 297, 210, 'F');

      // Add border
      doc.setDrawColor(217, 119, 6); // Amber-600
      doc.setLineWidth(2);
      doc.rect(10, 10, 277, 190);
      doc.rect(15, 15, 267, 180);

      // Header
      doc.setFontSize(28);
      doc.setTextColor(146, 64, 14); // Amber-800
      doc.text('NCOSH', 148.5, 35, { align: 'center' });
      
      doc.setFontSize(12);
      doc.setTextColor(180, 83, 9); // Amber-700
      doc.text('National Center of Occupational Safety and Health', 148.5, 45, { align: 'center' });

      // Certificate Title
      doc.setFontSize(24);
      doc.setTextColor(120, 53, 15); // Amber-900
      doc.text('Certificate of Accreditation', 148.5, 65, { align: 'center' });

      // Certification text
      doc.setFontSize(12);
      doc.setTextColor(146, 64, 14);
      doc.text('This is to certify that', 148.5, 85, { align: 'center' });

      // Holder name
      doc.setFontSize(22);
      doc.setTextColor(120, 53, 15);
      doc.text(certificate.holderName, 148.5, 100, { align: 'center' });

      // Track
      doc.setFontSize(12);
      doc.setTextColor(146, 64, 14);
      doc.text('has successfully completed the requirements for', 148.5, 115, { align: 'center' });
      
      doc.setFontSize(16);
      doc.setTextColor(120, 53, 15);
      doc.text(trackName, 148.5, 128, { align: 'center' });

      // Dates
      doc.setFontSize(10);
      doc.setTextColor(146, 64, 14);
      doc.text(`Issue Date: ${format(certificate.issueDate, 'MMMM d, yyyy')}`, 60, 150, { align: 'center' });
      doc.text(`Expiry Date: ${format(certificate.expiryDate, 'MMMM d, yyyy')}`, 237, 150, { align: 'center' });

      // Certificate Number
      doc.setFontSize(10);
      doc.text(`Certificate No: ${certificate.certificateNumber}`, 60, 165, { align: 'center' });

      // Generate and add QR Code
      const verificationUrl = `https://ncosh.gov.sa/verify/${certificate.verificationCode}`;
      const qrCodeDataUrl = await generateQRCodeDataURL(verificationUrl, 200);
      
      if (qrCodeDataUrl) {
        doc.addImage(qrCodeDataUrl, 'PNG', 213, 158, 25, 25);
        doc.setFontSize(8);
        doc.text('Scan to Verify', 225.5, 187, { align: 'center' });
      }

      // Verification code text
      doc.setFontSize(8);
      doc.text(`Verification: ${certificate.verificationCode}`, 148.5, 195, { align: 'center' });

      // Save PDF
      doc.save(`NCOSH-Certificate-${certificate.certificateNumber}.pdf`);
      
      setIsComplete(true);
      setTimeout(() => setIsComplete(false), 2000);
    } catch (error) {
      console.error('Failed to generate PDF:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <Button
        onClick={generatePDF}
        disabled={isGenerating}
        className="w-full"
        size="lg"
      >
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
