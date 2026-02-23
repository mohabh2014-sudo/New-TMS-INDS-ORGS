import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, Shield, Clock, CreditCard, CheckCircle2, Building2, 
  GraduationCap, Award, AlertTriangle, BookOpen, Briefcase, FileText, ChevronDown, Info,
  ExternalLink
} from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useLanguage } from '@/contexts/LanguageContext';

import { cn } from '@/lib/utils';
import type { Track } from '@/contexts/TracksContext';

interface TrackDetailsPanelProps {
  track: Track | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onApply: (trackId: string) => void;
  onViewFullDetails?: (trackId: string) => void;
}

export function TrackDetailsPanel({ track, open, onOpenChange, onApply, onViewFullDetails }: TrackDetailsPanelProps) {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const isRTL = language === 'ar';
  const [showPaths, setShowPaths] = useState(false);

  if (!track) return null;

  const title = isRTL ? track.titleAr : track.title;
  const titleSecondary = isRTL ? track.title : track.titleAr;
  const privileges = isRTL ? track.privilegesAr : track.privileges;
  const authorities = isRTL ? track.relatedAuthoritiesAr : (track as any).relatedAuthoritiesEn || track.relatedAuthorities;
  const accreditationNote = isRTL ? track.accreditationNoteAr : track.accreditationNote;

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
              className="w-14 h-14 rounded-full panel-icon-container flex items-center justify-center flex-shrink-0"
            >
              <Shield className="w-7 h-7 text-primary" />
            </motion.div>
            <div className="flex-1 min-w-0">
              <SheetTitle className={cn("text-xl font-bold mb-1", isRTL ? "text-right" : "text-left")}>
                {title}
              </SheetTitle>
              <p className="text-sm text-muted-foreground">
                {titleSecondary}
              </p>
              <div className="flex flex-wrap gap-2 mt-2">
                <Badge className={getCategoryColor(track.category)}>
                  {getCategoryLabel(track.category)}
                </Badge>
                {track.classificationCodes?.[0] && (
                  <Badge variant="secondary" className="font-mono text-xs">
                    {track.classificationCodes[0].code}
                  </Badge>
                )}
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
                className="p-3 liquid-glass-stat text-center"
              >
                <CreditCard className="w-4 h-4 mx-auto mb-1 text-primary transition-transform group-hover:scale-110" />
                <p className="text-xs text-muted-foreground">{isRTL ? 'الرسوم' : 'Fee'}</p>
                <p className="font-semibold text-sm">{track.feeAmount} {isRTL ? 'ر.س' : 'SAR'}</p>
              </motion.div>
              <motion.div 
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="p-3 liquid-glass-stat text-center"
              >
                <Clock className="w-4 h-4 mx-auto mb-1 text-primary transition-transform group-hover:scale-110" />
                <p className="text-xs text-muted-foreground">{isRTL ? 'الصلاحية' : 'Validity'}</p>
                <p className="font-semibold text-sm">{track.validityYears} {isRTL ? 'سنوات' : 'years'}</p>
              </motion.div>
              <motion.button 
                type="button"
                onClick={() => setShowPaths(!showPaths)}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.25 }}
                className="p-3 liquid-glass-stat text-center cursor-pointer hover:border-primary/40 transition-all group w-full"
              >
                <Award className="w-4 h-4 mx-auto mb-1 text-primary group-hover:scale-110 transition-transform" />
                <p className="text-xs text-muted-foreground">{isRTL ? 'المتطلبات' : 'Requirements'}</p>
                <div className="flex items-center justify-center gap-1">
                  <p className="font-semibold text-sm">{track.qualificationPaths?.length || 0}</p>
                  <ChevronDown className={cn(
                    "w-3 h-3 text-muted-foreground transition-transform",
                    showPaths && "rotate-180"
                  )} />
                </div>
              </motion.button>
            </div>

            {/* Kawader Professional Prerequisite Alert */}
            {track.kawaderProfessionalRequired && (
              <motion.div
                initial={{ y: -10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="p-4 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800"
              >
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 mt-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <h4 className="font-semibold text-amber-800 dark:text-amber-200">
                      {isRTL ? 'يتطلب كوادر- مسار محترف' : 'Requires Kawader Professional'}
                    </h4>
                    <p className="text-sm text-amber-700 dark:text-amber-300 mt-1">
                      {isRTL 
                        ? 'يجب الحصول على كوادر- مسار محترف للتقدم لهذا المسار.'
                        : 'You must hold Kawader Professional to apply for this track.'}
                    </p>
                    <Button 
                      variant="link" 
                      className="text-amber-800 dark:text-amber-200 p-0 h-auto mt-2 hover:underline"
                      onClick={() => {
                        onOpenChange(false);
                        navigate('/ind/track/kawader-professional');
                      }}
                    >
                      <Award className="w-4 h-4 me-1" />
                      {isRTL ? 'عرض مسار كوادر- مسار محترف' : 'View Kawader Professional Track'}
                    </Button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Expandable Requirements Preview */}
            <AnimatePresence>
              {showPaths && track.qualificationPaths && track.qualificationPaths.length > 0 && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  <div className="mt-3 space-y-2">
                    <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                      <GraduationCap className="w-4 h-4 text-primary" />
                      {isRTL ? 'المتطلبات المتاحة' : 'Available Requirements'}
                    </div>
                    
                    {track.qualificationPaths.map((path, index) => (
                      <motion.div
                        key={index}
                        initial={{ x: isRTL ? 20 : -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: index * 0.1 }}
                        className={cn("p-3 liquid-glass-section", isRTL && "text-right")}
                      >
                        {/* Path Number Badge */}
                        <div className={cn("flex items-start gap-3", isRTL && "flex-row-reverse")}>
                          <span className="w-6 h-6 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-xs font-medium text-primary flex-shrink-0">
                            {index + 1}
                          </span>
                          
                          <div className="flex-1 min-w-0">
                            {/* Path Title */}
                            <p className="font-medium text-sm mb-2">
                              {isRTL ? path.qualificationAr : path.qualification}
                            </p>
                            
                            {/* Requirements Row */}
                            <div className="flex flex-wrap gap-2">
                              {/* Experience Badge */}
                              <Badge variant="outline" className="text-xs">
                                <Briefcase className="w-3 h-3 me-1" />
                                {path.experienceYears !== null 
                                  ? `${path.experienceYears} ${isRTL ? 'سنوات خبرة' : 'years exp.'}`
                                  : (isRTL ? 'لا يشترط خبرة' : 'No exp. required')
                                }
                              </Badge>
                              
                              {/* Exam Badge */}
                              {path.examRequired && (
                                <Badge variant="secondary" className="text-xs">
                                  <BookOpen className="w-3 h-3 me-1" />
                                  {isRTL ? 'اختبار مطلوب' : 'Exam Required'}
                                </Badge>
                              )}
                              
                              {/* Kawader Badge */}
                              {path.cadresRequired && (
                                <Badge variant="outline" className="text-xs border-secondary/50 text-secondary">
                                  <Award className="w-3 h-3 me-1" />
                                  {isRTL ? 'تسجيل كوادر' : 'Kawader Reg.'}
                                </Badge>
                              )}
                              
                              {/* Direct Accreditation Badge */}
                              {path.directAccreditation && (
                                <Badge className="text-xs bg-tertiary/20 text-tertiary border-tertiary/30">
                                  <CheckCircle2 className="w-3 h-3 me-1" />
                                  {isRTL ? 'اعتماد مباشر' : 'Direct'}
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>


            {/* Classification Codes */}
            {track.classificationCodes && track.classificationCodes.length > 0 && (
              <div>
                <h3 className={cn("font-semibold mb-3 flex items-center gap-2", isRTL && "flex-row-reverse")}>
                  <FileText className="w-4 h-4 text-primary" />
                  {isRTL ? 'رموز التصنيف' : 'Classification Codes'}
                </h3>
                <div className="space-y-2">
                  {track.classificationCodes.map((code, index) => (
                    <motion.div 
                      key={index} 
                      initial={{ x: isRTL ? 20 : -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.3 + index * 0.05 }}
                      className={cn("p-3 liquid-glass-section flex items-start gap-3", isRTL && "flex-row-reverse text-right")}
                    >
                      <code className="px-2 py-0.5 bg-primary/20 border border-primary/30 rounded text-xs font-mono text-primary flex-shrink-0">
                        {code.code}
                      </code>
                      <span className="text-sm">
                        {isRTL ? code.titleAr : code.title}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            <Separator />

            {/* Privileges */}
            {privileges && privileges.length > 0 && (
              <div>
                <h3 className={cn("font-semibold mb-3 flex items-center gap-2", isRTL && "flex-row-reverse")}>
                  <Shield className="w-4 h-4 text-primary" />
                  {isRTL ? 'نطاق العمل والخدمات' : 'Scope of Work & Privileges'}
                </h3>
                <ul className="space-y-2">
                  {privileges.slice(0, 5).map((privilege, index) => (
                    <li 
                      key={index}
                      className={cn(
                        "flex items-start gap-2 text-sm text-muted-foreground",
                        isRTL && "flex-row-reverse text-right"
                      )}
                    >
                      <CheckCircle2 className="w-4 h-4 text-tertiary mt-0.5 flex-shrink-0" />
                      <span>{privilege}</span>
                    </li>
                  ))}
                  {privileges.length > 5 && (
                    <li className="text-sm text-muted-foreground italic">
                      {isRTL 
                        ? `+${privileges.length - 5} مميزات إضافية...`
                        : `+${privileges.length - 5} more...`
                      }
                    </li>
                  )}
                </ul>
              </div>
            )}

            <Separator />

            {/* Requirements */}
            {track.qualificationPaths && track.qualificationPaths.length > 0 && (
              <div>
                <h3 className={cn("font-semibold mb-3 flex items-center gap-2", isRTL && "flex-row-reverse")}>
                  <GraduationCap className="w-4 h-4 text-primary" />
                  {isRTL ? 'المتطلبات' : 'Requirements'}
                </h3>
                <div className="space-y-3">
                  {track.qualificationPaths.map((path, index) => (
                    <motion.div 
                      key={index}
                      initial={{ y: 10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.35 + index * 0.05 }}
                      className={cn("p-3 liquid-glass-section", isRTL && "text-right")}
                    >
                      <div className={cn("flex items-center gap-2 mb-2", isRTL && "flex-row-reverse")}>
                        <span className="w-6 h-6 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-xs font-medium text-primary">
                          {index + 1}
                        </span>
                        <p className="font-medium text-sm">
                          {isRTL ? path.qualificationAr : path.qualification}
                        </p>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-xs">
                        <div className="flex items-center gap-1">
                          <Briefcase className="w-3 h-3 text-muted-foreground" />
                          <span>
                            {path.experienceYears !== null 
                              ? `${path.experienceYears}${isRTL ? ' سنوات' : 'y'}`
                              : (isRTL ? 'لا يشترط' : 'N/A')
                            }
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <BookOpen className="w-3 h-3 text-muted-foreground" />
                          <span className={path.examRequired ? 'text-secondary font-medium' : ''}>
                            {path.examRequired ? (isRTL ? 'اختبار' : 'Exam') : (isRTL ? 'لا' : 'No')}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Award className="w-3 h-3 text-muted-foreground" />
                          <span>
                            {path.cadresRequired ? (isRTL ? 'كوادر' : 'Kawader') : (isRTL ? 'لا' : 'No')}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
                {accreditationNote && (
                  <motion.div 
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className={cn("mt-3 p-3 liquid-glass-section border-secondary/20 flex items-start gap-2", isRTL && "flex-row-reverse text-right")}
                  >
                    <AlertTriangle className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0" />
                    <p className="text-xs text-muted-foreground">{accreditationNote}</p>
                  </motion.div>
                )}
              </div>
            )}

            <Separator />

            {/* Related Authorities */}
            {authorities && (
              <div>
                <h3 className={cn("font-semibold mb-3 flex items-center gap-2", isRTL && "flex-row-reverse")}>
                  <Building2 className="w-4 h-4 text-primary" />
                  {isRTL ? 'الجهات ذات العلاقة' : 'Related Authorities'}
                </h3>
                <p className="text-sm text-muted-foreground">{authorities}</p>
              </div>
            )}
          </div>
        </ScrollArea>

        {/* Sticky Footer */}
        <div className="p-4 liquid-glass-panel-footer">
          <div className="flex gap-3">
            {onViewFullDetails && (
              <Button
                size="lg"
                variant="outline"
                className="flex-1"
                onClick={() => {
                  onViewFullDetails(track.id);
                  onOpenChange(false);
                }}
              >
                <ExternalLink className="w-4 h-4 me-2" />
                {isRTL ? 'عرض التفاصيل' : 'View Details'}
              </Button>
            )}
            <Button
              size="lg"
              className={cn("btn-gradient", onViewFullDetails ? "flex-1" : "w-full")}
              onClick={() => {
                onApply(track.id);
                onOpenChange(false);
              }}
            >
              {isRTL ? 'قدّم الآن' : 'Apply Now'}
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
