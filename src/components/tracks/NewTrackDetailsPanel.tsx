import { motion, AnimatePresence } from 'framer-motion';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Award, 
  Briefcase, 
  CheckCircle2, 
  Clock, 
  FileText, 
  GraduationCap, 
  Shield,
  Users
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';
import type { NewTrack } from '@/contexts/NewTracksContext';

interface NewTrackDetailsPanelProps {
  track: NewTrack | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onApply: (trackId: string) => void;
}

const tierColors = {
  bronze: 'from-amber-700 to-amber-900',
  silver: 'from-gray-400 to-gray-600',
  gold: 'from-yellow-400 to-yellow-600',
  platinum: 'from-purple-400 to-purple-600',
};

const levelBadgeImages: Record<string, string> = {
  'B-0': '/level-badges/1_.png',
  'B-1': '/level-badges/2_.png',
  'B-2': '/level-badges/3_.png',
  'B-3': '/level-badges/4.png',
};

export function NewTrackDetailsPanel({ 
  track, 
  open, 
  onOpenChange, 
  onApply 
}: NewTrackDetailsPanelProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  if (!track) return null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent 
        side={isRTL ? 'left' : 'right'} 
        className="w-full sm:max-w-2xl p-0 overflow-hidden"
      >
        <ScrollArea className="h-full">
          <div className="p-6 space-y-6">
            {/* Header */}
            <SheetHeader>
              <div className="space-y-4">
                {/* Level Badge with Image */}
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-2xl bg-white dark:bg-gray-900 shadow-lg p-2 flex items-center justify-center">
                    <img 
                      src={levelBadgeImages[track.level] || '/level-badges/1_.png'} 
                      alt={`Level ${track.level}`}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">
                      {isRTL ? 'المستوى' : 'Level'}
                    </p>
                    <p className="text-3xl font-bold">
                      {track.level}
                    </p>
                  </div>
                </div>

                {/* Title */}
                <SheetTitle className="text-2xl">
                  {isRTL ? track.title_ar : track.title_en}
                </SheetTitle>

                {/* Category Badge */}
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="text-sm">
                    {isRTL ? track.category === 'health' ? 'صحة' : track.category === 'training' ? 'تدريب' : 'تفتيش' : track.category}
                  </Badge>
                </div>
              </div>
            </SheetHeader>

            <Separator />

            {/* Quick Info */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Briefcase className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">
                    {isRTL ? 'الرسوم' : 'Fee'}
                  </p>
                  <p className="font-bold text-lg">{track.fee_amount} {isRTL ? 'ر.س' : 'SAR'}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">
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
              <div className="flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-primary" />
                <h3 className="font-semibold text-lg">
                  {isRTL ? 'مسارات التأهيل' : 'Qualification Paths'}
                </h3>
              </div>
              <div className="space-y-3">
                {track.qualification_paths.map((path, idx) => (
                  <div key={idx} className="p-4 rounded-lg border bg-card space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">
                        {isRTL ? 'مسار' : 'Path'} {path.path_id || idx + 1}
                      </Badge>
                      {path.exam_required && (
                        <Badge variant="secondary" className="text-xs">
                          <FileText className="w-3 h-3 mr-1" />
                          {isRTL ? 'اختبار مطلوب' : 'Exam Required'}
                        </Badge>
                      )}
                      {path.cadres_required && (
                        <Badge variant="secondary" className="text-xs">
                          <Award className="w-3 h-3 mr-1" />
                          {isRTL ? 'كوادر مطلوب' : 'Cadres Required'}
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm">
                      {isRTL ? path.qualification_ar : path.qualification_en}
                    </p>
                    {path.experience_years && (
                      <p className="text-xs text-muted-foreground">
                        {isRTL ? 'الخبرة المطلوبة:' : 'Required Experience:'} {path.experience_years} {isRTL ? 'سنوات' : 'years'}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Available Professions */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                <h3 className="font-semibold text-lg">
                  {isRTL ? 'المهن المتاحة' : 'Available Professions'}
                </h3>
                <Badge variant="outline">{track.classification_codes.length}</Badge>
              </div>
              <div className="space-y-2">
                {track.classification_codes.map((code) => (
                  <div key={code.code} className="p-3 rounded-lg border bg-card">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex-1">
                        <p className="font-medium text-sm">
                          {isRTL ? code.title_ar : code.title_en}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {isRTL ? 'رمز التصنيف:' : 'Code:'} {code.code}
                        </p>
                      </div>
                      <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Privileges */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" />
                <h3 className="font-semibold text-lg">
                  {isRTL ? 'الامتيازات' : 'Privileges'}
                </h3>
              </div>
              <ul className="space-y-2">
                {(isRTL ? track.privileges_ar : track.privileges_en).map((privilege, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                    <span>{privilege}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Related Authorities */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary" />
                <h3 className="font-semibold text-lg">
                  {isRTL ? 'الجهات ذات العلاقة' : 'Related Authorities'}
                </h3>
              </div>
              <p className="text-sm text-muted-foreground">
                {isRTL ? track.related_authorities_ar : track.related_authorities_en}
              </p>
            </div>

            {/* Apply Button */}
            <div className="sticky bottom-0 pt-4 pb-2 bg-background">
              <Button 
                onClick={() => onApply(track.id)} 
                className="w-full"
                size="lg"
              >
                <Award className="w-5 h-5 mr-2" />
                {isRTL ? 'تقديم طلب الاعتماد' : 'Apply for Accreditation'}
              </Button>
            </div>
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
