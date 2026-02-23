import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { IndLayout } from '@/components/ind/IndLayout';
import { useLanguage } from '@/contexts/LanguageContext';
import { useNewTracks } from '@/contexts/NewTracksContext';
import { useUser } from '@/contexts/UserContext';
import { type TrackFilters } from '@/components/tracks/TracksSearchFilter';
import { LevelBasedTrackView } from '@/components/tracks/LevelBasedTrackView';
import { NewTrackDetailsPanel } from '@/components/tracks/NewTrackDetailsPanel';
import { AnimatedBackground } from '@/components/welcome/AnimatedBackground';

export default function IndTracksPage() {
  const { language } = useLanguage();
  const { tracks: newTracks } = useNewTracks();
  const { user } = useUser();
  const navigate = useNavigate();
  const isRTL = language === 'ar';
  
  // New tracks panel state
  const [selectedNewTrack, setSelectedNewTrack] = useState<any>(null);
  const [isNewPanelOpen, setIsNewPanelOpen] = useState(false);

  const [filters, setFilters] = useState<TrackFilters>({
    search: '',
    category: 'all',
    feeRange: 'all',
    validity: 'all',
    authority: 'all',
    status: 'all',
  });

  const jobRoleId = user?.jobRole?.id;
  const obtainedTrackIds: string[] = [];

  const handleApply = (trackId: string) => {
    // High-Risk Professions track redirects to external NCOSH portal
    if (trackId === 'high-risk-professions') {
      window.open('http://209.38.218.224:3032/', '_blank');
      return;
    }
    navigate(`/ind/apply/${trackId}`);
  };

  const handleViewDetails = (trackId: string) => {
    const track = newTracks.find(t => t.id === trackId);
    if (track) {
      setSelectedNewTrack(track);
      setIsNewPanelOpen(true);
    }
  };
  
  const handlePanelApply = (trackId: string) => {
    setIsNewPanelOpen(false);
    // High-Risk Professions track redirects to external NCOSH portal
    if (trackId === 'high-risk-professions') {
      window.open('http://209.38.218.224:3032/', '_blank');
      return;
    }
    navigate(`/ind/apply/${trackId}`);
  };

  return (
    <IndLayout>
      <div className="relative -mt-6 -mx-4 md:-mx-6">
        {/* Full-page Animated Background */}
        <div className="fixed inset-0 z-0">
          <AnimatedBackground />
        </div>

        {/* Content Container */}
        <div className="relative z-10 min-h-screen px-4 md:px-6 py-6">
          <div className="max-w-6xl mx-auto space-y-6">
            {/* Page Header */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
            >
              <div>
                <h1 className="text-2xl md:text-3xl font-bold">
                  {isRTL ? 'مسارات الاعتماد الفردية' : 'Individual Accreditation Tracks'}
                </h1>
                <p className="text-muted-foreground mt-1">
                  {isRTL 
                    ? `${newTracks.length} مسار متاح للتصفح والتقديم`
                    : `${newTracks.length} tracks available to browse and apply`
                  }
                </p>
              </div>
            </motion.div>

            {/* Search & Filters - Hidden for now, can be added later if needed */}
            {/* <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <TracksSearchFilter
                filters={filters}
                onFiltersChange={setFilters}
                authorities={[]}
              />
            </motion.div> */}

            {/* Tracks Display */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <LevelBasedTrackView
                tracks={newTracks}
                onApply={handleApply}
                onViewDetails={handleViewDetails}
                obtainedTrackIds={obtainedTrackIds}
              />
            </motion.div>
            
            {/* New Track Details Panel */}
            <NewTrackDetailsPanel
              track={selectedNewTrack}
              open={isNewPanelOpen}
              onOpenChange={setIsNewPanelOpen}
              onApply={handlePanelApply}
            />
          </div>
        </div>
      </div>
    </IndLayout>
  );
}
