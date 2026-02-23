import { motion } from 'framer-motion';
import { Shield, CheckCircle2, Lock, Star, ArrowRight, Clock, Coins, Building2, GraduationCap, BookOpen } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';
import type { Track, EligibilityStatus } from '@/contexts/TracksContext';

interface TrackCardViewProps {
  tracks: Track[];
  recommendedIds: string[];
  getStatus: (trackId: string) => EligibilityStatus;
  onApply: (trackId: string) => void;
  onViewDetails: (trackId: string) => void;
}

function TrackCard({ 
  track, 
  status, 
  isRecommended,
  onApply,
  onViewDetails
}: { 
  track: Track; 
  status: EligibilityStatus;
  isRecommended?: boolean;
  onApply: () => void;
  onViewDetails: () => void;
}) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  const statusConfig = {
    obtained: {
      badgeClass: 'bg-tertiary/15 text-tertiary border-tertiary/30',
      labelEn: 'Obtained',
      labelAr: 'تم الحصول عليه',
      icon: CheckCircle2,
    },
    eligible: {
      badgeClass: 'bg-tertiary/15 text-tertiary border-tertiary/30',
      labelEn: 'Eligible',
      labelAr: 'مؤهل',
      icon: CheckCircle2,
    },
    locked: {
      badgeClass: 'bg-muted text-muted-foreground border-muted',
      labelEn: 'Not Eligible Yet',
      labelAr: 'غير مؤهل بعد',
      icon: Lock,
    },
  };

  const config = statusConfig[status];
  const StatusIcon = config.icon;

  const getCategoryLabel = (category: string) => {
    const map: Record<string, { en: string; ar: string }> = {
      engineering: { en: 'Engineering', ar: 'هندسة' },
      health: { en: 'Health', ar: 'صحة' },
      inspection: { en: 'Inspection', ar: 'تفتيش' },
      training: { en: 'Training', ar: 'تدريب' },
      general: { en: 'General', ar: 'عام' },
    };
    return isRTL ? map[category]?.ar || category : map[category]?.en || category;
  };

  // Get first classification code for display
  const firstCode = track.classificationCodes?.[0];
  
  // Check if any path requires exam
  const hasExamPath = track.qualificationPaths?.some(p => p.examRequired);
  
  // Get number of qualification paths
  const pathCount = track.qualificationPaths?.length || 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "glass-card-hover p-6",
        status === 'locked' && "opacity-70"
      )}
    >
      {isRecommended && (
        <div className="flex items-center gap-1.5 text-secondary mb-3">
          <Star className="w-4 h-4 fill-current" />
          <span className="text-sm font-medium">
            {isRTL ? 'موصى به لك' : 'Recommended for you'}
          </span>
        </div>
      )}

      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <div className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center",
              status === 'locked' ? 'bg-muted' : 'bg-primary/10'
            )}>
              <Shield className={cn(
                "w-5 h-5",
                status === 'locked' ? 'text-muted-foreground' : 'text-primary'
              )} />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-lg">
                {isRTL ? track.titleAr : track.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {isRTL ? track.title : track.titleAr}
              </p>
            </div>
          </div>

          {/* Badges Row */}
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <Badge variant="outline" className={config.badgeClass}>
              <StatusIcon className="w-3 h-3 mr-1" />
              {isRTL ? config.labelAr : config.labelEn}
            </Badge>
            <Badge variant="outline" className="capitalize">
              {getCategoryLabel(track.category)}
            </Badge>
            {firstCode && (
              <Badge variant="secondary" className="font-mono text-xs">
                {firstCode.code}
              </Badge>
            )}
            {hasExamPath && (
              <Badge variant="outline" className="bg-secondary/10 text-secondary border-secondary/30">
                <BookOpen className="w-3 h-3 mr-1" />
                {isRTL ? 'اختبار' : 'Exam'}
              </Badge>
            )}
          </div>

          {/* Short description from privileges */}
          <p className="text-muted-foreground text-sm mt-3 line-clamp-2">
            {isRTL 
              ? (track.privilegesAr?.[0] || track.descriptionAr)
              : (track.privileges?.[0] || track.description)
            }
          </p>

          {/* Related Authority */}
          {track.relatedAuthorities && (
            <div className="flex items-center gap-2 mt-3 text-sm text-muted-foreground">
              <Building2 className="w-4 h-4" />
              <span className="line-clamp-1">
                {isRTL ? track.relatedAuthoritiesAr : (track as any).relatedAuthoritiesEn || track.relatedAuthorities}
              </span>
            </div>
          )}

          {/* Validity, Fee, and Paths Info */}
          <div className="flex flex-wrap items-center gap-4 mt-4">
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>{track.validityYears} {isRTL ? 'سنوات' : 'years'}</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm font-medium text-foreground">
              <Coins className="w-4 h-4 text-secondary" />
              <span>{track.feeAmount} {isRTL ? 'ر.س' : 'SAR'}</span>
            </div>
            {pathCount > 0 && (
              <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <GraduationCap className="w-4 h-4" />
                <span>{pathCount} {isRTL ? 'متطلب' : 'requirements'}</span>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 mt-5">
            {status !== 'locked' && (
              <Button 
                onClick={onApply}
                className="bg-primary hover:bg-primary/90"
              >
                {isRTL ? 'قدّم الآن' : 'Apply Now'}
              </Button>
            )}
            <Button 
              variant="ghost" 
              onClick={onViewDetails}
              className="text-muted-foreground hover:text-foreground"
            >
              {isRTL ? 'عرض التفاصيل' : 'View Details'}
              <ArrowRight className={cn("w-4 h-4 ml-1", isRTL && "rotate-180 mr-1 ml-0")} />
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function TrackCardView({ 
  tracks, 
  recommendedIds, 
  getStatus, 
  onApply, 
  onViewDetails 
}: TrackCardViewProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  if (tracks.length === 0) {
    return (
      <div className="py-12 text-center text-muted-foreground">
        {isRTL ? 'لم يتم العثور على مسارات' : 'No tracks found'}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {tracks.map((track, index) => (
        <motion.div
          key={track.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
        >
          <TrackCard
            track={track}
            status={getStatus(track.id)}
            isRecommended={recommendedIds.includes(track.id)}
            onApply={() => onApply(track.id)}
            onViewDetails={() => onViewDetails(track.id)}
          />
        </motion.div>
      ))}
    </div>
  );
}
