import { useState } from 'react';
import { Upload, FileText, CheckCircle2, AlertCircle, X, Image } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface DocumentUploadPanelProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface DocumentType {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  status: 'uploaded' | 'missing' | 'expired';
  icon: typeof FileText;
  optional?: boolean;
}

export function DocumentUploadPanel({ open, onOpenChange }: DocumentUploadPanelProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  // Mock document types and their status
  const [documents] = useState<DocumentType[]>([
    {
      id: 'national-id',
      name: 'National ID / Iqama',
      nameAr: 'الهوية الوطنية / الإقامة',
      description: 'Valid government-issued ID',
      descriptionAr: 'هوية حكومية سارية',
      status: 'uploaded',
      icon: FileText,
    },
    {
      id: 'cv',
      name: 'CV / Resume',
      nameAr: 'السيرة الذاتية',
      description: 'Updated professional CV',
      descriptionAr: 'السيرة الذاتية المهنية المحدثة',
      status: 'uploaded',
      icon: FileText,
    },
    {
      id: 'qualification',
      name: 'Qualification Certificate',
      nameAr: 'شهادة المؤهل',
      description: 'Educational qualification proof',
      descriptionAr: 'إثبات المؤهل التعليمي',
      status: 'missing',
      icon: FileText,
    },
    {
      id: 'experience',
      name: 'Experience Certificate',
      nameAr: 'شهادة الخبرة',
      description: 'Work experience documentation',
      descriptionAr: 'وثائق الخبرة العملية',
      status: 'missing',
      icon: FileText,
    },
    {
      id: 'photo',
      name: 'Professional Photo',
      nameAr: 'الصورة الشخصية',
      description: 'Photo is optional',
      descriptionAr: 'الصورة اختيارية',
      status: 'missing',
      icon: Image,
      optional: true,
    },
  ]);

  const getStatusBadge = (status: DocumentType['status'], optional?: boolean) => {
    if (status === 'uploaded') {
      return (
        <span className="flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-tertiary/10 text-tertiary">
          <CheckCircle2 className="w-3 h-3" />
          {isRTL ? 'مرفوع' : 'Uploaded'}
        </span>
      );
    }
    if (status === 'expired') {
      return (
        <span className="flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-destructive/10 text-destructive">
          <AlertCircle className="w-3 h-3" />
          {isRTL ? 'منتهي' : 'Expired'}
        </span>
      );
    }
    return (
      <span className={cn(
        "flex items-center gap-1 text-xs px-2 py-1 rounded-full",
        optional 
          ? "bg-muted text-muted-foreground" 
          : "bg-secondary/10 text-secondary"
      )}>
        <AlertCircle className="w-3 h-3" />
        {optional ? (isRTL ? 'اختياري' : 'Optional') : (isRTL ? 'مطلوب' : 'Missing')}
      </span>
    );
  };

  const handleUpload = (docId: string) => {
    // Mock upload - in real implementation, this would open a file picker
    toast.success(isRTL ? 'تم رفع المستند بنجاح' : 'Document uploaded successfully');
  };

  const uploadedCount = documents.filter(d => d.status === 'uploaded').length;
  const totalRequired = documents.filter(d => !d.optional).length;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Upload className="w-5 h-5 text-primary" />
            {isRTL ? 'رفع المستندات' : 'Upload Documents'}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Progress Summary */}
          <div className="p-4 rounded-lg bg-muted/30">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">
                {isRTL ? 'حالة المستندات' : 'Document Status'}
              </span>
              <span className="text-sm text-muted-foreground">
                {uploadedCount}/{totalRequired} {isRTL ? 'مطلوب' : 'required'}
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className="bg-tertiary rounded-full h-2 transition-all"
                style={{ width: `${(uploadedCount / totalRequired) * 100}%` }}
              />
            </div>
          </div>

          {/* Document List */}
          <div className="space-y-3">
            {documents.map((doc) => (
              <div
                key={doc.id}
                className={cn(
                  "p-4 rounded-lg border transition-colors",
                  doc.status === 'uploaded' 
                    ? "bg-tertiary/5 border-tertiary/20" 
                    : doc.status === 'expired'
                    ? "bg-destructive/5 border-destructive/20"
                    : "bg-muted/30 border-border hover:border-primary/30"
                )}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className={cn(
                      "w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0",
                      doc.status === 'uploaded' 
                        ? "bg-tertiary/10" 
                        : "bg-muted"
                    )}>
                      <doc.icon className={cn(
                        "w-5 h-5",
                        doc.status === 'uploaded' ? "text-tertiary" : "text-muted-foreground"
                      )} />
                    </div>
                    <div>
                      <p className="font-medium text-sm">
                        {isRTL ? doc.nameAr : doc.name}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {isRTL ? doc.descriptionAr : doc.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    {getStatusBadge(doc.status, doc.optional)}
                    {doc.status !== 'uploaded' && (
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleUpload(doc.id)}
                      >
                        <Upload className="w-3 h-3 me-1" />
                        {isRTL ? 'رفع' : 'Upload'}
                      </Button>
                    )}
                    {doc.status === 'uploaded' && (
                      <Button size="sm" variant="ghost" className="text-xs">
                        {isRTL ? 'تحديث' : 'Update'}
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Photo Disclaimer Note */}
          <p className="text-xs text-muted-foreground text-center px-4">
            {isRTL 
              ? 'ملاحظة: الصورة الشخصية اختيارية. إذا تم رفعها، سيتم استخدامها في بطاقة الهوية الافتراضية الخاصة بك.' 
              : 'Note: The personal photo is optional. If uploaded, it will be used for your Virtual ID Card.'}
          </p>

          {/* Action Button */}
          <Button className="w-full" onClick={() => onOpenChange(false)}>
            {isRTL ? 'تم' : 'Done'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
