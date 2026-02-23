import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, Award, CheckCircle2, Clock, Sparkles } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';

export type EducationLevel = 'highSchool' | 'diploma' | 'bachelors' | 'masters' | 'phd';
export type SpecializationGroup = 'osh_occupational_medicine' | 'environmental_health' | 'technical_engineering' | 'non_technical';

export interface KawaderEligibilityInput {
  educationLevel: EducationLevel | '';
  specializationGroup: SpecializationGroup | '';
  yearsOfExperience: number;
  hasNeboshIgc: boolean;
}

export interface EligibilityResult {
  eligible: boolean;
  yearsNeeded?: number;
  reason?: string;
}

interface KawaderEligibilityAssessmentProps {
  trackId: 'kawader-practitioner' | 'kawader-professional';
  onEligibilityChange?: (result: EligibilityResult, input: KawaderEligibilityInput) => void;
  initialValues?: KawaderEligibilityInput;
  compact?: boolean;
}

const EDUCATION_LEVELS: EducationLevel[] = ['highSchool', 'diploma', 'bachelors', 'masters', 'phd'];
const SPECIALIZATION_GROUPS: SpecializationGroup[] = ['osh_occupational_medicine', 'environmental_health', 'technical_engineering', 'non_technical'];

export function KawaderEligibilityAssessment({ 
  trackId, 
  onEligibilityChange,
  initialValues,
  compact = false 
}: KawaderEligibilityAssessmentProps) {
  const { language, t } = useLanguage();
  const isRTL = language === 'ar';

  const [input, setInput] = useState<KawaderEligibilityInput>(initialValues || {
    educationLevel: '',
    specializationGroup: '',
    yearsOfExperience: 0,
    hasNeboshIgc: false,
  });

  const educationLabels: Record<EducationLevel, { en: string; ar: string }> = {
    highSchool: { en: 'High School Diploma', ar: 'الثانوية العامة' },
    diploma: { en: 'Diploma', ar: 'دبلوم' },
    bachelors: { en: "Bachelor's Degree", ar: 'بكالوريوس' },
    masters: { en: "Master's Degree", ar: 'ماجستير' },
    phd: { en: 'PhD', ar: 'دكتوراه' },
  };

  const specializationLabels: Record<SpecializationGroup, { en: string; ar: string }> = {
    osh_occupational_medicine: { en: 'OSH / Occupational Medicine', ar: 'السلامة والصحة المهنية / الطب المهني' },
    environmental_health: { en: 'Environmental / Health', ar: 'البيئة / الصحة' },
    technical_engineering: { en: 'Technical / Engineering', ar: 'تقني / هندسي' },
    non_technical: { en: 'Non-Technical', ar: 'غير تقني' },
  };

  // Calculate eligibility based on inputs - Updated to match official Kawader paths
  const eligibilityResult = useMemo((): EligibilityResult => {
    if (!input.educationLevel) {
      return { eligible: false, reason: isRTL ? 'يرجى تحديد المستوى التعليمي' : 'Please select education level' };
    }

    if (trackId === 'kawader-practitioner') {
      // PRACTITIONER RULES (Updated)
      // High School: 5 years experience required
      if (input.educationLevel === 'highSchool') {
        if (input.yearsOfExperience >= 5) {
          return { eligible: true };
        }
        return { eligible: false, yearsNeeded: 5 - input.yearsOfExperience };
      }

      // Diploma: Varies by specialization (no NEBOSH reduction for Practitioner)
      if (input.educationLevel === 'diploma') {
        if (!input.specializationGroup) {
          return { eligible: false, reason: isRTL ? 'يرجى تحديد مجموعة التخصص' : 'Please select specialization group' };
        }
        
        let requiredExp: number;
        switch (input.specializationGroup) {
          case 'osh_occupational_medicine':
            requiredExp = 0;
            break;
          case 'environmental_health':
            requiredExp = 1;
            break;
          case 'technical_engineering':
            requiredExp = 3;
            break;
          case 'non_technical':
            requiredExp = 5;
            break;
          default:
            requiredExp = 5;
        }
        
        if (input.yearsOfExperience >= requiredExp) {
          return { eligible: true };
        }
        return { eligible: false, yearsNeeded: requiredExp - input.yearsOfExperience };
      }

      // Bachelor's or higher - immediate eligibility
      return { eligible: true };
    }

    // PROFESSIONAL RULES (Updated)
    // High School: NOT eligible
    if (input.educationLevel === 'highSchool') {
      return { 
        eligible: false, 
        reason: isRTL ? 'الحد الأدنى المطلوب هو دبلوم' : 'Minimum diploma required' 
      };
    }

    if (!input.specializationGroup) {
      return { eligible: false, reason: isRTL ? 'يرجى تحديد مجموعة التخصص' : 'Please select specialization group' };
    }

    // Diploma holders
    if (input.educationLevel === 'diploma') {
      let baseExp: number;
      let neboshReduction: number;
      
      switch (input.specializationGroup) {
        case 'osh_occupational_medicine':
          baseExp = 2;
          neboshReduction = 1;
          break;
        case 'environmental_health':
          baseExp = 3;
          neboshReduction = 1;
          break;
        case 'technical_engineering':
          baseExp = 5;
          neboshReduction = 3;
          break;
        case 'non_technical':
          baseExp = 10;
          neboshReduction = 2;
          break;
        default:
          baseExp = 10;
          neboshReduction = 0;
      }
      
      const requiredExp = Math.max(0, baseExp - (input.hasNeboshIgc ? neboshReduction : 0));
      
      if (input.yearsOfExperience >= requiredExp) {
        return { eligible: true };
      }
      return { eligible: false, yearsNeeded: requiredExp - input.yearsOfExperience };
    }

    // Bachelor's or higher - per-specialization rules with NEBOSH consideration
    let requiredExp: number;
    switch (input.specializationGroup) {
      case 'osh_occupational_medicine':
        requiredExp = 0; // any NEBOSH, any experience
        break;
      case 'environmental_health':
        requiredExp = input.hasNeboshIgc ? 0 : 1;
        break;
      case 'technical_engineering':
        requiredExp = input.hasNeboshIgc ? 1 : 2;
        break;
      case 'non_technical':
        requiredExp = input.hasNeboshIgc ? 2 : 3;
        break;
      default:
        requiredExp = 3;
    }
    
    if (input.yearsOfExperience >= requiredExp) {
      return { eligible: true };
    }
    return { eligible: false, yearsNeeded: requiredExp - input.yearsOfExperience };
  }, [input, trackId, isRTL]);

  // Notify parent of eligibility changes
  useEffect(() => {
    onEligibilityChange?.(eligibilityResult, input);
  }, [eligibilityResult, input, onEligibilityChange]);

  const getNeboshBenefit = () => {
    const years = trackId === 'kawader-practitioner' ? 1 : 2;
    return isRTL 
      ? `شهادة NEBOSH IGC تخفض متطلبات الخبرة بمقدار ${years} سنة`
      : `NEBOSH IGC reduces experience requirements by ${years} year(s)`;
  };

  return (
    <div className="space-y-4" dir={isRTL ? "rtl" : "ltr"}>
      {/* Input Fields */}
      <div className="grid gap-4 grid-cols-1 overflow-hidden">
        {/* Education Level */}
        <div className="space-y-2">
          <Label className="flex items-center gap-2 text-sm font-medium">
            <GraduationCap className="w-4 h-4 text-primary" />
            {isRTL ? 'المستوى التعليمي' : 'Education Level'}
          </Label>
          <Select
            value={input.educationLevel}
            onValueChange={(value: EducationLevel) => 
              setInput(prev => ({ ...prev, educationLevel: value }))
            }
          >
            <SelectTrigger className="w-full bg-background truncate focus:ring-inset focus:ring-offset-0">
              <SelectValue placeholder={isRTL ? 'اختر المستوى' : 'Select level'} />
            </SelectTrigger>
            <SelectContent className="bg-background border z-[100]">
              {EDUCATION_LEVELS.map((level) => (
                <SelectItem key={level} value={level}>
                  {isRTL ? educationLabels[level].ar : educationLabels[level].en}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Specialization Group - Now shown for both tracks */}
        <div className="space-y-2">
          <Label className="flex items-center gap-2 text-sm font-medium">
            <Award className="w-4 h-4 text-primary" />
            {isRTL ? 'مجموعة التخصص' : 'Specialization Group'}
          </Label>
          <Select
            value={input.specializationGroup}
            onValueChange={(value: SpecializationGroup) => 
              setInput(prev => ({ ...prev, specializationGroup: value }))
            }
          >
            <SelectTrigger className="w-full bg-background truncate focus:ring-inset focus:ring-offset-0">
              <SelectValue placeholder={isRTL ? 'اختر التخصص' : 'Select specialization'} />
            </SelectTrigger>
            <SelectContent className="bg-background border z-[100]">
              {SPECIALIZATION_GROUPS.map((group) => (
                <SelectItem key={group} value={group}>
                  {isRTL ? specializationLabels[group].ar : specializationLabels[group].en}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Years of Experience */}
        <div className="space-y-2">
          <Label className="flex items-center gap-2 text-sm font-medium">
            <Briefcase className="w-4 h-4 text-primary" />
            {isRTL ? 'سنوات الخبرة' : 'Years of Experience'}
          </Label>
          <Input
            type="number"
            min={0}
            max={30}
            value={input.yearsOfExperience}
            onChange={(e) => 
              setInput(prev => ({ 
                ...prev, 
                yearsOfExperience: Math.max(0, Math.min(30, parseInt(e.target.value) || 0)) 
              }))
            }
            className="w-full bg-background focus:ring-inset focus:ring-offset-0"
          />
        </div>

        {/* NEBOSH IGC Toggle */}
        <div className="space-y-2">
          <Label className="flex items-center gap-2 text-sm font-medium">
            <Sparkles className="w-4 h-4 text-secondary" />
            {isRTL ? 'شهادة NEBOSH IGC' : 'NEBOSH IGC Certificate'}
          </Label>
          <div className="flex items-center gap-3 h-10">
            <Switch
              checked={input.hasNeboshIgc}
              onCheckedChange={(checked) => 
                setInput(prev => ({ ...prev, hasNeboshIgc: checked }))
              }
            />
            <span className="text-sm text-muted-foreground">
              {input.hasNeboshIgc 
                ? (isRTL ? 'نعم' : 'Yes') 
                : (isRTL ? 'لا' : 'No')
              }
            </span>
          </div>
        </div>
      </div>

      {/* NEBOSH Accelerator Note */}
      {input.hasNeboshIgc && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-3 rounded-lg bg-secondary/10 border border-secondary/30 flex items-start gap-2"
        >
          <Sparkles className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0" />
          <p className="text-xs text-secondary">
            {getNeboshBenefit()}
          </p>
        </motion.div>
      )}

      {/* Eligibility Result */}
      <motion.div
        key={eligibilityResult.eligible ? 'eligible' : 'not-eligible'}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className={cn(
          "p-4 rounded-lg border flex items-center gap-3",
          eligibilityResult.eligible 
            ? "bg-tertiary/10 border-tertiary/30" 
            : eligibilityResult.yearsNeeded 
              ? "bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800"
              : "bg-muted/50 border-muted-foreground/20"
        )}
      >
        {eligibilityResult.eligible ? (
          <>
            <CheckCircle2 className="w-5 h-5 text-tertiary flex-shrink-0" />
            <div>
              <p className="font-medium text-tertiary">
                {isRTL ? 'مؤهل' : 'Eligible'}
              </p>
              <p className="text-sm text-muted-foreground">
                {isRTL ? 'أنت مؤهل للتقديم على هذا المسار' : 'You are eligible to apply for this track'}
              </p>
            </div>
          </>
        ) : eligibilityResult.yearsNeeded ? (
          <>
            <Clock className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0" />
            <div>
              <p className="font-medium text-amber-700 dark:text-amber-300">
                {isRTL ? 'قد تكون مؤهلاً خلال' : 'May Be Eligible In'}
              </p>
              <p className="text-sm text-amber-600 dark:text-amber-400">
                {eligibilityResult.yearsNeeded} {isRTL ? 'سنة/سنوات' : 'year(s)'}
              </p>
            </div>
          </>
        ) : (
          <>
            <div className="w-5 h-5 rounded-full bg-muted-foreground/20 flex items-center justify-center flex-shrink-0">
              <span className="text-xs text-muted-foreground">?</span>
            </div>
            <p className="text-sm text-muted-foreground">
              {eligibilityResult.reason}
            </p>
          </>
        )}
      </motion.div>
    </div>
  );
}
