import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Shield, 
  Clock, 
  FileText, 
  CreditCard, 
  ArrowLeft, 
  CheckCircle2,
  Building2,
  Users,
  AlertTriangle,
  Hospital,
  Briefcase,
  GraduationCap,
  Monitor
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { OrgLayout } from '@/components/org/OrgLayout';
import { OrganizationRenewalPolicyCard } from '@/components/organization/OrganizationRenewalPolicyCard';
import { AnimatedBackground } from '@/components/welcome/AnimatedBackground';
import { useLanguage } from '@/contexts/LanguageContext';
import { useOrganizationTracks } from '@/contexts/OrganizationTracksContext';
import { cn } from '@/lib/utils';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Hospital,
  Briefcase,
  GraduationCap,
  Monitor
};

export default function OrganizationTrackDetailsPage() {
  const { trackId } = useParams<{ trackId: string }>();
  const { language } = useLanguage();
  const { getTrackById } = useOrganizationTracks();
  const navigate = useNavigate();
  const isRTL = language === 'ar';

  const track = trackId ? getTrackById(trackId) : undefined;

  const getCategoryLabel = (category: string) => {
    const labels: Record<string, { en: string; ar: string }> = {
      healthcare: { en: 'Healthcare', ar: 'رعاية صحية' },
      consulting: { en: 'Consulting', ar: 'استشارات' },
      training: { en: 'Training', ar: 'تدريب' },
      elearning: { en: 'E-Learning', ar: 'تعلم إلكتروني' }
    };
    return isRTL ? labels[category]?.ar || category : labels[category]?.en || category;
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      healthcare: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
      consulting: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
      training: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300',
      elearning: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300'
    };
    return colors[category] || 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300';
  };

  if (!track) {
    return (
      <OrgLayout>
        <div className="max-w-4xl mx-auto text-center py-16">
          <h1 className="text-2xl font-bold mb-4">
            {isRTL ? 'المسار غير موجود' : 'Track Not Found'}
          </h1>
          <Button onClick={() => navigate('/org/tracks')}>
            {isRTL ? 'العودة لاعتماد المنشآت' : 'Back to Organization Accreditation'}
          </Button>
        </div>
      </OrgLayout>
    );
  }

  const IconComponent = iconMap[track.icon] || Building2;
  const title = isRTL ? track.typeAr : track.typeEn;
  const titleSecondary = isRTL ? track.typeEn : track.typeAr;
  const requirements = isRTL ? track.requirementsAr : track.requirementsEn;
  const privileges = isRTL ? track.privilegesAr : track.privilegesEn;
  const jobTitles = isRTL ? track.relatedJobTitlesAr : track.relatedJobTitlesEn;
  const authorities = isRTL ? track.relatedAuthoritiesAr : track.relatedAuthoritiesEn;
  const authoritiesSecondary = isRTL ? track.relatedAuthoritiesEn : track.relatedAuthoritiesAr;
  const concernedEstablishment = isRTL ? track.concernedEstablishmentAr : track.concernedEstablishmentEn;
  const notes = isRTL ? track.notesAr : track.notesEn;

  const handleApply = () => {
    navigate(`/application-initiation?type=organization&track=${track.id}`);
  };

  return (
    <OrgLayout>
      <div className="relative min-h-[calc(100vh-200px)]">
        <AnimatedBackground />
        <div className="relative z-10 max-w-4xl mx-auto px-4 py-8 space-y-6">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2 }}
        >
          <Button
            variant="ghost"
            onClick={() => navigate('/org/tracks')}
            className="gap-2"
          >
            <ArrowLeft className={cn("w-4 h-4", isRTL && "rotate-180")} />
            {isRTL ? 'العودة لاعتماد المنشآت' : 'Back to Organization Accreditation'}
          </Button>
        </motion.div>

        {/* Track Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="hero-glass-card"
        >
          <div className="flex items-start gap-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
              <IconComponent className="w-8 h-8 text-secondary" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 flex-wrap mb-2">
                <h1 className="text-2xl md:text-3xl font-bold">
                  {title}
                </h1>
                <Badge className={getCategoryColor(track.category)}>
                  {getCategoryLabel(track.category)}
                </Badge>
              </div>
              <p className="text-lg text-muted-foreground">
                {titleSecondary}
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                {concernedEstablishment}
              </p>
            </div>
          </div>

          {/* Quick Info Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-lg bg-muted/30 text-center">
              <CreditCard className="w-5 h-5 mx-auto mb-2 text-secondary" />
              <p className="text-sm text-muted-foreground">{isRTL ? 'الرسوم' : 'Fee'}</p>
              <p className="font-semibold text-secondary">
                {track.feeAmount} {isRTL ? 'ر.س' : 'SAR'}
              </p>
            </div>
            <div className="p-4 rounded-lg bg-muted/30 text-center">
              <Clock className="w-5 h-5 mx-auto mb-2 text-secondary" />
              <p className="text-sm text-muted-foreground">{isRTL ? 'الصلاحية' : 'Validity'}</p>
              <p className="font-semibold">
                {track.validityYears} {isRTL ? 'سنوات' : 'years'}
              </p>
            </div>
            <div className="p-4 rounded-lg bg-muted/30 text-center col-span-2 md:col-span-1">
              <Users className="w-5 h-5 mx-auto mb-2 text-secondary" />
              <p className="text-sm text-muted-foreground">{isRTL ? 'الوظائف' : 'Job Titles'}</p>
              <p className="font-semibold">
                {jobTitles.length} {isRTL ? 'مسميات' : 'related'}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Activity Codes Section */}
        {track.activityCodes && track.activityCodes.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.05 }}
          >
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <FileText className="w-5 h-5 text-secondary" />
                  {isRTL ? 'رموز التصنيف السعودي الموحد للأنشطة' : 'Saudi Standard Activity Classification Codes'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {track.activityCodes.map((code, index) => (
                    <div 
                      key={index}
                      className="flex items-start gap-3 p-3 rounded-lg bg-muted/30"
                    >
                      <code className="px-2 py-1 bg-secondary/10 rounded text-sm font-mono text-secondary flex-shrink-0">
                        {code.code}
                      </code>
                      <div className="flex-1">
                        <p className="font-medium">
                          {isRTL ? code.title_ar : code.title_en}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {isRTL ? code.title_en : code.title_ar}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Requirements Section */}
        {requirements && requirements.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <FileText className="w-5 h-5 text-secondary" />
                  {isRTL ? 'المتطلبات' : 'Requirements'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {requirements.map((requirement, index) => (
                    <li 
                      key={index}
                      className={cn(
                        "flex items-start gap-3 text-muted-foreground",
                        isRTL && "flex-row-reverse text-right"
                      )}
                    >
                      <CheckCircle2 className="w-4 h-4 text-green-500 mt-1 flex-shrink-0" />
                      <span>{requirement}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Privileges Section */}
        {privileges && privileges.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.15 }}
          >
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Shield className="w-5 h-5 text-secondary" />
                  {isRTL ? 'المميزات والصلاحيات' : 'Privileges & Benefits'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {privileges.map((privilege, index) => (
                    <li 
                      key={index}
                      className={cn(
                        "flex items-start gap-3 text-muted-foreground",
                        isRTL && "flex-row-reverse text-right"
                      )}
                    >
                      <CheckCircle2 className="w-4 h-4 text-tertiary mt-1 flex-shrink-0" />
                      <span>{privilege}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Related Job Titles Section */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Users className="w-5 h-5 text-secondary" />
                {isRTL ? 'المسميات الوظيفية ذات الصلة' : 'Related Job Titles'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {jobTitles.map((title, index) => (
                  <Badge key={index} variant="secondary" className="text-sm">
                    {title}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Related Authorities Section */}
        {authorities && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.25 }}
          >
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Building2 className="w-5 h-5 text-secondary" />
                  {isRTL ? 'الجهات ذات العلاقة' : 'Related Authorities'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p className="font-medium">{authorities}</p>
                  {authoritiesSecondary && authoritiesSecondary !== authorities && (
                    <p className="text-muted-foreground">{authoritiesSecondary}</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Fees Summary */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.3 }}
          className="glass-card p-6"
        >
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-secondary" />
            {isRTL ? 'ملخص الرسوم' : 'Fees Summary'}
          </h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2">
              <span className="text-muted-foreground">
                {isRTL ? 'رسوم الاعتماد' : 'Accreditation Fee'}
              </span>
              <span className="font-medium text-secondary">
                {track.feeAmount} {isRTL ? 'ر.س' : 'SAR'}
              </span>
            </div>
            <Separator />
            <div className="flex items-center justify-between py-2">
              <span className="text-muted-foreground">
                {isRTL ? 'الصلاحية' : 'Validity Period'}
              </span>
              <span className="font-medium">
                {track.validityYears} {isRTL ? 'سنوات' : 'years'}
              </span>
            </div>
          </div>

          {/* Notes */}
          {notes && (
            <div className="mt-4 p-3 rounded-lg bg-secondary/10 flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0" />
              <p className="text-sm text-muted-foreground">{notes}</p>
            </div>
          )}
        </motion.div>

        {/* Renewal Policy Card */}
        <OrganizationRenewalPolicyCard 
          feeAmount={track.feeAmount} 
          validityYears={track.validityYears}
          category={track.category}
        />

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.4 }}
          className="flex justify-center pb-8"
        >
          <Button
            size="lg"
            className="min-w-[200px]"
            onClick={handleApply}
          >
            {isRTL ? 'ابدأ التقديم' : 'Start Application'}
          </Button>
        </motion.div>
        </div>
      </div>
    </OrgLayout>
  );
}
