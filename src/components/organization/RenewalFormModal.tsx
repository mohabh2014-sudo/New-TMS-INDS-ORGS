import { useState } from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, Calendar, CreditCard, FileCheck, CheckCircle2, AlertCircle, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { Certificate } from '@/contexts/CertificateContext';
import { differenceInDays } from 'date-fns';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface RenewalFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  certificate?: Certificate;
  onStartRenewal?: (certificateId: string) => void;
}

interface RenewalDocument {
  id: string;
  nameEn: string;
  nameAr: string;
  uploaded: boolean;
}

export function RenewalFormModal({ open, onOpenChange, certificate, onStartRenewal }: RenewalFormModalProps) {
  const { language } = useLanguage();
  const { toast } = useToast();
  const isRTL = language === 'ar';
  const [step, setStep] = useState<'review' | 'documents' | 'confirm'>('review');
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  // Use actual certificate data if available, otherwise use mock data
  const expiryDate = certificate?.expiryDate ? new Date(certificate.expiryDate) : new Date('2026-02-15');
  const newExpiryDate = new Date(expiryDate);
  newExpiryDate.setFullYear(newExpiryDate.getFullYear() + 3);
  const daysUntilExpiry = differenceInDays(expiryDate, new Date());

  const currentTrack = {
    nameEn: certificate?.organizationTrackNameEn || 'OSH Consultancy Establishment Accreditation',
    nameAr: certificate?.organizationTrackNameAr || 'اعتماد منشأة استشارات السلامة والصحة المهنية',
    originalFee: 3000,
    renewalFee: 2100,
    expiryDate: expiryDate.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
    newExpiryDate: newExpiryDate.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
    validity: 3,
    daysUntilExpiry,
  };

  const [documents, setDocuments] = useState<RenewalDocument[]>([
    { id: 'cr', nameEn: 'Updated Commercial Registration', nameAr: 'السجل التجاري المحدث', uploaded: true },
    { id: 'license', nameEn: 'Current Accreditation License', nameAr: 'ترخيص الاعتماد الحالي', uploaded: true },
    { id: 'compliance', nameEn: 'Compliance Report', nameAr: 'تقرير الامتثال', uploaded: false },
    { id: 'team', nameEn: 'Updated Team Roster', nameAr: 'قائمة الفريق المحدثة', uploaded: false },
  ]);

  const handleDocumentUpload = (docId: string) => {
    setDocuments(prev => 
      prev.map(doc => 
        doc.id === docId ? { ...doc, uploaded: true } : doc
      )
    );
  };

  const allDocumentsUploaded = documents.every(doc => doc.uploaded);

  const handleSubmit = () => {
    if (certificate && onStartRenewal) {
      // Navigate to full renewal page
      onStartRenewal(certificate.id);
      onOpenChange(false);
      setStep('review');
    } else {
      toast({
        title: isRTL ? 'تم تقديم طلب التجديد' : 'Renewal Application Submitted',
        description: isRTL 
          ? 'سيتم مراجعة طلبك وإعلامك بالنتيجة' 
          : 'Your application will be reviewed and you will be notified',
      });
      onOpenChange(false);
      setStep('review');
    }
  };

  return (
    <Dialog open={open} onOpenChange={(value) => {
      onOpenChange(value);
      if (!value) setStep('review');
    }}>
      <DialogContent className="sm:max-w-[550px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className={cn("flex items-center gap-2", isRTL && "flex-row-reverse")}>
            <RefreshCw className="w-5 h-5 text-secondary" />
            {isRTL ? 'تجديد / تحديث الترخيص' : 'Renewal / Update License'}
          </DialogTitle>
        </DialogHeader>

        {/* Step Indicator */}
        <div className="flex items-center justify-center gap-2 my-4">
          {['review', 'documents', 'confirm'].map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors",
                step === s 
                  ? "bg-primary text-primary-foreground" 
                  : i < ['review', 'documents', 'confirm'].indexOf(step)
                    ? "bg-tertiary text-tertiary-foreground"
                    : "bg-muted text-muted-foreground"
              )}>
                {i + 1}
              </div>
              {i < 2 && <div className="w-8 h-0.5 bg-muted" />}
            </div>
          ))}
        </div>

        {/* Step: Review */}
        {step === 'review' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div className="p-4 rounded-xl bg-muted/30 border border-border">
              <h4 className={cn("font-medium mb-3", isRTL && "text-end")}>
                {isRTL ? 'المسار الحالي' : 'Current Track'}
              </h4>
              <p className={cn("text-primary font-semibold", isRTL && "text-end")}>
                {isRTL ? currentTrack.nameAr : currentTrack.nameEn}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20">
                <div className="flex items-center gap-2 mb-1">
                  <Calendar className="w-4 h-4 text-destructive" />
                  <span className="text-xs text-muted-foreground">
                    {isRTL ? 'ينتهي في' : 'Expires On'}
                  </span>
                </div>
                <p className="font-semibold text-destructive">{currentTrack.expiryDate}</p>
              </div>

              <div className="p-3 rounded-lg bg-tertiary/10 border border-tertiary/20">
                <div className="flex items-center gap-2 mb-1">
                  <Calendar className="w-4 h-4 text-tertiary" />
                  <span className="text-xs text-muted-foreground">
                    {isRTL ? 'ينتهي بعد التجديد' : 'New Expiry'}
                  </span>
                </div>
                <p className="font-semibold text-tertiary">{currentTrack.newExpiryDate}</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
              <div className={cn("flex items-center justify-between", isRTL && "flex-row-reverse")}>
                <div className={cn("flex items-center gap-2", isRTL && "flex-row-reverse")}>
                  <CreditCard className="w-5 h-5 text-primary" />
                  <span className="font-medium">
                    {isRTL ? 'رسوم التجديد' : 'Renewal Fee'}
                  </span>
                </div>
                <div className={cn("text-end", isRTL && "text-start")}>
                  <p className="text-2xl font-bold text-primary">
                    {currentTrack.renewalFee.toLocaleString()} {isRTL ? 'ر.س' : 'SAR'}
                  </p>
                  <p className="text-xs text-muted-foreground line-through">
                    {currentTrack.originalFee.toLocaleString()} {isRTL ? 'ر.س' : 'SAR'}
                  </p>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-2 text-center">
                {isRTL ? '(70% من الرسوم الأصلية)' : '(70% of original fee)'}
              </p>
            </div>

            <Button onClick={() => setStep('documents')} className="w-full">
              {isRTL ? 'التالي: رفع المستندات' : 'Next: Upload Documents'}
            </Button>
          </motion.div>
        )}

        {/* Step: Documents */}
        {step === 'documents' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <p className={cn("text-sm text-muted-foreground", isRTL && "text-end")}>
              {isRTL 
                ? 'يرجى التأكد من رفع جميع المستندات المطلوبة' 
                : 'Please ensure all required documents are uploaded'}
            </p>

            <div className="space-y-3">
              {documents.map((doc) => (
                <div
                  key={doc.id}
                  className={cn(
                    "p-3 rounded-lg border transition-colors flex items-center justify-between",
                    doc.uploaded 
                      ? "bg-tertiary/5 border-tertiary/30" 
                      : "bg-muted/30 border-border",
                    isRTL && "flex-row-reverse"
                  )}
                >
                  <div className={cn("flex items-center gap-3", isRTL && "flex-row-reverse")}>
                    {doc.uploaded ? (
                      <CheckCircle2 className="w-5 h-5 text-tertiary" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-muted-foreground" />
                    )}
                    <span className={cn("text-sm", doc.uploaded && "text-tertiary")}>
                      {isRTL ? doc.nameAr : doc.nameEn}
                    </span>
                  </div>
                  {!doc.uploaded && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDocumentUpload(doc.id)}
                      className="gap-1"
                    >
                      <Upload className="w-3 h-3" />
                      {isRTL ? 'رفع' : 'Upload'}
                    </Button>
                  )}
                </div>
              ))}
            </div>

            <div className={cn("flex gap-3", isRTL && "flex-row-reverse")}>
              <Button variant="outline" onClick={() => setStep('review')} className="flex-1">
                {isRTL ? 'السابق' : 'Previous'}
              </Button>
              <Button 
                onClick={() => setStep('confirm')} 
                className="flex-1"
                disabled={!allDocumentsUploaded}
              >
                {isRTL ? 'التالي: التأكيد' : 'Next: Confirm'}
              </Button>
            </div>
          </motion.div>
        )}

        {/* Step: Confirm */}
        {step === 'confirm' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div className="p-4 rounded-xl bg-tertiary/10 border border-tertiary/30 text-center">
              <FileCheck className="w-12 h-12 text-tertiary mx-auto mb-3" />
              <h4 className="font-semibold mb-1">
                {isRTL ? 'جاهز للتقديم' : 'Ready to Submit'}
              </h4>
              <p className="text-sm text-muted-foreground">
                {isRTL 
                  ? 'جميع المستندات مكتملة وجاهزة للمراجعة' 
                  : 'All documents are complete and ready for review'}
              </p>
            </div>

            <div className="p-3 rounded-lg bg-muted/30 border border-border">
              <div className={cn("flex items-center justify-between text-sm", isRTL && "flex-row-reverse")}>
                <span className="text-muted-foreground">
                  {isRTL ? 'رسوم التجديد' : 'Renewal Fee'}
                </span>
                <span className="font-semibold">
                  {currentTrack.renewalFee.toLocaleString()} {isRTL ? 'ر.س' : 'SAR'}
                </span>
              </div>
            </div>

            <div className={cn("flex items-start gap-2", isRTL && "flex-row-reverse")}>
              <Checkbox
                id="terms"
                checked={agreedToTerms}
                onCheckedChange={(checked) => setAgreedToTerms(checked as boolean)}
              />
              <label htmlFor="terms" className={cn("text-sm text-muted-foreground cursor-pointer", isRTL && "text-end")}>
                {isRTL 
                  ? 'أوافق على الشروط والأحكام وسياسة التجديد' 
                  : 'I agree to the terms and conditions and renewal policy'}
              </label>
            </div>

            <div className={cn("flex gap-3", isRTL && "flex-row-reverse")}>
              <Button variant="outline" onClick={() => setStep('documents')} className="flex-1">
                {isRTL ? 'السابق' : 'Previous'}
              </Button>
              <Button 
                onClick={handleSubmit} 
                className="flex-1"
                disabled={!agreedToTerms}
              >
                {isRTL ? 'تأكيد وإرسال' : 'Confirm & Submit'}
              </Button>
            </div>
          </motion.div>
        )}
      </DialogContent>
    </Dialog>
  );
}
