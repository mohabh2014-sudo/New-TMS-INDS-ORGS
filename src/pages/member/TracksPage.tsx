import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LayoutGrid, Table2, User, Building2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { MemberLayout } from '@/components/member/MemberLayout';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTracks, type EligibilityStatus, type Track } from '@/contexts/TracksContext';
import { useOrganizationTracks, type OrganizationTrack } from '@/contexts/OrganizationTracksContext';
import { useUser } from '@/contexts/UserContext';
import { TracksSearchFilter, type TrackFilters } from '@/components/tracks/TracksSearchFilter';
import { TracksTableView } from '@/components/tracks/TracksTableView';
import { TrackCardView } from '@/components/tracks/TrackCardView';
import { TrackDetailsPanel } from '@/components/tracks/TrackDetailsPanel';
import { OrganizationTrackCard } from '@/components/organization/OrganizationTrackCard';
import { OrganizationTrackDetailsPanel } from '@/components/organization/OrganizationTrackDetailsPanel';
import { AnimatedBackground } from '@/components/welcome/AnimatedBackground';
import { cn } from '@/lib/utils';

type ViewMode = 'grid' | 'table';
type TrackType = 'individual' | 'organization';

export default function TracksPage() {
  const { language } = useLanguage();
  const { tracks, getTracksByEligibility, getRecommendedTracks, getEligibilityStatus, getUniqueAuthorities } = useTracks();
  const { tracks: orgTracks, getUniqueCategories } = useOrganizationTracks();
  const { user } = useUser();
  const navigate = useNavigate();
  const isRTL = language === 'ar';
  
  // Track type tab state
  const [trackType, setTrackType] = useState<TrackType>('individual');
  
  // Slide-in panel state for individuals
  const [selectedTrack, setSelectedTrack] = useState<Track | null>(null);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  
  // Slide-in panel state for organizations
  const [selectedOrgTrack, setSelectedOrgTrack] = useState<OrganizationTrack | null>(null);
  const [isOrgPanelOpen, setIsOrgPanelOpen] = useState(false);

  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [filters, setFilters] = useState<TrackFilters>({
    search: '',
    category: 'all',
    feeRange: 'all',
    validity: 'all',
    authority: 'all',
    status: 'all',
  });

  const obtainedTrackIds: string[] = [];
  const recommended = getRecommendedTracks(obtainedTrackIds);
  const recommendedIds = recommended.map(t => t.id);
  const authorities = getUniqueAuthorities();
  const orgCategories = getUniqueCategories();

  const getStatus = (trackId: string): EligibilityStatus => {
    return getEligibilityStatus(trackId, obtainedTrackIds);
  };

  const filteredTracks = useMemo(() => {
    return tracks.filter(track => {
      // Search filter
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        const matchesSearch = 
          track.title.toLowerCase().includes(searchLower) ||
          track.titleAr.includes(filters.search) ||
          (track.classificationCodes[0]?.code?.toLowerCase().includes(searchLower));
        if (!matchesSearch) return false;
      }

      // Category filter
      if (filters.category !== 'all' && track.category !== filters.category) {
        return false;
      }

      // Fee range filter
      if (filters.feeRange !== 'all') {
        const fee = track.feeAmount;
        if (filters.feeRange === 'under-400' && fee >= 400) return false;
        if (filters.feeRange === '400-500' && (fee < 400 || fee > 500)) return false;
        if (filters.feeRange === 'over-500' && fee <= 500) return false;
      }

      // Validity filter
      if (filters.validity !== 'all') {
        const validityYears = String(track.validityYears);
        if (validityYears !== filters.validity) return false;
      }

      // Authority filter
      if (filters.authority !== 'all' && track.relatedAuthorities !== filters.authority) {
        return false;
      }

      // Status filter
      if (filters.status !== 'all') {
        const status = getStatus(track.id);
        if (filters.status !== status) return false;
      }

      return true;
    });
  }, [tracks, filters, getStatus]);

  // Filter organization tracks
  const filteredOrgTracks = useMemo(() => {
    return orgTracks.filter(track => {
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        const matchesSearch = 
          track.typeEn.toLowerCase().includes(searchLower) ||
          track.typeAr.includes(filters.search) ||
          track.category.toLowerCase().includes(searchLower);
        if (!matchesSearch) return false;
      }
      if (filters.category !== 'all' && track.category !== filters.category) {
        return false;
      }
      return true;
    });
  }, [orgTracks, filters]);

  const handleApply = (trackId: string) => {
    navigate(`/apply/${trackId}`);
  };

  const handleViewDetails = (trackId: string) => {
    const track = tracks.find(t => t.id === trackId);
    if (track) {
      setSelectedTrack(track);
      setIsPanelOpen(true);
    }
  };
  
  const handlePanelApply = (trackId: string) => {
    setIsPanelOpen(false);
    navigate(`/apply/${trackId}`);
  };

  const handleOrgViewDetails = (trackId: string) => {
    const track = orgTracks.find(t => t.id === trackId);
    if (track) {
      setSelectedOrgTrack(track);
      setIsOrgPanelOpen(true);
    }
  };

const handleOrgApply = (trackId: string) => {
    navigate(`/organization-apply/${trackId}`);
  };

  const currentTracksCount = trackType === 'individual' ? filteredTracks.length : filteredOrgTracks.length;

  return (
    <MemberLayout>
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
                  {isRTL ? 'مسارات الاعتماد' : 'Accreditation Tracks'}
                </h1>
                <p className="text-muted-foreground mt-1">
                  {isRTL 
                    ? `${currentTracksCount} مسار متاح للتصفح والتقديم`
                    : `${currentTracksCount} tracks available to browse and apply`
                  }
                </p>
              </div>

              {/* Track Type Toggle + View Toggle */}
              <div className="flex items-center gap-4">
                {/* Track Type Tabs */}
                <Tabs value={trackType} onValueChange={(v) => setTrackType(v as TrackType)}>
                  <TabsList className="bg-background/50 backdrop-blur">
                    <TabsTrigger value="individual" className="gap-2">
                      <User className="w-4 h-4" />
                      {isRTL ? 'الأفراد' : 'Individuals'}
                    </TabsTrigger>
                    <TabsTrigger value="organization" className="gap-2">
                      <Building2 className="w-4 h-4" />
                      {isRTL ? 'المنشآت' : 'Organizations'}
                    </TabsTrigger>
                  </TabsList>
                </Tabs>

                {/* View Toggle */}
                <div className="flex items-center gap-2">
                  <Button
                    variant={viewMode === 'grid' ? 'default' : 'outline'}
                    size="icon"
                    onClick={() => setViewMode('grid')}
                    className="h-9 w-9"
                  >
                    <LayoutGrid className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === 'table' ? 'default' : 'outline'}
                  size="icon"
                  onClick={() => setViewMode('table')}
                    className="h-9 w-9"
                  >
                    <Table2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </motion.div>

            {/* Search & Filters */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <TracksSearchFilter
                filters={filters}
                onFiltersChange={setFilters}
                authorities={authorities}
              />
            </motion.div>

            {/* Tracks Display */}
            <motion.div
              key={trackType}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {trackType === 'individual' ? (
                // Individual Tracks
                viewMode === 'table' ? (
                  <TracksTableView
                    tracks={filteredTracks}
                    getStatus={getStatus}
                    onApply={handleApply}
                    onViewDetails={handleViewDetails}
                  />
                ) : (
                  <TrackCardView
                    tracks={filteredTracks}
                    recommendedIds={recommendedIds}
                    getStatus={getStatus}
                    onApply={handleApply}
                    onViewDetails={handleViewDetails}
                  />
                )
              ) : (
                // Organization Tracks - Same layout as individual tracks
                filteredOrgTracks.length === 0 ? (
                  <div className="py-12 text-center text-muted-foreground">
                    {isRTL ? 'لم يتم العثور على مسارات' : 'No tracks found'}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredOrgTracks.map((track, index) => (
                      <motion.div
                        key={track.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <OrganizationTrackCard
                          track={track}
                          onViewDetails={handleOrgViewDetails}
                          onApply={handleOrgApply}
                          index={0}
                        />
                      </motion.div>
                    ))}
                  </div>
                )
              )}
            </motion.div>
            
            {/* Track Details Slide-in Panel - Individual */}
            <TrackDetailsPanel
              track={selectedTrack}
              open={isPanelOpen}
              onOpenChange={setIsPanelOpen}
              onApply={handlePanelApply}
            />
            
            {/* Track Details Slide-in Panel - Organization */}
            <OrganizationTrackDetailsPanel
              track={selectedOrgTrack}
              open={isOrgPanelOpen}
              onOpenChange={setIsOrgPanelOpen}
              onApply={(id) => {
                setIsOrgPanelOpen(false);
                handleOrgApply(id);
              }}
            />
          </div>
        </div>
      </div>
    </MemberLayout>
  );
}
