import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Building2, MapPin, Shield, FileText, PlusCircle, ArrowRight, Edit3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { OrgLayout } from '@/components/org/OrgLayout';
import { useLanguage } from '@/contexts/LanguageContext';
import { useUser } from '@/contexts/UserContext';
import { useApplication } from '@/contexts/ApplicationContext';
import { useOrganizationTracks } from '@/contexts/OrganizationTracksContext';
import { OrganizationInfoSection } from '@/components/organization/OrganizationInfoSection';
import { OrganizationVirtualLicense } from '@/components/profile/OrganizationVirtualLicense';
import { MyDocumentsSection } from '@/components/profile/MyDocumentsSection';
import { AnimatedBackground } from '@/components/welcome/AnimatedBackground';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

export default function OrgProfilePage() {
  const { language } = useLanguage();
  const { user, updateProfile } = useUser();
  const { getApplicationsByUser } = useApplication();
  const { getTrackById } = useOrganizationTracks();
  const navigate = useNavigate();
  const isRTL = language === 'ar';

  const [isEditing, setIsEditing] = useState(false);
  const establishmentInfoRef = useRef<HTMLDivElement>(null);

  const handleEditProfileClick = () => {
    setIsEditing(true);
    setTimeout(() => {
      establishmentInfoRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  // Get organization's applications
  const userApplications = user ? getApplicationsByUser(user.id) : [];
  const activeApplications = userApplications.filter(app => 
    !['withdrawn', 'rejected', 'expired', 'certified'].includes(app.status)
  );
  const pastApplications = userApplications.filter(app => 
    ['withdrawn', 'rejected', 'expired', 'certified'].includes(app.status)
  );

  const getStatusDisplay = (status: string) => {
    const statusMap: Record<string, { en: string; ar: string; color: string }> = {
      none: { en: 'None yet', ar: 'لا يوجد بعد', color: 'text-muted-foreground' },
      pending: { en: 'Pending', ar: 'قيد الانتظار', color: 'text-secondary' },
      active: { en: 'Active', ar: 'نشط', color: 'text-tertiary' },
      expired: { en: 'Expired', ar: 'منتهي', color: 'text-destructive' },
    };
    return statusMap[status] || statusMap.none;
  };

  // Mock organization data for demo if not logged in
  const displayOrg = user || {
    id: 'demo-org',
    fullName: 'Safety Solutions Co.',
    fullNameAr: 'شركة حلول السلامة',
    email: 'info@safetysolutions.sa',
    country: 'SA',
    region: 'riyadh',
    mobileNumber: '+966 11 456 7890',
    userType: 'organization' as const,
    accreditationStatus: 'active' as const,
    profileCompleteness: 65,
    crNumber: '1012345678',
    crExpiry: '2027-12-30',
    jobRole: { id: 'org-admin', title: 'Organization Admin', titleAr: 'مسؤول المنشأة', code: 'ORG-001' },
    createdAt: new Date(),
  };

  const accreditationStatus = getStatusDisplay(displayOrg.accreditationStatus || 'none');

  const handleSave = (updates: any) => {
    if (user) {
      updateProfile(updates);
    }
    setIsEditing(false);
    toast.success(isRTL ? 'تم تحديث الملف بنجاح' : 'Profile updated successfully');
  };

  return (
    <OrgLayout>
      <div className="relative -mt-6 -mx-4 md:-mx-6">
        {/* Full-page Animated Background */}
        <div className="fixed inset-0 z-0">
          <AnimatedBackground />
        </div>

        {/* Content Container */}
        <div className="relative z-10 min-h-screen px-4 md:px-6 py-6">
          <div className="max-w-6xl mx-auto space-y-8">
            {/* Page Header */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-primary" />
                </div>
                <h1 className="text-2xl md:text-3xl font-bold">
                  {isRTL ? 'ملف المنشأة' : 'Organization Profile'}
                </h1>
              </div>
              <p className="text-muted-foreground">
                {isRTL ? 'إدارة معلومات منشأتك والاعتماد' : 'Manage your organization information and accreditation'}
              </p>
            </motion.div>

            {/* Organization Summary */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="hero-glass-card"
            >
              <div className="flex items-start justify-between gap-4 mb-6">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Building2 className="w-8 h-8 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h2 className="text-xl font-semibold truncate">
                      {isRTL ? (displayOrg as any).fullNameAr || displayOrg.fullName : displayOrg.fullName}
                    </h2>
                    <p className="text-muted-foreground">{displayOrg.email}</p>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleEditProfileClick}
                  className="flex-shrink-0"
                >
                  <Edit3 className="w-4 h-4 me-2" />
                  {isRTL ? 'تعديل' : 'Edit Profile'}
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Region Card */}
                <div className="p-4 rounded-lg bg-muted/30">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                    <MapPin className="w-4 h-4" />
                    <span>{isRTL ? 'المنطقة' : 'Region'}</span>
                  </div>
                  <p className="font-medium">
                    {displayOrg.region === 'riyadh' ? (isRTL ? 'الرياض' : 'Riyadh') :
                     displayOrg.region === 'jeddah' ? (isRTL ? 'جدة' : 'Jeddah') :
                     displayOrg.region === 'dammam' ? (isRTL ? 'الدمام' : 'Dammam') :
                     displayOrg.region || (isRTL ? 'غير محدد' : 'Not specified')}
                  </p>
                </div>

                {/* Commercial Registration Card */}
                <div className="p-4 rounded-lg bg-muted/30">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                    <FileText className="w-4 h-4" />
                    <span>{isRTL ? 'السجل التجاري' : 'Commercial Registration'}</span>
                  </div>
                  <p className="font-medium">
                    {(displayOrg as any).crNumber || '1012345678'}
                  </p>
                </div>

                {/* Accreditation Status Card */}
                <div className="p-4 rounded-lg bg-muted/30">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                    <Shield className="w-4 h-4" />
                    <span>{isRTL ? 'حالة الاعتماد' : 'Accreditation Status'}</span>
                  </div>
                  <p className={cn('font-medium', accreditationStatus.color)}>
                    {isRTL ? accreditationStatus.ar : accreditationStatus.en}
                  </p>
                </div>

                {/* Profile Completeness Card */}
                <div className="p-4 rounded-lg bg-muted/30">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <FileText className="w-4 h-4" />
                    <span>{isRTL ? 'اكتمال الملف' : 'Profile Completeness'}</span>
                  </div>
                  <div className="space-y-2">
                    <Progress value={displayOrg.profileCompleteness || 65} className="h-2" />
                    <p className="text-sm font-medium">{displayOrg.profileCompleteness || 65}%</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Active Applications */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.2 }}
                className="glass-card p-6"
              >
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-primary" />
                  {isRTL ? 'الطلبات النشطة' : 'Active Applications'}
                </h3>

                {activeApplications.length === 0 ? (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center mx-auto mb-4">
                      <FileText className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <p className="text-muted-foreground mb-4">
                      {isRTL ? 'ليس لديك أي طلبات نشطة بعد.' : "You don't have any active applications yet."}
                    </p>
                    <Button onClick={() => navigate('/org/tracks')}>
                      <PlusCircle className="w-4 h-4 me-2" />
                      {isRTL ? 'ابدأ طلباً جديداً' : 'Start a New Application'}
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {activeApplications.map((app) => {
                      const track = getTrackById(app.trackId);
                      return (
                        <div
                          key={app.id}
                          className="p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors cursor-pointer"
                          onClick={() => navigate(`/org/application/${app.id}`)}
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium">
                                {track ? (isRTL ? track.typeAr : track.typeEn) : 'Unknown Track'}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                {app.status.replace(/_/g, ' ')}
                              </p>
                            </div>
                            <ArrowRight className={cn("w-5 h-5 text-muted-foreground", isRTL && "rotate-180")} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </motion.div>

              {/* Organization Virtual License */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.25 }}
              >
                <OrganizationVirtualLicense user={displayOrg} />
              </motion.div>
            </div>

            {/* Establishment Information Section */}
            <motion.div
              ref={establishmentInfoRef}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.3 }}
            >
              <OrganizationInfoSection />
            </motion.div>

            {/* My Documents Section */}
            <MyDocumentsSection userId={displayOrg.id} ownerType="ORG" />

            {/* Past Applications */}
            {pastApplications.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.35 }}
                className="glass-card p-6"
              >
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-muted-foreground" />
                  {isRTL ? 'الطلبات السابقة' : 'Past Applications'}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {isRTL ? 'سجل للعرض فقط' : 'Read-only historical record'}
                </p>
                <div className="space-y-3">
                  {pastApplications.map((app) => {
                    const track = getTrackById(app.trackId);
                    return (
                      <div
                        key={app.id}
                        className="p-4 rounded-lg bg-muted/20"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">
                              {track ? (isRTL ? track.typeAr : track.typeEn) : 'Unknown Track'}
                            </p>
                            <p className="text-sm text-muted-foreground capitalize">
                              {app.status.replace(/_/g, ' ')}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </OrgLayout>
  );
}
