import { useState, useRef } from 'react';
import { Plus, FileText, Upload, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { DatePicker } from '@/components/ui/date-picker';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useLanguage } from '@/contexts/LanguageContext';
import { 
  AccountDocument, 
  DocumentFile, 
  useAccountDocuments 
} from '@/contexts/AccountDocumentsContext';
import { 
  DocumentOwnerType, 
  AccountDocumentType,
  getAllAccountDocuments,
  DocumentTypeDefinition,
} from '@/lib/documentClassification';
import { AccountDocumentCard } from './AccountDocumentCard';
import { DocumentReplaceModal } from './DocumentReplaceModal';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface AccountDocumentsTabProps {
  userId: string;
  ownerType: DocumentOwnerType;
}

export function AccountDocumentsTab({ userId, ownerType }: AccountDocumentsTabProps) {
  const { language } = useLanguage();
  const { getAccountDocuments, uploadAccountDocument } = useAccountDocuments();
  const isRTL = language === 'ar';
  const fileInputRef = useRef<HTMLInputElement>(null);

  // State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [replaceDocument, setReplaceDocument] = useState<AccountDocument | null>(null);
  const [selectedDocType, setSelectedDocType] = useState<string>('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [expiryDate, setExpiryDate] = useState<Date | undefined>(undefined);
  const [isUploading, setIsUploading] = useState(false);

  // Get user's account documents
  const documents = getAccountDocuments(userId, ownerType);

  // Get available document types
  const availableDocTypes = getAllAccountDocuments(ownerType);
  const selectedDocDef = availableDocTypes.find(d => d.id === selectedDocType);

  // Get document types that user hasn't uploaded yet
  const uploadedTypes = documents.map(d => d.documentType);
  const availableToAdd = availableDocTypes.filter(d => !uploadedTypes.includes(d.id as AccountDocumentType));

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !selectedDocDef) return;

    // Validate file size
    const maxSize = selectedDocDef.maxSize * 1024 * 1024;
    if (file.size > maxSize) {
      toast.error(
        isRTL
          ? `حجم الملف يتجاوز الحد الأقصى (${selectedDocDef.maxSize} ميجابايت)`
          : `File size exceeds maximum (${selectedDocDef.maxSize} MB)`
      );
      return;
    }

    // Validate file type
    const fileExtension = file.name.split('.').pop()?.toLowerCase();
    if (fileExtension && !selectedDocDef.allowedFormats.includes(fileExtension)) {
      toast.error(
        isRTL
          ? `نوع الملف غير مدعوم. الأنواع المسموحة: ${selectedDocDef.allowedFormats.join(', ')}`
          : `File type not supported. Allowed: ${selectedDocDef.allowedFormats.join(', ')}`
      );
      return;
    }

    setSelectedFile(file);
  };

  const handleSubmitAdd = async () => {
    if (!selectedDocType || !selectedFile) return;

    setIsUploading(true);

    try {
      const newFile: DocumentFile = {
        id: `file-${Date.now()}`,
        name: selectedFile.name,
        type: selectedFile.type,
        size: selectedFile.size,
        url: URL.createObjectURL(selectedFile),
      };

      uploadAccountDocument(
        userId,
        ownerType,
        selectedDocType as AccountDocumentType,
        newFile,
        expiryDate
      );

      toast.success(
        isRTL
          ? 'تم إضافة المستند بنجاح'
          : 'Document added successfully'
      );

      handleCloseAddModal();
    } catch (error) {
      toast.error(
        isRTL
          ? 'فشل في إضافة المستند'
          : 'Failed to add document'
      );
    } finally {
      setIsUploading(false);
    }
  };

  const handleCloseAddModal = () => {
    setIsAddModalOpen(false);
    setSelectedDocType('');
    setSelectedFile(null);
    setExpiryDate(undefined);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className="space-y-6">
      {/* Info Banner */}
      <div className="flex items-start gap-3 p-4 rounded-lg bg-primary/5 border border-primary/10">
        <Info className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
        <div className="text-sm">
          <p className="font-medium text-primary mb-1">
            {isRTL ? 'المستندات القابلة لإعادة الاستخدام' : 'Reusable Documents'}
          </p>
          <p className="text-muted-foreground">
            {isRTL
              ? 'يمكن استخدام المستندات المحفوظة هنا في طلبات متعددة. يتم حفظ سجل الإصدارات.'
              : 'Documents saved here can be used across multiple applications. Version history is preserved.'}
          </p>
        </div>
      </div>

      {/* Documents List */}
      {documents.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center mx-auto mb-4">
            <FileText className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="font-medium mb-2">
            {isRTL ? 'لا توجد مستندات بعد' : 'No documents yet'}
          </h3>
          <p className="text-sm text-muted-foreground mb-4 max-w-sm mx-auto">
            {isRTL
              ? 'أضف مستنداتك هنا لإعادة استخدامها في طلبات الاعتماد'
              : 'Add your documents here to reuse them across accreditation applications'}
          </p>
          <Button onClick={() => setIsAddModalOpen(true)}>
            <Plus className="w-4 h-4 me-2" />
            {isRTL ? 'إضافة مستند' : 'Add Document'}
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-medium">
              {isRTL ? 'المستندات المحفوظة' : 'Saved Documents'}
              <span className="text-muted-foreground ms-2">({documents.length})</span>
            </h3>
            {availableToAdd.length > 0 && (
              <Button variant="outline" size="sm" onClick={() => setIsAddModalOpen(true)}>
                <Plus className="w-4 h-4 me-1" />
                {isRTL ? 'إضافة' : 'Add'}
              </Button>
            )}
          </div>

          <div className="space-y-3">
            {documents.map(doc => (
              <AccountDocumentCard
                key={doc.id}
                document={doc}
                onReplace={setReplaceDocument}
                onView={(doc) => {
                  if (doc.file?.url) {
                    window.open(doc.file.url, '_blank');
                  }
                }}
                showReuseCount
              />
            ))}
          </div>
        </div>
      )}

      {/* Add Document Modal */}
      <Dialog open={isAddModalOpen} onOpenChange={handleCloseAddModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>
              {isRTL ? 'إضافة مستند جديد' : 'Add New Document'}
            </DialogTitle>
            <DialogDescription>
              {isRTL
                ? 'اختر نوع المستند وقم برفعه'
                : 'Select document type and upload'}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            {/* Document Type Selection */}
            <div className="space-y-2">
              <Label>{isRTL ? 'نوع المستند' : 'Document Type'}</Label>
              <Select
                value={selectedDocType}
                onValueChange={(value) => {
                  setSelectedDocType(value);
                  setSelectedFile(null);
                  setExpiryDate(undefined);
                }}
              >
                <SelectTrigger>
                  <SelectValue placeholder={isRTL ? 'اختر نوع المستند' : 'Select document type'} />
                </SelectTrigger>
                <SelectContent>
                  {availableToAdd.map(docType => (
                    <SelectItem key={docType.id} value={docType.id}>
                      {isRTL ? docType.labelAr : docType.labelEn}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {selectedDocDef?.descriptionEn && (
                <p className="text-xs text-muted-foreground">
                  {isRTL ? selectedDocDef.descriptionAr : selectedDocDef.descriptionEn}
                </p>
              )}
            </div>

            {/* File Upload */}
            {selectedDocType && (
              <div className="space-y-2">
                <Label>{isRTL ? 'الملف' : 'File'}</Label>
                
                <input
                  ref={fileInputRef}
                  type="file"
                  className="hidden"
                  accept={selectedDocDef?.allowedFormats.map(f => `.${f}`).join(',')}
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
                    {selectedDocDef && (
                      <p className="text-xs text-muted-foreground mt-1">
                        {selectedDocDef.allowedFormats.map(f => f.toUpperCase()).join(', ')} • 
                        {isRTL ? ` حد أقصى ${selectedDocDef.maxSize} ميجابايت` : ` Max ${selectedDocDef.maxSize} MB`}
                      </p>
                    )}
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
                      size="sm"
                      onClick={() => setSelectedFile(null)}
                    >
                      {isRTL ? 'تغيير' : 'Change'}
                    </Button>
                  </div>
                )}
              </div>
            )}

            {/* Expiry Date */}
            {selectedDocDef?.hasExpiry && (
              <div className="space-y-2">
                <Label>{isRTL ? 'تاريخ الانتهاء (اختياري)' : 'Expiry Date (optional)'}</Label>
              <DatePicker
                value={expiryDate}
                onChange={(date) => setExpiryDate(date)}
              />
              </div>
            )}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={handleCloseAddModal}>
              {isRTL ? 'إلغاء' : 'Cancel'}
            </Button>
            <Button
              onClick={handleSubmitAdd}
              disabled={!selectedDocType || !selectedFile || isUploading}
            >
              {isUploading
                ? (isRTL ? 'جارٍ الإضافة...' : 'Adding...')
                : (isRTL ? 'إضافة' : 'Add')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Replace Document Modal */}
      <DocumentReplaceModal
        document={replaceDocument}
        isOpen={!!replaceDocument}
        onClose={() => setReplaceDocument(null)}
      />
    </div>
  );
}
