import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Upload, CheckCircle2, ArrowUpCircle, Shield, Building2, FileText, RefreshCw, Award, Users, AlertTriangle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { User as UserType } from '@/contexts/UserContext';
import { useCertificate } from '@/contexts/CertificateContext';
import { cn } from '@/lib/utils';
import { differenceInDays } from 'date-fns';
import { EligibilityCheckModal } from './EligibilityCheckModal';
import { DocumentUploadPanel } from './DocumentUploadPanel';
import { OrganizationInfoModal } from '@/components/organization/OrganizationInfoModal';
import { RenewalFormModal } from '@/components/organization/RenewalFormModal';
import { TeamManagementModal } from '@/components/organization/TeamManagementModal';
interface QuickActionsPanelProps {
  user: UserType;
  onEditProfile: () => void;
  onUpgradeClick: () => void;
}
export function QuickActionsPanel({
  user,
  onEditProfile,
  onUpgradeClick
}: QuickActionsPanelProps) {
  const {
    language
  } = useLanguage();
  const navigate = useNavigate();
  const isRTL = language === 'ar';
  const {
    getCertificatesByUser
  } = useCertificate();

  // Individual modals
  const [showEligibilityModal, setShowEligibilityModal] = useState(false);
  const [showDocumentPanel, setShowDocumentPanel] = useState(false);

  // Organization modals
  const [showEstablishmentModal, setShowEstablishmentModal] = useState(false);
  const [showRenewalModal, setShowRenewalModal] = useState(false);
  const [showTeamModal, setShowTeamModal] = useState(false);
  const isOrganization = user.userType === 'organization';

  // Get user's certificates
  const userCertificates = getCertificatesByUser(user.id);

  // Organization certificates approaching expiry
  const orgCertificates = userCertificates.filter(c => c.certificateType === 'organization' && c.status === 'active');
  const orgCertificateForRenewal = orgCertificates.find(c => {
    const daysUntilExpiry = differenceInDays(new Date(c.expiryDate), new Date());
    return daysUntilExpiry <= 90;
  }) || orgCertificates[0];

  // Individual certificates approaching expiry
  const individualCertificates = userCertificates.filter(c => c.certificateType === 'individual' && c.status === 'active');
  const individualCertificateForRenewal = individualCertificates.find(c => {
    const daysUntilExpiry = differenceInDays(new Date(c.expiryDate), new Date());
    return daysUntilExpiry <= 90;
  }) || individualCertificates[0];

  // Select appropriate certificate based on user type
  const certificateForRenewal = isOrganization ? orgCertificateForRenewal : individualCertificateForRenewal;
  const handleStartRenewal = (certificateId: string) => {
    if (isOrganization) {
      navigate(`/organization-renewal/${certificateId}`);
    } else {
      navigate(`/renewal/${certificateId}`);
    }
  };

  // Individual action buttons
  const individualActions = [{
    id: 'update-info',
    icon: User,
    iconBg: 'bg-primary/10',
    iconColor: 'text-primary',
    title: isRTL ? 'تحديث المعلومات الشخصية' : 'Update Personal Information',
    subtitle: isRTL ? 'الاسم، الهاتف، المنطقة، الجنس' : 'Name, phone, region, gender',
    onClick: onEditProfile
  }, {
    id: 'upload-docs',
    icon: Upload,
    iconBg: 'bg-secondary/10',
    iconColor: 'text-secondary',
    title: isRTL ? 'رفع المستندات' : 'Upload Documents',
    subtitle: isRTL ? 'السيرة الذاتية، الشهادات، الهوية' : 'CV, certificates, ID',
    onClick: () => setShowDocumentPanel(true)
  }, {
    id: 'check-eligibility',
    icon: CheckCircle2,
    iconBg: 'bg-tertiary/10',
    iconColor: 'text-tertiary',
    title: isRTL ? 'التحقق من أهليتي' : 'Check My Eligibility',
    subtitle: isRTL ? 'تحقق من متطلبات الترقية' : 'Verify upgrade requirements',
    onClick: () => navigate('/ind/dashboard#eligible-section')
  }, {
    id: 'upgrade',
    icon: ArrowUpCircle,
    iconBg: 'bg-primary/10',
    iconColor: 'text-primary',
    title: isRTL ? 'ترقية اعتمادي' : 'Upgrade My Accreditation',
    subtitle: isRTL ? 'الانتقال للمستوى التالي' : 'Move to the next level',
    onClick: () => navigate('/ind/dashboard#potential-section')
  }];

  // Organization action buttons
  const organizationActions = [{
    id: 'update-establishment',
    icon: Building2,
    iconBg: 'bg-primary/10',
    iconColor: 'text-primary',
    title: isRTL ? 'تحديث معلومات المنظمة' : 'Update Organization Information',
    subtitle: isRTL ? 'اسم الشركة، السجل التجاري، العنوان' : 'Company name, CR, address, contact',
    onClick: () => setShowEstablishmentModal(true)
  }, {
    id: 'submit-application',
    icon: FileText,
    iconBg: 'bg-secondary/10',
    iconColor: 'text-secondary',
    title: isRTL ? 'تقديم طلب اعتماد' : 'Submit Accreditation Application',
    subtitle: isRTL ? 'بدء مسار اعتماد جديد للمنشأة' : 'Start new organization track',
    onClick: () => navigate('/accreditation')
  }, {
    id: 'renewal',
    icon: RefreshCw,
    iconBg: 'bg-tertiary/10',
    iconColor: 'text-tertiary',
    title: isRTL ? 'تجديد / تحديث الترخيص' : 'Renewal / Update License',
    subtitle: isRTL ? 'تجديد الاعتماد الحالي' : 'Renew current accreditation',
    onClick: () => setShowRenewalModal(true)
  }, {
    id: 'view-certificates',
    icon: Award,
    iconBg: 'bg-primary/10',
    iconColor: 'text-primary',
    title: isRTL ? 'عرض الشهادات' : 'View Certificates',
    subtitle: isRTL ? 'تحميل الترخيص الافتراضي' : 'Download virtual license',
    onClick: () => navigate('/certificate')
  }, {
    id: 'manage-team',
    icon: Users,
    iconBg: 'bg-secondary/10',
    iconColor: 'text-secondary',
    title: isRTL ? 'إدارة الفريق / موظفي السلامة' : 'Manage Team / OSH Personnel',
    subtitle: isRTL ? 'إضافة/إزالة أدوار السلامة' : 'Add/remove OSH roles',
    onClick: () => setShowTeamModal(true)
  }];
  const actionButtons = isOrganization ? organizationActions : individualActions;

  // Use actual certificate data for organizations if available
  const currentOrgTrack = certificateForRenewal ? {
    nameEn: certificateForRenewal.organizationTrackNameEn || certificateForRenewal.holderName,
    nameAr: certificateForRenewal.organizationTrackNameAr || certificateForRenewal.holderNameAr,
    status: certificateForRenewal.status,
    expiryDate: new Date(certificateForRenewal.expiryDate).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    }),
    daysUntilExpiry: differenceInDays(new Date(certificateForRenewal.expiryDate), new Date())
  } : {
    nameEn: 'OSH Consultancy Establishment Accreditation',
    nameAr: 'اعتماد منشأة استشارات السلامة والصحة المهنية',
    status: 'active' as const,
    expiryDate: '01 Jan 2028',
    daysUntilExpiry: 365
  };
  return <>
      <motion.div initial={{
      opacity: 0,
      y: 10
    }} animate={{
      opacity: 1,
      y: 0
    }} transition={{
      duration: 0.3,
      delay: 0.15
    }} className="glass-card p-6">
        {/* Header */}
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Shield className="w-5 h-5 text-primary" />
          </div>
          <div className={cn("text-start", isRTL && "text-end")}>
            <h3 className="font-semibold">
              {isRTL ? 'الإجراءات السريعة' : 'Quick Actions'}
            </h3>
            <p className="text-sm text-muted-foreground">
              {isOrganization ? isRTL ? 'إدارة منشأتك واعتماداتك' : 'Manage your establishment and accreditations' : isRTL ? 'تحديث معلوماتك ومستنداتك' : 'Update your information and documents'}
            </p>
          </div>
        </div>

        {/* Action Buttons Grid */}
        <div className={cn("grid gap-3 mb-5", isOrganization ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-1 sm:grid-cols-2")}>
          {actionButtons.map(action => {
          const Icon = action.icon;
          return <motion.button key={action.id} whileHover={{
            scale: 1.02
          }} whileTap={{
            scale: 0.98
          }} onClick={action.onClick} className={cn("p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-all text-start border border-transparent hover:border-primary/20", isRTL && "text-end")}>
              <div className={cn("flex items-start gap-3", isRTL && "flex-row-reverse")}>
                  <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0", action.iconBg)}>
                    <Icon className={cn("w-5 h-5", action.iconColor)} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm leading-tight">
                      {action.title}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-1">
                      {action.subtitle}
                    </p>
                  </div>
                </div>
              </motion.button>;
        })}
        </div>

        {/* Bottom Section - Different for Individual vs Organization */}
        {isOrganization ?
      // Current Track Status for Organizations
      <div className={cn("p-4 rounded-xl border", currentOrgTrack.daysUntilExpiry <= 30 ? "bg-gradient-to-br from-destructive/5 to-destructive/10 border-destructive/20" : currentOrgTrack.daysUntilExpiry <= 90 ? "bg-gradient-to-br from-yellow-500/5 to-yellow-500/10 border-yellow-500/20" : "bg-gradient-to-br from-secondary/5 to-secondary/10 border-secondary/20")}>
            <div className={cn("flex items-center justify-between mb-2", isRTL && "flex-row-reverse")}>
              <span className="text-sm text-muted-foreground">
                {isRTL ? 'حالة المسار الحالي' : 'Current Track Status'}
              </span>
              <span className={cn("text-xs px-2 py-0.5 rounded-full font-medium flex items-center gap-1", currentOrgTrack.daysUntilExpiry <= 30 ? "bg-destructive/20 text-destructive" : currentOrgTrack.daysUntilExpiry <= 90 ? "bg-yellow-500/20 text-yellow-600 dark:text-yellow-400" : currentOrgTrack.status === 'active' ? "bg-tertiary/20 text-tertiary" : "bg-secondary/20 text-secondary")}>
                {currentOrgTrack.daysUntilExpiry <= 90 && <AlertTriangle className="w-3 h-3" />}
                {currentOrgTrack.daysUntilExpiry <= 0 ? isRTL ? 'منتهي' : 'Expired' : currentOrgTrack.daysUntilExpiry <= 90 ? isRTL ? `${currentOrgTrack.daysUntilExpiry} يوم` : `${currentOrgTrack.daysUntilExpiry} days` : currentOrgTrack.status === 'active' ? isRTL ? 'نشط' : 'Active' : isRTL ? 'معلق' : 'Pending'}
              </span>
            </div>
            <p className={cn("font-semibold", currentOrgTrack.daysUntilExpiry <= 30 ? "text-destructive" : "text-secondary")}>
              {isRTL ? currentOrgTrack.nameAr : currentOrgTrack.nameEn}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              {isRTL ? `ينتهي في: ${currentOrgTrack.expiryDate}` : `Expires: ${currentOrgTrack.expiryDate}`}
            </p>
          </div> : null}
      </motion.div>

      {/* Individual Modals */}
      <EligibilityCheckModal open={showEligibilityModal} onOpenChange={setShowEligibilityModal} user={user} />
      <DocumentUploadPanel open={showDocumentPanel} onOpenChange={setShowDocumentPanel} />

      {/* Organization Modals */}
      <OrganizationInfoModal open={showEstablishmentModal} onOpenChange={setShowEstablishmentModal} />
      <RenewalFormModal open={showRenewalModal} onOpenChange={setShowRenewalModal} certificate={certificateForRenewal} onStartRenewal={handleStartRenewal} />
      <TeamManagementModal open={showTeamModal} onOpenChange={setShowTeamModal} />
    </>;
}