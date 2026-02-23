import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { IndLayout } from '@/components/ind/IndLayout';
import { AnimatedBackground } from '@/components/welcome/AnimatedBackground';
import { useLanguage } from '@/contexts/LanguageContext';
import { useUser } from '@/contexts/UserContext';
import { useTracks } from '@/contexts/TracksContext';
import { useApplication, ApplicationDocument, TrackDetails, getDocumentsForTrack } from '@/contexts/ApplicationContext';
import { useAccountDocuments } from '@/contexts/AccountDocumentsContext';
import { ApplicantInfoCard } from '@/components/application/ApplicantInfoCard';
import { PersonalInfoForm } from '@/components/application/PersonalInfoForm';
import { EnhancedDocumentUpload, EnhancedDocumentSelection, GenericDocument, validateDocumentSelections } from '@/components/application/EnhancedDocumentUpload';
import { DeclarationCheckbox } from '@/components/application/DeclarationCheckbox';
import { FeeSummaryCard } from '@/components/application/FeeSummaryCard';
import { AdditionalDocumentsSection, AdditionalDocument } from '@/components/application/AdditionalDocumentsSection';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Save, Send, Loader2, Shield, FileText } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

// Helper to get document labels by type
const getDocumentLabels = (docType: string): { en: string; ar: string } => {
  const labels: Record<string, { en: string; ar: string }> = {
    national_id: { en: 'National ID', ar: 'الهوية الوطنية' },
    cv: { en: 'CV / Resume', ar: 'السيرة الذاتية' },
    training_certificate: { en: 'Training Certificates', ar: 'شهادات التدريب' },
    kawader_certificate: { en: 'Kawader Certificate', ar: 'شهادة كوادر' },
    educational_certificate: { en: 'Educational Certificate', ar: 'الشهادة التعليمية' },
    experience_certificate: { en: 'Experience Certificate', ar: 'شهادة الخبرة' },
    nebosh_certificate: { en: 'NEBOSH Certificate', ar: 'شهادة نيبوش' },
    other_training: { en: 'Other Training', ar: 'تدريب آخر' },
    personal_photo: { en: 'Personal Photo', ar: 'الصورة الشخصية' },
    additional: { en: 'Additional Document', ar: 'مستند إضافي' },
    other: { en: 'Other Document', ar: 'مستند آخر' },
  };
  return labels[docType] || { en: 'Document', ar: 'المستند' };
};

interface PersonalInfo {
  fullName: string;
  nationalId: string;
  dateOfBirth: string;
  region: string;
  phoneNumber: string;
  yearsOfExperience: string;
}

interface FormErrors {
  personalInfo?: Partial<Record<keyof PersonalInfo, string>>;
  documents?: Record<string, string>;
  declaration?: string;
}

export default function ApplicationInitiationPage() {
  const { trackId } = useParams<{ trackId: string }>();
  const navigate = useNavigate();
  const { language } = useLanguage();
  const { user } = useUser();
  const { getTrackById } = useTracks();
  const { createApplication, currentApplication, updateApplication, saveDraft } = useApplication();
  const { recordReuse } = useAccountDocuments();
  const isRTL = language === 'ar';

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSavingDraft, setIsSavingDraft] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const [personalInfo, setPersonalInfo] = useState<PersonalInfo>({
    fullName: user?.fullName || '',
    nationalId: '',
    dateOfBirth: '',
    region: user?.region || '',
    phoneNumber: user?.mobileNumber || '',
    yearsOfExperience: user?.yearsOfExperience?.toString() || '',
  });

  const [documents, setDocuments] = useState<ApplicationDocument[]>(
    getDocumentsForTrack(trackId || '')
  );

  const [documentSelections, setDocumentSelections] = useState<EnhancedDocumentSelection[]>([]);
  const [additionalDocuments, setAdditionalDocuments] = useState<AdditionalDocument[]>([]);
  const [declarationAccepted, setDeclarationAccepted] = useState(false);

  const track = trackId ? getTrackById(trackId) : null;

  // Additional documents handlers
  const handleAddAdditionalDocument = () => {
    const newDoc: AdditionalDocument = {
      id: `additional-${Date.now()}`,
      name: '',
      file: null,
    };
    setAdditionalDocuments(prev => [...prev, newDoc]);
  };

  const handleUpdateAdditionalDocument = (id: string, updates: Partial<AdditionalDocument>) => {
    setAdditionalDocuments(prev =>
      prev.map(doc => doc.id === id ? { ...doc, ...updates } : doc)
    );
  };

  const handleRemoveAdditionalDocument = (id: string) => {
    setAdditionalDocuments(prev => prev.filter(doc => doc.id !== id));
  };

  const handleAdditionalFileUpload = (id: string, file: File) => {
    setAdditionalDocuments(prev =>
      prev.map(doc => doc.id === id 
        ? { ...doc, file, fileName: file.name, fileSize: file.size } 
        : doc
      )
    );
  };

  useEffect(() => {
    // Create application if not exists, with track details pre-filled
    if (trackId && user && !currentApplication && track) {
      const trackDetails: TrackDetails = {
        titleEn: track.title,
        titleAr: track.titleAr,
        classificationCode: track.classificationCodes[0]?.code || '',
        reviewFee: track.feeAmount,
        certificateFee: Math.round(track.feeAmount * 0.5),
      };
      createApplication(trackId, user.id, trackDetails);
    }
  }, [trackId, user, currentApplication, createApplication, track]);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {
      personalInfo: {},
      documents: {},
    };
    let isValid = true;

    // Validate personal info
    if (!personalInfo.fullName.trim() || personalInfo.fullName.length < 3) {
      newErrors.personalInfo!.fullName = isRTL ? 'الاسم مطلوب (3 أحرف على الأقل)' : 'Name is required (min 3 characters)';
      isValid = false;
    }

    if (!personalInfo.nationalId || personalInfo.nationalId.length !== 10) {
      newErrors.personalInfo!.nationalId = isRTL ? 'رقم الهوية يجب أن يكون 10 أرقام' : 'National ID must be 10 digits';
      isValid = false;
    }

    if (!personalInfo.dateOfBirth) {
      newErrors.personalInfo!.dateOfBirth = isRTL ? 'تاريخ الميلاد مطلوب' : 'Date of birth is required';
      isValid = false;
    } else {
      // Check if 18+ years old
      const dob = new Date(personalInfo.dateOfBirth);
      const today = new Date();
      const age = today.getFullYear() - dob.getFullYear();
      if (age < 18) {
        newErrors.personalInfo!.dateOfBirth = isRTL ? 'يجب أن يكون عمرك 18 عاماً على الأقل' : 'You must be at least 18 years old';
        isValid = false;
      }
    }

    if (!personalInfo.phoneNumber.trim()) {
      newErrors.personalInfo!.phoneNumber = isRTL ? 'رقم الهاتف مطلوب' : 'Phone number is required';
      isValid = false;
    }

    // Validate region
    if (!personalInfo.region) {
      newErrors.personalInfo!.region = isRTL ? 'المنطقة مطلوبة' : 'Region is required';
      isValid = false;
    }

    // Validate documents using enhanced validation
    const genericDocs: GenericDocument[] = documents.map(doc => {
      const labels = getDocumentLabels(doc.documentType);
      return {
        id: doc.documentType,
        documentType: doc.documentType,
        typeEn: labels.en,
        typeAr: labels.ar,
        isRequired: doc.isRequired,
        files: doc.files,
      };
    });
    
    const docValidation = validateDocumentSelections(genericDocs, documentSelections, isRTL);
    if (!docValidation.isValid) {
      newErrors.documents = docValidation.errors;
      isValid = false;
    }

    // Validate declaration
    if (!declarationAccepted) {
      newErrors.declaration = isRTL ? 'يجب الموافقة على الإقرار' : 'You must accept the declaration';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSaveDraft = async () => {
    if (!currentApplication) return;

    setIsSavingDraft(true);
    
    // Simulate save delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Convert additional documents to ApplicationDocument format for storage
    const additionalDocs: ApplicationDocument[] = additionalDocuments
      .filter(doc => doc.file && doc.name.trim())
      .map(doc => ({
        id: doc.id,
        documentType: 'additional' as const,
        files: doc.file ? [{
          id: `file-${doc.id}`,
          name: doc.fileName || doc.file.name,
          type: doc.file.type,
          size: doc.fileSize || doc.file.size,
          uploadedAt: new Date(),
        }] : [],
        isRequired: false,
        maxSize: 10,
        allowedFormats: ['pdf', 'jpg', 'png'],
      }));
    
    saveDraft(currentApplication.id, {
      personalInfo,
      documents: [...documents, ...additionalDocs],
      declarationAccepted,
    });

    setIsSavingDraft(false);
    toast.success(isRTL ? 'تم حفظ المسودة' : 'Draft saved successfully');
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      toast.error(isRTL ? 'يرجى تصحيح الأخطاء أدناه' : 'Please fix the errors below');
      return;
    }

    if (!currentApplication) return;

    setIsSubmitting(true);

    try {
      // Build account document references from selections
      const accountDocRefs: import('@/contexts/ApplicationContext').AccountDocumentRef[] = documentSelections
        .filter(s => s.source === 'account' && s.accountDocumentId)
        .map(s => ({
          id: `ref-${Date.now()}-${s.documentType}`,
          accountDocumentId: s.accountDocumentId!,
          documentType: s.documentType,
          attachedAt: new Date(),
          documentVersionAtAttach: s.accountDocumentVersion || 1,
          source: 'account' as const,
          reviewStatus: 'pending' as const,
        }));

      // Record reuse in audit log for each account document
      accountDocRefs.forEach(ref => {
        recordReuse(ref.accountDocumentId, currentApplication.id);
      });

      // Convert additional documents to ApplicationDocument format for submission
      const additionalDocs: ApplicationDocument[] = additionalDocuments
        .filter(doc => doc.file && doc.name.trim())
        .map(doc => ({
          id: doc.id,
          documentType: 'additional' as const,
          files: doc.file ? [{
            id: `file-${doc.id}`,
            name: doc.fileName || doc.file.name,
            type: doc.file.type,
            size: doc.fileSize || doc.file.size,
            uploadedAt: new Date(),
          }] : [],
          isRequired: false,
          maxSize: 10,
          allowedFormats: ['pdf', 'jpg', 'png'],
        }));

      // Update application with form data
      updateApplication(currentApplication.id, {
        personalInfo,
        documents: [...documents, ...additionalDocs],
        accountDocumentRefs: accountDocRefs,
        declarationAccepted,
        status: 'submitted',
      });

      // Navigate to payment
      navigate(`/ind/payment/${currentApplication.id}`);
    } catch (error) {
      console.error('Submit failed:', error);
      toast.error(isRTL ? 'حدث خطأ أثناء تقديم الطلب' : 'An error occurred while submitting the application.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!track) {
    return (
      <IndLayout>
        <div className="max-w-4xl mx-auto text-center py-12">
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
        <div className="relative z-10 max-w-3xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-8"
        >
          <Button
            variant="ghost"
            onClick={() => navigate(`/ind/track/${trackId}`)}
            className="mb-4"
          >
            <ArrowLeft className={`w-4 h-4 ${isRTL ? 'ml-2 rotate-180' : 'mr-2'}`} />
            {isRTL ? 'العودة لتفاصيل المسار' : 'Back to Track Details'}
          </Button>

          <h1 className="text-3xl font-bold mb-2">
            {isRTL ? 'طلب اعتماد جديد' : 'New Accreditation Application'}
          </h1>
          <p className="text-muted-foreground">
            {isRTL 
              ? `أكمل طلبك للحصول على ${track.titleAr}` 
              : `Complete your application for ${track.title}`
            }
          </p>
        </motion.div>

        {/* Form Sections */}
        <div className="space-y-6">
          {/* Track Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.05 }}
          >
            <Card className="glass-card border-primary/20">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Shield className="w-5 h-5 text-primary" />
                  {isRTL ? 'التقديم على:' : 'Applying for:'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold">
                      {isRTL ? track.titleAr : track.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {isRTL ? track.title : track.titleAr}
                    </p>
                    <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
                      <FileText className="w-4 h-4" />
                      <span>{isRTL ? 'رمز التصنيف:' : 'Classification:'}</span>
                      <code className="px-1.5 py-0.5 bg-muted rounded text-xs font-mono">
                        {track.classificationCodes[0]?.code || '-'}
                      </code>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <Badge variant="outline" className="text-primary border-primary">
                      {track.feeAmount} {isRTL ? 'ر.س رسوم الاعتماد' : 'SAR Accreditation Fee'}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {track.validityYears} {isRTL ? 'سنوات صلاحية' : 'years validity'}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Section 1: Applicant Info */}
          <ApplicantInfoCard 
            trackId={trackId!} 
            applicantType="individual" 
          />

          {/* Section 2: Personal Info */}
          <PersonalInfoForm
            data={personalInfo}
            onChange={setPersonalInfo}
            errors={errors.personalInfo}
          />

          {/* Section 3: Documents */}
          <EnhancedDocumentUpload
            documents={documents.map(doc => {
              const labels = getDocumentLabels(doc.documentType);
              return {
                id: doc.documentType,
                documentType: doc.documentType,
                typeEn: labels.en,
                typeAr: labels.ar,
                isRequired: doc.isRequired,
                files: doc.files,
                maxSize: doc.maxSize,
                allowedFormats: doc.allowedFormats,
              };
            })}
            ownerType="IND"
            userId={user?.id || ''}
            trackId={trackId || ''}
            selections={documentSelections}
            onSelectionsChange={setDocumentSelections}
            onDocumentUpload={(docId, file) => {
              setDocuments(prev => prev.map(d =>
                d.documentType === docId
                  ? { ...d, files: [{ id: `file-${Date.now()}`, name: file.name, type: file.type, size: file.size, uploadedAt: new Date() }] }
                  : d
              ));
            }}
            onDocumentRemove={(docId) => {
              setDocuments(prev => prev.map(d =>
                d.documentType === docId ? { ...d, files: [] } : d
              ));
            }}
            errors={errors.documents}
          />

          {/* Section 4: Additional Documents */}
          <AdditionalDocumentsSection
            documents={additionalDocuments}
            onAdd={handleAddAdditionalDocument}
            onUpdate={handleUpdateAdditionalDocument}
            onRemove={handleRemoveAdditionalDocument}
            onFileUpload={handleAdditionalFileUpload}
            maxDocuments={5}
          />

          {/* Section 5: Declaration */}
          <DeclarationCheckbox
            checked={declarationAccepted}
            onChange={setDeclarationAccepted}
            error={errors.declaration}
          />

          {/* Section 6: Fee Summary */}
          <FeeSummaryCard trackId={trackId!} />

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-end pt-4"
          >
            <Button
              variant="outline"
              onClick={handleSaveDraft}
              disabled={isSavingDraft || isSubmitting}
              className="sm:w-auto"
            >
              {isSavingDraft ? (
                <Loader2 className={`w-4 h-4 animate-spin ${isRTL ? 'ml-2' : 'mr-2'}`} />
              ) : (
                <Save className={`w-4 h-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
              )}
              {isRTL ? 'حفظ كمسودة' : 'Save as Draft'}
            </Button>

            <Button
              onClick={handleSubmit}
              disabled={isSubmitting || isSavingDraft}
              className="bg-primary hover:bg-primary/90 text-primary-foreground sm:w-auto"
            >
              {isSubmitting ? (
                <Loader2 className={`w-4 h-4 animate-spin ${isRTL ? 'ml-2' : 'mr-2'}`} />
              ) : (
                <Send className={`w-4 h-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
              )}
              {isRTL ? 'تقديم الطلب' : 'Submit Application'}
            </Button>
          </motion.div>
        </div>
        </div>
      </div>
    </IndLayout>
  );
}
