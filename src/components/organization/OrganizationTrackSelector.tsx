import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/contexts/LanguageContext';
import { useOrganizationTracks, OrganizationTrack } from '@/contexts/OrganizationTracksContext';
import { Building2, CheckCircle, Award, FileText, AlertTriangle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { motion, AnimatePresence } from 'framer-motion';

interface OrganizationTrackSelectorProps {
  selectedTrackId: string | null;
  onTrackSelect: (trackId: string) => void;
  selectedActivityCode?: string;
  onActivityCodeSelect?: (code: string) => void;
  error?: string;
}

export function OrganizationTrackSelector({ 
  selectedTrackId, 
  onTrackSelect, 
  selectedActivityCode,
  onActivityCodeSelect,
  error 
}: OrganizationTrackSelectorProps) {
  const { language, isRTL } = useLanguage();
  const { tracks, getTrackById } = useOrganizationTracks();
  const [isOpen, setIsOpen] = useState(false);

  const selectedTrack = selectedTrackId ? getTrackById(selectedTrackId) : null;

  const getCategoryLabel = (category: string) => {
    const labels: Record<string, { en: string; ar: string }> = {
      healthcare: { en: 'Healthcare', ar: 'رعاية صحية' },
      consulting: { en: 'Consulting', ar: 'استشارات' },
      training: { en: 'Training', ar: 'تدريب' },
      elearning: { en: 'E-Learning', ar: 'تعلم إلكتروني' }
    };
    return language === 'ar' ? labels[category]?.ar || category : labels[category]?.en || category;
  };

  // Group tracks by category
  const groupedTracks = tracks.reduce((acc, track) => {
    const category = track.category;
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(track);
    return acc;
  }, {} as Record<string, OrganizationTrack[]>);

  return (
    <Card className={`glass-card ${error ? 'border-destructive' : ''}`}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Building2 className="w-5 h-5 text-primary" />
          {isRTL ? 'اختر مسار اعتماد المنشأة' : 'Select Organization Accreditation Track'}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Select 
          value={selectedTrackId || ''} 
          onValueChange={onTrackSelect}
          onOpenChange={setIsOpen}
        >
          <SelectTrigger className={`w-full ${error ? 'border-destructive' : ''}`}>
            <SelectValue placeholder={isRTL ? 'اختر المسار...' : 'Select a track...'} />
          </SelectTrigger>
          <SelectContent className="max-h-80">
            {Object.entries(groupedTracks).map(([category, categoryTracks]) => (
              <div key={category}>
                <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground bg-muted/50 sticky top-0">
                  {getCategoryLabel(category)}
                </div>
                {categoryTracks.map((track) => (
                  <SelectItem key={track.id} value={track.id} className="py-3">
                    <div className="flex flex-col gap-1">
                      <span className="font-medium">
                        {isRTL ? track.typeAr : track.typeEn}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {track.activityCodes[0]?.code} • {track.fees}
                      </span>
                    </div>
                  </SelectItem>
                ))}
              </div>
            ))}
          </SelectContent>
        </Select>

        {error && (
          <p className="text-sm text-destructive">{error}</p>
        )}

        {/* Dependency Warning */}
        {selectedTrack?.dependency && (() => {
          const requiredTrack = getTrackById(selectedTrack.dependency.requiredTrackId);
          return (
            <Alert className="border-amber-500/30 bg-amber-50/50 dark:bg-amber-950/20">
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              <AlertDescription className="text-sm">
                <span className="font-medium">
                  {isRTL ? 'متطلب مسبق: ' : 'Prerequisite: '}
                </span>
                {isRTL ? requiredTrack?.typeAr : requiredTrack?.typeEn}
              </AlertDescription>
            </Alert>
          );
        })()}

        {/* Requirements & Privileges Preview */}
        <AnimatePresence mode="wait">
          {selectedTrack && (
            <motion.div
              key={selectedTrack.id}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="grid md:grid-cols-2 gap-4 pt-4 border-t border-border/50">
                {/* Requirements */}
                <div>
                  <h4 className="font-medium mb-3 flex items-center gap-2 text-sm">
                    <FileText className="w-4 h-4 text-secondary" />
                    {isRTL ? 'المتطلبات' : 'Requirements'}
                  </h4>
                  <ul className="space-y-2">
                    {(isRTL ? selectedTrack.requirementsAr : selectedTrack.requirementsEn).slice(0, 4).map((req, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                        <span>{req}</span>
                      </li>
                    ))}
                    {(isRTL ? selectedTrack.requirementsAr : selectedTrack.requirementsEn).length > 4 && (
                      <li className="text-sm text-muted-foreground italic">
                        {isRTL 
                          ? `+${selectedTrack.requirementsAr.length - 4} متطلبات إضافية`
                          : `+${selectedTrack.requirementsEn.length - 4} more requirements`
                        }
                      </li>
                    )}
                  </ul>
                </div>

                {/* Privileges */}
                <div>
                  <h4 className="font-medium mb-3 flex items-center gap-2 text-sm">
                    <Award className="w-4 h-4 text-amber-500" />
                    {isRTL ? 'المميزات' : 'Privileges'}
                  </h4>
                  <ul className="space-y-2">
                    {(isRTL ? selectedTrack.privilegesAr : selectedTrack.privilegesEn).slice(0, 4).map((priv, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                        <span>{priv}</span>
                      </li>
                    ))}
                    {(isRTL ? selectedTrack.privilegesAr : selectedTrack.privilegesEn).length > 4 && (
                      <li className="text-sm text-muted-foreground italic">
                        {isRTL 
                          ? `+${selectedTrack.privilegesAr.length - 4} مميزات إضافية`
                          : `+${selectedTrack.privilegesEn.length - 4} more privileges`
                        }
                      </li>
                    )}
                  </ul>
                </div>
              </div>

              {/* Activity Code Selection */}
              <div className="mt-4 pt-4 border-t border-border/50">
                <h4 className="font-medium mb-2 text-sm">
                  {isRTL ? 'اختر رمز النشاط التجاري' : 'Select your commercial activity code'}
                </h4>
                
                {selectedTrack.activityCodes.length > 1 ? (
                  <Select 
                    value={selectedActivityCode || ''} 
                    onValueChange={(value) => onActivityCodeSelect?.(value)}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder={isRTL ? 'اختر رمز النشاط...' : 'Select activity code...'} />
                    </SelectTrigger>
                    <SelectContent>
                      {selectedTrack.activityCodes.map((activity) => (
                        <SelectItem key={activity.code} value={activity.code}>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">{activity.code}</span>
                            <span className="text-sm">
                              {isRTL ? activity.title_ar : activity.title_en}
                            </span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                ) : (
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30 border border-border/50">
                    <Badge variant="outline" className="font-mono text-xs">
                      {selectedTrack.activityCodes[0]?.code}
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      {isRTL ? selectedTrack.activityCodes[0]?.title_ar : selectedTrack.activityCodes[0]?.title_en}
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}
