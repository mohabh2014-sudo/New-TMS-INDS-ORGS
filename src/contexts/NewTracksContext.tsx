import { createContext, useContext, ReactNode } from 'react';
import newTracksData from '@/data/new-accreditation-tracks.json';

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

export interface NewTrack {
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

interface NewTracksContextType {
  tracks: NewTrack[];
  getTrackById: (id: string) => NewTrack | undefined;
  getTracksByLevel: (level: string) => NewTrack[];
  getAllLevels: () => string[];
  isTrackLocked: (trackId: string, obtainedTrackIds: string[]) => boolean;
}

const NewTracksContext = createContext<NewTracksContextType | undefined>(undefined);

export function NewTracksProvider({ children }: { children: ReactNode }) {
  const tracks = newTracksData as NewTrack[];

  const getTrackById = (id: string) => {
    return tracks.find(track => track.id === id);
  };

  const getTracksByLevel = (level: string) => {
    return tracks.filter(track => track.level === level);
  };

  const getAllLevels = () => {
    const levels = new Set(tracks.map(track => track.level));
    return Array.from(levels).sort();
  };

  const isTrackLocked = (trackId: string, obtainedTrackIds: string[]): boolean => {
    const track = getTrackById(trackId);
    if (!track) return true;
    
    if (track.required_tracks.length === 0) return false;
    
    return !track.required_tracks.every(reqId => obtainedTrackIds.includes(reqId));
  };

  return (
    <NewTracksContext.Provider value={{
      tracks,
      getTrackById,
      getTracksByLevel,
      getAllLevels,
      isTrackLocked,
    }}>
      {children}
    </NewTracksContext.Provider>
  );
}

export function useNewTracks() {
  const context = useContext(NewTracksContext);
  if (context === undefined) {
    throw new Error('useNewTracks must be used within a NewTracksProvider');
  }
  return context;
}
