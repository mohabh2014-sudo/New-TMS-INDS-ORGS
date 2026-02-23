import { createContext, useContext, useMemo, ReactNode } from 'react';
import { useTracks, Track } from '@/contexts/TracksContext';
import { useCertificate } from '@/contexts/CertificateContext';
import { useApplication } from '@/contexts/ApplicationContext';
import { useUser, EducationLevel, SpecializationGroup } from '@/contexts/UserContext';
import { differenceInDays } from 'date-fns';

// KAWADER TRACK IDS - used for independent eligibility evaluation
const KAWADER_PRACTITIONER_ID = 'kawader-practitioner';
const KAWADER_PROFESSIONAL_ID = 'kawader-professional';

export interface PotentialTrack extends Track {
  missingRequirements: MissingRequirement[];
  estimatedTimeToEligibility: string;
}

export interface MissingRequirement {
  id: string;
  name: string;
  nameAr: string;
  type: 'experience' | 'qualification' | 'exam' | 'cadres' | 'document';
}

export interface RecommendedStep {
  id: string;
  type: 'renewal' | 'lateral' | 'specialization' | 'explore' | 'kawader';
  trackId: string;
  track?: Track;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  isEligible: boolean;
  daysUntilExpiry?: number;
  urgency?: 'critical' | 'urgent' | 'standard';
}

interface KawaderEligibilityResult {
  eligible: boolean;
  yearsNeeded?: number;
}

interface EligibilityEngineContextType {
  eligibleTracks: Track[];
  potentialTracks: PotentialTrack[];
  recommendedSteps: RecommendedStep[];
  isLoading: boolean;
  refreshEligibility: () => void;
  getLateralTracks: (trackId: string) => Track[];
  // Kawader-specific functions (independent evaluation)
  // Can be called with no args (uses context user) or with a user object
  calculateKawaderPractitionerEligibility: (userOverride?: { educationLevel?: EducationLevel; specializationGroup?: SpecializationGroup; yearsOfExperience?: number; hasNeboshIgc?: boolean }) => KawaderEligibilityResult;
  calculateKawaderProfessionalEligibility: (userOverride?: { educationLevel?: EducationLevel; specializationGroup?: SpecializationGroup; yearsOfExperience?: number; hasNeboshIgc?: boolean }) => KawaderEligibilityResult;
  isEligibleForKawaderPractitioner: boolean;
  isEligibleForKawaderProfessional: boolean;
  userHoldsKawaderPractitioner: boolean;
  userHoldsKawaderProfessional: boolean;
}

// Lateral recommendations between categories
const lateralRecommendations: Record<string, string[]> = {
  'engineering': ['inspection', 'training'],
  'health': ['engineering', 'training'],
  'inspection': ['engineering'],
  'training': ['engineering', 'inspection'],
};

const EligibilityEngineContext = createContext<EligibilityEngineContextType | undefined>(undefined);

export function EligibilityEngineProvider({ children }: { children: ReactNode }) {
  const { tracks, getTrackById } = useTracks();
  const { certificates } = useCertificate();
  const { applications } = useApplication();
  const { user } = useUser();

  // Get IDs of tracks user already has certificates for
  const obtainedTrackIds = useMemo(() => {
    return certificates
      .filter(cert => cert.status === 'active')
      .map(cert => cert.trackId);
  }, [certificates]);

  // Get IDs of tracks user has pending applications for
  const pendingApplicationTrackIds = useMemo(() => {
    return applications
      .filter(app => !['rejected', 'withdrawn', 'approved'].includes(app.status))
      .map(app => app.trackId);
  }, [applications]);

  // Check if user holds specific Kawader certificates
  const userHoldsKawaderPractitioner = useMemo(() => {
    return obtainedTrackIds.includes(KAWADER_PRACTITIONER_ID);
  }, [obtainedTrackIds]);

  const userHoldsKawaderProfessional = useMemo(() => {
    return obtainedTrackIds.includes(KAWADER_PROFESSIONAL_ID);
  }, [obtainedTrackIds]);

  // ============================================================
  // KAWADER ELIGIBILITY FUNCTIONS - INDEPENDENT EVALUATION
  // CRITICAL: These functions NEVER use Practitioner status as input
  // for Professional eligibility. They are completely independent.
  // ============================================================

  /**
   * Calculate Kawader Practitioner Eligibility
   * Updated Rules (Official Paths):
   * - High School: 5 years experience required
   * - Diploma + OSH/Occ.Med: 0 years
   * - Diploma + Env/Health: 1 year
   * - Diploma + Tech/Eng: 3 years
   * - Diploma + Non-Tech: 5 years
   * - Bachelor's or higher: Immediate eligibility (0 years)
   */
  const calculateKawaderPractitionerEligibility = (userOverride?: { educationLevel?: EducationLevel; specializationGroup?: SpecializationGroup; yearsOfExperience?: number; hasNeboshIgc?: boolean }): KawaderEligibilityResult => {
    const targetUser = userOverride || user;
    const educationLevel = targetUser?.educationLevel;
    const specializationGroup = targetUser?.specializationGroup;
    const yearsOfExperience = targetUser?.yearsOfExperience ?? 0;

    if (!educationLevel) {
      return { eligible: false };
    }

    // High School: 5 years experience required
    if (educationLevel === 'highSchool') {
      if (yearsOfExperience >= 5) {
        return { eligible: true };
      }
      return { eligible: false, yearsNeeded: 5 - yearsOfExperience };
    }

    // Diploma: Varies by specialization
    if (educationLevel === 'diploma') {
      if (!specializationGroup) {
        return { eligible: false };
      }
      
      let requiredExp: number;
      switch (specializationGroup) {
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
      
      if (yearsOfExperience >= requiredExp) {
        return { eligible: true };
      }
      return { eligible: false, yearsNeeded: requiredExp - yearsOfExperience };
    }

    // Bachelor's, Master's, PhD: Immediate eligibility
    return { eligible: true };
  };

  /**
   * Calculate Kawader Professional Eligibility
   * Updated Rules (Official Paths):
   * - High School: NOT eligible
   * - Diploma: Requires experience based on specialization (NEBOSH reduces)
   * - Bachelor's + OSH: Immediate eligibility
   * - Bachelor's + NEBOSH (any spec): Immediate eligibility
   * - Bachelor's without NEBOSH: Experience required based on specialization
   * 
   * IMPORTANT: This function NEVER checks Practitioner status.
   * Professional eligibility is evaluated independently.
   */
  const calculateKawaderProfessionalEligibility = (userOverride?: { educationLevel?: EducationLevel; specializationGroup?: SpecializationGroup; yearsOfExperience?: number; hasNeboshIgc?: boolean }): KawaderEligibilityResult => {
    const targetUser = userOverride || user;
    const educationLevel = targetUser?.educationLevel;
    const specializationGroup = targetUser?.specializationGroup;
    const yearsOfExperience = targetUser?.yearsOfExperience ?? 0;
    const hasNeboshIgc = targetUser?.hasNeboshIgc ?? false;

    if (!educationLevel) {
      return { eligible: false };
    }

    // High School: NOT eligible for Professional
    if (educationLevel === 'highSchool') {
      return { eligible: false };
    }

    // Requires specialization
    if (!specializationGroup) {
      return { eligible: false };
    }

    // Diploma holders
    if (educationLevel === 'diploma') {
      let baseExp: number;
      let neboshReduction: number;
      
      switch (specializationGroup) {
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
      
      const requiredExp = Math.max(0, baseExp - (hasNeboshIgc ? neboshReduction : 0));
      
      if (yearsOfExperience >= requiredExp) {
        return { eligible: true };
      }
      return { eligible: false, yearsNeeded: requiredExp - yearsOfExperience };
    }

    // Bachelor's or higher
    // OSH/Occupational Medicine: Immediate eligibility
    if (specializationGroup === 'osh_occupational_medicine') {
      return { eligible: true };
    }

    // NEBOSH with any Bachelor's: Immediate eligibility
    if (hasNeboshIgc) {
      return { eligible: true };
    }

    // Other specializations without NEBOSH
    let requiredExp: number;
    switch (specializationGroup) {
      case 'environmental_health':
        requiredExp = 1;
        break;
      case 'technical_engineering':
        requiredExp = 2;
        break;
      case 'non_technical':
        requiredExp = 3;
        break;
      default:
        requiredExp = 3;
    }
    
    if (yearsOfExperience >= requiredExp) {
      return { eligible: true };
    }
    return { eligible: false, yearsNeeded: requiredExp - yearsOfExperience };
  };

  // Pre-computed eligibility statuses
  const isEligibleForKawaderPractitioner = useMemo(() => {
    return calculateKawaderPractitionerEligibility().eligible;
  }, [user?.educationLevel, user?.yearsOfExperience, user?.hasNeboshIgc]);

  const isEligibleForKawaderProfessional = useMemo(() => {
    return calculateKawaderProfessionalEligibility().eligible;
  }, [user?.educationLevel, user?.specializationGroup, user?.yearsOfExperience, user?.hasNeboshIgc]);

  // Evaluate eligibility for a track (non-Kawader tracks)
  const evaluateEligibility = (track: Track): { 
    isEligible: boolean; 
    isPotential: boolean;
    missingRequirements: MissingRequirement[];
  } => {
    // If already obtained or pending, not eligible
    if (obtainedTrackIds.includes(track.id) || pendingApplicationTrackIds.includes(track.id)) {
      return { isEligible: false, isPotential: false, missingRequirements: [] };
    }

    // Special handling for Kawader tracks - use dedicated functions
    if (track.id === KAWADER_PRACTITIONER_ID) {
      const result = calculateKawaderPractitionerEligibility();
      if (result.eligible) {
        return { isEligible: true, isPotential: false, missingRequirements: [] };
      }
      const missingReqs: MissingRequirement[] = [];
      if (result.yearsNeeded) {
        missingReqs.push({
          id: 'experience',
          name: `${result.yearsNeeded} more year(s) of experience`,
          nameAr: `${result.yearsNeeded} سنة/سنوات إضافية من الخبرة`,
          type: 'experience',
        });
      }
      return { isEligible: false, isPotential: missingReqs.length > 0, missingRequirements: missingReqs };
    }

    if (track.id === KAWADER_PROFESSIONAL_ID) {
      const result = calculateKawaderProfessionalEligibility();
      if (result.eligible) {
        return { isEligible: true, isPotential: false, missingRequirements: [] };
      }
      const missingReqs: MissingRequirement[] = [];
      if (result.yearsNeeded) {
        missingReqs.push({
          id: 'experience',
          name: `${result.yearsNeeded} more year(s) of experience`,
          nameAr: `${result.yearsNeeded} سنة/سنوات إضافية من الخبرة`,
          type: 'experience',
        });
      }
      return { isEligible: false, isPotential: missingReqs.length > 0, missingRequirements: missingReqs };
    }

    const missingRequirements: MissingRequirement[] = [];
    
    // Check qualification paths for eligibility
    const hasDirectPath = track.qualificationPaths.some(path => path.directAccreditation);
    const hasExamPath = track.qualificationPaths.some(path => path.examRequired);
    const hasCadresPath = track.qualificationPaths.some(path => path.cadresRequired);
    
    // Simplified eligibility: if there's a direct path or the track is active, consider eligible
    if (hasDirectPath || track.isActive) {
      if (hasCadresPath) {
        missingRequirements.push({
          id: 'cadres',
          name: 'Kawader Certificate',
          nameAr: 'شهادة الكوادر',
          type: 'cadres',
        });
      }
      
      if (hasExamPath && Math.random() > 0.5) {
        missingRequirements.push({
          id: 'exam',
          name: 'Professional Exam',
          nameAr: 'الاختبار المهني',
          type: 'exam',
        });
      }
    }

    // Check minimum experience from qualification paths
    const minExperience = Math.min(
      ...track.qualificationPaths
        .filter(p => p.experienceYears !== null)
        .map(p => p.experienceYears as number)
    );
    
    if (minExperience > 0 && minExperience !== Infinity) {
      const userExperienceYears = user?.yearsOfExperience ?? 0;
      if (userExperienceYears < minExperience) {
        missingRequirements.push({
          id: 'experience',
          name: `${minExperience} years of experience`,
          nameAr: `${minExperience} سنوات خبرة`,
          type: 'experience',
        });
      }
    }

    // Determine status based on missing requirements
    const isEligible = missingRequirements.length === 0 && track.isActive;
    const isPotential = missingRequirements.length > 0 && missingRequirements.length <= 2;

    return { isEligible, isPotential, missingRequirements };
  };

  // Calculate eligible tracks
  const eligibleTracks = useMemo(() => {
    return tracks.filter(track => {
      const { isEligible } = evaluateEligibility(track);
      return isEligible;
    }).slice(0, 6);
  }, [tracks, obtainedTrackIds, pendingApplicationTrackIds, user]);

  // Calculate potential tracks
  const potentialTracks = useMemo((): PotentialTrack[] => {
    return tracks
      .filter(track => {
        const { isPotential } = evaluateEligibility(track);
        return isPotential;
      })
      .slice(0, 4)
      .map(track => {
        const { missingRequirements } = evaluateEligibility(track);
        return {
          ...track,
          missingRequirements,
          estimatedTimeToEligibility: missingRequirements.length <= 1 ? '3-6 months' : '6-12 months',
        };
      });
  }, [tracks, obtainedTrackIds, pendingApplicationTrackIds, user]);

  // Get lateral recommendation tracks
  const getLateralTracks = (trackId: string): Track[] => {
    const track = getTrackById(trackId);
    if (!track) return [];
    
    const recommendedCategories = lateralRecommendations[track.category] || [];
    return tracks.filter(t => 
      recommendedCategories.includes(t.category) && 
      !obtainedTrackIds.includes(t.id) &&
      t.id !== trackId
    ).slice(0, 2);
  };

  // Calculate recommended next steps
  const recommendedSteps = useMemo((): RecommendedStep[] => {
    const steps: RecommendedStep[] = [];

    // 1. Add renewal reminders for expiring certificates
    certificates
      .filter(cert => cert.status === 'active' && cert.expiryDate)
      .forEach(cert => {
        const daysUntilExpiry = differenceInDays(new Date(cert.expiryDate), new Date());
        const track = getTrackById(cert.trackId);
        
        if (daysUntilExpiry <= 90 && track) {
          let urgency: 'critical' | 'urgent' | 'standard' = 'standard';
          if (daysUntilExpiry <= 30) urgency = 'critical';
          else if (daysUntilExpiry <= 60) urgency = 'urgent';

          steps.push({
            id: `renewal-${cert.id}`,
            type: 'renewal',
            trackId: cert.trackId,
            track,
            title: `Renew ${track.title}`,
            titleAr: `تجديد ${track.titleAr}`,
            description: daysUntilExpiry <= 0 
              ? 'Certificate has expired. Renew immediately to maintain your accreditation.'
              : `Certificate expires in ${daysUntilExpiry} days. Start renewal process now.`,
            descriptionAr: daysUntilExpiry <= 0
              ? 'انتهت صلاحية الشهادة. جدد الآن للحفاظ على اعتمادك.'
              : `تنتهي صلاحية الشهادة خلال ${daysUntilExpiry} يوم. ابدأ عملية التجديد الآن.`,
            isEligible: true,
            daysUntilExpiry,
            urgency,
          });
        }
      });

    // 2. Add Kawader Professional recommendation (independent of Practitioner)
    // Show if user is eligible for Professional and hasn't obtained/applied yet
    if (isEligibleForKawaderProfessional && 
        !obtainedTrackIds.includes(KAWADER_PROFESSIONAL_ID) && 
        !pendingApplicationTrackIds.includes(KAWADER_PROFESSIONAL_ID)) {
      const professionalTrack = getTrackById(KAWADER_PROFESSIONAL_ID);
      if (professionalTrack) {
        steps.push({
          id: 'kawader-professional-recommendation',
          type: 'kawader',
          trackId: KAWADER_PROFESSIONAL_ID,
          track: professionalTrack,
          title: 'Apply for Kawader Professional',
          titleAr: 'التقدم على كوادر- مسار محترف',
          description: 'Based on your current qualifications and experience, you are eligible to apply for Kawader Professional.',
          descriptionAr: 'بناءً على مؤهلاتك وخبراتك الحالية، أنت مؤهل للتقدم على كوادر- مسار محترف.',
          isEligible: true,
          urgency: 'standard',
        });
      }
    }

    // 3. Add Kawader Practitioner recommendation (independent track)
    if (isEligibleForKawaderPractitioner && 
        !obtainedTrackIds.includes(KAWADER_PRACTITIONER_ID) && 
        !pendingApplicationTrackIds.includes(KAWADER_PRACTITIONER_ID)) {
      const practitionerTrack = getTrackById(KAWADER_PRACTITIONER_ID);
      if (practitionerTrack) {
        steps.push({
          id: 'kawader-practitioner-recommendation',
          type: 'kawader',
          trackId: KAWADER_PRACTITIONER_ID,
          track: practitionerTrack,
          title: 'Apply for Kawader Practitioner',
          titleAr: 'التقدم على كوادر - مسار ممارس',
          description: 'Based on your current qualifications, you are eligible to apply for Kawader Practitioner.',
          descriptionAr: 'بناءً على مؤهلاتك الحالية، أنت مؤهل للتقدم على كوادر - مسار ممارس.',
          isEligible: true,
          urgency: 'standard',
        });
      }
    }

    // 4. Add lateral path recommendations
    if (obtainedTrackIds.length > 0) {
      const firstObtainedTrack = obtainedTrackIds[0];
      const lateralTracks = getLateralTracks(firstObtainedTrack);
      
      lateralTracks.forEach(track => {
        const { isEligible } = evaluateEligibility(track);
        steps.push({
          id: `lateral-${track.id}`,
          type: 'lateral',
          trackId: track.id,
          track,
          title: `Explore ${track.title}`,
          titleAr: `استكشف ${track.titleAr}`,
          description: 'Broaden your expertise with this complementary specialization.',
          descriptionAr: 'وسّع خبراتك مع هذا التخصص المكمّل.',
          isEligible,
          urgency: 'standard',
        });
      });
    }

    // 5. If no specific recommendations, add general exploration
    if (steps.length === 0) {
      const specializations = tracks.filter(t => 
        t.category === 'engineering' && 
        !obtainedTrackIds.includes(t.id) &&
        !pendingApplicationTrackIds.includes(t.id)
      ).slice(0, 2);

      specializations.forEach(track => {
        const { isEligible } = evaluateEligibility(track);
        steps.push({
          id: `explore-${track.id}`,
          type: 'explore',
          trackId: track.id,
          track,
          title: `Start with ${track.title}`,
          titleAr: `ابدأ مع ${track.titleAr}`,
          description: 'Begin your accreditation journey with this foundational track.',
          descriptionAr: 'ابدأ رحلة الاعتماد الخاصة بك مع هذا المسار التأسيسي.',
          isEligible,
          urgency: 'standard',
        });
      });
    }

    // Sort by urgency (critical first, then urgent, then standard)
    const urgencyOrder = { critical: 0, urgent: 1, standard: 2 };
    return steps.sort((a, b) => 
      (urgencyOrder[a.urgency || 'standard']) - (urgencyOrder[b.urgency || 'standard'])
    ).slice(0, 5);
  }, [certificates, obtainedTrackIds, pendingApplicationTrackIds, tracks, getTrackById, isEligibleForKawaderPractitioner, isEligibleForKawaderProfessional]);

  const refreshEligibility = () => {
    // In a real implementation, this would trigger a re-fetch of user data
  };

  return (
    <EligibilityEngineContext.Provider value={{
      eligibleTracks,
      potentialTracks,
      recommendedSteps,
      isLoading: false,
      refreshEligibility,
      getLateralTracks,
      calculateKawaderPractitionerEligibility,
      calculateKawaderProfessionalEligibility,
      isEligibleForKawaderPractitioner,
      isEligibleForKawaderProfessional,
      userHoldsKawaderPractitioner,
      userHoldsKawaderProfessional,
    }}>
      {children}
    </EligibilityEngineContext.Provider>
  );
}

export function useEligibilityEngine() {
  const context = useContext(EligibilityEngineContext);
  if (context === undefined) {
    throw new Error('useEligibilityEngine must be used within an EligibilityEngineProvider');
  }
  return context;
}
