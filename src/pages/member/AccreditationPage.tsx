import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Building2, ArrowLeft, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { OrgLayout } from '@/components/org/OrgLayout';
import { AnimatedBackground } from '@/components/welcome/AnimatedBackground';
import { OrganizationTrackCard } from '@/components/organization/OrganizationTrackCard';
import { OrganizationTrackFilter } from '@/components/organization/OrganizationTrackFilter';
import { OrganizationTrackDetailsPanel } from '@/components/organization/OrganizationTrackDetailsPanel';
import { useOrganizationTracks, OrganizationTrack } from '@/contexts/OrganizationTracksContext';

export default function AccreditationPage() {
  const { language, isRTL } = useLanguage();
  const navigate = useNavigate();
  const { tracks } = useOrganizationTracks();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedTrack, setSelectedTrack] = useState<OrganizationTrack | null>(null);

  const filteredTracks = useMemo(() => {
    return tracks.filter((track) => {
      // Filter by type (track id)
      if (selectedType !== 'all' && track.id !== selectedType) {
        return false;
      }

      // Filter by category
      if (selectedCategory !== 'all' && track.category !== selectedCategory) {
        return false;
      }

      // Filter by search query
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const searchFields = [
          track.typeEn,
          track.typeAr,
          track.concernedEstablishmentEn,
          track.concernedEstablishmentAr,
          ...track.requirementsEn,
          ...track.requirementsAr,
          ...track.relatedJobTitlesEn,
          ...track.relatedJobTitlesAr
        ];
        return searchFields.some((field) => field.toLowerCase().includes(query));
      }

      return true;
    });
  }, [tracks, searchQuery, selectedType, selectedCategory]);

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedType('all');
    setSelectedCategory('all');
  };

  return (
    <OrgLayout>
      <div className="relative min-h-[calc(100vh-200px)]">
        <AnimatedBackground />
        <div className="relative z-10 container mx-auto px-4 py-8 max-w-6xl">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => navigate('/landing')}
          className="mb-6"
        >
          {isRTL ? (
            <>
              <ArrowRight className="w-4 h-4 mr-2" />
              {language === 'ar' ? 'العودة للرئيسية' : 'Back to Home'}
            </>
          ) : (
            <>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </>
          )}
        </Button>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="flex justify-center mb-4">
            <div className="p-4 rounded-2xl bg-secondary/10 border border-secondary/20">
              <Building2 className="w-12 h-12 text-secondary" />
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            {language === 'ar' ? 'اعتماد المنشآت' : 'Organization Accreditation'}
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            {language === 'ar'
              ? 'استكشف مسارات الاعتماد المتاحة للمنشآت والمؤسسات في مجال السلامة والصحة المهنية'
              : 'Explore accreditation pathways available for facilities and enterprises in occupational safety and health'}
          </p>
        </motion.div>

        {/* Search and Filter */}
        <OrganizationTrackFilter
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedType={selectedType}
          onTypeChange={setSelectedType}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          onClearFilters={handleClearFilters}
        />

        {/* Results Count */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-4 text-sm text-muted-foreground"
        >
          {language === 'ar' 
            ? `${filteredTracks.length} مسار اعتماد متاح`
            : `${filteredTracks.length} accreditation track${filteredTracks.length !== 1 ? 's' : ''} available`}
        </motion.div>

        {/* Organization Tracks */}
        <div className="space-y-4">
          {filteredTracks.map((track, index) => (
            <OrganizationTrackCard
              key={track.id}
              track={track}
              index={index}
              onViewDetails={() => setSelectedTrack(track)}
            />
          ))}
        </div>

        {/* Sliding Details Panel */}
        <OrganizationTrackDetailsPanel
          track={selectedTrack}
          open={!!selectedTrack}
          onOpenChange={(open) => !open && setSelectedTrack(null)}
          onApply={(trackId) => navigate(`/organization-apply/${trackId}`)}
        />

        {/* No Results */}
        {filteredTracks.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-12 text-center"
          >
            <Building2 className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">
              {language === 'ar' ? 'لا توجد نتائج' : 'No Results Found'}
            </h3>
            <p className="text-muted-foreground mb-4">
              {language === 'ar'
                ? 'لم يتم العثور على مسارات اعتماد تطابق معايير البحث'
                : 'No accreditation tracks match your search criteria'}
            </p>
            <Button variant="outline" onClick={handleClearFilters}>
              {language === 'ar' ? 'مسح الفلاتر' : 'Clear Filters'}
            </Button>
          </motion.div>
        )}

        {/* Info Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="text-muted-foreground">
            {language === 'ar'
              ? 'للاستفسارات حول اعتماد المنشآت، يرجى التواصل مع المجلس الوطني للسلامة والصحة المهنية'
              : 'For inquiries about organization accreditation, please contact the National Council for Occupational Safety and Health'}
          </p>
        </motion.div>
        </div>
      </div>
    </OrgLayout>
  );
}
