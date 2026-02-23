import { useLanguage } from '@/contexts/LanguageContext';
import { useOrganizationTracks } from '@/contexts/OrganizationTracksContext';
import { Application } from '@/contexts/ApplicationContext';
import { Building2, FileText, User, Phone, Mail, MapPin, Calendar, Hash, Globe, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface OrganizationApplicantInfoCardProps {
  application: Application;
}

export function OrganizationApplicantInfoCard({ application }: OrganizationApplicantInfoCardProps) {
  const { language } = useLanguage();
  const { getTrackById } = useOrganizationTracks();
  const isRTL = language === 'ar';
  
  const orgTrack = application.organizationTrackId 
    ? getTrackById(application.organizationTrackId) 
    : null;

  const orgInfo = application.organizationInfo;
  const authorizedPerson = application.authorizedPerson;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="space-y-4"
    >
      {/* Establishment Information */}
      <Card className="glass-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <Building2 className="w-5 h-5 text-primary" />
            {isRTL ? 'معلومات المنشأة' : 'Establishment Information'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {orgInfo ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <InfoRow
                  icon={<Building2 className="w-4 h-4" />}
                  label={isRTL ? 'اسم المنشأة (EN)' : 'Establishment Name (EN)'}
                  value={orgInfo.nameEn}
                />
                <InfoRow
                  icon={<Building2 className="w-4 h-4" />}
                  label={isRTL ? 'اسم المنشأة (AR)' : 'Establishment Name (AR)'}
                  value={orgInfo.nameAr}
                />
                <InfoRow
                  icon={<Hash className="w-4 h-4" />}
                  label={isRTL ? 'رقم السجل التجاري' : 'CR Number'}
                  value={orgInfo.crNumber}
                />
                <InfoRow
                  icon={<Calendar className="w-4 h-4" />}
                  label={isRTL ? 'تاريخ انتهاء السجل' : 'CR Expiry'}
                  value={orgInfo.crExpiry}
                />
                <InfoRow
                  icon={<MapPin className="w-4 h-4" />}
                  label={isRTL ? 'المنطقة / المدينة' : 'Region / City'}
                  value={`${orgInfo.region} / ${orgInfo.city}`}
                />
                <InfoRow
                  icon={<Phone className="w-4 h-4" />}
                  label={isRTL ? 'رقم الهاتف' : 'Phone'}
                  value={orgInfo.phone}
                />
                <InfoRow
                  icon={<Mail className="w-4 h-4" />}
                  label={isRTL ? 'البريد الإلكتروني' : 'Email'}
                  value={orgInfo.email}
                />
                {orgInfo.website && (
                  <InfoRow
                    icon={<Globe className="w-4 h-4" />}
                    label={isRTL ? 'الموقع الإلكتروني' : 'Website'}
                    value={orgInfo.website}
                  />
                )}
              </div>
            </>
          ) : (
            <p className="text-muted-foreground text-sm">
              {isRTL ? 'لا توجد معلومات منشأة' : 'No establishment information available'}
            </p>
          )}
        </CardContent>
      </Card>

      {/* Selected Track */}
      <Card className="glass-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <FileText className="w-5 h-5 text-primary" />
            {isRTL ? 'المسار المختار' : 'Selected Track'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {orgTrack ? (
            <>
              <div className="p-3 bg-primary/5 rounded-lg border border-primary/20">
                <p className="font-semibold text-primary">
                  {isRTL ? orgTrack.typeAr : orgTrack.typeEn}
                </p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {orgTrack.activityCodes?.map((code, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {code.code}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="p-2 bg-muted/30 rounded">
                  <span className="text-muted-foreground">{isRTL ? 'الرسوم' : 'Fee'}</span>
                  <p className="font-medium">{orgTrack.feeAmount?.toLocaleString()} {isRTL ? 'ر.س' : 'SAR'}</p>
                </div>
                <div className="p-2 bg-muted/30 rounded">
                  <span className="text-muted-foreground">{isRTL ? 'الصلاحية' : 'Validity'}</span>
                  <p className="font-medium">{orgTrack.validityYears} {isRTL ? 'سنوات' : 'years'}</p>
                </div>
              </div>
            </>
          ) : application.organizationTrackTitleEn ? (
            <div className="p-3 bg-primary/5 rounded-lg border border-primary/20">
              <p className="font-semibold text-primary">
                {isRTL ? application.organizationTrackTitleAr : application.organizationTrackTitleEn}
              </p>
              <div className="grid grid-cols-2 gap-3 text-sm mt-3">
                <div className="p-2 bg-muted/30 rounded">
                  <span className="text-muted-foreground">{isRTL ? 'الرسوم' : 'Fee'}</span>
                  <p className="font-medium">{application.organizationTrackFee?.toLocaleString()} {isRTL ? 'ر.س' : 'SAR'}</p>
                </div>
                <div className="p-2 bg-muted/30 rounded">
                  <span className="text-muted-foreground">{isRTL ? 'الصلاحية' : 'Validity'}</span>
                  <p className="font-medium">{application.organizationTrackValidityYears} {isRTL ? 'سنوات' : 'years'}</p>
                </div>
              </div>
            </div>
          ) : (
            <p className="text-muted-foreground text-sm">
              {isRTL ? 'لم يتم تحديد المسار' : 'No track selected'}
            </p>
          )}
        </CardContent>
      </Card>

      {/* Authorized Person */}
      <Card className="glass-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <User className="w-5 h-5 text-primary" />
            {isRTL ? 'الشخص المفوض' : 'Authorized Person'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {authorizedPerson ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <InfoRow
                icon={<User className="w-4 h-4" />}
                label={isRTL ? 'الاسم الكامل' : 'Full Name'}
                value={authorizedPerson.name}
              />
              <InfoRow
                icon={<Hash className="w-4 h-4" />}
                label={isRTL ? 'رقم الهوية' : 'National ID'}
                value={authorizedPerson.nationalId}
              />
              <InfoRow
                icon={<FileText className="w-4 h-4" />}
                label={isRTL ? 'المسمى الوظيفي' : 'Position'}
                value={authorizedPerson.position}
              />
              <InfoRow
                icon={<Mail className="w-4 h-4" />}
                label={isRTL ? 'البريد الإلكتروني' : 'Email'}
                value={authorizedPerson.email}
              />
              <InfoRow
                icon={<Phone className="w-4 h-4" />}
                label={isRTL ? 'رقم الهاتف' : 'Phone'}
                value={authorizedPerson.phone}
              />
            </div>
          ) : (
            <p className="text-muted-foreground text-sm">
              {isRTL ? 'لا توجد معلومات الشخص المفوض' : 'No authorized person information'}
            </p>
          )}
        </CardContent>
      </Card>

      {/* Submitted Documents */}
      {application.documents && application.documents.length > 0 && (
        <Card className="glass-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary" />
              {isRTL ? 'المستندات المقدمة' : 'Submitted Documents'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {application.documents.map((doc, index) => (
                <div key={index} className="flex items-center gap-2 p-2 bg-muted/30 rounded">
                  <CheckCircle className="w-4 h-4 text-tertiary" />
                  <span className="text-sm">
                    {getDocumentLabel(doc.documentType, isRTL)}
                  </span>
                  {doc.files.length > 0 && (
                    <Badge variant="secondary" className="text-xs ms-auto">
                      {doc.files.length} {isRTL ? 'ملف' : 'file(s)'}
                    </Badge>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </motion.div>
  );
}

function InfoRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-2 p-2 bg-muted/30 rounded">
      <span className="text-muted-foreground mt-0.5">{icon}</span>
      <div className="min-w-0 flex-1">
        <span className="text-xs text-muted-foreground block">{label}</span>
        <span className="text-sm font-medium break-words">{value}</span>
      </div>
    </div>
  );
}

function getDocumentLabel(type: string, isRTL: boolean): string {
  const labels: Record<string, { en: string; ar: string }> = {
    national_id: { en: 'National ID', ar: 'الهوية الوطنية' },
    cv: { en: 'CV / Resume', ar: 'السيرة الذاتية' },
    training_certificate: { en: 'Training Certificate', ar: 'شهادة التدريب' },
    cr_certificate: { en: 'Commercial Registration Certificate', ar: 'شهادة السجل التجاري' },
    cbahi_certificate: { en: 'CBAHI Certificate', ar: 'شهادة سباهي' },
    saso_certificate: { en: 'SASO Certificate', ar: 'شهادة ساسو' },
    organization_logo: { en: 'Organization Logo', ar: 'شعار المنشأة' },
    other: { en: 'Other Documents', ar: 'مستندات أخرى' },
  };
  
  return labels[type]?.[isRTL ? 'ar' : 'en'] || type;
}
