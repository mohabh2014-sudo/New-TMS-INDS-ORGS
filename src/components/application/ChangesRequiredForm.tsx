import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Upload, X, FileText } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { ChangeRequest } from '@/contexts/ApplicationContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

interface ChangesRequiredFormProps {
  changeRequests: ChangeRequest[];
  onResubmit: (updates: Record<string, string | File>) => void;
  isSubmitting?: boolean;
}

const fieldLabels: Record<string, { en: string; ar: string }> = {
  fullName: { en: 'Full Name', ar: 'الاسم الكامل' },
  nationalId: { en: 'National ID', ar: 'رقم الهوية الوطنية' },
  dateOfBirth: { en: 'Date of Birth', ar: 'تاريخ الميلاد' },
  phoneNumber: { en: 'Phone Number', ar: 'رقم الهاتف' },
  national_id: { en: 'National ID Document', ar: 'وثيقة الهوية الوطنية' },
  cv: { en: 'CV', ar: 'السيرة الذاتية' },
  training_certificate: { en: 'Training Certificate', ar: 'شهادة التدريب' },
};

export function ChangesRequiredForm({ changeRequests, onResubmit, isSubmitting }: ChangesRequiredFormProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  
  const [updates, setUpdates] = useState<Record<string, string | File>>({});
  const [uploadedFiles, setUploadedFiles] = useState<Record<string, File | null>>({});

  const isDocumentField = (fieldId: string) => 
    ['national_id', 'cv', 'training_certificate'].includes(fieldId);

  const handleInputChange = (fieldId: string, value: string) => {
    setUpdates(prev => ({ ...prev, [fieldId]: value }));
  };

  const handleFileUpload = (fieldId: string, file: File | null) => {
    setUploadedFiles(prev => ({ ...prev, [fieldId]: file }));
    if (file) {
      setUpdates(prev => ({ ...prev, [fieldId]: file }));
    } else {
      const newUpdates = { ...updates };
      delete newUpdates[fieldId];
      setUpdates(newUpdates);
    }
  };

  const handleSubmit = () => {
    onResubmit(updates);
  };

  const allFieldsUpdated = changeRequests.every(req => updates[req.fieldId]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="glass-card p-6"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-full bg-warning/10 flex items-center justify-center">
          <AlertTriangle className="w-5 h-5 text-warning" />
        </div>
        <div>
          <h3 className="text-lg font-semibold">
            {isRTL ? 'التعديلات المطلوبة' : 'Required Changes'}
          </h3>
          <p className="text-sm text-muted-foreground">
            {isRTL 
              ? 'يرجى تحديث الحقول التالية وإعادة الإرسال' 
              : 'Please update the following fields and resubmit'}
          </p>
        </div>
      </div>

      <div className="space-y-6">
        {changeRequests.map((request, index) => (
          <motion.div
            key={request.fieldId}
            initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="border border-warning/30 rounded-lg p-4 bg-warning/5"
          >
            <div className="flex items-start gap-3 mb-3">
              <AlertTriangle className="w-4 h-4 text-warning mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <Label className="font-medium">
                  {fieldLabels[request.fieldId]?.[isRTL ? 'ar' : 'en'] || request.fieldName}
                </Label>
                <p className="text-sm text-warning mt-1">
                  {request.reason}
                </p>
              </div>
            </div>

            {isDocumentField(request.fieldId) ? (
              <div className="mt-3">
                {uploadedFiles[request.fieldId] ? (
                  <div className="flex items-center justify-between p-3 bg-background rounded-lg border">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-primary" />
                      <span className="text-sm truncate max-w-[200px]">
                        {uploadedFiles[request.fieldId]!.name}
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleFileUpload(request.fieldId, null)}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ) : (
                  <label className="cursor-pointer">
                    <div className="flex items-center justify-center gap-2 p-4 border-2 border-dashed border-muted-foreground/30 rounded-lg hover:border-primary/50 transition-colors bg-background">
                      <Upload className="w-5 h-5 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">
                        {isRTL ? 'انقر لتحميل ملف جديد' : 'Click to upload new file'}
                      </span>
                    </div>
                    <input
                      type="file"
                      className="hidden"
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleFileUpload(request.fieldId, file);
                      }}
                    />
                  </label>
                )}
              </div>
            ) : (
              <Input
                className="mt-3"
                placeholder={isRTL ? 'أدخل القيمة المحدثة' : 'Enter updated value'}
                value={(updates[request.fieldId] as string) || ''}
                onChange={(e) => handleInputChange(request.fieldId, e.target.value)}
              />
            )}
          </motion.div>
        ))}
      </div>

      <div className="mt-6 pt-6 border-t">
        <Button
          onClick={handleSubmit}
          disabled={!allFieldsUpdated || isSubmitting}
          className="w-full"
          size="lg"
        >
          {isSubmitting ? (
            <span className="flex items-center gap-2">
              <span className="animate-spin">⏳</span>
              {isRTL ? 'جاري الإرسال...' : 'Submitting...'}
            </span>
          ) : (
            isRTL ? 'إعادة إرسال الطلب' : 'Resubmit Application'
          )}
        </Button>
        {!allFieldsUpdated && (
          <p className="text-xs text-muted-foreground text-center mt-2">
            {isRTL 
              ? 'يرجى تحديث جميع الحقول المطلوبة للمتابعة' 
              : 'Please update all required fields to continue'}
          </p>
        )}
      </div>
    </motion.div>
  );
}
