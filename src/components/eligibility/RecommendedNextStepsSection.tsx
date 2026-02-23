import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Compass, ChevronDown, ChevronUp, FolderOpen } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { useLanguage } from '@/contexts/LanguageContext';
import { useEligibilityEngine } from '@/contexts/EligibilityEngineContext';
import { EligibilityCard } from './EligibilityCard';
import { cn } from '@/lib/utils';

export function RecommendedNextStepsSection() {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const { recommendedSteps } = useEligibilityEngine();
  const isRTL = language === 'ar';
  const [isOpen, setIsOpen] = useState(true);

  const handleApply = (trackId: string) => {
    navigate(`/ind/apply/${trackId}`);
  };

  const handleViewPath = (trackId: string) => {
    navigate(`/ind/track/${trackId}`);
  };

  const handleRenew = (trackId: string) => {
    // Find the certificate ID for this track
    navigate(`/ind/track/${trackId}`);
  };

  // Always show this section with at least exploration options
  if (recommendedSteps.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.7 }}
        className="liquid-glass rounded-2xl p-6 mb-6"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
            <Compass className="w-5 h-5 text-primary" />
          </div>
          <h3 className="text-lg font-semibold">
            {isRTL ? 'الخطوات التالية الموصى بها' : 'Recommended Next Steps'}
          </h3>
        </div>
        <div className="text-center py-8">
          <p className="text-muted-foreground mb-4">
            {isRTL 
              ? 'ابدأ رحلتك المهنية باستكشاف المسارات المتاحة'
              : 'Start your professional journey by exploring available tracks'
            }
          </p>
          <Button onClick={() => navigate('/ind/tracks')}>
            {isRTL ? 'استكشاف المسارات' : 'Explore Tracks'}
          </Button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.7 }}
    >
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <div className="liquid-glass rounded-2xl p-6 mb-6">
          <CollapsibleTrigger asChild>
            <button className="flex items-center justify-between w-full mb-4 group">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                  <Compass className="w-5 h-5 text-primary" />
                </div>
                <div className={cn('text-left', isRTL && 'text-right')}>
                  <h3 className="text-lg font-semibold">
                    {isRTL ? 'الخطوات التالية الموصى بها' : 'Recommended Next Steps'}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {isRTL 
                      ? 'خطوات مخصصة لتطوير مسيرتك المهنية'
                      : 'Personalized steps to advance your career'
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
            {/* Info message */}
            <div className="mb-4 p-3 rounded-lg bg-primary/10 border border-primary/20">
              <p className="text-sm text-muted-foreground">
                {isRTL 
                  ? '💡 هذه التوصيات استشارية لمساعدتك في التخطيط لمسيرتك المهنية. يتم تقييم الطلبات بشكل مستقل.'
                  : '💡 These recommendations are advisory to help plan your career. Applications are evaluated independently.'
                }
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {recommendedSteps.map((step, index) => (
                <EligibilityCard
                  key={step.id}
                  variant="recommended"
                  recommendedStep={step}
                  onApply={() => handleApply(step.trackId)}
                  onViewPath={() => handleViewPath(step.trackId)}
                  onRenew={() => handleRenew(step.trackId)}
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
