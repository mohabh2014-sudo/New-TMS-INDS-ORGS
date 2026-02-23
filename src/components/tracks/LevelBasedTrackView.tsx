import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Award, 
  Briefcase, 
  CheckCircle2, 
  Clock, 
  FileText, 
  GraduationCap, 
  Users,
  ChevronRight,
  Shield
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';

interface ClassificationCode {
  code: string;
  title_en: string;
  title_ar: string;
}

interface QualificationPath {
  path_id?: number;
  qualification_en: string;
  qualification_ar: string;
  experience_years: number | null;
  exam_required: boolean;
  cadres_required: boolean;
  direct_accreditation: boolean;
}

interface NewTrack {
  id: string;
  level: string;
  title_en: string;
  title_ar: string;
  classification_codes: ClassificationCode[];
  qualification_paths: QualificationPath[];
  privileges_en: string[];
  privileges_ar: string[];
  fee_amount: number;
  validity_years: number;
  related_authorities_en: string;
  related_authorities_ar: string;
  category: string;
  is_active: boolean;
  tier: string;
  required_tracks: string[];
}

interface LevelBasedTrackViewProps {
  tracks: NewTrack[];
  onApply: (trackId: string) => void;
  onViewDetails: (trackId: string) => void;
  obtainedTrackIds?: string[];
}

const tierColors = {
  bronze: 'from-amber-700 to-amber-900',
  silver: 'from-gray-400 to-gray-600',
  gold: 'from-yellow-400 to-yellow-600',
  platinum: 'from-purple-400 to-purple-600',
};

const tierGradients = {
  bronze: 'bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-950/20 dark:to-amber-900/20 border-amber-200 dark:border-amber-800',
  silver: 'bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950/20 dark:to-gray-900/20 border-gray-200 dark:border-gray-800',
  gold: 'bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-950/20 dark:to-yellow-900/20 border-yellow-200 dark:border-yellow-800',
  platinum: 'bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950/20 dark:to-purple-900/20 border-purple-200 dark:border-purple-800',
};

const levelBadgeImages: Record<string, string> = {
  'B-0': '/level-badges/1_.png',
  'B-1': '/level-badges/2_.png',
  'B-2': '/level-badges/3_.png',
  'B-3': '/level-badges/4.png',
};

export function LevelBasedTrackView({ 
  tracks, 
  onApply, 
  onViewDetails,
  obtainedTrackIds = []
}: LevelBasedTrackViewProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  // Group tracks by level
  const groupedTracks = tracks.reduce((acc, track) => {
    if (!acc[track.level]) {
      acc[track.level] = [];
    }
    acc[track.level].push(track);
    return acc;
  }, {} as Record<string, NewTrack[]>);

  // Sort levels
  const sortedLevels = Object.keys(groupedTracks).sort();

  const isTrackObtained = (trackId: string): boolean => {
    return obtainedTrackIds.includes(trackId);
  };

  return (
    <div className="space-y-12">
      {sortedLevels.map((level, levelIndex) => {
        const levelTracks = groupedTracks[level];
        
        return (
          <motion.div
            key={level}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: levelIndex * 0.1 }}
            className="space-y-6"
          >
            {/* Level Header */}
            <div className="flex items-center gap-6 p-6 rounded-2xl bg-card border shadow-sm">
              <div className="flex items-center justify-center w-24 h-24 rounded-2xl bg-white dark:bg-gray-900 shadow-lg p-2">
                <img 
                  src={levelBadgeImages[level] || '/level-badges/1_.png'} 
                  alt={`Level ${level}`}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex-1">
                <h2 className="text-3xl font-bold flex items-center gap-3">
                  {isRTL ? `المستوى ${level}` : `Level ${level}`}
                  <Badge variant="outline" className="text-base px-3 py-1">
                    {levelTracks.length} {isRTL ? 'مسار' : 'Track'}
                    {levelTracks.length > 1 ? 's' : ''}
                  </Badge>
                </h2>
              </div>
            </div>

            {/* Tracks Grid */}
            <div className="grid grid-cols-1 gap-6">
              {levelTracks.map((track, trackIndex) => {
                const obtained = isTrackObtained(track.id);
                
                return (
                  <motion.div
                    key={track.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: (levelIndex * 0.1) + (trackIndex * 0.05) }}
                  >
                    <Card className={cn(
                      "relative overflow-hidden transition-all duration-300 hover:shadow-2xl hover:scale-[1.01]",
                      obtained && "ring-2 ring-green-500",
                      tierGradients[track.tier as keyof typeof tierGradients]
                    )}>
                      {/* Obtained Badge */}
                      {obtained && (
                        <div className="absolute top-6 left-6 z-20">
                          <Badge className="bg-green-500 text-white px-3 py-1.5 text-sm">
                            <CheckCircle2 className="w-4 h-4 mr-1.5" />
                            {isRTL ? 'تم الحصول عليه' : 'Obtained'}
                          </Badge>
                        </div>
                      )}

                      <div className="p-8 space-y-6">
                        {/* Track Title */}
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-3">
                              <div className="w-16 h-16 rounded-xl bg-white dark:bg-gray-900 shadow-md p-2 flex items-center justify-center">
                                <img 
                                  src={levelBadgeImages[track.level] || '/level-badges/1_.png'} 
                                  alt={`Level ${track.level}`}
                                  className="w-full h-full object-contain"
                                />
                              </div>
                              <Badge variant="secondary" className="text-base px-3 py-1.5">
                                {track.level}
                              </Badge>
                            </div>
                            <h3 className="text-2xl font-bold mb-2">
                              {isRTL ? track.title_ar : track.title_en}
                            </h3>
                            <div className="flex items-center gap-2 text-base text-muted-foreground">
                              <Users className="w-5 h-5" />
                              <span className="font-medium">
                                {track.classification_codes.length} {isRTL ? 'مهنة متاحة' : 'available profession'}
                                {track.classification_codes.length > 1 ? 's' : ''}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Quick Stats */}
                        <div className="grid grid-cols-2 gap-4">
                          <div className="flex items-center gap-3 p-4 rounded-xl bg-background/50 border">
                            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                              <Briefcase className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">
                                {isRTL ? 'الرسوم' : 'Fee'}
                              </p>
                              <p className="font-bold text-lg">{track.fee_amount} {isRTL ? 'ر.س' : 'SAR'}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3 p-4 rounded-xl bg-background/50 border">
                            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                              <Clock className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">
                                {isRTL ? 'الصلاحية' : 'Validity'}
                              </p>
                              <p className="font-bold text-lg">
                                {track.validity_years} {isRTL ? 'سنوات' : 'years'}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Qualification Paths */}
                        <div className="space-y-3">
                          <div className="flex items-center gap-2 text-base font-semibold">
                            <GraduationCap className="w-5 h-5" />
                            <span>{isRTL ? 'مسارات التأهيل' : 'Qualification Paths'}</span>
                            <Badge variant="outline" className="text-sm">
                              {track.qualification_paths.length}
                            </Badge>
                          </div>
                          <div className="space-y-2">
                            {track.qualification_paths.slice(0, 2).map((path, idx) => (
                              <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-background/50 border text-sm">
                                <ChevronRight className="w-4 h-4 mt-0.5 shrink-0 text-primary" />
                                <span className="line-clamp-2">
                                  {isRTL ? path.qualification_ar : path.qualification_en}
                                </span>
                              </div>
                            ))}
                            {track.qualification_paths.length > 2 && (
                              <p className="text-sm text-primary font-medium px-3">
                                +{track.qualification_paths.length - 2} {isRTL ? 'مسار آخر' : 'more path'}
                                {track.qualification_paths.length - 2 > 1 ? 's' : ''}
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Professions Preview */}
                        <div className="space-y-3">
                          <div className="flex items-center gap-2 text-base font-semibold">
                            <Briefcase className="w-5 h-5" />
                            <span>{isRTL ? 'المهن المتاحة' : 'Available Professions'}</span>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {track.classification_codes.slice(0, 4).map((code) => (
                              <Badge key={code.code} variant="secondary" className="text-sm px-3 py-1.5">
                                {code.code}
                              </Badge>
                            ))}
                            {track.classification_codes.length > 4 && (
                              <Badge variant="outline" className="text-sm px-3 py-1.5">
                                +{track.classification_codes.length - 4}
                              </Badge>
                            )}
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-3 pt-4">
                          <Button
                            onClick={() => onViewDetails(track.id)}
                            variant="outline"
                            className="flex-1 h-12 text-base"
                            size="lg"
                          >
                            <FileText className="w-5 h-5 mr-2" />
                            {isRTL ? 'التفاصيل' : 'Details'}
                          </Button>
                          <Button
                            onClick={() => onApply(track.id)}
                            className="flex-1 h-12 text-base"
                            size="lg"
                          >
                            <Award className="w-5 h-5 mr-2" />
                            {isRTL ? 'تقديم' : 'Apply'}
                          </Button>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
