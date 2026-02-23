import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { 
  Shield, Clock, CreditCard, CheckCircle2, Award, 
  FileText, GraduationCap, Briefcase, ExternalLink, BookOpen, Info
} from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useLanguage } from '@/contexts/LanguageContext';
import { useEligibilityEngine } from '@/contexts/EligibilityEngineContext';
import { cn } from '@/lib/utils';
import type { Track } from '@/contexts/TracksContext';
import { 
  KawaderEligibilityAssessment, 
  type EligibilityResult, 
  type KawaderEligibilityInput 
} from './KawaderEligibilityAssessment';

interface KawaderDetailsPanelProps {
  track: Track | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onApply: (trackId: string) => void;
  onViewFullDetails?: (trackId: string) => void;
}

export function KawaderDetailsPanel({ 
  track, 
  open, 
  onOpenChange, 
  onApply, 
  onViewFullDetails 
}: KawaderDetailsPanelProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  const [eligibility, setEligibility] = useState<EligibilityResult>({ eligible: false });
  
  // Get Kawader eligibility status from context
  const { 
    userHoldsKawaderPractitioner, 
    isEligibleForKawaderProfessional 
  } = useEligibilityEngine();

  const handleEligibilityChange = useCallback((result: EligibilityResult, _input: KawaderEligibilityInput) => {
    setEligibility(result);
  }, []);

  if (!track) return null;

  const isPractitioner = track.id === 'kawader-practitioner';
  const title = isRTL ? track.titleAr : track.title;
  const titleSecondary = isRTL ? track.title : track.titleAr;
  const privileges = isRTL ? track.privilegesAr : track.privileges;

  // Show informational message if user holds Practitioner AND is eligible for Professional
  const showProfessionalEligibilityInfo = isPractitioner && 
    userHoldsKawaderPractitioner && 
    isEligibleForKawaderProfessional;

  const trackDescription = isPractitioner
    ? {
        en: 'The Kawader Practitioner certificate is a foundational accreditation recognizing OSH practitioners with basic qualifications. It serves as an entry point to the NCOSH professional development pathway.',
        ar: 'شهادة كوادر - مسار ممارس هي اعتماد أساسي يعترف بممارسي السلامة والصحة المهنية ذوي المؤهلات الأساسية. وهي بمثابة نقطة دخول إلى مسار التطوير المهني في المجلس الوطني.'
      }
    : {
        en: 'The Kawader Professional certificate is an advanced accreditation for experienced OSH practitioners. It is a prerequisite for higher-level accreditation tracks.',
        ar: 'شهادة كوادر- مسار محترف هي اعتماد متقدم لممارسي السلامة والصحة المهنية ذوي الخبرة. وهي شرط مسبق لمسارات الاعتماد الأعلى.'
      };

  const requirements = isPractitioner
    ? [
        {
          en: "Secondary Education with 5 years OSH experience",
          ar: "الثانوية العامة مع 5 سنوات خبرة في السلامة والصحة المهنية",
          experienceYears: 5,
        },
        {
          en: "Diploma in OSH/Occ. Med. (no experience required)",
          ar: "دبلوم في السلامة والصحة المهنية / الطب المهني (لا يشترط خبرة)",
          experienceYears: 0,
        },
        {
          en: "Diploma in Environmental/Health + 1 year experience",
          ar: "دبلوم في البيئة / الصحة + سنة خبرة",
          experienceYears: 1,
        },
        {
          en: "Diploma in Technical/Engineering + 3 years experience",
          ar: "دبلوم تقني / هندسي + 3 سنوات خبرة",
          experienceYears: 3,
        },
        {
          en: "Bachelor's degree or higher (no experience required)",
          ar: "بكالوريوس أو أعلى (لا يشترط خبرة)",
          experienceYears: 0,
        },
      ]
    : [
        {
          en: "Bachelor's in OSH/Occ. Med. (no experience required)",
          ar: "بكالوريوس في السلامة والصحة المهنية / الطب المهني (لا يشترط خبرة)",
          experienceYears: 0,
        },
        {
          en: "Bachelor's with NEBOSH (any specialization, no experience)",
          ar: "بكالوريوس مع NEBOSH (أي تخصص، لا يشترط خبرة)",
          experienceYears: 0,
        },
        {
          en: "Bachelor's in Environmental/Health + 1 year (or NEBOSH)",
          ar: "بكالوريوس في البيئة / الصحة + سنة (أو NEBOSH)",
          experienceYears: 1,
        },
        {
          en: "Bachelor's in Technical/Eng. + 2 years (or 1 with NEBOSH)",
          ar: "بكالوريوس تقني / هندسي + سنتين (أو سنة مع NEBOSH)",
          experienceYears: 2,
        },
        {
          en: "Bachelor's Non-Technical + 3 years (or 2 with NEBOSH)",
          ar: "بكالوريوس غير تقني + 3 سنوات (أو سنتين مع NEBOSH)",
          experienceYears: 3,
        },
        {
          en: "Diploma in OSH/Occ. Med. + 2 years (or 1 with NEBOSH)",
          ar: "دبلوم السلامة والصحة المهنية / الطب المهني + سنتين (أو سنة مع NEBOSH)",
          experienceYears: 2,
        },
      ];

  const requiredDocuments = [
    { 
      en: 'Educational Certificate', 
      ar: 'الشهادة التعليمية',
      required: true 
    },
    { 
      en: 'Proof of Experience', 
      ar: 'إثبات الخبرة',
      required: true 
    },
    { 
      en: 'NEBOSH Certificate (if applicable)', 
      ar: 'شهادة NEBOSH (إن وجدت)',
      required: false 
    },
  ];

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
              className="w-14 h-14 rounded-full panel-icon-container flex items-center justify-center flex-shrink-0 bg-gradient-to-br from-secondary/20 to-primary/20"
            >
              <Award className="w-7 h-7 text-secondary" />
            </motion.div>
            <div className="flex-1 min-w-0">
              <SheetTitle className={cn("text-xl font-bold mb-1", isRTL ? "text-right" : "text-left")}>
                {title}
              </SheetTitle>
              <p className="text-sm text-muted-foreground">
                {titleSecondary}
              </p>
              <div className="flex flex-wrap gap-2 mt-2">
                <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300">
                  {isRTL ? 'عام' : 'General'}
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

        <ScrollArea className="flex-1 p-6 overflow-hidden">
          <div className="space-y-6 overflow-hidden">
            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-3">
              <motion.div 
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.15 }}
                className="p-3 liquid-glass-stat text-center"
              >
                <CreditCard className="w-4 h-4 mx-auto mb-1 text-primary" />
                <p className="text-xs text-muted-foreground">{isRTL ? 'الرسوم' : 'Fee'}</p>
                <p className="font-semibold text-sm">{track.feeAmount} {isRTL ? 'ر.س' : 'SAR'}</p>
              </motion.div>
              <motion.div 
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="p-3 liquid-glass-stat text-center"
              >
                <Clock className="w-4 h-4 mx-auto mb-1 text-primary" />
                <p className="text-xs text-muted-foreground">{isRTL ? 'الصلاحية' : 'Validity'}</p>
                <p className="font-semibold text-sm">{track.validityYears} {isRTL ? 'سنوات' : 'years'}</p>
              </motion.div>
            </div>

            <Separator />

            {/* Track Overview */}
            <div>
              <h3 className={cn("font-semibold mb-3 flex items-center gap-2", isRTL && "flex-row-reverse")}>
                <BookOpen className="w-4 h-4 text-primary" />
                {isRTL ? 'نبذة عن المسار' : 'Track Overview'}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {isRTL ? trackDescription.ar : trackDescription.en}
              </p>
            </div>

            {/* Informational Message: Eligible for Professional (Phase 3) */}
            {showProfessionalEligibilityInfo && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800"
              >
                <div className="flex items-start gap-3">
                  <Info className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm text-blue-700 dark:text-blue-300">
                      {isRTL 
                        ? 'بناءً على مؤهلاتك وخبراتك الحالية، أنت مؤهل للتقدم على كوادر- مسار محترف.'
                        : 'Based on your current qualifications and experience, you are eligible to apply for Kawader Professional.'
                      }
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            <Separator />

            {/* Eligibility Assessment */}
            <div>
              <h3 className={cn("font-semibold mb-3 flex items-center gap-2", isRTL && "flex-row-reverse")}>
                <GraduationCap className="w-4 h-4 text-primary" />
                {isRTL ? 'تقييم الأهلية' : 'Eligibility Assessment'}
              </h3>
              <KawaderEligibilityAssessment
                trackId={track.id as 'kawader-practitioner' | 'kawader-professional'}
                onEligibilityChange={handleEligibilityChange}
                compact
              />
            </div>

            <Separator />

            {/* Accreditation Requirements */}
            <div>
              <h3 className={cn("font-semibold mb-3 flex items-center gap-2", isRTL && "flex-row-reverse")}>
                <Shield className="w-4 h-4 text-primary" />
                {isRTL ? 'متطلبات الاعتماد' : 'Accreditation Requirements'}
              </h3>
              <div className="space-y-2">
                {requirements.map((req, index) => (
                  <motion.div
                    key={index}
                    initial={{ x: isRTL ? 20 : -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.1 * index }}
                    className={cn("p-3 liquid-glass-section flex items-start gap-3", isRTL && "flex-row-reverse text-right")}
                  >
                    <span className="w-6 h-6 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-xs font-medium text-primary flex-shrink-0">
                      {index + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm">{isRTL ? req.ar : req.en}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="text-xs">
                          <Briefcase className="w-3 h-3 me-1" />
                          {req.experienceYears === 0 
                            ? (isRTL ? 'لا يشترط خبرة' : 'No exp.') 
                            : `${req.experienceYears} ${isRTL ? 'سنوات' : 'yrs'}`
                          }
                        </Badge>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <Separator />

            {/* Required Documents */}
            <div>
              <h3 className={cn("font-semibold mb-3 flex items-center gap-2", isRTL && "flex-row-reverse")}>
                <FileText className="w-4 h-4 text-primary" />
                {isRTL ? 'المستندات المطلوبة' : 'Required Documents'}
              </h3>
              <ul className="space-y-2">
                {requiredDocuments.map((doc, index) => (
                  <li 
                    key={index}
                    className={cn(
                      "flex items-center gap-2 text-sm",
                      isRTL && "flex-row-reverse text-right"
                    )}
                  >
                    <CheckCircle2 className={cn(
                      "w-4 h-4 flex-shrink-0",
                      doc.required ? "text-tertiary" : "text-muted-foreground"
                    )} />
                    <span className={doc.required ? "text-foreground" : "text-muted-foreground"}>
                      {isRTL ? doc.ar : doc.en}
                    </span>
                    {doc.required && (
                      <Badge variant="secondary" className="text-xs ms-auto">
                        {isRTL ? 'مطلوب' : 'Required'}
                      </Badge>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <Separator />

            {/* Scope of Work & Privileges */}
            {privileges && privileges.length > 0 && (
              <div>
                <h3 className={cn("font-semibold mb-3 flex items-center gap-2", isRTL && "flex-row-reverse")}>
                  <Award className="w-4 h-4 text-primary" />
                  {isRTL ? 'نطاق العمل والمميزات' : 'Scope of Work & Privileges'}
                </h3>
                <ul className="space-y-2">
                  {privileges.map((privilege, index) => (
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
                </ul>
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
              className={cn(
                "btn-gradient", 
                onViewFullDetails ? "flex-1" : "w-full",
                !eligibility.eligible && "opacity-70"
              )}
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
