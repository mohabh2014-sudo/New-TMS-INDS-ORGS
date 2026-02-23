import { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Loader2, CheckCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Certificate } from '@/contexts/CertificateContext';
import { jsPDF } from 'jspdf';
import { format } from 'date-fns';
import { generateQRCodeDataURL } from './QRCodeGenerator';

interface OrganizationCertificateDownloadButtonProps {
  certificate: Certificate;
}

export function OrganizationCertificateDownloadButton({ 
  certificate, 
}: OrganizationCertificateDownloadButtonProps) {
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

      // Set background - Teal theme for organizations
      doc.setFillColor(240, 253, 250); // Teal-50 equivalent
      doc.rect(0, 0, 297, 210, 'F');

      // Add border
      doc.setDrawColor(13, 148, 136); // Teal-600
      doc.setLineWidth(2);
      doc.rect(10, 10, 277, 190);
      doc.rect(15, 15, 267, 180);

      // Header
      doc.setFontSize(28);
      doc.setTextColor(17, 94, 89); // Teal-800
      doc.text('NCOSH', 148.5, 35, { align: 'center' });
      
      doc.setFontSize(12);
      doc.setTextColor(15, 118, 110); // Teal-700
      doc.text('National Center of Occupational Safety and Health', 148.5, 45, { align: 'center' });

      // Certificate Title
      doc.setFontSize(24);
      doc.setTextColor(19, 78, 74); // Teal-900
      doc.text('ACCREDITATION LICENSE', 148.5, 62, { align: 'center' });

      // Certification text
      doc.setFontSize(12);
      doc.setTextColor(17, 94, 89);
      doc.text('This is to certify that the establishment', 148.5, 78, { align: 'center' });

      // Organization name
      doc.setFontSize(20);
      doc.setTextColor(19, 78, 74);
      doc.text(certificate.organizationInfo?.nameEn || '', 148.5, 92, { align: 'center' });

      // CR Number and Location
      doc.setFontSize(10);
      doc.setTextColor(17, 94, 89);
      doc.text(`CR: ${certificate.organizationInfo?.crNumber} | ${certificate.organizationInfo?.region}, ${certificate.organizationInfo?.city}`, 148.5, 102, { align: 'center' });

      // Track
      doc.setFontSize(12);
      doc.setTextColor(17, 94, 89);
      doc.text('has been officially accredited for', 148.5, 115, { align: 'center' });
      
      doc.setFontSize(16);
      doc.setTextColor(19, 78, 74);
      doc.text(certificate.organizationTrackNameEn || '', 148.5, 128, { align: 'center' });

      // Dates
      doc.setFontSize(10);
      doc.setTextColor(17, 94, 89);
      doc.text(`Issue Date: ${format(certificate.issueDate, 'MMMM d, yyyy')}`, 60, 148, { align: 'center' });
      doc.text(`Expiry Date: ${format(certificate.expiryDate, 'MMMM d, yyyy')}`, 237, 148, { align: 'center' });

      // License Number
      doc.setFontSize(10);
      doc.text(`License No: ${certificate.certificateNumber}`, 60, 160, { align: 'center' });

      // Authorized Person
      if (certificate.authorizedPerson) {
        doc.text(`Authorized Person: ${certificate.authorizedPerson.name} (${certificate.authorizedPerson.position})`, 60, 172, { align: 'center' });
      }

      // Generate and add QR Code
      const verificationUrl = `https://ncosh.gov.sa/verify/${certificate.verificationCode}`;
      const qrCodeDataUrl = await generateQRCodeDataURL(verificationUrl, 200);
      
      if (qrCodeDataUrl) {
        doc.addImage(qrCodeDataUrl, 'PNG', 213, 155, 25, 25);
        doc.setFontSize(8);
        doc.text('Scan to Verify', 225.5, 184, { align: 'center' });
      }

      // Verification code text
      doc.setFontSize(8);
      doc.text(`Verification: ${certificate.verificationCode}`, 148.5, 195, { align: 'center' });

      // Save PDF
      doc.save(`NCOSH-License-${certificate.certificateNumber}.pdf`);
      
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
        className="w-full bg-teal-600 hover:bg-teal-700"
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
            {isRTL ? 'تحميل رخصة الاعتماد PDF' : 'Download Accreditation License PDF'}
          </>
        )}
      </Button>
    </motion.div>
  );
}