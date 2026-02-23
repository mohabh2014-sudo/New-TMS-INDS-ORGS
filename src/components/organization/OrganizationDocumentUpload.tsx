import { useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/contexts/LanguageContext';
import { Paperclip, Upload, X, CheckCircle, AlertCircle, FileText, Image } from 'lucide-react';

export interface OrganizationDocument {
  id: string;
  type: string;
  typeEn: string;
  typeAr: string;
  descriptionEn: string;
  descriptionAr: string;
  file: File | null;
  name: string;
  isRequired: boolean;
  maxSize: number;
  allowedFormats: string[];
}

interface OrganizationDocumentUploadProps {
  documents: OrganizationDocument[];
  onDocumentsChange: (documents: OrganizationDocument[]) => void;
  errors?: Record<string, string>;
}

export function OrganizationDocumentUpload({ 
  documents, 
  onDocumentsChange, 
  errors
}: OrganizationDocumentUploadProps) {
  const { isRTL } = useLanguage();
  const fileInputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const handleFileChange = (docId: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const doc = documents.find(d => d.id === docId);
    if (!doc) return;

    // Validate file size
    if (file.size > doc.maxSize * 1024 * 1024) {
      return;
    }

    // Validate file format
    const ext = file.name.split('.').pop()?.toLowerCase();
    if (!ext || !doc.allowedFormats.includes(ext)) {
      return;
    }

    onDocumentsChange(
      documents.map(d => 
        d.id === docId 
          ? { ...d, file, name: file.name } 
          : d
      )
    );
  };

  const handleRemoveFile = (docId: string) => {
    onDocumentsChange(
      documents.map(d => 
        d.id === docId 
          ? { ...d, file: null, name: '' } 
          : d
      )
    );
    // Reset file input
    if (fileInputRefs.current[docId]) {
      fileInputRefs.current[docId]!.value = '';
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const isImageDocument = (doc: OrganizationDocument) => {
    return doc.allowedFormats.some(f => ['png', 'jpg', 'jpeg', 'webp'].includes(f));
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
            ? 'ارفع المستندات المطلوبة لإكمال طلب الاعتماد'
            : 'Upload the required documents to complete your accreditation application'
          }
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        {documents.map((doc) => {
          const hasError = errors?.[doc.id];
          const isImage = isImageDocument(doc);

          return (
            <div 
              key={doc.id}
              className={`p-4 rounded-lg border-2 border-dashed transition-colors ${
                hasError 
                  ? 'border-destructive bg-destructive/5' 
                  : doc.file 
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
                  <p className="text-xs text-muted-foreground mb-2">
                    {isRTL ? doc.descriptionAr : doc.descriptionEn}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {isRTL ? 'الصيغ المسموحة:' : 'Allowed formats:'} {doc.allowedFormats.join(', ').toUpperCase()} • 
                    {isRTL ? ' الحد الأقصى:' : ' Max:'} {doc.maxSize}MB
                  </p>
                </div>

                <div className="shrink-0">
                  {doc.file ? (
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-2 px-3 py-2 bg-green-500/10 rounded-lg">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <div className="text-sm">
                          <p className="font-medium truncate max-w-[150px]">{doc.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {formatFileSize(doc.file.size)}
                          </p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleRemoveFile(doc.id)}
                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ) : (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => fileInputRefs.current[doc.id]?.click()}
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
                  accept={doc.allowedFormats.map(f => `.${f}`).join(',')}
                  onChange={handleFileChange(doc.id)}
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
