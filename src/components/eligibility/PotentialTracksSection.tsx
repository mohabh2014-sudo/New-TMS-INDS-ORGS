import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Star, ChevronDown, ChevronUp, FolderOpen } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { useLanguage } from '@/contexts/LanguageContext';
import { useEligibilityEngine } from '@/contexts/EligibilityEngineContext';
import { EligibilityCard } from './EligibilityCard';
import { cn } from '@/lib/utils';

interface PotentialTracksSectionProps {
  highlight?: boolean;
  onHighlightComplete?: () => void;
}

export function PotentialTracksSection({ highlight, onHighlightComplete }: PotentialTracksSectionProps) {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const { potentialTracks } = useEligibilityEngine();
  const isRTL = language === 'ar';
  const [isOpen, setIsOpen] = useState(true);

  const handleViewRequirements = (trackId: string) => {
    navigate(`/ind/track/${trackId}`);
  };

  if (potentialTracks.length === 0) {
    return (
      <motion.div
        id="potential-section"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className={cn(
          "liquid-glass rounded-2xl p-6 mb-6",
          highlight && "potential-highlight-glow"
        )}
        onAnimationEnd={highlight ? onHighlightComplete : undefined}
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-secondary/20 flex items-center justify-center">
            <Star className="w-5 h-5 text-secondary" />
          </div>
          <h3 className="text-lg font-semibold">
            {isRTL ? 'قد تحصل على اعتماد في' : 'You May Be Accredited In'}
          </h3>
        </div>
        <div className="text-center py-8">
          <p className="text-muted-foreground mb-4">
            {isRTL 
              ? 'استكشف جميع المسارات لاكتشاف مسارات جديدة'
              : 'Explore all tracks to discover new paths'
            }
          </p>
          <Button variant="outline" onClick={() => navigate('/ind/tracks')}>
            {isRTL ? 'استكشاف المسارات' : 'Explore Tracks'}
          </Button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      id="potential-section"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
    >
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <div 
          className={cn(
            "liquid-glass rounded-2xl p-6 mb-6",
            highlight && "potential-highlight-glow"
          )}
          onAnimationEnd={highlight ? onHighlightComplete : undefined}
        >
          <CollapsibleTrigger asChild>
            <button className="flex items-center justify-between w-full mb-4 group">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-secondary/20 flex items-center justify-center">
                  <Star className="w-5 h-5 text-secondary" />
                </div>
                <div className={cn('text-left', isRTL && 'text-right')}>
                  <h3 className="text-lg font-semibold">
                    {isRTL ? 'قد تحصل على اعتماد في' : 'You May Be Accredited In'}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {isRTL 
                      ? `${potentialTracks.length} مسارات قابلة للتحقيق مع بعض المتطلبات`
                      : `${potentialTracks.length} tracks achievable with additional requirements`
                    }
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate('/ind/tracks');
                  }}
                  className="hidden md:flex gap-1"
                >
                  <FolderOpen className="w-4 h-4" />
                  {isRTL ? 'عرض الكل' : 'View All'}
                </Button>
                {isOpen ? (
                  <ChevronUp className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
                )}
              </div>
            </button>
          </CollapsibleTrigger>

          <CollapsibleContent>
            {/* Disclaimer */}
            <div className="mb-4 p-3 rounded-lg bg-secondary/10 border border-secondary/20">
              <p className="text-sm text-muted-foreground">
                {isRTL 
                  ? '⚠️ الاعتماد غير مضمون. هذه المسارات استشارية بناءً على ملفك الحالي.'
                  : '⚠️ Accreditation is not guaranteed. These are advisory recommendations based on your current profile.'
                }
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {potentialTracks.map((track, index) => (
                <EligibilityCard
                  key={track.id}
                  variant="potential"
                  potentialTrack={track}
                  onViewRequirements={() => handleViewRequirements(track.id)}
                  delay={0.1 * index}
                />
              ))}
            </div>
          </CollapsibleContent>
        </div>
      </Collapsible>
    </motion.div>
  );
}
