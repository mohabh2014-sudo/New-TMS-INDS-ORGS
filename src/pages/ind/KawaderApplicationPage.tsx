import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, ArrowRight, Award, CreditCard, Clock, 
  Upload, FileText, CheckCircle2, AlertCircle, Sparkles, Info
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { IndLayout } from '@/components/ind/IndLayout';
import { AnimatedBackground } from '@/components/welcome/AnimatedBackground';
import { useLanguage } from '@/contexts/LanguageContext';
import { useUser } from '@/contexts/UserContext';
import { useTracks } from '@/contexts/TracksContext';
import { useApplication } from '@/contexts/ApplicationContext';
import { 
  KawaderEligibilityAssessment, 
  type EligibilityResult,
  type KawaderEligibilityInput 
} from '@/components/tracks/KawaderEligibilityAssessment';
import { cn } from '@/lib/utils';

interface DocumentUpload {
  id: string;
  type: 'educational_certificate' | 'experience_certificate' | 'nebosh_certificate';
  file: File | null;
  required: boolean;
}

export default function KawaderApplicationPage() {
  const location = useLocation();
  // Extract trackId from the URL path (e.g., /ind/apply/kawader-practitioner -> kawader-practitioner)
  const trackId = location.pathname.split('/').pop();
  const navigate = useNavigate();
  const { language } = useLanguage();
  const { user } = useUser();
  const { tracks } = useTracks();
  const { createApplication } = useApplication();
  const isRTL = language === 'ar';

  const track = tracks.find(t => t.id === trackId);
  const isPractitioner = trackId === 'kawader-practitioner';

  const [eligibility, setEligibility] = useState<EligibilityResult>({ eligible: false });
  const [eligibilityInput, setEligibilityInput] = useState<KawaderEligibilityInput | null>(null);
  const [declarationAccepted, setDeclarationAccepted] = useState(false);
  const [documents, setDocuments] = useState<DocumentUpload[]>([
    { id: 'doc-edu', type: 'educational_certificate', file: null, required: true },
    { id: 'doc-exp', type: 'experience_certificate', file: null, required: true },
    { id: 'doc-nebosh', type: 'nebosh_certificate', file: null, required: false },
  ]);

  // Update NEBOSH document requirement based on eligibility input
  useEffect(() => {
    if (eligibilityInput) {
      setDocuments(prev => prev.map(doc => 
        doc.type === 'nebosh_certificate' 
          ? { ...doc, required: eligibilityInput.hasNeboshIgc }
          : doc
      ));
    }
  }, [eligibilityInput]);

  const handleEligibilityChange = (result: EligibilityResult, input: KawaderEligibilityInput) => {
    setEligibility(result);
    setEligibilityInput(input);
  };

  const handleFileUpload = (docId: string, file: File | null) => {
    setDocuments(prev => prev.map(doc => 
      doc.id === docId ? { ...doc, file } : doc
    ));
  };

  const documentLabels: Record<string, { en: string; ar: string }> = {
    educational_certificate: { en: 'Educational Certificate', ar: 'الشهادة التعليمية' },
    experience_certificate: { en: 'Proof of Experience', ar: 'إثبات الخبرة' },
    nebosh_certificate: { en: 'NEBOSH Certificate', ar: 'شهادة NEBOSH' },
  };

  const allRequiredDocumentsUploaded = documents
    .filter(doc => doc.required)
    .every(doc => doc.file !== null);

  const canSubmit = eligibility.eligible && declarationAccepted && allRequiredDocumentsUploaded;

  const handleSubmit = () => {
    if (!canSubmit || !track || !user) return;

    const application = createApplication(track.id, user.id, {
      titleEn: track.title,
      titleAr: track.titleAr,
      classificationCode: track.classificationCodes?.[0]?.code || '',
      reviewFee: track.feeAmount,
      certificateFee: 0,
    });

    navigate(`/ind/payment/${application.id}`);
  };

  if (!track) {
    return (
      <IndLayout>
        <div className="flex items-center justify-center h-64">
          <p className="text-muted-foreground">
            {isRTL ? 'المسار غير موجود' : 'Track not found'}
          </p>
        </div>
      </IndLayout>
    );
  }

  return (
    <IndLayout>
      <div className="relative min-h-[calc(100vh-200px)]">
        <AnimatedBackground />
        <div className="relative z-10 container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-4"
        >
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate('/ind/tracks')}
          >
            {isRTL ? <ArrowRight className="w-5 h-5" /> : <ArrowLeft className="w-5 h-5" />}
          </Button>
          <div>
            <h1 className="text-2xl font-bold">
              {isRTL ? 'تقديم طلب الاعتماد' : 'Submit Application'}
            </h1>
            <p className="text-muted-foreground">
              {isRTL ? track.titleAr : track.title}
            </p>
          </div>
        </motion.div>

        {/* Track Summary Card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="liquid-glass-card">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-secondary/20 to-primary/20 flex items-center justify-center">
                  <Award className="w-6 h-6 text-secondary" />
                </div>
                <div className="flex-1">
                  <h2 className="font-semibold text-lg">{isRTL ? track.titleAr : track.title}</h2>
                  <p className="text-sm text-muted-foreground">{isRTL ? track.title : track.titleAr}</p>
                  <div className="flex gap-4 mt-3">
                    <div className="flex items-center gap-2 text-sm">
                      <CreditCard className="w-4 h-4 text-primary" />
                      <span>{track.feeAmount} {isRTL ? 'ر.س' : 'SAR'}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="w-4 h-4 text-primary" />
                      <span>{track.validityYears} {isRTL ? 'سنوات' : 'years'}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Applicant Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <Card className="liquid-glass-card">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary" />
                {isRTL ? 'معلومات مقدم الطلب' : 'Applicant Information'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">{isRTL ? 'الاسم الكامل' : 'Full Name'}</p>
                  <p className="font-medium">{user?.fullName || (isRTL ? 'أحمد الحسن' : 'Ahmed Hassan')}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{isRTL ? 'رقم الهوية' : 'National ID'}</p>
                  <p className="font-medium">{(user as any)?.nationalId || '1234567890'}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{isRTL ? 'البريد الإلكتروني' : 'Email'}</p>
                  <p className="font-medium">{user?.email || 'ahmed@example.com'}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{isRTL ? 'رقم الهاتف' : 'Phone'}</p>
                  <p className="font-medium">{(user as any)?.phone || '+966512345678'}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Eligibility Assessment Card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="liquid-glass-card">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Award className="w-5 h-5 text-primary" />
                {isRTL ? 'تقييم الأهلية' : 'Eligibility Assessment'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="mb-4 p-3 rounded-lg bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 flex items-start gap-2">
                <Info className="w-4 h-4 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-blue-700 dark:text-blue-300">
                  {isRTL 
                    ? 'يرجى إدخال بياناتك لتحديد أهليتك للتقديم على هذا المسار'
                    : 'Please enter your details to determine your eligibility for this track'
                  }
                </p>
              </div>
              <KawaderEligibilityAssessment
                trackId={trackId as 'kawader-practitioner' | 'kawader-professional'}
                onEligibilityChange={handleEligibilityChange}
              />
            </CardContent>
          </Card>
        </motion.div>

        {/* Document Upload Section */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <Card className="liquid-glass-card">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Upload className="w-5 h-5 text-primary" />
                {isRTL ? 'المستندات المطلوبة' : 'Required Documents'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {documents.map((doc) => {
                // Hide NEBOSH if not applicable
                if (doc.type === 'nebosh_certificate' && !eligibilityInput?.hasNeboshIgc) {
                  return null;
                }

                return (
                  <div 
                    key={doc.id}
                    className={cn(
                      "p-4 rounded-lg border-2 border-dashed transition-colors",
                      doc.file 
                        ? "border-tertiary/50 bg-tertiary/5" 
                        : "border-muted-foreground/30 hover:border-primary/50"
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {doc.file ? (
                          <CheckCircle2 className="w-5 h-5 text-tertiary" />
                        ) : (
                          <FileText className="w-5 h-5 text-muted-foreground" />
                        )}
                        <div>
                          <p className="font-medium">
                            {isRTL 
                              ? documentLabels[doc.type].ar 
                              : documentLabels[doc.type].en
                            }
                          </p>
                          {doc.required && (
                            <Badge variant="secondary" className="text-xs mt-1">
                              {isRTL ? 'مطلوب' : 'Required'}
                            </Badge>
                          )}
                          {doc.type === 'nebosh_certificate' && (
                            <div className="flex items-center gap-1 mt-1">
                              <Sparkles className="w-3 h-3 text-secondary" />
                              <span className="text-xs text-secondary">
                                {isRTL ? 'معجّل' : 'Accelerator'}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                      <div>
                        {doc.file ? (
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">
                              {doc.file.name}
                            </span>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleFileUpload(doc.id, null)}
                            >
                              {isRTL ? 'إزالة' : 'Remove'}
                            </Button>
                          </div>
                        ) : (
                          <label>
                            <input
                              type="file"
                              className="hidden"
                              accept=".pdf,.jpg,.jpeg,.png"
                              onChange={(e) => {
                                const file = e.target.files?.[0] || null;
                                handleFileUpload(doc.id, file);
                              }}
                            />
                            <Button
                              size="sm"
                              variant="outline"
                              className="cursor-pointer"
                              asChild
                            >
                              <span>
                                <Upload className="w-4 h-4 me-1" />
                                {isRTL ? 'رفع' : 'Upload'}
                              </span>
                            </Button>
                          </label>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </motion.div>

        {/* Declaration */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="liquid-glass-card">
            <CardContent className="p-6">
              <div className="flex items-start gap-3">
                <Checkbox
                  id="declaration"
                  checked={declarationAccepted}
                  onCheckedChange={(checked) => setDeclarationAccepted(checked === true)}
                />
                <Label htmlFor="declaration" className="text-sm leading-relaxed cursor-pointer">
                  {isRTL 
                    ? 'أقر بأن جميع المعلومات المقدمة صحيحة ودقيقة، وأوافق على الشروط والأحكام الخاصة بعملية الاعتماد.'
                    : 'I declare that all information provided is true and accurate, and I agree to the terms and conditions of the accreditation process.'
                  }
                </Label>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Fee Summary */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
        >
          <Card className="liquid-glass-card border-primary/30">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">
                    {isRTL ? 'رسوم المراجعة' : 'Review Fee'}
                  </p>
                  <p className="text-2xl font-bold text-primary">
                    {track.feeAmount} {isRTL ? 'ر.س' : 'SAR'}
                  </p>
                </div>
                <Button
                  size="lg"
                  className="btn-gradient"
                  disabled={!canSubmit}
                  onClick={handleSubmit}
                >
                  {isRTL ? 'المتابعة للدفع' : 'Proceed to Payment'}
                  {isRTL ? <ArrowLeft className="w-4 h-4 ms-2" /> : <ArrowRight className="w-4 h-4 ms-2" />}
                </Button>
              </div>
              {!canSubmit && (
                <div className="mt-3 flex items-center gap-2 text-sm text-amber-600 dark:text-amber-400">
                  <AlertCircle className="w-4 h-4" />
                  <span>
                    {!eligibility.eligible 
                      ? (isRTL ? 'يجب أن تستوفي متطلبات الأهلية' : 'You must meet the eligibility requirements')
                      : !allRequiredDocumentsUploaded
                        ? (isRTL ? 'يرجى رفع جميع المستندات المطلوبة' : 'Please upload all required documents')
                        : (isRTL ? 'يرجى قبول الإقرار' : 'Please accept the declaration')
                    }
                  </span>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
          </div>
        </div>
      </div>
    </IndLayout>
  );
}
