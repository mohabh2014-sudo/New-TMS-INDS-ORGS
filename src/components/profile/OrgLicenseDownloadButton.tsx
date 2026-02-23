import { useState } from 'react';
import { Download, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { toast } from 'sonner';
import jsPDF from 'jspdf';

interface OrgLicenseData {
  nameEn: string;
  nameAr: string;
  accreditationType: string;
  authorizedPerson: string;
  activityCodes: string[];
  region: string;
  licenseNumber: string;
  issueDate: string;
  expiryDate: string;
  verificationUrl: string;
}

interface OrgLicenseDownloadButtonProps {
  licenseData: OrgLicenseData;
}

export function OrgLicenseDownloadButton({ licenseData }: OrgLicenseDownloadButtonProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  const [isGenerating, setIsGenerating] = useState(false);

  const generateLicensePDF = async () => {
    setIsGenerating(true);

    try {
      // License card size in mm: 150 x 85.7 (roughly 1.75 aspect ratio)
      const doc = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: [150, 85.7],
      });

      // Background gradient simulation
      doc.setFillColor(15, 98, 254); // Primary blue
      doc.rect(0, 0, 150, 85.7, 'F');

      // Add gradient effect with overlay
      doc.setFillColor(76, 81, 191); // Secondary color overlay
      doc.rect(0, 55, 150, 30.7, 'F');

      // Security strip at top
      doc.setFillColor(200, 210, 255);
      doc.rect(0, 0, 150, 2, 'F');

      // Header
      doc.setTextColor(255, 255, 255);
      
      // NCOSH Logo placeholder
      doc.setFillColor(100, 150, 255);
      doc.roundedRect(8, 8, 16, 16, 3, 3, 'F');
      
      // NCOSH text
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text('NCOSH', 28, 16);
      
      doc.setFontSize(6);
      doc.setFont('helvetica', 'normal');
      doc.text('National Center for Occupational Safety & Health', 28, 21);

      // Accredited badge
      doc.setFillColor(100, 150, 255);
      doc.roundedRect(110, 8, 32, 8, 2, 2, 'F');
      doc.setFontSize(7);
      doc.setFont('helvetica', 'bold');
      doc.text('ACCREDITED', 118, 14);

      // Organization icon placeholder
      doc.setFillColor(100, 150, 255);
      doc.roundedRect(8, 30, 22, 22, 3, 3, 'F');
      doc.setFontSize(8);
      doc.text('ORG', 14, 44);

      // Organization name
      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      doc.text(licenseData.nameEn, 35, 38);

      // Accreditation type
      doc.setFontSize(8);
      doc.setFont('helvetica', 'normal');
      doc.text(licenseData.accreditationType, 35, 48);

      // Region
      doc.setFontSize(7);
      doc.text(`Region: ${licenseData.region}`, 35, 54);

      // QR Code placeholder
      doc.setFillColor(255, 255, 255);
      doc.roundedRect(125, 30, 18, 18, 1, 1, 'F');
      doc.setTextColor(100, 100, 100);
      doc.setFontSize(6);
      doc.text('QR CODE', 128, 41);

      // License number
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(5);
      doc.text('License No.', 125, 52);
      doc.setFontSize(6);
      doc.setFont('helvetica', 'bold');
      doc.text(licenseData.licenseNumber, 125, 56);

      // Footer section
      doc.setDrawColor(255, 255, 255);
      doc.line(8, 62, 142, 62);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(5);

      // Issue Date
      doc.text('Issue Date', 8, 68);
      doc.setFontSize(6);
      doc.setFont('helvetica', 'bold');
      doc.text(licenseData.issueDate, 8, 73);

      // Expiry Date
      doc.setFontSize(5);
      doc.setFont('helvetica', 'normal');
      doc.text('Expiry Date', 40, 68);
      doc.setFontSize(6);
      doc.setFont('helvetica', 'bold');
      doc.text(licenseData.expiryDate, 40, 73);

      // Validity
      doc.setFontSize(5);
      doc.setFont('helvetica', 'normal');
      doc.text('Validity', 72, 68);
      doc.setFontSize(6);
      doc.setFont('helvetica', 'bold');
      doc.text('3 Years', 72, 73);

      // Activity codes
      doc.setFontSize(5);
      doc.setFont('helvetica', 'normal');
      doc.text('Activity Codes: ' + licenseData.activityCodes.join(', '), 100, 73);

      // Authorized person
      doc.setFontSize(5);
      doc.setFont('helvetica', 'normal');
      doc.text(`Authorized: ${licenseData.authorizedPerson}`, 8, 80);

      // Bottom security strip
      doc.setFillColor(200, 210, 255);
      doc.rect(0, 84, 150, 1.7, 'F');

      // Save the PDF
      doc.save(`NCOSH-License-${licenseData.nameEn.replace(/\s+/g, '-')}.pdf`);

      toast.success(isRTL ? 'تم تحميل الرخصة بنجاح' : 'License downloaded successfully');
    } catch (error) {
      console.error('Error generating license:', error);
      toast.error(isRTL ? 'فشل في تحميل الرخصة' : 'Failed to download license');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={generateLicensePDF}
      disabled={isGenerating}
    >
      {isGenerating ? (
        <Loader2 className="w-4 h-4 me-2 animate-spin" />
      ) : (
        <Download className="w-4 h-4 me-2" />
      )}
      {isRTL ? 'تحميل PDF' : 'Download PDF'}
    </Button>
  );
}
