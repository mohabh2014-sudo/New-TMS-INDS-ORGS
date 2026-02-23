import { motion } from 'framer-motion';
import { Building2, Award, FileCheck, MapPin } from 'lucide-react';
import ncoshCardLogo from '@/assets/ncosh-card-logo.png';
import { useLanguage } from '@/contexts/LanguageContext';
import { User as UserType } from '@/contexts/UserContext';
import { QRCodeGenerator } from '@/components/certificate/QRCodeGenerator';
import { OrgLicenseDownloadButton } from './OrgLicenseDownloadButton';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { format, addYears } from 'date-fns';

interface OrganizationVirtualLicenseProps {
  user: UserType;
}

export function OrganizationVirtualLicense({ user }: OrganizationVirtualLicenseProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  // Mock organization accreditation data
  const issueDate = new Date('2026-01-01');
  const expiryDate = addYears(issueDate, 3);
  const licenseNumber = `NCOSH-ORG-2026-${user.id?.slice(-6) || '789012'}`.toUpperCase();
  const verificationUrl = `https://ncosh.gov.sa/verify/org/${licenseNumber}`;

  // Always show accredited card for demo
  const isAccredited = true;

  // Mock organization data
  const orgData = {
    nameEn: user.fullName || 'Safety Solutions Co.',
    nameAr: user.fullNameAr || 'شركة حلول السلامة',
    accreditationType: isRTL ? 'اعتماد منشأة صحية' : 'Healthcare Facility Accreditation',
    authorizedPerson: isRTL ? 'أحمد الحسن - مدير عام' : 'Ahmed Al-Hassan - General Manager',
    activityCodes: ['861101', '862102'],
    region: isRTL ? 'الرياض' : 'Riyadh',
  };

  // License data for download
  const licenseData = {
    ...orgData,
    licenseNumber,
    issueDate: format(issueDate, 'dd MMM yyyy'),
    expiryDate: format(expiryDate, 'dd MMM yyyy'),
    verificationUrl,
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.4 }}
      className="glass-card p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <FileCheck className="w-5 h-5 text-primary" />
          {isRTL ? 'رخصة الاعتماد الافتراضية' : 'Virtual Accreditation License'}
        </h3>
        <OrgLicenseDownloadButton licenseData={licenseData} />
      </div>

      {/* License Card - Landscape Format */}
      <div className="flex justify-center">
        <div 
          className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary via-primary/90 to-secondary/80 text-primary-foreground shadow-2xl border border-white/10 w-full max-w-[560px]"
          style={{ aspectRatio: '1.75' }}
        >
          {/* Holographic Security Pattern */}
          <div className="absolute inset-0 opacity-[0.08]">
            <div className="absolute inset-0" style={{
              backgroundImage: `repeating-linear-gradient(
                45deg,
                transparent,
                transparent 3px,
                rgba(255,255,255,0.1) 3px,
                rgba(255,255,255,0.1) 6px
              )`,
            }} />
          </div>
          
          {/* Security Strip Top */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-transparent via-white/30 to-transparent" />

          <div className="relative p-5 h-full flex flex-col">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-white/90 backdrop-blur flex items-center justify-center">
                  <img src={ncoshCardLogo} alt="NCOSH" className="w-9 h-9 object-contain" />
                </div>
                <div>
                  <p className="text-sm opacity-70 leading-tight">
                    {isRTL ? 'المجلس الوطني للسلامة والصحة المهنية' : 'National Council for Occupational Safety & Health'}
                  </p>
                </div>
              </div>
              <div className="text-end">
                <Badge className="bg-white/20 text-white border-white/30 text-xs">
                  {isRTL ? 'رخصة معتمدة' : 'ACCREDITED'}
                </Badge>
              </div>
            </div>

            {/* Main Content */}
            <div className="flex gap-4 flex-1">
              {/* Organization Info */}
              <div className="flex-1 min-w-0 space-y-3">
                {/* Organization Icon */}
                <div className="w-16 h-16 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center border border-white/10">
                  <Building2 className="w-8 h-8 opacity-90" />
                </div>

                {/* Names */}
                <div>
                  <p className="font-bold text-lg leading-tight truncate">{orgData.nameEn}</p>
                  <p className="text-sm opacity-80 font-arabic truncate">{orgData.nameAr}</p>
                </div>

                {/* Accreditation Type */}
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 opacity-70" />
                  <p className="text-sm font-medium">{orgData.accreditationType}</p>
                </div>

                {/* Location */}
                <div className="flex items-center gap-2 text-xs opacity-80">
                  <MapPin className="w-3 h-3" />
                  <span>{orgData.region}</span>
                </div>
              </div>

              {/* Right Side - QR & Details */}
              <div className="flex flex-col items-end justify-between">
                {/* QR Code */}
                <div className="bg-white rounded-lg p-1.5 shadow-lg">
                  <QRCodeGenerator 
                    value={verificationUrl} 
                    size={72}
                  />
                </div>

                {/* License Number */}
                <div className="text-end">
                  <p className="text-[10px] opacity-60">{isRTL ? 'رقم الرخصة' : 'License No.'}</p>
                  <p className="text-xs font-mono font-semibold tracking-tight">{licenseNumber}</p>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-auto pt-3 border-t border-white/20">
              <div className="flex items-end justify-between">
                {/* Dates */}
                <div className="flex gap-6 text-xs">
                  <div>
                    <p className="opacity-50 uppercase tracking-wide">{isRTL ? 'تاريخ الإصدار' : 'Issue Date'}</p>
                    <p className="font-medium">{format(issueDate, 'dd MMM yyyy')}</p>
                  </div>
                  <div>
                    <p className="opacity-50 uppercase tracking-wide">{isRTL ? 'تاريخ الانتهاء' : 'Expiry Date'}</p>
                    <p className="font-medium">{format(expiryDate, 'dd MMM yyyy')}</p>
                  </div>
                  <div>
                    <p className="opacity-50 uppercase tracking-wide">{isRTL ? 'الصلاحية' : 'Validity'}</p>
                    <p className="font-medium">{isRTL ? '3 سنوات' : '3 Years'}</p>
                  </div>
                </div>

                {/* Activity Codes */}
                <div className="flex gap-1">
                  {orgData.activityCodes.map((code) => (
                    <Badge key={code} variant="outline" className="text-[10px] bg-white/10 border-white/30 text-white">
                      {code}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Authorized Person */}
              <p className="text-[10px] opacity-60 mt-2">
                {isRTL ? 'المفوض:' : 'Authorized:'} {orgData.authorizedPerson}
              </p>
            </div>
          </div>
          
          {/* Bottom Security Strip */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-white/5 via-white/20 to-white/5" />
        </div>
      </div>

      {/* Verification Note */}
      <p className="text-xs text-muted-foreground text-center mt-4">
        {isRTL 
          ? 'امسح رمز QR للتحقق من صلاحية رخصة الاعتماد' 
          : 'Scan the QR code to verify license authenticity'}
      </p>
    </motion.div>
  );
}