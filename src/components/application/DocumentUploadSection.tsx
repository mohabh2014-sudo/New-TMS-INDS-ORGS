import { useState, useRef } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { ApplicationDocument, UploadedDocument } from '@/contexts/ApplicationContext';
import { Button } from '@/components/ui/button';
import { Upload, FileText, Image, X, AlertCircle, CheckCircle2, Folder } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface DocumentUploadSectionProps {
  documents: ApplicationDocument[];
  onDocumentsChange: (documents: ApplicationDocument[]) => void;
  errors?: Record<string, string>;
}

const documentLabels: Record<string, { en: string; ar: string }> = {
  national_id: { en: 'National ID', ar: 'الهوية الوطنية' },
  cv: { en: 'CV / Resume', ar: 'السيرة الذاتية' },
  training_certificate: { en: 'Training Certificates', ar: 'شهادات التدريب' },
  kawader_certificate: { 
    en: 'Kawader Professional Certificate', 
    ar: 'شهادة كوادر المهنية' 
  },
  educational_certificate: { 
    en: 'Educational Certificate', 
    ar: 'الشهادة التعليمية' 
  },
  experience_certificate: { 
    en: 'Experience Certificate', 
    ar: 'شهادة الخبرة' 
  },
  other_training: { 
    en: 'Other Training Certificates (Optional)', 
    ar: 'شهادات تدريبية أخرى (اختياري)' 
  },
  personal_photo: { 
    en: 'Personal Photo for Virtual ID Card (Optional)', 
    ar: 'الصورة الشخصية للبطاقة الافتراضية (اختياري)' 
  },
  other: { en: 'Other Documents', ar: 'مستندات أخرى' },
};

export function DocumentUploadSection({ documents, onDocumentsChange, errors }: DocumentUploadSectionProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  const [dragOver, setDragOver] = useState<string | null>(null);

  const handleFileSelect = (docType: string, files: FileList | null) => {
    if (!files || files.length === 0) return;

    const doc = documents.find(d => d.documentType === docType);
    if (!doc) return;

    const newFiles: UploadedDocument[] = [];

    Array.from(files).forEach(file => {
      const ext = file.name.split('.').pop()?.toLowerCase() || '';
      const isValidFormat = doc.allowedFormats.includes(ext);
      const isValidSize = file.size <= doc.maxSize * 1024 * 1024;

      if (isValidFormat && isValidSize) {
        newFiles.push({
          id: `file-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          name: file.name,
          type: file.type,
          size: file.size,
          uploadedAt: new Date(),
        });
      }
    });

    if (newFiles.length > 0) {
      const updatedDocs = documents.map(d => {
        if (d.documentType === docType) {
          const allowMultiple = docType === 'training_certificate' || docType === 'other_training';
          return {
            ...d,
            files: allowMultiple ? [...d.files, ...newFiles] : newFiles,
          };
        }
        return d;
      });
      onDocumentsChange(updatedDocs);
    }
  };

  const handleRemoveFile = (docType: string, fileId: string) => {
    const updatedDocs = documents.map(d => {
      if (d.documentType === docType) {
        return {
          ...d,
          files: d.files.filter(f => f.id !== fileId),
        };
      }
      return d;
    });
    onDocumentsChange(updatedDocs);
  };

  const getFileIcon = (fileName: string) => {
    const ext = fileName.split('.').pop()?.toLowerCase();
    if (['jpg', 'jpeg', 'png', 'gif', 'webp'].includes(ext || '')) {
      return <Image className="w-4 h-4 text-info" />;
    }
    return <FileText className="w-4 h-4 text-secondary" />;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.2, ease: 'easeOut' }}
      className="glass-card p-6"
    >
      <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
        <Folder className="w-5 h-5 text-primary" />
        {isRTL ? 'المستندات المطلوبة' : 'Required Documents'}
      </h3>

      <div className="space-y-6">
        {documents.map((doc) => {
          const label = documentLabels[doc.documentType] || documentLabels.other;
          const hasError = errors?.[doc.documentType];
          const hasFiles = doc.files.length > 0;

          return (
            <div key={doc.id} className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="font-medium flex items-center gap-2">
                  {isRTL ? label.ar : label.en}
                  {doc.isRequired && <span className="text-destructive">*</span>}
                </label>
                <span className="text-xs text-muted-foreground">
                  {doc.allowedFormats.map(f => f.toUpperCase()).join(', ')} • {isRTL ? 'حد أقصى' : 'Max'} {doc.maxSize}MB
                </span>
              </div>

              {/* Upload Area */}
              <div
                className={`
                  relative border-2 border-dashed rounded-lg p-6 text-center transition-all duration-200
                  ${dragOver === doc.documentType 
                    ? 'border-primary bg-primary/5' 
                    : hasError 
                      ? 'border-destructive bg-destructive/5'
                      : hasFiles
                        ? 'border-tertiary/50 bg-tertiary/5'
                        : 'border-muted-foreground/30 hover:border-primary/50'
                  }
                `}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOver(doc.documentType);
                }}
                onDragLeave={() => setDragOver(null)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragOver(null);
                  handleFileSelect(doc.documentType, e.dataTransfer.files);
                }}
              >
                <input
                  type="file"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  accept={doc.allowedFormats.map(f => `.${f}`).join(',')}
                  multiple={doc.documentType === 'training_certificate' || doc.documentType === 'other_training'}
                  onChange={(e) => handleFileSelect(doc.documentType, e.target.files)}
                />
                
                <div className="flex flex-col items-center gap-2">
                  {hasFiles ? (
                    <CheckCircle2 className="w-8 h-8 text-tertiary" />
                  ) : (
                    <Upload className={`w-8 h-8 ${hasError ? 'text-destructive' : 'text-muted-foreground'}`} />
                  )}
                  <p className="text-sm text-muted-foreground">
                    {isRTL 
                      ? 'اسحب وأفلت الملف هنا أو انقر للاختيار' 
                      : 'Drag and drop files here or click to browse'
                    }
                  </p>
                  {doc.documentType === 'personal_photo' && (
                    <p className="text-xs text-muted-foreground mt-1 text-center">
                      {isRTL 
                        ? 'ملاحظة: سيتم استخدام هذه الصورة في بطاقة الهوية الافتراضية الخاصة بك. رفع الصورة اختياري.'
                        : 'Note: This photo will be used for your Virtual ID Card. Uploading is optional.'}
                    </p>
                  )}
                </div>
              </div>

              {/* Error Message */}
              {hasError && (
                <p className="text-sm text-destructive flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />
                  {hasError}
                </p>
              )}

              {/* Uploaded Files */}
              <AnimatePresence>
                {doc.files.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-2"
                  >
                    {doc.files.map((file) => (
                      <motion.div
                        key={file.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        className="flex items-center justify-between p-3 bg-muted/30 rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          {getFileIcon(file.name)}
                          <div>
                            <p className="text-sm font-medium truncate max-w-[200px]">{file.name}</p>
                            <p className="text-xs text-muted-foreground">{formatFileSize(file.size)}</p>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemoveFile(doc.documentType, file.id)}
                          className="text-destructive hover:text-destructive hover:bg-destructive/10"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
