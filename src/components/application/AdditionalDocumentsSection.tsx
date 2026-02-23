import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Plus, Trash2, Upload, FileText, ChevronDown, Info, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export interface AdditionalDocument {
  id: string;
  name: string;
  nameAr?: string;
  file: File | null;
  fileName?: string;
  fileSize?: number;
}

interface AdditionalDocumentsSectionProps {
  documents: AdditionalDocument[];
  onAdd: () => void;
  onUpdate: (id: string, updates: Partial<AdditionalDocument>) => void;
  onRemove: (id: string) => void;
  onFileUpload: (id: string, file: File) => void;
  maxDocuments?: number;
}

const MAX_FILE_SIZE_MB = 10;
const ALLOWED_FORMATS = ['pdf', 'jpg', 'jpeg', 'png'];

export function AdditionalDocumentsSection({
  documents,
  onAdd,
  onUpdate,
  onRemove,
  onFileUpload,
  maxDocuments = 5,
}: AdditionalDocumentsSectionProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  const [isOpen, setIsOpen] = useState(false);

  const handleFileChange = (id: string, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file size
    const fileSizeMB = file.size / (1024 * 1024);
    if (fileSizeMB > MAX_FILE_SIZE_MB) {
      alert(isRTL 
        ? `حجم الملف يجب أن يكون أقل من ${MAX_FILE_SIZE_MB} ميجابايت`
        : `File size must be less than ${MAX_FILE_SIZE_MB}MB`
      );
      return;
    }

    // Validate file format
    const ext = file.name.split('.').pop()?.toLowerCase();
    if (!ext || !ALLOWED_FORMATS.includes(ext)) {
      alert(isRTL
        ? `الصيغ المسموحة: ${ALLOWED_FORMATS.join(', ')}`
        : `Allowed formats: ${ALLOWED_FORMATS.join(', ')}`
      );
      return;
    }

    onFileUpload(id, file);
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const canAddMore = documents.length < maxDocuments;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.25 }}
    >
      <Card className="glass-card">
        <Collapsible open={isOpen} onOpenChange={setIsOpen}>
          <CardHeader className="pb-3">
            <CollapsibleTrigger asChild>
              <button className="flex items-center justify-between w-full text-left">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Plus className="w-5 h-5 text-primary" />
                  {isRTL ? 'مستندات إضافية (اختياري)' : 'Additional Documents (Optional)'}
                </CardTitle>
                <ChevronDown 
                  className={`w-5 h-5 text-muted-foreground transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} 
                />
              </button>
            </CollapsibleTrigger>
          </CardHeader>
          
          <CollapsibleContent>
            <CardContent className="space-y-4">
              {/* Info message */}
              <div className="flex items-start gap-2 p-3 rounded-lg bg-muted/50 text-sm text-muted-foreground">
                <Info className="w-4 h-4 mt-0.5 shrink-0" />
                <p>
                  {isRTL 
                    ? `يمكنك رفع ما يصل إلى ${maxDocuments} مستندات إضافية لدعم طلبك. هذه المستندات اختيارية وقد تساعد في تعزيز طلبك.`
                    : `You can upload up to ${maxDocuments} additional supporting documents to strengthen your application. These documents are optional.`
                  }
                </p>
              </div>

              {/* Document list */}
              <AnimatePresence mode="popLayout">
                {documents.map((doc, index) => (
                  <motion.div
                    key={doc.id}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="border rounded-lg p-4 space-y-3 bg-background"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-muted-foreground">
                        {isRTL ? `المستند ${index + 1}` : `Document ${index + 1}`}
                      </span>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => onRemove(doc.id)}
                        className="text-destructive hover:text-destructive hover:bg-destructive/10 h-8 px-2"
                      >
                        <Trash2 className="w-4 h-4" />
                        <span className="sr-only">{isRTL ? 'حذف' : 'Remove'}</span>
                      </Button>
                    </div>

                    {/* Document name input */}
                    <div className="space-y-1.5">
                      <Label htmlFor={`doc-name-${doc.id}`} className="text-sm">
                        {isRTL ? 'اسم/وصف المستند' : 'Document Name/Description'}
                      </Label>
                      <Input
                        id={`doc-name-${doc.id}`}
                        value={doc.name}
                        onChange={(e) => onUpdate(doc.id, { name: e.target.value })}
                        placeholder={isRTL ? 'مثال: شهادة إضافية' : 'e.g., Additional Certificate'}
                        className="text-sm"
                      />
                    </div>

                    {/* File upload */}
                    <div className="space-y-1.5">
                      <Label className="text-sm">
                        {isRTL ? 'الملف' : 'File'}
                      </Label>
                      {doc.file || doc.fileName ? (
                        <div className="flex items-center justify-between p-2 rounded-md bg-muted/50">
                          <div className="flex items-center gap-2 min-w-0">
                            <FileText className="w-4 h-4 text-primary shrink-0" />
                            <span className="text-sm truncate">
                              {doc.fileName || doc.file?.name}
                            </span>
                            {doc.fileSize && (
                              <span className="text-xs text-muted-foreground shrink-0">
                                ({formatFileSize(doc.fileSize)})
                              </span>
                            )}
                          </div>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => onUpdate(doc.id, { file: null, fileName: undefined, fileSize: undefined })}
                            className="h-6 w-6 p-0 text-muted-foreground hover:text-destructive"
                          >
                            <X className="w-3 h-3" />
                          </Button>
                        </div>
                      ) : (
                        <div>
                          <input
                            type="file"
                            id={`file-${doc.id}`}
                            accept=".pdf,.jpg,.jpeg,.png"
                            onChange={(e) => handleFileChange(doc.id, e)}
                            className="hidden"
                          />
                          <label
                            htmlFor={`file-${doc.id}`}
                            className="flex items-center justify-center gap-2 p-3 border-2 border-dashed rounded-lg cursor-pointer hover:border-primary/50 hover:bg-muted/30 transition-colors"
                          >
                            <Upload className="w-4 h-4 text-muted-foreground" />
                            <span className="text-sm text-muted-foreground">
                              {isRTL ? 'اختر ملف للرفع' : 'Choose file to upload'}
                            </span>
                          </label>
                          <p className="text-xs text-muted-foreground mt-1">
                            {isRTL 
                              ? `PDF, JPG, PNG • الحد الأقصى ${MAX_FILE_SIZE_MB} ميجابايت`
                              : `PDF, JPG, PNG • Max ${MAX_FILE_SIZE_MB}MB`
                            }
                          </p>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Add button */}
              {canAddMore && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={onAdd}
                  className="w-full border-dashed"
                >
                  <Plus className={`w-4 h-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                  {isRTL ? 'إضافة مستند آخر' : 'Add Another Document'}
                </Button>
              )}

              {!canAddMore && documents.length > 0 && (
                <p className="text-xs text-muted-foreground text-center">
                  {isRTL 
                    ? `لقد وصلت للحد الأقصى (${maxDocuments} مستندات)`
                    : `Maximum limit reached (${maxDocuments} documents)`
                  }
                </p>
              )}
            </CardContent>
          </CollapsibleContent>
        </Collapsible>
      </Card>
    </motion.div>
  );
}
