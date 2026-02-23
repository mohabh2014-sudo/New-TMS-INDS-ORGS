import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, ChevronDown, ChevronUp, FolderOpen } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { useLanguage } from '@/contexts/LanguageContext';
import { useEligibilityEngine } from '@/contexts/EligibilityEngineContext';
import { EligibilityCard } from './EligibilityCard';
import { cn } from '@/lib/utils';

interface EligibleTracksSectionProps {
  highlight?: boolean;
  onHighlightComplete?: () => void;
}

export function EligibleTracksSection({ highlight, onHighlightComplete }: EligibleTracksSectionProps) {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const { eligibleTracks } = useEligibilityEngine();
  const isRTL = language === 'ar';
  const [isOpen, setIsOpen] = useState(true);

  const handleApply = (trackId: string) => {
    navigate(`/ind/apply/${trackId}`);
  };

  if (eligibleTracks.length === 0) {
    return (
      <motion.div
        id="eligible-section"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="liquid-glass rounded-2xl p-6 mb-6"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
            <CheckCircle className="w-5 h-5 text-accent" />
          </div>
          <h3 className="text-lg font-semibold">
            {isRTL ? 'أنت مؤهل للتقديم على' : 'You Are Eligible For'}
          </h3>
        </div>
        <div className="text-center py-8">
          <p className="text-muted-foreground mb-4">
            {isRTL 
              ? 'أكمل ملفك الشخصي لاكتشاف المسارات المتاحة لك'
              : 'Complete your profile to discover eligible tracks'
            }
          </p>
          <Button variant="outline" onClick={() => navigate('/ind/profile')}>
            {isRTL ? 'إكمال الملف الشخصي' : 'Complete Profile'}
          </Button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      id="eligible-section"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
    >
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <div 
          className={cn(
            "liquid-glass rounded-2xl p-6 mb-6 transition-shadow duration-300",
            highlight && "eligible-highlight-glow"
          )}
          onAnimationEnd={onHighlightComplete}
        >
          <CollapsibleTrigger asChild>
            <button className="flex items-center justify-between w-full mb-4 group">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-accent" />
                </div>
                <div className={cn('text-left', isRTL && 'text-right')}>
                  <h3 className="text-lg font-semibold">
                    {isRTL ? 'أنت مؤهل للتقديم على' : 'You Are Eligible For'}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {isRTL 
                      ? `${eligibleTracks.length} مسارات متاحة للتقديم الآن`
                      : `${eligibleTracks.length} tracks available to apply now`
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
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {eligibleTracks.map((track, index) => (
                <EligibilityCard
                  key={track.id}
                  variant="eligible"
                  track={track}
                  onApply={() => handleApply(track.id)}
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
