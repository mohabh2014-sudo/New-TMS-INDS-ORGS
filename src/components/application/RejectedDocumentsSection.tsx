import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Send, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { DocumentRejection, Application, ApplicationDocument } from '@/contexts/ApplicationContext';
import { RejectedDocumentCard } from './RejectedDocumentCard';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface RejectedDocumentsSectionProps {
  application: Application;
  scrollToDocumentId?: string | null;
  onResubmit: (updatedFiles: Record<string, File>) => void;
  isSubmitting?: boolean;
}

export function RejectedDocumentsSection({
  application,
  scrollToDocumentId,
  onResubmit,
  isSubmitting = false,
}: RejectedDocumentsSectionProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  const [uploadedFiles, setUploadedFiles] = useState<Record<string, File>>({});
  const cardRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const rejectedDocuments = application.rejectedDocuments || [];

  // Find original file names from application documents
  const getOriginalFileName = (documentId: string): string | undefined => {
    const doc = application.documents.find((d: ApplicationDocument) => d.id === documentId);
    return doc?.files[0]?.name;
  };

  useEffect(() => {
    if (scrollToDocumentId && cardRefs.current[scrollToDocumentId]) {
      setTimeout(() => {
        cardRefs.current[scrollToDocumentId]?.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        });
      }, 500);
    }
  }, [scrollToDocumentId]);

  const handleFileUpload = (documentId: string, file: File | null) => {
    setUploadedFiles((prev) => {
      if (file === null) {
        const newFiles = { ...prev };
        delete newFiles[documentId];
        return newFiles;
      }
      return { ...prev, [documentId]: file };
    });
  };

  const handleResubmit = () => {
    onResubmit(uploadedFiles);
  };

  const allDocumentsUploaded = rejectedDocuments.every(
    (doc) => uploadedFiles[doc.documentId]
  );

  const uploadedCount = Object.keys(uploadedFiles).length;
  const totalCount = rejectedDocuments.length;

  if (rejectedDocuments.length === 0) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      {/* Header Card */}
      <div className="glass-card p-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center flex-shrink-0">
            <AlertTriangle className="w-6 h-6 text-destructive" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold mb-1">
              {isRTL ? 'المستندات المرفوضة' : 'Rejected Documents'}
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              {isRTL
                ? 'تم رفض بعض المستندات ويلزم تحديثها. يرجى مراجعة الملاحظات وإعادة رفع المستندات المطلوبة.'
                : 'Some documents were rejected and need to be updated. Please review the notes and re-upload the required documents.'}
            </p>
            
            {/* Progress indicator */}
            <div className="flex items-center gap-3">
              <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-primary to-success rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${(uploadedCount / totalCount) * 100}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
              <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">
                {uploadedCount} / {totalCount}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Rejected Document Cards */}
      <div className="space-y-4">
        {rejectedDocuments.map((rejection, index) => (
          <motion.div
            key={rejection.documentId}
            initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <RejectedDocumentCard
              ref={(el) => {
                cardRefs.current[rejection.documentId] = el;
              }}
              rejection={rejection}
              currentFileName={getOriginalFileName(rejection.documentId)}
              onFileUpload={handleFileUpload}
              uploadedFile={uploadedFiles[rejection.documentId]}
              isHighlighted={scrollToDocumentId === rejection.documentId}
            />
          </motion.div>
        ))}
      </div>

      {/* Submit Button */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-card p-6"
      >
        <Button
          onClick={handleResubmit}
          disabled={!allDocumentsUploaded || isSubmitting}
          className={cn(
            "w-full h-12 text-base font-medium",
            allDocumentsUploaded && "bg-gradient-to-r from-primary to-success hover:opacity-90"
          )}
          size="lg"
        >
          {isSubmitting ? (
            <span className="flex items-center gap-2">
              <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              {isRTL ? 'جاري الإرسال...' : 'Submitting...'}
            </span>
          ) : allDocumentsUploaded ? (
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5" />
              {isRTL ? 'إعادة إرسال المستندات' : 'Resubmit Documents'}
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <Send className="w-5 h-5" />
              {isRTL ? 'إعادة إرسال المستندات' : 'Resubmit Documents'}
            </span>
          )}
        </Button>
        
        {!allDocumentsUploaded && (
          <p className="text-xs text-muted-foreground text-center mt-3">
            {isRTL
              ? `يرجى رفع جميع المستندات المطلوبة (${totalCount - uploadedCount} متبقي)`
              : `Please upload all required documents (${totalCount - uploadedCount} remaining)`}
          </p>
        )}
      </motion.div>
    </motion.div>
  );
}
