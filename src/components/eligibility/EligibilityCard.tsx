import { motion } from 'framer-motion';
import { CheckCircle, Star, ArrowRight, Clock, AlertTriangle, Compass, RefreshCw, Layers, Award } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';
import type { Track } from '@/contexts/TracksContext';
import type { PotentialTrack, RecommendedStep, MissingRequirement } from '@/contexts/EligibilityEngineContext';

interface EligibilityCardProps {
  variant: 'eligible' | 'potential' | 'recommended';
  track?: Track;
  potentialTrack?: PotentialTrack;
  recommendedStep?: RecommendedStep;
  onApply?: () => void;
  onViewRequirements?: () => void;
  onViewPath?: () => void;
  onRenew?: () => void;
  delay?: number;
}

export function EligibilityCard({
  variant,
  track,
  potentialTrack,
  recommendedStep,
  onApply,
  onViewRequirements,
  onViewPath,
  onRenew,
  delay = 0,
}: EligibilityCardProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  const getVariantStyles = () => {
    switch (variant) {
      case 'eligible':
        return {
          borderColor: 'border-accent/30',
          badgeClass: 'bg-accent/20 text-accent border-accent/30',
          iconBg: 'bg-accent/20',
          iconColor: 'text-accent',
        };
      case 'potential':
        return {
          borderColor: 'border-secondary/30',
          badgeClass: 'bg-secondary/20 text-secondary border-secondary/30',
          iconBg: 'bg-secondary/20',
          iconColor: 'text-secondary',
        };
      case 'recommended':
        return {
          borderColor: 'border-primary/30',
          badgeClass: 'bg-primary/20 text-primary border-primary/30',
          iconBg: 'bg-primary/20',
          iconColor: 'text-primary',
        };
    }
  };

  const styles = getVariantStyles();

  const getRecommendedIcon = () => {
    if (!recommendedStep) return Compass;
    switch (recommendedStep.type) {
      case 'kawader': return Award;
      case 'renewal': return RefreshCw;
      case 'lateral': return Layers;
      case 'specialization': return Star;
      case 'explore': return Compass;
      default: return Compass;
    }
  };

  const getUrgencyStyles = () => {
    if (!recommendedStep?.urgency) return '';
    switch (recommendedStep.urgency) {
      case 'critical': return 'ring-2 ring-red-500/50 border-red-500/50';
      case 'urgent': return 'ring-2 ring-secondary/50 border-secondary/50';
      default: return '';
    }
  };

  const renderEligibleCard = () => {
    if (!track) return null;
    return (
      <>
        <div className="flex items-start gap-3 mb-4">
          <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0', styles.iconBg)}>
            <CheckCircle className={cn('w-5 h-5', styles.iconColor)} />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-foreground truncate">
              {isRTL ? track.titleAr : track.title}
            </h4>
            <Badge variant="outline" className={cn('mt-1', styles.badgeClass)}>
              <CheckCircle className="w-3 h-3 mr-1" />
              {isRTL ? 'مؤهل' : 'Eligible'}
            </Badge>
          </div>
        </div>
        <div className="flex items-center justify-between mt-auto pt-3 border-t border-border/30">
          <span className="text-sm text-muted-foreground">
            {isRTL ? `${track.feeAmount} ريال` : `SAR ${track.feeAmount}`}
          </span>
          <Button size="sm" onClick={onApply} className="gap-1">
            {isRTL ? 'تقديم' : 'Apply'}
            <ArrowRight className={cn('w-4 h-4', isRTL && 'rotate-180')} />
          </Button>
        </div>
      </>
    );
  };

  const renderPotentialCard = () => {
    if (!potentialTrack) return null;
    return (
      <>
        <div className="flex items-start gap-3 mb-3">
          <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0', styles.iconBg)}>
            <Star className={cn('w-5 h-5', styles.iconColor)} />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-foreground truncate">
              {isRTL ? potentialTrack.titleAr : potentialTrack.title}
            </h4>
            <Badge variant="outline" className={cn('mt-1', styles.badgeClass)}>
              <Clock className="w-3 h-3 mr-1" />
              {isRTL ? 'اعتماد محتمل' : 'Potential'}
            </Badge>
          </div>
        </div>
        
        {/* Missing Requirements */}
        {potentialTrack.missingRequirements.length > 0 && (
          <div className="mb-3 p-2 rounded-lg bg-muted/50">
            <p className="text-xs text-muted-foreground mb-1">
              {isRTL ? 'المتطلبات المطلوبة:' : 'Requirements needed:'}
            </p>
            <ul className="space-y-1">
              {potentialTrack.missingRequirements.slice(0, 2).map((req: MissingRequirement) => (
                <li key={req.id} className="text-xs flex items-center gap-1 text-foreground">
                  <AlertTriangle className="w-3 h-3 text-secondary flex-shrink-0" />
                  {isRTL ? req.nameAr : req.name}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Disclaimer */}
        <p className="text-xs text-muted-foreground mb-3 italic">
          {isRTL 
            ? 'بناءً على ملفك الحالي، قد يكون هذا الاعتماد ممكنًا بعد استيفاء المتطلبات.'
            : 'Based on your profile, this may be achievable after meeting requirements.'
          }
        </p>

        <div className="flex items-center justify-end mt-auto pt-3 border-t border-border/30">
          <Button size="sm" variant="outline" onClick={onViewRequirements} className="gap-1">
            {isRTL ? 'عرض المتطلبات' : 'View Requirements'}
            <ArrowRight className={cn('w-4 h-4', isRTL && 'rotate-180')} />
          </Button>
        </div>
      </>
    );
  };

  const renderRecommendedCard = () => {
    if (!recommendedStep) return null;
    const RecommendedIcon = getRecommendedIcon();
    
    return (
      <>
        <div className="flex items-start gap-3 mb-3">
          <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0', styles.iconBg)}>
            <RecommendedIcon className={cn('w-5 h-5', styles.iconColor)} />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-foreground">
              {isRTL ? recommendedStep.titleAr : recommendedStep.title}
            </h4>
            {recommendedStep.urgency === 'critical' && (
              <Badge variant="destructive" className="mt-1">
                <AlertTriangle className="w-3 h-3 mr-1" />
                {isRTL ? 'عاجل' : 'Urgent'}
              </Badge>
            )}
            {recommendedStep.urgency === 'urgent' && (
              <Badge variant="outline" className="mt-1 bg-secondary/20 text-secondary border-secondary/30">
                <Clock className="w-3 h-3 mr-1" />
                {isRTL ? 'قريب' : 'Due Soon'}
              </Badge>
            )}
          </div>
        </div>

        <p className="text-sm text-muted-foreground mb-3">
          {isRTL ? recommendedStep.descriptionAr : recommendedStep.description}
        </p>

        {recommendedStep.daysUntilExpiry !== undefined && recommendedStep.daysUntilExpiry > 0 && (
          <div className="mb-3 p-2 rounded-lg bg-muted/50 flex items-center gap-2">
            <Clock className="w-4 h-4 text-muted-foreground" />
            <span className="text-xs text-foreground">
              {isRTL 
                ? `${recommendedStep.daysUntilExpiry} يوم متبقي`
                : `${recommendedStep.daysUntilExpiry} days remaining`
              }
            </span>
          </div>
        )}

        <div className="flex items-center justify-end mt-auto pt-3 border-t border-border/30">
          {recommendedStep.type === 'renewal' ? (
            <Button size="sm" onClick={onRenew} className="gap-1">
              {isRTL ? 'تجديد الآن' : 'Renew Now'}
              <ArrowRight className={cn('w-4 h-4', isRTL && 'rotate-180')} />
            </Button>
          ) : recommendedStep.type === 'kawader' && recommendedStep.isEligible ? (
            <Button size="sm" onClick={onApply} className="gap-1">
              {recommendedStep.trackId === 'kawader-professional' 
                ? (isRTL ? 'التقدم على كوادر- مسار محترف' : 'Apply for Kawader Professional')
                : (isRTL ? 'التقدم على كوادر - مسار ممارس' : 'Apply for Kawader Practitioner')
              }
              <ArrowRight className={cn('w-4 h-4', isRTL && 'rotate-180')} />
            </Button>
          ) : recommendedStep.isEligible ? (
            <Button size="sm" onClick={onApply} className="gap-1">
              {isRTL ? 'تقديم' : 'Apply'}
              <ArrowRight className={cn('w-4 h-4', isRTL && 'rotate-180')} />
            </Button>
          ) : (
            <Button size="sm" variant="outline" onClick={onViewPath} className="gap-1">
              {isRTL ? 'عرض المسار' : 'View Path'}
              <ArrowRight className={cn('w-4 h-4', isRTL && 'rotate-180')} />
            </Button>
          )}
        </div>
      </>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay }}
    >
      <Card className={cn(
        'h-full liquid-glass hover:border-primary/50 transition-all duration-300',
        styles.borderColor,
        getUrgencyStyles()
      )}>
        <CardContent className="p-4 h-full flex flex-col">
          {variant === 'eligible' && renderEligibleCard()}
          {variant === 'potential' && renderPotentialCard()}
          {variant === 'recommended' && renderRecommendedCard()}
        </CardContent>
      </Card>
    </motion.div>
  );
}
