import { useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAccountDocuments } from '@/contexts/AccountDocumentsContext';
import { AccountDocumentSelector, DocumentSelection } from './AccountDocumentSelector';
import { getAccountDocumentType, isDocumentReusable } from '@/lib/documentTypeMapping';
import { Paperclip, Upload, X, CheckCircle, AlertCircle, FileText, Image, Info } from 'lucide-react';

// Generic document interface that works for both IND and ORG
export interface GenericDocument {
  id: string;
  documentType: string;
  typeEn: string;
  typeAr: string;
  descriptionEn?: string;
  descriptionAr?: string;
  isRequired: boolean;
  maxSize?: number;
  allowedFormats?: string[];
  // For IND documents
  files?: Array<{ id: string; name: string; type: string; size: number }>;
  // For ORG documents
  file?: File | null;
  name?: string;
}

export interface EnhancedDocumentSelection {
  documentType: string;
  source: 'account' | 'upload';
  accountDocumentId?: string;
  accountDocumentVersion?: number;
  confirmed?: boolean;
  uploadedFile?: File | null;
  uploadedFileName?: string;
}

interface EnhancedDocumentUploadProps {
  documents: GenericDocument[];
  ownerType: 'IND' | 'ORG';
  userId: string;
  trackId: string;
  selections: EnhancedDocumentSelection[];
  onSelectionsChange: (selections: EnhancedDocumentSelection[]) => void;
  onDocumentUpload: (documentId: string, file: File) => void;
  onDocumentRemove: (documentId: string) => void;
  errors?: Record<string, string>;
}

export function EnhancedDocumentUpload({
  documents,
  ownerType,
  userId,
  trackId,
  selections,
  onSelectionsChange,
  onDocumentUpload,
  onDocumentRemove,
  errors,
}: EnhancedDocumentUploadProps) {
  const { language } = useLanguage();
  const { getDocumentById } = useAccountDocuments();
  const isRTL = language === 'ar';
  const fileInputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const getSelection = (docType: string): EnhancedDocumentSelection | undefined => {
    return selections.find(s => s.documentType === docType);
  };

  const updateSelection = (docType: string, update: Partial<EnhancedDocumentSelection>) => {
    const existing = selections.find(s => s.documentType === docType);
    if (existing) {
      onSelectionsChange(
        selections.map(s =>
          s.documentType === docType ? { ...s, ...update } : s
        )
      );
    } else {
      onSelectionsChange([
        ...selections,
        { documentType: docType, source: 'upload', ...update },
      ]);
    }
  };

  const handleAccountSelection = (docType: string, selection: DocumentSelection | null) => {
    if (!selection) {
      // Remove selection
      onSelectionsChange(selections.filter(s => s.documentType !== docType));
      return;
    }

    // Get document version if account source
    let version: number | undefined;
    if (selection.source === 'account' && selection.accountDocumentId) {
      const accDoc = getDocumentById(selection.accountDocumentId);
      version = accDoc?.version;
    }

    updateSelection(docType, {
      source: selection.source,
      accountDocumentId: selection.accountDocumentId,
      accountDocumentVersion: version,
      confirmed: selection.confirmed,
      // Clear upload data if switching to account
      uploadedFile: selection.source === 'account' ? undefined : undefined,
      uploadedFileName: selection.source === 'account' ? undefined : undefined,
    });
  };

  const handleFileChange = (docId: string, docType: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const doc = documents.find(d => d.id === docId);
    if (!doc) return;

    // Validate file size
    const maxSize = doc.maxSize || 10;
    if (file.size > maxSize * 1024 * 1024) {
      return;
    }

    // Validate file format
    if (doc.allowedFormats && doc.allowedFormats.length > 0) {
      const ext = file.name.split('.').pop()?.toLowerCase();
      if (!ext || !doc.allowedFormats.includes(ext)) {
        return;
      }
    }

    // Update selection
    updateSelection(docType, {
      source: 'upload',
      uploadedFile: file,
      uploadedFileName: file.name,
      accountDocumentId: undefined,
      accountDocumentVersion: undefined,
    });

    // Notify parent
    onDocumentUpload(docId, file);
  };

  const handleRemoveFile = (docId: string, docType: string) => {
    updateSelection(docType, {
      uploadedFile: undefined,
      uploadedFileName: undefined,
    });
    onDocumentRemove(docId);

    // Reset file input
    if (fileInputRefs.current[docId]) {
      fileInputRefs.current[docId]!.value = '';
    }
  };

  const triggerFileInput = (docId: string) => {
    fileInputRefs.current[docId]?.click();
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const isImageDocument = (doc: GenericDocument) => {
    return doc.allowedFormats?.some(f => ['png', 'jpg', 'jpeg', 'webp'].includes(f)) || false;
  };

  // Get current uploaded file for a document
  const getUploadedFile = (doc: GenericDocument): { name: string; size: number } | null => {
    // Check from selection first
    const selection = getSelection(doc.documentType);
    if (selection?.uploadedFile) {
      return { name: selection.uploadedFile.name, size: selection.uploadedFile.size };
    }
    if (selection?.uploadedFileName) {
      return { name: selection.uploadedFileName, size: 0 };
    }
    // Check from document itself (for existing uploads)
    if (doc.files && doc.files.length > 0) {
      return { name: doc.files[0].name, size: doc.files[0].size };
    }
    if (doc.file) {
      return { name: doc.name || doc.file.name, size: doc.file.size };
    }
    return null;
  };

  return (
    <Card className="glass-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Paperclip className="w-5 h-5 text-primary" />
          {isRTL ? 'المرفقات المطلوبة' : 'Required Attachments'}
        </CardTitle>
        <p className="text-sm text-muted-foreground mt-1">
          {isRTL
            ? 'يمكنك استخدام المستندات المحفوظة في حسابك أو رفع ملفات جديدة'
            : 'You can use saved documents from your account or upload new files'}
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        {documents.map((doc) => {
          const hasError = errors?.[doc.id] || errors?.[doc.documentType];
          const isReusable = isDocumentReusable(doc.documentType, ownerType);
          const accountDocType = getAccountDocumentType(doc.documentType, ownerType);
          const selection = getSelection(doc.documentType);
          const uploadedFile = getUploadedFile(doc);
          const isImage = isImageDocument(doc);

          // For reusable documents, show AccountDocumentSelector
          if (isReusable && accountDocType) {
            return (
              <div key={doc.id} className={hasError ? 'ring-1 ring-destructive rounded-lg' : ''}>
                <AccountDocumentSelector
                  documentType={accountDocType}
                  documentTypeEn={doc.typeEn}
                  documentTypeAr={doc.typeAr}
                  isRequired={doc.isRequired}
                  userId={userId}
                  ownerType={ownerType}
                  trackId={trackId}
                  selection={selection ? {
                    documentType: accountDocType,
                    source: selection.source,
                    accountDocumentId: selection.accountDocumentId,
                    confirmed: selection.confirmed,
                  } : null}
                  onSelectionChange={(sel) => handleAccountSelection(doc.documentType, sel)}
                  onUploadClick={() => triggerFileInput(doc.id)}
                  uploadedFileName={selection?.uploadedFileName || uploadedFile?.name}
                />
                <input
                  ref={el => fileInputRefs.current[doc.id] = el}
                  type="file"
                  accept={doc.allowedFormats?.map(f => `.${f}`).join(',') || '*'}
                  onChange={handleFileChange(doc.id, doc.documentType)}
                  className="hidden"
                />
                {hasError && (
                  <div className="flex items-center gap-2 mt-2 px-4 text-destructive">
                    <AlertCircle className="w-4 h-4" />
                    <p className="text-sm">{hasError}</p>
                  </div>
                )}
              </div>
            );
          }

          // For non-reusable documents, show standard upload UI
          return (
            <div
              key={doc.id}
              className={`p-4 rounded-lg border-2 border-dashed transition-colors ${
                hasError
                  ? 'border-destructive bg-destructive/5'
                  : uploadedFile
                    ? 'border-green-500/50 bg-green-500/5'
                    : 'border-border hover:border-primary/50'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    {isImage ? (
                      <Image className="w-4 h-4 text-muted-foreground" />
                    ) : (
                      <FileText className="w-4 h-4 text-muted-foreground" />
                    )}
                    <span className="font-medium text-sm">
                      {isRTL ? doc.typeAr : doc.typeEn}
                    </span>
                    {doc.isRequired ? (
                      <Badge variant="destructive" className="text-xs">
                        {isRTL ? 'مطلوب' : 'Required'}
                      </Badge>
                    ) : (
                      <Badge variant="secondary" className="text-xs">
                        {isRTL ? 'اختياري' : 'Optional'}
                      </Badge>
                    )}
                  </div>
                  {(doc.descriptionEn || doc.descriptionAr) && (
                    <p className="text-xs text-muted-foreground mb-2">
                      {isRTL ? doc.descriptionAr : doc.descriptionEn}
                    </p>
                  )}
                  {doc.allowedFormats && doc.allowedFormats.length > 0 && (
                    <p className="text-xs text-muted-foreground">
                      {isRTL ? 'الصيغ المسموحة:' : 'Allowed formats:'} {doc.allowedFormats.join(', ').toUpperCase()}
                      {doc.maxSize && (
                        <>
                          {' • '}
                          {isRTL ? 'الحد الأقصى:' : 'Max:'} {doc.maxSize}MB
                        </>
                      )}
                    </p>
                  )}
                  {doc.documentType === 'personal_photo' && (
                    <p className="text-xs text-amber-600 dark:text-amber-400 mt-2 flex items-center gap-1">
                      <Info className="w-3 h-3" />
                      {isRTL 
                        ? 'سيتم استخدام هذه الصورة في بطاقة الهوية الافتراضية الخاصة بك. رفع الصورة اختياري.'
                        : 'This photo will be used for your Virtual ID Card. Uploading is optional.'}
                    </p>
                  )}
                </div>

                <div className="shrink-0">
                  {uploadedFile ? (
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-2 px-3 py-2 bg-green-500/10 rounded-lg">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <div className="text-sm">
                          <p className="font-medium truncate max-w-[150px]">{uploadedFile.name}</p>
                          {uploadedFile.size > 0 && (
                            <p className="text-xs text-muted-foreground">
                              {formatFileSize(uploadedFile.size)}
                            </p>
                          )}
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleRemoveFile(doc.id, doc.documentType)}
                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ) : (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => triggerFileInput(doc.id)}
                      className="gap-2"
                    >
                      <Upload className="w-4 h-4" />
                      {isRTL ? 'رفع' : 'Upload'}
                    </Button>
                  )}
                </div>

                <input
                  ref={el => fileInputRefs.current[doc.id] = el}
                  type="file"
                  accept={doc.allowedFormats?.map(f => `.${f}`).join(',') || '*'}
                  onChange={handleFileChange(doc.id, doc.documentType)}
                  className="hidden"
                />
              </div>

              {hasError && (
                <div className="flex items-center gap-2 mt-2 text-destructive">
                  <AlertCircle className="w-4 h-4" />
                  <p className="text-sm">{hasError}</p>
                </div>
              )}
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}

// Validation helper for document selections
export function validateDocumentSelections(
  documents: GenericDocument[],
  selections: EnhancedDocumentSelection[],
  isRTL: boolean
): { isValid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};
  let isValid = true;

  documents.forEach(doc => {
    if (!doc.isRequired) return;

    const selection = selections.find(s => s.documentType === doc.documentType);

    if (!selection) {
      errors[doc.documentType] = isRTL
        ? `${doc.typeAr} مطلوب`
        : `${doc.typeEn} is required`;
      isValid = false;
      return;
    }

    if (selection.source === 'account') {
      if (!selection.accountDocumentId) {
        errors[doc.documentType] = isRTL
          ? 'يرجى اختيار مستند من حسابك'
          : 'Please select a document from your account';
        isValid = false;
      } else if (selection.confirmed === false) {
        errors[doc.documentType] = isRTL
          ? 'يرجى تأكيد صلاحية المستند'
          : 'Please confirm the document is valid';
        isValid = false;
      }
    } else if (selection.source === 'upload') {
      if (!selection.uploadedFile && !selection.uploadedFileName) {
        errors[doc.documentType] = isRTL
          ? `${doc.typeAr} مطلوب`
          : `${doc.typeEn} is required`;
        isValid = false;
      }
    }
  });

  return { isValid, errors };
}
