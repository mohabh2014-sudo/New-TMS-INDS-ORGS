import { motion } from 'framer-motion';
import { 
  X, Building2, Clock, DollarSign, CheckCircle, Users, 
  FileText, Calendar, RefreshCw, ArrowRight, Stethoscope, 
  Briefcase, GraduationCap, FlaskConical, Factory, Package, 
  Wrench, AlertTriangle, Paperclip
} from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';
import { useOrganizationTracks, type OrganizationTrack } from '@/contexts/OrganizationTracksContext';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface OrganizationTrackDetailsPanelProps {
  track: OrganizationTrack | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onApply: (trackId: string) => void;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Stethoscope,
  Briefcase,
  GraduationCap,
  FlaskConical,
  Factory,
  Package,
  Wrench,
  AlertTriangle
};

export function OrganizationTrackDetailsPanel({ 
  track, 
  open, 
  onOpenChange, 
  onApply 
}: OrganizationTrackDetailsPanelProps) {
  const { language, isRTL } = useLanguage();
  const { getTrackById } = useOrganizationTracks();

  if (!track) return null;

  const IconComponent = iconMap[track.icon] || Building2;
  const requirements = language === 'ar' ? track.requirementsAr : track.requirementsEn;
  const privileges = language === 'ar' ? track.privilegesAr : track.privilegesEn;
  const jobTitles = language === 'ar' ? track.relatedJobTitlesAr : track.relatedJobTitlesEn;
  const type = language === 'ar' ? track.typeAr : track.typeEn;
  const establishment = language === 'ar' ? track.concernedEstablishmentAr : track.concernedEstablishmentEn;

  const getCategoryLabel = (category: string) => {
    const labels: Record<string, { en: string; ar: string }> = {
      healthcare: { en: 'Healthcare', ar: 'رعاية صحية' },
      laboratories: { en: 'Laboratories', ar: 'مختبرات' },
      consulting: { en: 'Consulting', ar: 'استشارات' },
      training: { en: 'Training', ar: 'تدريب' },
      manufacturing: { en: 'Manufacturing', ar: 'تصنيع' },
      suppliers: { en: 'Suppliers', ar: 'موردين' },
      maintenance: { en: 'Maintenance', ar: 'صيانة' },
      hazardous: { en: 'Hazardous Materials', ar: 'مواد خطرة' }
    };
    return language === 'ar' ? labels[category]?.ar || category : labels[category]?.en || category;
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      healthcare: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
      laboratories: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/30 dark:text-cyan-300',
      consulting: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
      training: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300',
      manufacturing: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300',
      suppliers: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300',
      maintenance: 'bg-slate-100 text-slate-800 dark:bg-slate-900/30 dark:text-slate-300',
      hazardous: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
    };
    return colors[category] || 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300';
  };

  const renewalFee = Math.round(track.feeAmount * 0.7);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent 
        side={isRTL ? "left" : "right"} 
        className="w-full sm:max-w-lg p-0 flex flex-col liquid-glass-panel"
        dir={isRTL ? "rtl" : "ltr"}
      >
        <SheetHeader className="p-6 pb-4 liquid-glass-panel-header">
          <div className={cn("flex items-start gap-4", isRTL && "flex-row-reverse")}>
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="w-14 h-14 rounded-xl panel-icon-container-org flex items-center justify-center flex-shrink-0"
            >
              <IconComponent className="w-7 h-7 text-secondary" />
            </motion.div>
            <div className="flex-1 min-w-0">
              <SheetTitle className={cn("text-xl font-bold mb-1", isRTL ? "text-right" : "text-left")}>
                {type}
              </SheetTitle>
              <div className="flex flex-wrap gap-2 mt-2">
                <Badge className={getCategoryColor(track.category)}>
                  {getCategoryLabel(track.category)}
                </Badge>
                <Badge variant="outline">
                  {track.fees}
                </Badge>
              </div>
            </div>
          </div>
        </SheetHeader>

        <ScrollArea className="flex-1 p-6">
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-3">
              <motion.div 
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.15 }}
                className="p-3 liquid-glass-stat liquid-glass-stat-org text-center"
              >
                <DollarSign className="w-4 h-4 mx-auto mb-1 text-secondary" />
                <p className="text-xs text-muted-foreground">{isRTL ? 'الرسوم' : 'Fee'}</p>
                <p className="font-semibold text-sm">{track.feeAmount} {isRTL ? 'ر.س' : 'SAR'}</p>
              </motion.div>
              <motion.div 
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="p-3 liquid-glass-stat liquid-glass-stat-org text-center"
              >
                <Clock className="w-4 h-4 mx-auto mb-1 text-secondary" />
                <p className="text-xs text-muted-foreground">{isRTL ? 'الصلاحية' : 'Validity'}</p>
                <p className="font-semibold text-sm">{track.validityYears} {isRTL ? 'سنوات' : 'years'}</p>
              </motion.div>
              <motion.div 
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.25 }}
                className="p-3 liquid-glass-stat liquid-glass-stat-org text-center"
              >
                <RefreshCw className="w-4 h-4 mx-auto mb-1 text-secondary" />
                <p className="text-xs text-muted-foreground">{isRTL ? 'التجديد' : 'Renewal'}</p>
                <p className="font-semibold text-sm">{renewalFee} {isRTL ? 'ر.س' : 'SAR'}</p>
              </motion.div>
            </div>

            {/* Activity Codes Section */}
            <div>
              <h3 className={cn("font-semibold mb-3 flex items-center gap-2", isRTL && "flex-row-reverse")}>
                <FileText className="w-4 h-4 text-secondary" />
                {isRTL ? 'أكواد النشاط التجاري' : 'Commercial Activity Codes'}
              </h3>
              <div className="space-y-2">
                {track.activityCodes.map((activity, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, x: isRTL ? 10 : -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index }}
                    className="flex items-center gap-3 p-3 rounded-lg bg-muted/30 border border-border/50"
                  >
                    <Badge variant="outline" className="font-mono text-xs shrink-0">
                      {activity.code}
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      {isRTL ? activity.title_ar : activity.title_en}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Prerequisite / Dependency */}
            {track.dependency && (() => {
              const requiredTrack = getTrackById(track.dependency.requiredTrackId);
              return (
                <div>
                  <h3 className={cn("font-semibold mb-3 flex items-center gap-2", isRTL && "flex-row-reverse")}>
                    <AlertTriangle className="w-4 h-4 text-amber-500" />
                    {isRTL ? 'المتطلبات المسبقة' : 'Prerequisites'}
                  </h3>
                  <Alert className="border-amber-500/30 bg-amber-50/50 dark:bg-amber-950/20">
                    <AlertDescription className="text-sm">
                      <p className="font-medium mb-1">
                        {isRTL ? 'يتطلب اعتماد:' : 'Requires accreditation:'}{' '}
                        {isRTL ? requiredTrack?.typeAr : requiredTrack?.typeEn}
                      </p>
                      <p className="text-muted-foreground">
                        {isRTL ? track.dependency.messageAr : track.dependency.messageEn}
                      </p>
                    </AlertDescription>
                  </Alert>
                </div>
              );
            })()}

            <Separator />

            {/* Requirements */}
            <div>
              <h3 className={cn("font-semibold mb-3 flex items-center gap-2", isRTL && "flex-row-reverse")}>
                <FileText className="w-4 h-4 text-secondary" />
                {isRTL ? 'المتطلبات' : 'Requirements'}
              </h3>
              <ul className="space-y-2">
                {requirements.map((req, index) => (
                  <li 
                    key={index}
                    className={cn(
                      "flex items-start gap-2 text-sm text-muted-foreground",
                      isRTL && "flex-row-reverse text-right"
                    )}
                  >
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Separator />

            {/* Required Documents */}
            {track.requiredDocuments && track.requiredDocuments.length > 0 && (
              <>
                <div>
                  <h3 className={cn("font-semibold mb-3 flex items-center gap-2", isRTL && "flex-row-reverse")}>
                    <Paperclip className="w-4 h-4 text-amber-500" />
                    {isRTL ? 'المستندات المطلوبة' : 'Required Documents'}
                  </h3>
                  <ul className="space-y-2">
                    {track.requiredDocuments.map((doc, index) => (
                      <li 
                        key={index}
                        className={cn(
                          "flex items-start gap-2 text-sm text-muted-foreground",
                          isRTL && "flex-row-reverse text-right"
                        )}
                      >
                        <FileText className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                        <div className="flex-1">
                          <span className="font-medium">
                            {isRTL ? doc.type_ar : doc.type_en}
                          </span>
                          {doc.is_required && (
                            <span className="text-destructive text-xs mx-1">*</span>
                          )}
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {isRTL ? doc.description_ar : doc.description_en}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <Separator />
              </>
            )}

            {/* Privileges */}

            {/* Privileges */}
            <div>
              <h3 className={cn("font-semibold mb-3 flex items-center gap-2", isRTL && "flex-row-reverse")}>
                <CheckCircle className="w-4 h-4 text-green-500" />
                {isRTL ? 'المميزات' : 'Privileges'}
              </h3>
              <ul className="space-y-2">
                {privileges.map((priv, index) => (
                  <li 
                    key={index}
                    className={cn(
                      "flex items-start gap-2 text-sm text-muted-foreground",
                      isRTL && "flex-row-reverse text-right"
                    )}
                  >
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>{priv}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Separator />

            {/* Related Job Titles */}
            <div>
              <h3 className={cn("font-semibold mb-3 flex items-center gap-2", isRTL && "flex-row-reverse")}>
                <Users className="w-4 h-4 text-blue-500" />
                {isRTL ? 'المسميات الوظيفية ذات الصلة' : 'Related Job Titles'}
              </h3>
              <div className="flex flex-wrap gap-2">
                {jobTitles.map((title, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {title}
                  </Badge>
                ))}
              </div>
            </div>

            <Separator />

            {/* Related Authorities */}
            <div>
              <h3 className={cn("font-semibold mb-3 flex items-center gap-2", isRTL && "flex-row-reverse")}>
                <Building2 className="w-4 h-4 text-purple-500" />
                {isRTL ? 'الجهات ذات الصلة' : 'Related Authorities'}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {establishment}
              </p>
            </div>

            <Separator />

            {/* Renewal Policy */}
            <motion.div 
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="liquid-glass-section p-4"
            >
              <h3 className={cn("font-semibold mb-3 flex items-center gap-2", isRTL && "flex-row-reverse")}>
                <RefreshCw className="w-4 h-4 text-secondary" />
                {isRTL ? 'سياسة التجديد' : 'Renewal Policy'}
              </h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-muted-foreground">{isRTL ? 'رسوم التجديد' : 'Renewal Fee'}</p>
                  <p className="font-medium">{renewalFee} {isRTL ? 'ر.س' : 'SAR'}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">{isRTL ? 'موعد التقديم' : 'Submit Before'}</p>
                  <p className="font-medium">{isRTL ? '90 يوماً قبل الانتهاء' : '90 days prior'}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </ScrollArea>

        {/* Sticky Footer */}
        <div className="p-4 liquid-glass-panel-footer">
          <Button
            size="lg"
            className="w-full btn-gradient gap-2"
            onClick={() => {
              onApply(track.id);
              onOpenChange(false);
            }}
          >
            {isRTL ? 'تقدم بطلب الآن' : 'Apply Now'}
            <ArrowRight className={cn("w-4 h-4", isRTL && "rotate-180")} />
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
