import { useState } from 'react';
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
  GraduationCap,
  Award,
  AlertTriangle,
  BookOpen,
  Briefcase,
  Info
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { IndLayout } from '@/components/ind/IndLayout';
import { RenewalPolicyCard } from '@/components/tracks/RenewalPolicyCard';
import { AnimatedBackground } from '@/components/welcome/AnimatedBackground';
import { HighRiskProfessionSelector } from '@/components/tracks/HighRiskProfessionSelector';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTracks } from '@/contexts/TracksContext';
import { cn } from '@/lib/utils';
import type { HighRiskProfession } from '@/data/high-risk-professions';

export default function TrackDetailsPage() {
  const { trackId } = useParams<{ trackId: string }>();
  const { language } = useLanguage();
  const { getTrackById, getEligibilityStatus } = useTracks();
  const navigate = useNavigate();
  const isRTL = language === 'ar';
  const [selectedProfession, setSelectedProfession] = useState<HighRiskProfession | null>(null);

  const track = trackId ? getTrackById(trackId) : undefined;
  const eligibility = trackId ? getEligibilityStatus(trackId, []) : 'locked';

  const getCategoryLabel = (category: string) => {
    const labels: Record<string, { en: string; ar: string }> = {
      engineering: { en: 'Engineering', ar: 'هندسة' },
      health: { en: 'Health', ar: 'صحة' },
      inspection: { en: 'Inspection', ar: 'تفتيش' },
      training: { en: 'Training', ar: 'تدريب' },
      general: { en: 'General', ar: 'عام' }
    };
    return isRTL ? labels[category]?.ar || category : labels[category]?.en || category;
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      engineering: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
      health: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
      inspection: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300',
      training: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300',
      general: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300'
    };
    return colors[category] || colors.general;
  };

  if (!track) {
    return (
      <IndLayout>
        <div className="max-w-4xl mx-auto text-center py-16">
          <h1 className="text-2xl font-bold mb-4">
            {isRTL ? 'المسار غير موجود' : 'Track Not Found'}
          </h1>
          <Button onClick={() => navigate('/tracks')}>
            {isRTL ? 'العودة للمسارات' : 'Back to Tracks'}
          </Button>
        </div>
      </IndLayout>
    );
  }

  const title = isRTL ? track.titleAr : track.title;
  const titleSecondary = isRTL ? track.title : track.titleAr;
  const privileges = isRTL ? track.privilegesAr : track.privileges;
  const authorities = isRTL ? track.relatedAuthoritiesAr : (track as any).relatedAuthoritiesEn || track.relatedAuthorities;
  const authoritiesSecondary = isRTL ? (track as any).relatedAuthoritiesEn : track.relatedAuthoritiesAr;
  const accreditationNote = isRTL ? track.accreditationNoteAr : track.accreditationNote;
  const trackNote = isRTL ? track.noteAr : track.note;

  return (
    <IndLayout>
      <div className="relative min-h-[calc(100vh-200px)]">
        <AnimatedBackground />
        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2 }}
        >
          <Button
            variant="ghost"
            onClick={() => navigate('/tracks')}
            className="gap-2"
          >
            <ArrowLeft className={cn("w-4 h-4", isRTL && "rotate-180")} />
            {isRTL ? 'العودة للمسارات' : 'Back to Tracks'}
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
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Shield className="w-8 h-8 text-primary" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 flex-wrap mb-2">
                <h1 className="text-2xl md:text-3xl font-bold">
                  {title}
                </h1>
                {eligibility === 'eligible' && (
                  <Badge className="bg-tertiary/15 text-tertiary border-tertiary/30">
                    <CheckCircle2 className="w-3 h-3 mr-1" />
                    {isRTL ? 'مؤهل' : 'Eligible'}
                  </Badge>
                )}
                <Badge className={getCategoryColor(track.category)}>
                  {getCategoryLabel(track.category)}
                </Badge>
              </div>
              <p className="text-lg text-muted-foreground">
                {titleSecondary}
              </p>
            </div>
          </div>

          {/* Quick Info Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-lg bg-muted/30 text-center">
              <CreditCard className="w-5 h-5 mx-auto mb-2 text-primary" />
              <p className="text-sm text-muted-foreground">{isRTL ? 'الرسوم' : 'Fee'}</p>
              <p className="font-semibold">
                {track.feeAmount} {isRTL ? 'ر.س' : 'SAR'}
              </p>
            </div>
            <div className="p-4 rounded-lg bg-muted/30 text-center">
              <Clock className="w-5 h-5 mx-auto mb-2 text-primary" />
              <p className="text-sm text-muted-foreground">{isRTL ? 'الصلاحية' : 'Validity'}</p>
              <p className="font-semibold">
                {track.validityYears} {isRTL ? 'سنوات' : 'years'}
              </p>
            </div>
            <div className="p-4 rounded-lg bg-muted/30 text-center col-span-2 md:col-span-1">
              <Award className="w-5 h-5 mx-auto mb-2 text-primary" />
              <p className="text-sm text-muted-foreground">{isRTL ? 'المتطلبات' : 'Requirements'}</p>
              <p className="font-semibold">
                {track.qualificationPaths?.length || 0} {isRTL ? 'متطلب' : 'available'}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Classification Codes Section */}
        {track.classificationCodes && track.classificationCodes.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.05 }}
          >
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <FileText className="w-5 h-5 text-primary" />
                  {isRTL ? 'التصنيف السعودي الموحد للمهن' : 'Saudi Standard Classification Codes (SSOC)'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {track.classificationCodes.map((code, index) => (
                    <div 
                      key={index}
                      className="flex items-start gap-3 p-3 rounded-lg bg-muted/30"
                    >
                      <code className="px-2 py-1 bg-primary/10 rounded text-sm font-mono text-primary flex-shrink-0">
                        {code.code}
                      </code>
                      <div className="flex-1">
                        <p className="font-medium">
                          {isRTL ? code.titleAr : code.title}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {isRTL ? code.title : code.titleAr}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                {trackNote && (
                  <div className="mt-4 p-3 rounded-lg bg-secondary/10 flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-muted-foreground">{trackNote}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* High-Risk Professions List Section */}
        {track.id === 'high-risk-professions' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.07 }}
          >
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <AlertTriangle className="w-5 h-5 text-secondary" />
                  {isRTL 
                    ? 'قائمة المهن ذات المخاطر العالية' 
                    : 'High-Risk Professions List'}
                </CardTitle>
                <p className="text-sm text-muted-foreground mt-1">
                  {isRTL 
                    ? 'ابحث واختر مهنتك من القائمة أدناه بالاسم أو الرمز'
                    : 'Search and select your profession by title or code'}
                </p>
              </CardHeader>
              <CardContent>
                <HighRiskProfessionSelector
                  selectedProfession={selectedProfession}
                  onSelect={setSelectedProfession}
                />
              </CardContent>
            </Card>
          </motion.div>
        )}


        {privileges && privileges.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Shield className="w-5 h-5 text-primary" />
                  {isRTL ? 'نطاق العمل والخدمات' : 'Scope of Work & Privileges'}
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

        {/* Requirements Section */}
        {track.qualificationPaths && track.qualificationPaths.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.15 }}
          >
            <Card className="glass-card">
              <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                  <GraduationCap className="w-5 h-5 text-primary" />
                  {isRTL ? 'المتطلبات' : 'Requirements'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {/* Per-Level Clarification Banner */}
                {track.qualificationPaths.length > 1 && (
                  <div className="mb-4 p-3 rounded-lg bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 flex items-start gap-2">
                    <Info className="w-4 h-4 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-blue-700 dark:text-blue-300">
                      {isRTL 
                        ? 'كل مسار أدناه يمثل طريقاً بديلاً. تحتاج فقط إلى استيفاء متطلبات واحد منها.'
                        : 'Each path below represents an alternative route. You only need to meet ONE of these requirements.'}
                    </p>
                  </div>
                )}
                <div className="space-y-4">
                  {track.qualificationPaths.map((path, index) => (
                    <div 
                      key={index}
                      className="p-4 rounded-lg border border-border/50 bg-muted/20"
                    >
                      <div className="flex items-center gap-2 mb-3">
                        <span className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center text-sm font-medium text-primary">
                          {index + 1}
                        </span>
                        <div className="flex-1">
                          <p className="font-medium">
                            {isRTL ? path.qualificationAr : path.qualification}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {isRTL ? path.qualification : path.qualificationAr}
                          </p>
                        </div>
                      </div>
                      
                      <Separator className="my-3" />
                      
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm">
                        {/* Experience */}
                        <div className={cn("flex items-center gap-2", isRTL && "flex-row-reverse")}>
                          <Briefcase className="w-4 h-4 text-muted-foreground" />
                          <span>
                            {path.experienceYears !== null 
                              ? `${path.experienceYears} ${isRTL ? 'سنوات خبرة' : 'years exp.'}`
                              : (isRTL ? 'لا يشترط خبرة' : 'No exp. required')
                            }
                          </span>
                        </div>
                        
                        {/* Exam */}
                        <div className={cn("flex items-center gap-2", isRTL && "flex-row-reverse")}>
                          <BookOpen className="w-4 h-4 text-muted-foreground" />
                          <span className={path.examRequired ? 'text-secondary font-medium' : ''}>
                            {path.examRequired 
                              ? (isRTL ? 'الاختبار مطلوب' : 'Exam Required')
                              : (isRTL ? 'لا يوجد اختبار' : 'No Exam')
                            }
                          </span>
                        </div>
                        
                        {/* Kawader */}
                        <div className={cn("flex items-center gap-2", isRTL && "flex-row-reverse")}>
                          <Award className="w-4 h-4 text-muted-foreground" />
                          <span>
                            {path.cadresRequired 
                              ? (isRTL ? 'شهادة كوادر' : 'Kawader Cert.')
                              : path.directAccreditation
                                ? (isRTL ? 'اعتماد مباشر' : 'Direct Accred.')
                                : (isRTL ? 'غير مطلوب' : 'Not Required')
                            }
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Accreditation Note */}
                {accreditationNote && (
                  <div className="mt-4 p-3 rounded-lg bg-secondary/10 flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-muted-foreground">{accreditationNote}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Related Authorities Section */}
        {authorities && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Building2 className="w-5 h-5 text-primary" />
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
          transition={{ duration: 0.3, delay: 0.25 }}
          className="glass-card p-6"
        >
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-primary" />
            {isRTL ? 'ملخص الرسوم' : 'Fees Summary'}
          </h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2">
              <span className="text-muted-foreground">
                {isRTL ? 'رسوم الاعتماد' : 'Accreditation Fee'}
              </span>
              <span className="font-medium">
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
        </motion.div>

        {/* Renewal Policy Card */}
        <RenewalPolicyCard 
          feeAmount={track.feeAmount} 
          validityYears={track.validityYears} 
        />

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.35 }}
          className="flex justify-center pb-8"
        >
          <Button
            size="lg"
            className="min-w-[200px] btn-gradient"
            onClick={() => navigate(`/ind/apply/${track.id}`)}
            disabled={eligibility === 'locked'}
          >
            {eligibility === 'locked' 
              ? (isRTL ? 'غير متاح حالياً' : 'Not Available')
              : (isRTL ? 'ابدأ التقديم' : 'Start Application')
            }
          </Button>
        </motion.div>
        </div>
      </div>
    </IndLayout>
  );
}
