import { useState } from 'react';
import { Download, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { User } from '@/contexts/UserContext';
import { toast } from 'sonner';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

interface IDCardData {
  fullName: string;
  fullNameAr: string;
  jobTitle: string;
  jobTitleAr: string;
  jobCode: string;
  membershipNumber: string;
  verificationUrl: string;
}

interface IDCardDownloadButtonProps {
  user: User;
  idCardData: IDCardData;
}

export function IDCardDownloadButton({ user, idCardData }: IDCardDownloadButtonProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  const [isGenerating, setIsGenerating] = useState(false);

  const generateIDCardPDF = async () => {
    setIsGenerating(true);

    try {
      const element = document.getElementById('virtual-id-card');
      if (!element) {
        throw new Error('Card element not found');
      }

      const canvas = await html2canvas(element, {
        scale: 3,
        useCORS: true,
        backgroundColor: null,
      });

      const imgData = canvas.toDataURL('image/png');

      const W = 85.6;
      const H = 53.98;
      const doc = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: [W, H],
      });

      doc.addImage(imgData, 'PNG', 0, 0, W, H);
      doc.save(`NCOSH-ID-${idCardData.fullName.replace(/\s+/g, '-')}.pdf`);
      toast.success(isRTL ? 'تم تحميل البطاقة بنجاح' : 'ID card downloaded successfully');
    } catch (error) {
      console.error('Error generating ID card:', error);
      toast.error(isRTL ? 'فشل في تحميل البطاقة' : 'Failed to download ID card');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={generateIDCardPDF}
      disabled={isGenerating}
    >
      {isGenerating ? (
        <Loader2 className="w-4 h-4 me-2 animate-spin" />
      ) : (
        <Download className="w-4 h-4 me-2" />
      )}
      {isRTL ? 'تحميل البطاقة' : 'Download ID'}
    </Button>
  );
}
