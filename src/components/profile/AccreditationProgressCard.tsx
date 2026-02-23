import { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, ArrowRight, FileText, Briefcase, ClipboardCheck, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useLanguage } from '@/contexts/LanguageContext';
import { User } from '@/contexts/UserContext';
import { cn } from '@/lib/utils';
import { EligibilityCheckModal } from '@/components/profile/EligibilityCheckModal';
import { useTracks } from '@/contexts/TracksContext';

interface AccreditationProgressCardProps {
  user: User;
}

interface ProgressFactor {
  id: string;
  name: string;
  nameAr: string;
  value: number;
  maxValue?: number;
  icon: typeof FileText;
  status: 'complete' | 'in_progress' | 'pending';
}

// Track progression map for career advancement
const trackProgressionMap: Record<string, string> = {
  'osh-technician': 'osh-supervisor',
  'osh-supervisor': 'osh-engineer',
  'osh-engineer': 'osh-consultant',
  'osh-consultant': 'osh-expert',
  'kawader-practitioner': 'kawader-professional',
  'kawader-professional': 'osh-supervisor',
  'occupational-nurse': 'occupational-physician',
  'osh-trainer': 'osh-consultant',
  'osh-inspector': 'osh-ms-auditor',
};

export function AccreditationProgressCard({ user }: AccreditationProgressCardProps) {
  const { language } = useLanguage();
  const [showProgressModal, setShowProgressModal] = useState(false);
  const isRTL = language === 'ar';
  const { getTrackById } = useTracks();

  // Get current track from user's job role or default to osh-technician
  const currentTrackId = user?.jobRole?.id || 'osh-technician';
  const currentTrack = getTrackById(currentTrackId);
  
  const currentLevel = {
    title: currentTrack?.title || 'Not Accredited',
    titleAr: currentTrack?.titleAr || 'غير معتمد',
    code: currentTrack?.classificationCodes?.[0]?.code || '-',
  };

  // Determine next level track from progression map
  const nextTrackId = trackProgressionMap[currentTrackId] || 'osh-supervisor';
  const nextTrack = getTrackById(nextTrackId);
  
  const nextLevel = {
    title: nextTrack?.title || 'OSH Supervisor',
    titleAr: nextTrack?.titleAr || 'مشرف السلامة والصحة المهنية',
    code: nextTrack?.classificationCodes?.[0]?.code || '-',
    trackId: nextTrackId,
  };

  // Get required experience years from next track
  const requiredExperienceYears = nextTrack?.qualificationPaths?.[0]?.experienceYears || 3;
  const userExperienceYears = user?.yearsOfExperience || 0;
  const examRequired = nextTrack?.qualificationPaths?.[0]?.examRequired || false;
  const kawaderRequired = nextTrack?.kawaderProfessionalRequired || false;

  // Progress factors using real track requirements
  const progressFactors: ProgressFactor[] = [
    {
      id: 'profile',
      name: 'Profile Completeness',
      nameAr: 'اكتمال الملف الشخصي',
      value: user?.profileCompleteness || 40,
      icon: FileText,
      status: (user?.profileCompleteness || 40) >= 80 ? 'complete' : 'in_progress',
    },
    {
      id: 'documents',
      name: 'Documents Uploaded',
      nameAr: 'المستندات المرفوعة',
      value: 75,
      icon: FileText,
      status: 'in_progress',
    },
    {
      id: 'experience',
      name: 'Experience Years',
      nameAr: 'سنوات الخبرة',
      value: Math.min(userExperienceYears, requiredExperienceYears),
      maxValue: requiredExperienceYears,
      icon: Briefcase,
      status: userExperienceYears >= requiredExperienceYears ? 'complete' : 'in_progress',
    },
    {
      id: 'exam',
      name: 'Qualifying Exam',
      nameAr: 'الاختبار التأهيلي',
      value: examRequired ? 0 : 100,
      icon: ClipboardCheck,
      status: examRequired ? 'pending' : 'complete',
    },
    {
      id: 'cadres',
      name: 'Kawader Certificate',
      nameAr: 'شهادة كوادر',
      value: kawaderRequired ? 0 : 100,
      icon: Award,
      status: kawaderRequired ? 'pending' : 'complete',
    },
  ];

  // Calculate overall progress (weighted average)
  const calculateOverallProgress = () => {
    const weights = {
      profile: 0.20,
      documents: 0.20,
      experience: 0.25,
      exam: 0.20,
      cadres: 0.15,
    };

    let total = 0;
    progressFactors.forEach(factor => {
      let normalizedValue = factor.value;
      if (factor.maxValue) {
        normalizedValue = (factor.value / factor.maxValue) * 100;
      }
      total += normalizedValue * (weights[factor.id as keyof typeof weights] || 0.2);
    });

    return Math.round(total);
  };

  const overallProgress = calculateOverallProgress();

  const getStatusColor = (status: ProgressFactor['status']) => {
    switch (status) {
      case 'complete':
        return 'text-tertiary bg-tertiary/10';
      case 'in_progress':
        return 'text-secondary bg-secondary/10';
      case 'pending':
        return 'text-muted-foreground bg-muted';
    }
  };

  const getProgressValue = (factor: ProgressFactor) => {
    if (factor.maxValue) {
      return `${factor.value}/${factor.maxValue}`;
    }
    return `${factor.value}%`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.3 }}
      className="glass-card p-6"
    >
      <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
        <Shield className="w-5 h-5 text-primary" />
        {isRTL ? 'تقدم الاعتماد' : 'Accreditation Progress'}
      </h3>

      <div className="space-y-6">
        {/* Current & Next Level Display */}
        <div className="flex items-center justify-between gap-4 p-4 rounded-lg bg-gradient-to-r from-muted/50 to-primary/5">
          <div className="flex-1">
            <p className="text-xs text-muted-foreground mb-1">
              {isRTL ? 'المستوى الحالي' : 'Current Level'}
            </p>
            <p className="font-semibold">
              {isRTL ? currentLevel.titleAr : currentLevel.title}
            </p>
            <p className="text-sm text-muted-foreground">
              {currentLevel.code}
            </p>
          </div>
          <ArrowRight className={cn("w-6 h-6 text-primary flex-shrink-0", isRTL && "rotate-180")} />
          <div className="flex-1 text-end">
            <p className="text-xs text-muted-foreground mb-1">
              {isRTL ? 'المستوى التالي' : 'Next Level'}
            </p>
            <p className="font-semibold text-primary">
              {isRTL ? nextLevel.titleAr : nextLevel.title}
            </p>
            <p className="text-sm text-primary/70">
              {nextLevel.code}
            </p>
          </div>
        </div>

        {/* Main Progress Bar */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">
              {isRTL ? 'التقدم نحو الاعتماد التالي' : 'Progress toward next accreditation'}
            </span>
            <span className="text-2xl font-bold text-primary">
              {overallProgress}%
            </span>
          </div>
          <div className="relative">
            <Progress value={overallProgress} className="h-4" />
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, type: 'spring' }}
              className="absolute -top-1 text-xs font-medium text-primary"
              style={{ left: `${Math.min(overallProgress, 95)}%`, transform: 'translateX(-50%)' }}
            >
              ▼
            </motion.div>
          </div>
        </div>

        {/* Progress Factors Breakdown */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {progressFactors.map((factor) => (
            <div
              key={factor.id}
              className={cn(
                "p-3 rounded-lg flex items-center gap-3",
                getStatusColor(factor.status)
              )}
            >
              <div className="w-8 h-8 rounded-full bg-background/50 flex items-center justify-center">
                <factor.icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">
                  {isRTL ? factor.nameAr : factor.name}
                </p>
                <p className="text-xs opacity-80">
                  {getProgressValue(factor)}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <Button 
          className="w-full"
          onClick={() => setShowProgressModal(true)}
        >
          {isRTL ? 'عرض متطلبات الترقية' : 'View Upgrade Requirements'}
          <ArrowRight className={cn("w-4 h-4 ms-2", isRTL && "rotate-180")} />
        </Button>
      </div>

      {/* Eligibility Modal */}
      <EligibilityCheckModal 
        open={showProgressModal} 
        onOpenChange={setShowProgressModal}
        user={user}
      />
    </motion.div>
  );
}
