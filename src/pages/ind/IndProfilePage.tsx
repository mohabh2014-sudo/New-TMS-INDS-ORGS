import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Briefcase, Shield, FileText, PlusCircle, ArrowRight, Edit3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { IndLayout } from '@/components/ind/IndLayout';
import { useLanguage } from '@/contexts/LanguageContext';
import { useUser } from '@/contexts/UserContext';
import { useApplication } from '@/contexts/ApplicationContext';
import { useTracks } from '@/contexts/TracksContext';
import { ProfileForm } from '@/components/profile/ProfileForm';
import { QuickActionsPanel } from '@/components/profile/QuickActionsPanel';
import { AccreditationProgressCard } from '@/components/profile/AccreditationProgressCard';
import { VirtualIDCard } from '@/components/profile/VirtualIDCard';
import { MyDocumentsSection } from '@/components/profile/MyDocumentsSection';
import { IndCertificatesSection } from '@/components/certificate/IndCertificatesSection';
import { AnimatedBackground } from '@/components/welcome/AnimatedBackground';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

export default function IndProfilePage() {
  const { language } = useLanguage();
  const { user, updateProfile } = useUser();
  const { getApplicationsByUser } = useApplication();
  const { getTrackById } = useTracks();
  const navigate = useNavigate();
  const isRTL = language === 'ar';

  const [isEditing, setIsEditing] = useState(false);
  const upgradeRef = useRef<HTMLDivElement>(null);
  const profileFormRef = useRef<HTMLDivElement>(null);

  const handleEditProfileClick = () => {
    setIsEditing(true);
    setTimeout(() => {
      profileFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  // Get user's applications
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

  // Mock user for demo if not logged in
  const displayUser = user || {
    id: 'user-1',
    fullName: 'Ahmed Hassan',
    fullNameAr: 'أحمد حسن',
    email: 'ahmed.hassan@example.com',
    country: 'SA',
    region: 'riyadh',
    mobileNumber: '+966 50 123 4567',
    userType: 'individual' as const,
    accreditationStatus: 'active' as const,
    profileCompleteness: 40,
    createdAt: new Date(),
  };

  const accreditationStatus = getStatusDisplay(displayUser.accreditationStatus || 'none');

  const handleSave = (updates: any) => {
    if (user) {
      updateProfile(updates);
    }
    setIsEditing(false);
    toast.success(isRTL ? 'تم تحديث الملف الشخصي بنجاح' : 'Profile updated successfully');
  };

  const handleUpgradeClick = () => {
    upgradeRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <IndLayout>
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
                  <User className="w-5 h-5 text-primary" />
                </div>
                <h1 className="text-2xl md:text-3xl font-bold">
                  {isRTL ? 'ملفي الشخصي' : 'My Profile'}
                </h1>
              </div>
              <p className="text-muted-foreground">
                {isRTL ? 'إدارة معلوماتك الشخصية وتفضيلاتك' : 'Manage your personal information and preferences'}
              </p>
            </motion.div>

            {/* Profile Summary */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="hero-glass-card"
            >
              <div className="flex items-start justify-between gap-4 mb-6">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <User className="w-8 h-8 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h2 className="text-xl font-semibold truncate">{displayUser.fullName}</h2>
                    <p className="text-muted-foreground">{displayUser.email}</p>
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
                <div className="p-4 rounded-lg bg-muted/30">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                    <User className="w-4 h-4" />
                    <span>{isRTL ? 'المنطقة' : 'Region'}</span>
                  </div>
                  <p className="font-medium">
                    {displayUser.region === 'riyadh' ? (isRTL ? 'الرياض' : 'Riyadh') :
                     displayUser.region === 'jeddah' ? (isRTL ? 'جدة' : 'Jeddah') :
                     displayUser.region === 'dammam' ? (isRTL ? 'الدمام' : 'Dammam') :
                     displayUser.region || (isRTL ? 'غير محدد' : 'Not specified')}
                  </p>
                </div>

                {displayUser.jobRole && (
                  <div className="p-4 rounded-lg bg-muted/30">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                      <Briefcase className="w-4 h-4" />
                      <span>{isRTL ? 'المسمى الوظيفي' : 'Job Role'}</span>
                    </div>
                    <p className="font-medium">
                      {isRTL ? displayUser.jobRole.titleAr : displayUser.jobRole.title} — {displayUser.jobRole.code}
                    </p>
                  </div>
                )}

                <div className="p-4 rounded-lg bg-muted/30">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                    <Shield className="w-4 h-4" />
                    <span>{isRTL ? 'حالة الاعتماد' : 'Accreditation Status'}</span>
                  </div>
                  <p className={cn('font-medium', accreditationStatus.color)}>
                    {isRTL ? accreditationStatus.ar : accreditationStatus.en}
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-muted/30">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <FileText className="w-4 h-4" />
                    <span>{isRTL ? 'اكتمال الملف' : 'Profile Completeness'}</span>
                  </div>
                  <div className="space-y-2">
                    <Progress value={displayUser.profileCompleteness || 40} className="h-2" />
                    <p className="text-sm font-medium">{displayUser.profileCompleteness || 40}%</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Quick Actions Panel */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.15 }}
            >
              <QuickActionsPanel
                user={displayUser}
                onEditProfile={handleEditProfileClick}
                onUpgradeClick={handleUpgradeClick}
              />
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
                    <Button onClick={() => navigate('/ind/tracks')}>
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
                          onClick={() => navigate(`/ind/application/${app.id}`)}
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium">
                                {track ? (isRTL ? track.titleAr : track.title) : 'Unknown Track'}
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

              {/* Accreditation Progress Card */}
              <div ref={upgradeRef}>
                <AccreditationProgressCard user={displayUser} />
              </div>
            </div>

            {/* Virtual ID Card */}
            <VirtualIDCard user={displayUser} />

            {/* Accreditation Certificates */}
            <IndCertificatesSection userId={displayUser.id} />

            {/* My Documents Section */}
            <MyDocumentsSection userId={displayUser.id} ownerType="IND" />

            {/* Update Profile Form */}
            <motion.div
              ref={profileFormRef}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.5 }}
            >
              <ProfileForm
                user={displayUser}
                onSave={handleSave}
                onCancel={() => setIsEditing(false)}
                isEditing={isEditing}
              />
            </motion.div>

            {/* Past Applications */}
            {pastApplications.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.6 }}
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
                              {track ? (isRTL ? track.titleAr : track.title) : 'Unknown Track'}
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
    </IndLayout>
  );
}
