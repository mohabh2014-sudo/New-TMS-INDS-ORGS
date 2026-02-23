import { useState, useEffect, forwardRef } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, Upload, X, FileText, CheckCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { DocumentRejection } from '@/contexts/ApplicationContext';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface RejectedDocumentCardProps {
  rejection: DocumentRejection;
  currentFileName?: string;
  onFileUpload: (documentId: string, file: File) => void;
  uploadedFile?: File | null;
  isHighlighted?: boolean;
}

const documentTypeLabels: Record<string, { en: string; ar: string }> = {
  national_id: { en: 'National ID', ar: 'الهوية الوطنية' },
  cv: { en: 'CV / Resume', ar: 'السيرة الذاتية' },
  training_certificate: { en: 'Training Certificate', ar: 'شهادة التدريب' },
  cr_certificate: { en: 'Commercial Registration (CR)', ar: 'السجل التجاري' },
  cbahi_certificate: { en: 'CBAHI Certificate', ar: 'شهادة CBAHI' },
  educational_certificate: { en: 'Educational Certificate', ar: 'الشهادة التعليمية' },
  experience_certificate: { en: 'Experience Certificate', ar: 'شهادة الخبرة' },
  kawader_certificate: { en: 'Kawader Certificate', ar: 'شهادة كوادر' },
  nebosh_certificate: { en: 'NEBOSH Certificate', ar: 'شهادة NEBOSH' },
  other: { en: 'Other Document', ar: 'مستند آخر' },
};

export const RejectedDocumentCard = forwardRef<HTMLDivElement, RejectedDocumentCardProps>(
  ({ rejection, currentFileName, onFileUpload, uploadedFile, isHighlighted = false }, ref) => {
    const { language } = useLanguage();
    const isRTL = language === 'ar';
    const [isDragging, setIsDragging] = useState(false);
    const [showPulse, setShowPulse] = useState(isHighlighted);

    useEffect(() => {
      if (isHighlighted) {
        setShowPulse(true);
        const timer = setTimeout(() => setShowPulse(false), 3000);
        return () => clearTimeout(timer);
      }
    }, [isHighlighted]);

    const documentLabel = documentTypeLabels[rejection.documentType] || documentTypeLabels.other;

    const handleDragOver = (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(true);
    };

    const handleDragLeave = () => {
      setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) {
        onFileUpload(rejection.documentId, file);
      }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        onFileUpload(rejection.documentId, file);
      }
    };

    return (
      <motion.div
        ref={ref}
        id={rejection.documentId}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className={cn(
          "relative rounded-xl border-2 p-5 transition-all duration-300",
          uploadedFile
            ? "border-success/40 bg-success/5"
            : "border-destructive/30 bg-destructive/5",
          showPulse && "rejected-document-highlight"
        )}
        dir={isRTL ? 'rtl' : 'ltr'}
      >
        {/* Header */}
        <div className="flex items-start gap-3 mb-4">
          <div className={cn(
            "w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0",
            uploadedFile ? "bg-success/15" : "bg-destructive/15"
          )}>
            {uploadedFile ? (
              <CheckCircle className="w-5 h-5 text-success" />
            ) : (
              <AlertCircle className="w-5 h-5 text-destructive" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-foreground">
              {isRTL ? documentLabel.ar : documentLabel.en}
            </h4>
            <p className={cn(
              "text-sm mt-1",
              uploadedFile ? "text-success" : "text-destructive"
            )}>
              {uploadedFile 
                ? (isRTL ? 'تم رفع ملف جديد' : 'New file uploaded')
                : (isRTL ? rejection.reasonAr : rejection.reason)
              }
            </p>
          </div>
        </div>

        {/* Current/Uploaded File Info */}
        {(currentFileName || uploadedFile) && (
          <div className="mb-4 p-3 rounded-lg bg-muted/50 border border-border/50">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-muted-foreground flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-muted-foreground mb-0.5">
                  {uploadedFile 
                    ? (isRTL ? 'الملف الجديد:' : 'New file:')
                    : (isRTL ? 'الملف الحالي:' : 'Current file:')
                  }
                </p>
                <p className="text-sm font-medium truncate">
                  {uploadedFile ? uploadedFile.name : currentFileName}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Upload Area */}
        <div
          className={cn(
            "relative border-2 border-dashed rounded-lg transition-all duration-200",
            isDragging
              ? "border-primary bg-primary/5"
              : uploadedFile
                ? "border-success/40 hover:border-success/60"
                : "border-destructive/30 hover:border-primary/50"
          )}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <label className="cursor-pointer block p-4">
            <div className="flex flex-col items-center gap-2 text-center">
              <div className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center transition-colors",
                isDragging ? "bg-primary/15" : "bg-muted"
              )}>
                <Upload className={cn(
                  "w-5 h-5",
                  isDragging ? "text-primary" : "text-muted-foreground"
                )} />
              </div>
              <div>
                <p className="text-sm font-medium">
                  {isRTL ? 'انقر أو اسحب لرفع ملف جديد' : 'Click or drag to upload new file'}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  PDF, JPG, PNG (max 10MB)
                </p>
              </div>
            </div>
            <input
              type="file"
              className="hidden"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={handleFileChange}
            />
          </label>
        </div>

        {/* Remove uploaded file */}
        {uploadedFile && (
          <Button
            variant="ghost"
            size="sm"
            className="absolute top-3 end-3 h-8 w-8 p-0 text-muted-foreground hover:text-foreground"
            onClick={() => onFileUpload(rejection.documentId, null as unknown as File)}
          >
            <X className="w-4 h-4" />
          </Button>
        )}
      </motion.div>
    );
  }
);

RejectedDocumentCard.displayName = 'RejectedDocumentCard';
