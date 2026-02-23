import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { OrgLayout } from '@/components/org/OrgLayout';
import { AnimatedBackground } from '@/components/welcome/AnimatedBackground';
import { useLanguage } from '@/contexts/LanguageContext';
import { useUser } from '@/contexts/UserContext';
import { useOrganizationTracks } from '@/contexts/OrganizationTracksContext';
import { useApplication, AccountDocumentRef } from '@/contexts/ApplicationContext';
import { useAccountDocuments } from '@/contexts/AccountDocumentsContext';
import { useCertificate } from '@/contexts/CertificateContext';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { OrganizationInfoSection } from '@/components/organization/OrganizationInfoSection';
import { AuthorizedPersonForm } from '@/components/organization/AuthorizedPersonForm';
import { EnhancedDocumentUpload, EnhancedDocumentSelection, GenericDocument, validateDocumentSelections } from '@/components/application/EnhancedDocumentUpload';
import { DeclarationCheckbox } from '@/components/application/DeclarationCheckbox';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { ArrowLeft, Save, Send, Loader2, Building2, DollarSign, Info, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

export interface AuthorizedPerson {
  name: string;
  nationalId: string;
  position: string;
  email: string;
  phone: string;
}

interface FormErrors {
  track?: string;
  authorizedPerson?: Partial<Record<keyof AuthorizedPerson, string>>;
  documents?: Record<string, string>;
  declaration?: string;
}

// Helper function to create documents from track required documents
const getDocumentsFromTrack = (track: ReturnType<typeof useOrganizationTracks>['tracks'][0] | null): GenericDocument[] => {
  if (!track || !track.requiredDocuments) {
    return [];
  }
  
  return track.requiredDocuments.map(doc => ({
    id: doc.id,
    documentType: doc.id,
    typeEn: doc.type_en,
    typeAr: doc.type_ar,
    descriptionEn: doc.description_en,
    descriptionAr: doc.description_ar,
    isRequired: doc.is_required,
    maxSize: doc.max_size_mb,
    allowedFormats: doc.allowed_formats,
  }));
};

export default function OrganizationApplicationPage() {
  const { trackId: paramTrackId } = useParams<{ trackId: string }>();
  const navigate = useNavigate();
  const { language } = useLanguage();
  const { user } = useUser();
  const { tracks, getTrackById } = useOrganizationTracks();
  const { createApplication, currentApplication, updateApplication, saveDraft } = useApplication();
  const { recordReuse } = useAccountDocuments();
  const { getOrgCertificateByTrackId } = useCertificate();
  const isRTL = language === 'ar';

  const [selectedTrackId, setSelectedTrackId] = useState<string | null>(paramTrackId || null);
  const [selectedActivityCode, setSelectedActivityCode] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSavingDraft, setIsSavingDraft] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const [authorizedPerson, setAuthorizedPerson] = useState<AuthorizedPerson>({
    name: '',
    nationalId: '',
    position: '',
    email: '',
    phone: '',
  });

  const [documents, setDocuments] = useState<GenericDocument[]>([]);
  const [documentSelections, setDocumentSelections] = useState<EnhancedDocumentSelection[]>([]);

  const [declarationAccepted, setDeclarationAccepted] = useState(false);

  const selectedTrack = selectedTrackId ? getTrackById(selectedTrackId) : null;

  // Check dependency: if the selected track has a dependency, check if the required track's certificate is active
  const isDependencyMet = (() => {
    if (!selectedTrack?.dependency) return true;
    const requiredCert = getOrgCertificateByTrackId(selectedTrack.dependency.requiredTrackId);
    return requiredCert !== undefined && requiredCert.status === 'active' && requiredCert.expiryDate > new Date();
  })();

  // Update documents based on selected track
  useEffect(() => {
    if (selectedTrack) {
      const trackDocuments = getDocumentsFromTrack(selectedTrack);
      setDocuments(trackDocuments);
    } else {
      setDocuments([]);
    }
  }, [selectedTrack]);

  // Auto-select first activity code when track changes
  useEffect(() => {
    if (selectedTrack && selectedTrack.activityCodes.length > 0) {
      setSelectedActivityCode(selectedTrack.activityCodes[0].code);
    }
  }, [selectedTrack]);

  // Create application when track is selected
  useEffect(() => {
    if (selectedTrackId && user && !currentApplication && selectedTrack) {
      createApplication(selectedTrackId, user.id, {
        titleEn: selectedTrack.typeEn,
        titleAr: selectedTrack.typeAr,
        classificationCode: selectedActivityCode || selectedTrack.activityCodes[0]?.code || '',
        reviewFee: selectedTrack.feeAmount,
        certificateFee: Math.round(selectedTrack.feeAmount * 0.5),
      });
    }
  }, [selectedTrackId, user, currentApplication, createApplication, selectedTrack, selectedActivityCode]);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {
      authorizedPerson: {},
      documents: {},
    };
    let isValid = true;

    // Validate track selection
    if (!selectedTrackId) {
      newErrors.track = isRTL ? 'يرجى اختيار مسار الاعتماد' : 'Please select an accreditation track';
      isValid = false;
    }

    // Validate authorized person
    if (!authorizedPerson.name.trim() || authorizedPerson.name.length < 3) {
      newErrors.authorizedPerson!.name = isRTL ? 'الاسم مطلوب (3 أحرف على الأقل)' : 'Name is required (min 3 characters)';
      isValid = false;
    }

    if (!authorizedPerson.nationalId || authorizedPerson.nationalId.length !== 10) {
      newErrors.authorizedPerson!.nationalId = isRTL ? 'رقم الهوية يجب أن يكون 10 أرقام' : 'National ID must be 10 digits';
      isValid = false;
    }

    if (!authorizedPerson.position.trim()) {
      newErrors.authorizedPerson!.position = isRTL ? 'المنصب مطلوب' : 'Position is required';
      isValid = false;
    }

    if (!authorizedPerson.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(authorizedPerson.email)) {
      newErrors.authorizedPerson!.email = isRTL ? 'البريد الإلكتروني غير صالح' : 'Invalid email address';
      isValid = false;
    }

    if (!authorizedPerson.phone.trim()) {
      newErrors.authorizedPerson!.phone = isRTL ? 'رقم الهاتف مطلوب' : 'Phone number is required';
      isValid = false;
    }

    // Validate documents using enhanced validation
    const docValidation = validateDocumentSelections(documents, documentSelections, isRTL);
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
    await new Promise(resolve => setTimeout(resolve, 500));

    saveDraft(currentApplication.id, {
      applicantType: 'organization',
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

    // Build account document references from selections
    const accountDocRefs: AccountDocumentRef[] = documentSelections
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

    updateApplication(currentApplication.id, {
      applicantType: 'organization',
      accountDocumentRefs: accountDocRefs,
      declarationAccepted,
      status: 'submitted',
    });

    navigate(`/payment/${currentApplication.id}`);
  };

  return (
    <OrgLayout>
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
            onClick={() => navigate('/accreditation')}
            className="mb-4"
          >
            <ArrowLeft className={`w-4 h-4 ${isRTL ? 'ml-2 rotate-180' : 'mr-2'}`} />
            {isRTL ? 'العودة للمسارات' : 'Back to Tracks'}
          </Button>

          <h1 className="text-3xl font-bold mb-2">
            {isRTL ? 'طلب اعتماد منشأة جديد' : 'New Organization Accreditation Application'}
          </h1>
          {selectedTrack && (
            <p className="text-muted-foreground">
              {isRTL 
                ? `أكمل طلبك للحصول على ${selectedTrack.typeAr}` 
                : `Complete your application for ${selectedTrack.typeEn}`
              }
            </p>
          )}
        </motion.div>

        {/* Form Sections */}
        <div className="space-y-6">
          {/* Section 1: Track Details */}
          {selectedTrack && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.05 }}
            >
              <Card className="glass-card border-primary/20">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Building2 className="w-5 h-5 text-primary" />
                    {isRTL ? 'التقديم على:' : 'Applying for:'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold">
                        {isRTL ? selectedTrack.typeAr : selectedTrack.typeEn}
                      </h3>
                      <p className="text-muted-foreground text-sm">
                        {isRTL ? selectedTrack.typeEn : selectedTrack.typeAr}
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {isRTL ? selectedTrack.concernedEstablishmentAr : selectedTrack.concernedEstablishmentEn}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <Badge variant="outline" className="text-primary border-primary">
                        {selectedTrack.feeAmount} {isRTL ? 'ر.س رسوم الاعتماد' : 'SAR Accreditation Fee'}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {selectedTrack.validityYears} {isRTL ? 'سنوات صلاحية' : 'years validity'}
                      </span>
                    </div>
                  </div>



                  {/* Activity Code Selection */}
                  {selectedTrack.activityCodes.length > 1 ? (
                    <div className="pt-3 border-t border-border/50">
                      <h4 className="font-medium mb-2 text-sm">
                        {isRTL ? 'اختر رمز النشاط التجاري' : 'Select your commercial activity code'}
                      </h4>
                      <Select 
                        value={selectedActivityCode || ''} 
                        onValueChange={setSelectedActivityCode}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder={isRTL ? 'اختر رمز النشاط...' : 'Select activity code...'} />
                        </SelectTrigger>
                        <SelectContent>
                          {selectedTrack.activityCodes.map((activity) => (
                            <SelectItem key={activity.code} value={activity.code}>
                              <div className="flex items-center gap-2">
                                <span className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">{activity.code}</span>
                                <span className="text-sm">
                                  {isRTL ? activity.title_ar : activity.title_en}
                                </span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  ) : selectedTrack.activityCodes.length === 1 && (
                    <div className="pt-3 border-t border-border/50">
                      <h4 className="font-medium mb-2 text-sm">
                        {isRTL ? 'رمز النشاط التجاري' : 'Commercial Activity Code'}
                      </h4>
                      <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30 border border-border/50">
                        <Badge variant="outline" className="font-mono text-xs">
                          {selectedTrack.activityCodes[0]?.code}
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                          {isRTL ? selectedTrack.activityCodes[0]?.title_ar : selectedTrack.activityCodes[0]?.title_en}
                        </span>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Dependency Blocking Alert */}
              {selectedTrack.dependency && !isDependencyMet && (
                <Alert className="mt-4 border-destructive/50 bg-destructive/5">
                  <AlertTriangle className="w-4 h-4 text-destructive" />
                  <AlertDescription className="text-sm">
                    {isRTL ? selectedTrack.dependency.messageAr : selectedTrack.dependency.messageEn}
                  </AlertDescription>
                </Alert>
              )}
            </motion.div>
          )}

          {/* Section 2: Establishment Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.15 }}
          >
            <OrganizationInfoSection />
          </motion.div>

          {/* Section 3: Authorized Person */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            <AuthorizedPersonForm
              data={authorizedPerson}
              onChange={setAuthorizedPerson}
              errors={errors.authorizedPerson}
            />
          </motion.div>

          {/* Section 4: Documents */}
          {selectedTrack && documents.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.25 }}
            >
              <EnhancedDocumentUpload
                documents={documents}
                ownerType="ORG"
                userId={user?.id || ''}
                trackId={selectedTrackId || ''}
                selections={documentSelections}
                onSelectionsChange={setDocumentSelections}
                onDocumentUpload={(docId, file) => {
                  // Update the selection with the uploaded file
                  setDocumentSelections(prev => {
                    const existing = prev.find(s => s.documentType === docId);
                    if (existing) {
                      return prev.map(s =>
                        s.documentType === docId
                          ? { ...s, source: 'upload', uploadedFile: file, uploadedFileName: file.name }
                          : s
                      );
                    }
                    return [...prev, { documentType: docId, source: 'upload', uploadedFile: file, uploadedFileName: file.name }];
                  });
                }}
                onDocumentRemove={(docId) => {
                  setDocumentSelections(prev =>
                    prev.map(s =>
                      s.documentType === docId
                        ? { ...s, uploadedFile: undefined, uploadedFileName: undefined }
                        : s
                    )
                  );
                }}
                errors={errors.documents}
              />
            </motion.div>
          )}

          {/* Section 5: Declaration */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
          >
            <DeclarationCheckbox
              checked={declarationAccepted}
              onChange={setDeclarationAccepted}
              error={errors.declaration}
              isOrganization={true}
            />
          </motion.div>

          {/* Section 6: Fee Summary */}
          {selectedTrack && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.35 }}
            >
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-amber-500" />
                    {isRTL ? 'ملخص الرسوم' : 'Fee Summary'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center py-2 border-b border-border/50">
                    <span className="text-muted-foreground">
                      {isRTL ? 'رسوم المراجعة' : 'Review Fee'}
                    </span>
                    <span className="font-medium">
                      {selectedTrack.feeAmount} {isRTL ? 'ر.س' : 'SAR'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center pt-2">
                    <span className="font-semibold">
                      {isRTL ? 'المجموع المستحق الآن' : 'Total Due Now'}
                    </span>
                    <span className="text-xl font-bold text-primary">
                      {selectedTrack.feeAmount} {isRTL ? 'ر.س' : 'SAR'}
                    </span>
                  </div>
                  <div className="flex items-start gap-2 p-3 bg-muted/50 rounded-lg mt-4">
                    <Info className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                    <p className="text-sm text-muted-foreground">
                      {isRTL 
                        ? `رسوم الشهادة (${Math.round(selectedTrack.feeAmount * 0.5)} ر.س) ستُطلب بعد الموافقة على الطلب.`
                        : `Certificate fee (${Math.round(selectedTrack.feeAmount * 0.5)} SAR) will be requested after application approval.`
                      }
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-end pt-4 pb-8"
          >
            <Button
              variant="outline"
              onClick={handleSaveDraft}
              disabled={isSavingDraft || isSubmitting || !selectedTrackId}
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
              disabled={isSubmitting || isSavingDraft || (selectedTrack?.dependency != null && !isDependencyMet)}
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
    </OrgLayout>
  );
}
