import { createContext, useContext, ReactNode } from 'react';
import accreditationTracksData from '@/data/accreditation-tracks.json';
import { getTierForTrack, getTierRank } from '@/lib/tierConfig';

export interface ClassificationCode {
  code: string;
  title: string;
  titleAr: string;
}

export interface QualificationPath {
  qualification: string;
  qualificationAr: string;
  experienceYears: number | null;
  examRequired: boolean;
  cadresRequired: boolean;
  directAccreditation?: boolean;
}

export interface TrackRequirement {
  id: string;
  name: string;
  nameAr: string;
  description?: string;
  descriptionAr?: string;
}

export interface Track {
  id: string;
  title: string;
  titleAr: string;
  classificationCodes: ClassificationCode[];
  privileges: string[];
  privilegesAr: string[];
  qualificationPaths: QualificationPath[];
  accreditationNote?: string;
  accreditationNoteAr?: string;
  note?: string;
  noteAr?: string;
  feeAmount: number;
  validityYears: number;
  relatedAuthorities: string;
  relatedAuthoritiesAr: string;
  category: 'health' | 'engineering' | 'inspection' | 'training' | 'general';
  isActive: boolean;
  kawaderProfessionalRequired?: boolean;
  cardTier?: string | null;
  tierRank?: number;
  // Legacy fields for compatibility
  description?: string;
  descriptionAr?: string;
  validity?: string;
  validityAr?: string;
  reviewFee?: number;
  certificateFee?: number;
  timeline?: string;
  timelineAr?: string;
  requirements?: TrackRequirement[];
}

export type EligibilityStatus = 'obtained' | 'eligible' | 'locked';

// Map job roles to recommended track IDs
const jobRoleTrackMap: Record<string, string[]> = {
  'safety-officer': ['osh-technician', 'osh-supervisor'],
  'hse-supervisor': ['osh-supervisor', 'osh-engineer'],
  'safety-engineer': ['osh-engineer', 'osh-consultant'],
  'training-specialist': ['osh-trainer'],
  'environmental-officer': ['osh-expert'],
  'medical-professional': ['occupational-physician', 'occupational-nurse'],
  'inspector': ['osh-inspector', 'osh-ms-auditor'],
};

// Transform JSON data to Track format
const transformAccreditationTracks = (): Track[] => {
  return accreditationTracksData.map((item: any) => ({
    id: item.id,
    title: item.title_en,
    titleAr: item.title_ar,
    classificationCodes: (item.classification_codes || []).map((code: any) => ({
      code: code.code,
      title: code.title_en,
      titleAr: code.title_ar,
    })),
    privileges: item.privileges_en || [],
    privilegesAr: item.privileges_ar || [],
    qualificationPaths: (item.qualification_paths || []).map((path: any) => ({
      qualification: path.qualification_en,
      qualificationAr: path.qualification_ar,
      experienceYears: path.experience_years,
      examRequired: path.exam_required || false,
      cadresRequired: path.cadres_required || false,
      directAccreditation: path.direct_accreditation || false,
    })),
    accreditationNote: item.accreditation_note_en || undefined,
    accreditationNoteAr: item.accreditation_note_ar || undefined,
    note: item.note_en || undefined,
    noteAr: item.note_ar || undefined,
    feeAmount: item.fee_amount,
    validityYears: item.validity_years,
    relatedAuthorities: item.related_authorities_en,
    relatedAuthoritiesAr: item.related_authorities_ar,
    relatedAuthoritiesEn: item.related_authorities_en,
    category: item.category as Track['category'],
    isActive: item.is_active,
    kawaderProfessionalRequired: item.kawader_professional_required || false,
    cardTier: getTierForTrack(item.id),
    tierRank: getTierRank(item.id),
    // Legacy fields for compatibility with existing components
    description: (item.privileges_en || []).slice(0, 2).join('. ') + '...',
    descriptionAr: (item.privileges_ar || []).slice(0, 2).join('. ') + '...',
    validity: `${item.validity_years} years`,
    validityAr: `${item.validity_years} سنوات`,
    reviewFee: item.fee_amount,
    certificateFee: 0,
    timeline: '5-7 working days',
    timelineAr: '5-7 أيام عمل',
    requirements: [
      { id: 'national-id', name: 'National ID', nameAr: 'الهوية الوطنية' },
      { id: 'cv', name: 'CV / Resume', nameAr: 'السيرة الذاتية' },
      { id: 'qualification', name: 'Qualification Certificate', nameAr: 'شهادة المؤهل' },
      { id: 'experience', name: 'Experience Certificate', nameAr: 'شهادة الخبرة' },
    ],
  }));
};

const mockTracks: Track[] = transformAccreditationTracks();

interface TracksContextType {
  tracks: Track[];
  getTrackById: (id: string) => Track | undefined;
  getEligibilityStatus: (trackId: string, obtainedTracks: string[]) => EligibilityStatus;
  getRecommendedTracks: (obtainedTracks: string[], jobRoleId?: string) => Track[];
  getTracksByEligibility: (obtainedTracks: string[]) => {
    obtained: Track[];
    eligible: Track[];
    locked: Track[];
  };
  getUniqueAuthorities: () => string[];
}

const TracksContext = createContext<TracksContextType | undefined>(undefined);

export function TracksProvider({ children }: { children: ReactNode }) {
  const getTrackById = (id: string) => mockTracks.find(track => track.id === id);

  const getEligibilityStatus = (trackId: string, obtainedTracks: string[]): EligibilityStatus => {
    if (obtainedTracks.includes(trackId)) {
      return 'obtained';
    }
    
    const track = getTrackById(trackId);
    if (!track) return 'locked';
    
    // All tracks are eligible by default (no prerequisites in new structure)
    return 'eligible';
  };

  const getRecommendedTracks = (obtainedTracks: string[], jobRoleId?: string): Track[] => {
    const eligibleTracks = mockTracks.filter(track => {
      const status = getEligibilityStatus(track.id, obtainedTracks);
      return status === 'eligible';
    });

    // If job role is provided, prioritize tracks matching the job role
    if (jobRoleId) {
      const recommendedTrackIds = jobRoleTrackMap[jobRoleId] || [];
      const jobRoleRecommended = eligibleTracks.filter(track => 
        recommendedTrackIds.includes(track.id)
      );
      
      if (jobRoleRecommended.length > 0) {
        return jobRoleRecommended;
      }
    }

    // Fallback: return first few eligible tracks
    return eligibleTracks.slice(0, 3);
  };

  const getTracksByEligibility = (obtainedTracks: string[]) => {
    const obtained: Track[] = [];
    const eligible: Track[] = [];
    const locked: Track[] = [];

    mockTracks.forEach(track => {
      const status = getEligibilityStatus(track.id, obtainedTracks);
      if (status === 'obtained') obtained.push(track);
      else if (status === 'eligible') eligible.push(track);
      else locked.push(track);
    });

    return { obtained, eligible, locked };
  };

  const getUniqueAuthorities = (): string[] => {
    const authorities = new Set<string>();
    mockTracks.forEach(track => {
      if (track.relatedAuthorities) {
        authorities.add(track.relatedAuthorities);
      }
    });
    return Array.from(authorities);
  };

  return (
    <TracksContext.Provider value={{
      tracks: mockTracks,
      getTrackById,
      getEligibilityStatus,
      getRecommendedTracks,
      getTracksByEligibility,
      getUniqueAuthorities,
    }}>
      {children}
    </TracksContext.Provider>
  );
}

export function useTracks() {
  const context = useContext(TracksContext);
  if (context === undefined) {
    throw new Error('useTracks must be used within a TracksProvider');
  }
  return context;
}
