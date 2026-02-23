import { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCertificate } from '@/contexts/CertificateContext';
import { useApplication } from '@/contexts/ApplicationContext';
import { useOrganizationTracks } from '@/contexts/OrganizationTracksContext';
import { OrgLayout } from '@/components/org/OrgLayout';
import { AnimatedBackground } from '@/components/welcome/AnimatedBackground';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Progress } from '@/components/ui/progress';
import { 
  ArrowLeft, 
  ArrowRight, 
  Building2, 
  Calendar, 
  Clock, 
  FileText, 
  Upload,
  CheckCircle2,
  AlertCircle,
  User,
  CreditCard,
  RefreshCw,
  Shield,
  CalendarCheck,
  AlertTriangle
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function OrganizationRenewalPage() {
  const { certificateId } = useParams<{ certificateId: string }>();
  const navigate = useNavigate();
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  
  const { getCertificateById } = useCertificate();
  const { createRenewalApplication } = useApplication();
  const { tracks: organizationTracks } = useOrganizationTracks();
  
  const certificate = getCertificateById(certificateId || '');
  
  const [declarationAccepted, setDeclarationAccepted] = useState(false);
  const [uploadedDocs, setUploadedDocs] = useState<Record<string, boolean>>({
    complianceReport: false,
    teamRoster: false,
  });

  const track = useMemo(() => {
    if (!certificate?.organizationTrackId) return null;
    return organizationTracks.find(t => t.id === certificate.organizationTrackId);
  }, [certificate, organizationTracks]);

  if (!certificate) {
    return (
      <OrgLayout>
        <div className="container mx-auto px-4 py-8">
          <Card>
            <CardContent className="py-12 text-center">
              <AlertCircle className="w-12 h-12 text-destructive mx-auto mb-4" />
              <p className="text-lg font-medium">
                {isRTL ? 'الشهادة غير موجودة' : 'Certificate not found'}
              </p>
              <Button 
                variant="outline" 
                className="mt-4"
                onClick={() => navigate('/profile')}
              >
                {isRTL ? 'العودة للملف الشخصي' : 'Back to Profile'}
              </Button>
            </CardContent>
          </Card>
        </div>
      </OrgLayout>
    );
  }

  const daysUntilExpiry = Math.ceil(
    (certificate.expiryDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
  );

  const isExpired = daysUntilExpiry <= 0;
  const isUrgent = daysUntilExpiry <= 30 && !isExpired;
  const isWarning = daysUntilExpiry <= 60 && daysUntilExpiry > 30;

  const originalFee = track?.feeAmount || (certificate.organizationInfo ? 2500 : 500);
  const renewalFee = originalFee * 0.7;
  const vat = renewalFee * 0.15;
  const totalFee = renewalFee + vat;

  const newExpiryDate = new Date(certificate.expiryDate);
  newExpiryDate.setFullYear(newExpiryDate.getFullYear() + 3);

  const renewalRequirements = [
    {
      id: 'cr',
      nameEn: 'Valid Commercial Registration',
      nameAr: 'سجل تجاري ساري',
      completed: true,
    },
    {
      id: 'consultants',
      nameEn: 'Minimum 2 accredited consultants on staff',
      nameAr: 'وجود استشاريين معتمدين على الأقل 2',
      completed: true,
    },
    {
      id: 'engagement',
      nameEn: 'Active OSH consulting engagement demonstrated',
      nameAr: 'إثبات نشاط استشاري في السلامة والصحة المهنية',
      completed: true,
    },
    {
      id: 'compliance',
      nameEn: 'Compliance Report',
      nameAr: 'تقرير الامتثال',
      completed: uploadedDocs.complianceReport,
      requiresUpload: true,
    },
    {
      id: 'roster',
      nameEn: 'Updated Team Roster',
      nameAr: 'قائمة الفريق المحدثة',
      completed: uploadedDocs.teamRoster,
      requiresUpload: true,
    },
  ];

  const completedRequirements = renewalRequirements.filter(r => r.completed).length;
  const progressPercentage = (completedRequirements / renewalRequirements.length) * 100;

  const canProceed = declarationAccepted && 
    renewalRequirements.every(r => r.completed) &&
    certificate.organizationInfo &&
    certificate.authorizedPerson;

  const handleFileUpload = (docId: string) => {
    // Simulate file upload
    setUploadedDocs(prev => ({ ...prev, [docId]: true }));
  };

  const handleProceedToPayment = () => {
    if (!certificate.organizationInfo || !certificate.authorizedPerson) return;

    // Convert OrganizationCertificateInfo to OrganizationInfo format
    const orgInfo = {
      nameEn: certificate.organizationInfo.nameEn,
      nameAr: certificate.organizationInfo.nameAr,
      crNumber: certificate.organizationInfo.crNumber,
      crExpiry: certificate.organizationInfo.crExpiry,
      region: certificate.organizationInfo.region,
      city: certificate.organizationInfo.city,
      address: '',
      phone: certificate.authorizedPerson.email || '',
      email: certificate.authorizedPerson.email || '',
    };

    // Convert AuthorizedPersonInfo to AuthorizedPerson format
    const authPerson = {
      name: certificate.authorizedPerson.name,
      nationalId: '',
      position: certificate.authorizedPerson.position,
      email: certificate.authorizedPerson.email || '',
      phone: '',
    };

    const renewalApp = createRenewalApplication(
      certificate.userId,
      certificate.id,
      orgInfo,
      authPerson,
      certificate.organizationTrackId || certificate.trackId,
      originalFee,
      certificate.organizationTrackNameEn,
      certificate.organizationTrackNameAr
    );

    navigate(`/organization-renewal-payment/${renewalApp.id}`);
  };

  return (
    <OrgLayout>
      <div className="relative min-h-[calc(100vh-200px)]">
        <AnimatedBackground />
        <div className="relative z-10 container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Button
            variant="ghost"
            onClick={() => navigate(`/organization-certificate/${certificateId}`)}
            className="mb-4"
          >
            {isRTL ? (
              <>
                <ArrowRight className="w-4 h-4 mr-2" />
                العودة للشهادة
              </>
            ) : (
              <>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Certificate
              </>
            )}
          </Button>

          <div className="flex items-center gap-3">
            <div className="p-3 rounded-full bg-primary/10">
              <RefreshCw className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">
                {isRTL ? 'تجديد رخصة اعتماد المنشأة' : 'Renew Organization Accreditation License'}
              </h1>
              <p className="text-muted-foreground">
                {isRTL 
                  ? 'أكمل عملية التجديد للحفاظ على اعتمادك'
                  : 'Complete the renewal process to maintain your accreditation'}
              </p>
            </div>
          </div>
        </motion.div>

        <div className="space-y-6">
          {/* Current License Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-primary" />
                  {isRTL ? 'معلومات الرخصة الحالية' : 'Current License Information'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">
                      {isRTL ? 'المنشأة' : 'Organization'}
                    </p>
                    <p className="text-lg font-semibold">
                      {isRTL ? certificate.holderNameAr : certificate.holderName}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {isRTL ? certificate.holderName : certificate.holderNameAr}
                    </p>
                  </div>
                  <Badge variant="outline" className="self-start">
                    {certificate.certificateNumber}
                  </Badge>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground mb-1">
                    {isRTL ? 'المسار' : 'Track'}
                  </p>
                  <p className="font-medium">
                    {isRTL 
                      ? certificate.organizationTrackNameAr || certificate.holderNameAr
                      : certificate.organizationTrackNameEn || certificate.holderName}
                  </p>
                </div>

                <Separator />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Current Expiry */}
                  <Card className={`border-2 ${isExpired ? 'border-destructive bg-destructive/5' : isUrgent ? 'border-orange-500 bg-orange-500/5' : isWarning ? 'border-yellow-500 bg-yellow-500/5' : 'border-muted'}`}>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2 mb-2">
                        {isExpired ? (
                          <AlertCircle className="w-5 h-5 text-destructive" />
                        ) : isUrgent ? (
                          <AlertTriangle className="w-5 h-5 text-orange-500" />
                        ) : (
                          <Calendar className="w-5 h-5 text-muted-foreground" />
                        )}
                        <span className="text-sm font-medium text-muted-foreground">
                          {isRTL ? 'تاريخ الانتهاء الحالي' : 'Current Expiry'}
                        </span>
                      </div>
                      <p className={`text-xl font-bold ${isExpired ? 'text-destructive' : isUrgent ? 'text-orange-500' : ''}`}>
                        {certificate.expiryDate.toLocaleDateString(isRTL ? 'ar-SA' : 'en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </p>
                      <p className={`text-sm ${isExpired ? 'text-destructive' : isUrgent ? 'text-orange-500' : 'text-muted-foreground'}`}>
                        {isExpired 
                          ? (isRTL ? 'منتهية الصلاحية' : 'Expired')
                          : isRTL 
                            ? `${daysUntilExpiry} يوم متبقي`
                            : `${daysUntilExpiry} days remaining`}
                      </p>
                    </CardContent>
                  </Card>

                  {/* New Expiry */}
                  <Card className="border-2 border-green-500 bg-green-500/5">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <CalendarCheck className="w-5 h-5 text-green-500" />
                        <span className="text-sm font-medium text-muted-foreground">
                          {isRTL ? 'تاريخ الانتهاء الجديد' : 'New Expiry'}
                        </span>
                      </div>
                      <p className="text-xl font-bold text-green-600">
                        {newExpiryDate.toLocaleDateString(isRTL ? 'ar-SA' : 'en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </p>
                      <p className="text-sm text-green-600">
                        {isRTL ? '+3 سنوات' : '+3 years'}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Renewal Requirements */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    {isRTL ? 'متطلبات التجديد' : 'Renewal Requirements'}
                  </CardTitle>
                  <Badge variant={progressPercentage === 100 ? 'default' : 'secondary'}>
                    {completedRequirements}/{renewalRequirements.length}
                  </Badge>
                </div>
                <Progress value={progressPercentage} className="h-2 mt-2" />
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {renewalRequirements.map((req) => (
                    <div
                      key={req.id}
                      className={`flex items-center justify-between p-3 rounded-lg border ${
                        req.completed ? 'bg-green-500/5 border-green-500/20' : 'bg-muted/50 border-muted'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {req.completed ? (
                          <CheckCircle2 className="w-5 h-5 text-green-500" />
                        ) : (
                          <div className="w-5 h-5 rounded-full border-2 border-muted-foreground/30" />
                        )}
                        <span className={req.completed ? 'text-foreground' : 'text-muted-foreground'}>
                          {isRTL ? req.nameAr : req.nameEn}
                        </span>
                      </div>
                      {req.requiresUpload && !req.completed && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleFileUpload(req.id === 'compliance' ? 'complianceReport' : 'teamRoster')}
                        >
                          <Upload className="w-4 h-4 mr-2" />
                          {isRTL ? 'رفع' : 'Upload'}
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Authorized Person */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="w-5 h-5 text-primary" />
                  {isRTL ? 'الشخص المفوض' : 'Authorized Person'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {certificate.authorizedPerson ? (
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <p className="font-medium">
                        {isRTL ? certificate.authorizedPerson.nameAr : certificate.authorizedPerson.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {isRTL ? certificate.authorizedPerson.positionAr : certificate.authorizedPerson.position}
                      </p>
                      {certificate.authorizedPerson.email && (
                        <p className="text-sm text-muted-foreground">{certificate.authorizedPerson.email}</p>
                      )}
                    </div>
                    <Button variant="outline" size="sm">
                      {isRTL ? 'تحديث' : 'Update'}
                    </Button>
                  </div>
                ) : (
                  <p className="text-muted-foreground">
                    {isRTL ? 'لا توجد معلومات' : 'No information available'}
                  </p>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Declaration */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-primary" />
                  {isRTL ? 'الإقرار' : 'Declaration'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-start gap-3">
                  <Checkbox
                    id="declaration"
                    checked={declarationAccepted}
                    onCheckedChange={(checked) => setDeclarationAccepted(checked === true)}
                  />
                  <label htmlFor="declaration" className="text-sm leading-relaxed cursor-pointer">
                    {isRTL 
                      ? 'أقر بأن جميع المعلومات المقدمة صحيحة ودقيقة، وأن المنشأة تستمر في استيفاء جميع متطلبات الاعتماد. كما أتعهد بالالتزام بجميع اللوائح والمعايير المعمول بها.'
                      : 'I confirm that all information provided is accurate and the organization continues to meet all accreditation requirements. I commit to complying with all applicable regulations and standards.'}
                  </label>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Fee Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card className="border-2 border-primary/20 bg-primary/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-primary" />
                  {isRTL ? 'ملخص رسوم التجديد' : 'Renewal Fee Summary'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between text-muted-foreground">
                    <span>{isRTL ? 'رسوم الاعتماد الأصلية' : 'Original Accreditation Fee'}</span>
                    <span>{originalFee.toLocaleString()} SAR</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="flex items-center gap-2">
                      {isRTL ? 'رسوم التجديد (70%)' : 'Renewal Fee (70%)'}
                      <Badge variant="secondary" className="text-xs">
                        {isRTL ? 'خصم 30%' : '30% discount'}
                      </Badge>
                    </span>
                    <span className="font-medium">{renewalFee.toLocaleString()} SAR</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>{isRTL ? 'ضريبة القيمة المضافة (15%)' : 'VAT (15%)'}</span>
                    <span>{vat.toLocaleString()} SAR</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-lg font-bold">
                    <span>{isRTL ? 'الإجمالي' : 'Total'}</span>
                    <span className="text-primary">{totalFee.toLocaleString()} SAR</span>
                  </div>
                  <div className="pt-2 text-sm text-muted-foreground text-center">
                    {isRTL 
                      ? `صلاحية جديدة: 3 سنوات (حتى ${newExpiryDate.toLocaleDateString('ar-SA')})`
                      : `New Validity: 3 years (until ${newExpiryDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })})`}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-end"
          >
            <Button
              variant="outline"
              onClick={() => navigate(`/organization-certificate/${certificateId}`)}
            >
              {isRTL ? 'حفظ كمسودة' : 'Save as Draft'}
            </Button>
            <Button
              size="lg"
              disabled={!canProceed}
              onClick={handleProceedToPayment}
              className="gap-2"
            >
              <CreditCard className="w-4 h-4" />
              {isRTL ? 'الانتقال للدفع' : 'Proceed to Payment'}
              {isRTL ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </Button>
          </motion.div>
        </div>
        </div>
      </div>
    </OrgLayout>
  );
}