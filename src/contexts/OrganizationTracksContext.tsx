import { createContext, useContext, ReactNode } from 'react';
import organizationTracksData from '@/data/organization-tracks.json';

export interface ActivityCode {
  code: string;
  title_en: string;
  title_ar: string;
}

export interface RequiredDocument {
  id: string;
  type_en: string;
  type_ar: string;
  description_en: string;
  description_ar: string;
  is_required: boolean;
  allowed_formats: string[];
  max_size_mb: number;
}

export interface TrackDependency {
  requiredTrackId: string;
  messageEn: string;
  messageAr: string;
}

export interface OrganizationTrack {
  id: string;
  typeEn: string;
  typeAr: string;
  icon: string;
  category: string;
  concernedEstablishmentEn: string;
  concernedEstablishmentAr: string;
  activityCodes: ActivityCode[];
  requirementsEn: string[];
  requirementsAr: string[];
  privilegesEn: string[];
  privilegesAr: string[];
  relatedJobTitlesEn: string[];
  relatedJobTitlesAr: string[];
  relatedAuthoritiesEn: string;
  relatedAuthoritiesAr: string;
  fees: string;
  feeAmount: number;
  validityYears: number;
  notesEn: string;
  notesAr: string;
  isActive: boolean;
  requiredDocuments: RequiredDocument[];
  dependency?: TrackDependency | null;
}

interface OrganizationTracksContextType {
  tracks: OrganizationTrack[];
  getTrackById: (id: string) => OrganizationTrack | undefined;
  getTracksByCategory: (category: string) => OrganizationTrack[];
  getUniqueCategories: () => string[];
  getTrackDependency: (trackId: string) => TrackDependency | null;
  getDependentTracks: (trackId: string) => OrganizationTrack[];
}

const OrganizationTracksContext = createContext<OrganizationTracksContextType | undefined>(undefined);

// Transform raw JSON data to typed OrganizationTrack
const transformTracks = (): OrganizationTrack[] => {
  return organizationTracksData.map((item: any) => ({
    id: item.id,
    typeEn: item.type_en,
    typeAr: item.type_ar,
    icon: item.icon,
    category: item.category,
    concernedEstablishmentEn: item.concerned_establishment_en,
    concernedEstablishmentAr: item.concerned_establishment_ar,
    activityCodes: item.activity_codes,
    requirementsEn: item.requirements_en,
    requirementsAr: item.requirements_ar,
    privilegesEn: item.privileges_en,
    privilegesAr: item.privileges_ar,
    relatedJobTitlesEn: item.related_job_titles_en,
    relatedJobTitlesAr: item.related_job_titles_ar,
    relatedAuthoritiesEn: item.related_authorities_en,
    relatedAuthoritiesAr: item.related_authorities_ar,
    fees: item.fees,
    feeAmount: item.fee_amount,
    validityYears: item.validity_years,
    notesEn: item.notes_en,
    notesAr: item.notes_ar,
    isActive: item.is_active,
    requiredDocuments: item.required_documents || [],
    dependency: item.dependency ? {
      requiredTrackId: item.dependency.required_track_id,
      messageEn: item.dependency.message_en,
      messageAr: item.dependency.message_ar,
    } : null,
  }));
};

export function OrganizationTracksProvider({ children }: { children: ReactNode }) {
  const tracks = transformTracks();

  const getTrackById = (id: string): OrganizationTrack | undefined => {
    return tracks.find(track => track.id === id);
  };

  const getTracksByCategory = (category: string): OrganizationTrack[] => {
    return tracks.filter(track => track.category === category);
  };

  const getUniqueCategories = (): string[] => {
    return [...new Set(tracks.map(track => track.category))];
  };

  const getTrackDependency = (trackId: string): TrackDependency | null => {
    const track = getTrackById(trackId);
    return track?.dependency || null;
  };

  const getDependentTracks = (trackId: string): OrganizationTrack[] => {
    return tracks.filter(track => track.dependency?.requiredTrackId === trackId);
  };

  return (
    <OrganizationTracksContext.Provider value={{ 
      tracks, 
      getTrackById, 
      getTracksByCategory, 
      getUniqueCategories,
      getTrackDependency,
      getDependentTracks,
    }}>
      {children}
    </OrganizationTracksContext.Provider>
  );
}

export function useOrganizationTracks() {
  const context = useContext(OrganizationTracksContext);
  if (context === undefined) {
    throw new Error('useOrganizationTracks must be used within an OrganizationTracksProvider');
  }
  return context;
}
