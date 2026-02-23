import { useState, useRef } from 'react';
import { Upload, FileText, Calendar, AlertTriangle, X } from 'lucide-react';
import { format } from 'date-fns';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { DatePicker } from '@/components/ui/date-picker';
import { useLanguage } from '@/contexts/LanguageContext';
import { AccountDocument, DocumentFile, useAccountDocuments } from '@/contexts/AccountDocumentsContext';
import { getDocumentTypeDefinition } from '@/lib/documentClassification';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface DocumentReplaceModalProps {
  document: AccountDocument | null;
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: (updatedDocument: AccountDocument) => void;
}

export function DocumentReplaceModal({
  document,
  isOpen,
  onClose,
  onSuccess,
}: DocumentReplaceModalProps) {
  const { language } = useLanguage();
  const { replaceAccountDocument } = useAccountDocuments();
  const isRTL = language === 'ar';
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [expiryDate, setExpiryDate] = useState<Date | undefined>(
    document?.expiryDate ? new Date(document.expiryDate) : undefined
  );
  const [isUploading, setIsUploading] = useState(false);

  const definition = document ? getDocumentTypeDefinition(document.documentType) : null;

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file size
    const maxSize = (definition?.maxSize || 10) * 1024 * 1024;
    if (file.size > maxSize) {
      toast.error(
        isRTL
          ? `حجم الملف يتجاوز الحد الأقصى (${definition?.maxSize || 10} ميجابايت)`
          : `File size exceeds maximum (${definition?.maxSize || 10} MB)`
      );
      return;
    }

    // Validate file type
    const allowedFormats = definition?.allowedFormats || ['pdf', 'jpg', 'png'];
    const fileExtension = file.name.split('.').pop()?.toLowerCase();
    if (fileExtension && !allowedFormats.includes(fileExtension)) {
      toast.error(
        isRTL
          ? `نوع الملف غير مدعوم. الأنواع المسموحة: ${allowedFormats.join(', ')}`
          : `File type not supported. Allowed: ${allowedFormats.join(', ')}`
      );
      return;
    }

    setSelectedFile(file);
  };

  const handleSubmit = async () => {
    if (!document || !selectedFile) return;

    setIsUploading(true);

    try {
      // Create DocumentFile object
      const newFile: DocumentFile = {
        id: `file-${Date.now()}`,
        name: selectedFile.name,
        type: selectedFile.type,
        size: selectedFile.size,
        url: URL.createObjectURL(selectedFile),
      };

      // Replace document
      const updatedDoc = replaceAccountDocument(document.id, newFile, expiryDate);

      if (updatedDoc) {
        toast.success(
          isRTL
            ? 'تم استبدال المستند بنجاح'
            : 'Document replaced successfully'
        );
        onSuccess?.(updatedDoc);
        handleClose();
      }
    } catch (error) {
      toast.error(
        isRTL
          ? 'فشل في استبدال المستند'
          : 'Failed to replace document'
      );
    } finally {
      setIsUploading(false);
    }
  };

  const handleClose = () => {
    setSelectedFile(null);
    setExpiryDate(document?.expiryDate ? new Date(document.expiryDate) : undefined);
    onClose();
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  if (!document) return null;

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {isRTL ? 'استبدال المستند' : 'Replace Document'}
          </DialogTitle>
          <DialogDescription>
            {isRTL
              ? `تحميل نسخة جديدة من ${document.documentTypeAr}`
              : `Upload a new version of ${document.documentTypeEn}`}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Current Document Info */}
          <div className="p-3 rounded-lg bg-muted/50">
            <p className="text-sm text-muted-foreground mb-1">
              {isRTL ? 'المستند الحالي' : 'Current Document'}
            </p>
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm">{document.file?.name || 'No file'}</span>
              <span className="text-xs text-muted-foreground">
                (v{document.version})
              </span>
            </div>
          </div>

          {/* File Upload */}
          <div className="space-y-2">
            <Label>
              {isRTL ? 'ملف جديد' : 'New File'}
            </Label>
            
            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              accept={definition?.allowedFormats.map(f => `.${f}`).join(',')}
              onChange={handleFileSelect}
            />

            {!selectedFile ? (
              <div
                onClick={() => fileInputRef.current?.click()}
                className={cn(
                  'border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors',
                  'hover:border-primary hover:bg-primary/5'
                )}
              >
                <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">
                  {isRTL ? 'انقر لاختيار ملف' : 'Click to select a file'}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {definition?.allowedFormats.map(f => f.toUpperCase()).join(', ')} • 
                  {isRTL ? ` حد أقصى ${definition?.maxSize || 10} ميجابايت` : ` Max ${definition?.maxSize || 10} MB`}
                </p>
              </div>
            ) : (
              <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                <FileText className="w-5 h-5 text-primary" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{selectedFile.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatFileSize(selectedFile.size)}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setSelectedFile(null)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            )}
          </div>

          {/* Expiry Date (if applicable) */}
          {definition?.hasExpiry && (
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {isRTL ? 'تاريخ الانتهاء' : 'Expiry Date'}
              </Label>
              <DatePicker
                value={expiryDate}
                onChange={(date) => setExpiryDate(date)}
              />
              {document.expiryDate && (
                <p className="text-xs text-muted-foreground">
                  {isRTL ? 'التاريخ الحالي: ' : 'Current: '}
                  {format(new Date(document.expiryDate), 'dd MMM yyyy')}
                </p>
              )}
            </div>
          )}

          {/* Warning */}
          <div className="flex items-start gap-2 p-3 rounded-lg bg-amber-50 dark:bg-amber-900/20 text-amber-800 dark:text-amber-200">
            <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0" />
            <p className="text-xs">
              {isRTL
                ? 'سيتم الاحتفاظ بسجل الإصدارات السابقة. لا يؤثر الاستبدال على الطلبات المقدمة سابقاً.'
                : 'Previous version history will be preserved. Replacement does not affect previously submitted applications.'}
            </p>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={handleClose}>
            {isRTL ? 'إلغاء' : 'Cancel'}
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={!selectedFile || isUploading}
          >
            {isUploading
              ? (isRTL ? 'جارٍ الاستبدال...' : 'Replacing...')
              : (isRTL ? 'استبدال' : 'Replace')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
