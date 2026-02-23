import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronDown, ChevronUp, Stethoscope, Briefcase, GraduationCap, 
  CheckCircle, Building2, Users, DollarSign, FileText, ArrowRight, 
  Eye, RefreshCw, Calendar, Clock, FlaskConical, Factory, Package, 
  Wrench, AlertTriangle 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/contexts/LanguageContext';
import { useNavigate } from 'react-router-dom';
import { OrganizationTrack, useOrganizationTracks } from '@/contexts/OrganizationTracksContext';

interface OrganizationTrackCardProps {
  track: OrganizationTrack;
  index: number;
  onViewDetails?: (trackId: string) => void;
  onApply?: (trackId: string) => void;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Stethoscope,
  Briefcase,
  GraduationCap,
  FlaskConical,
  Factory,
  Package,
  Wrench,
  AlertTriangle
};

export function OrganizationTrackCard({ track, index, onViewDetails, onApply }: OrganizationTrackCardProps) {
  const { language, isRTL } = useLanguage();
  const navigate = useNavigate();
  const { tracks } = useOrganizationTracks();
  const [isExpanded, setIsExpanded] = useState(false);

  const IconComponent = iconMap[track.icon] || Building2;

  const requirements = language === 'ar' ? track.requirementsAr : track.requirementsEn;
  const privileges = language === 'ar' ? track.privilegesAr : track.privilegesEn;
  const jobTitles = language === 'ar' ? track.relatedJobTitlesAr : track.relatedJobTitlesEn;

  const handleApply = () => {
    if (onApply) {
      onApply(track.id);
    } else {
      navigate(`/organization-apply/${track.id}`);
    }
  };

  const handleViewDetailsClick = () => {
    if (onViewDetails) {
      onViewDetails(track.id);
    } else {
      navigate(`/organization-track/${track.id}`);
    }
  };

  const getCategoryLabel = (category: string) => {
    const labels: Record<string, { en: string; ar: string }> = {
      healthcare: { en: 'Healthcare', ar: 'رعاية صحية' },
      laboratories: { en: 'Laboratories', ar: 'مختبرات' },
      consulting: { en: 'Consulting', ar: 'استشارات' },
      training: { en: 'Training', ar: 'تدريب' },
      manufacturing: { en: 'Manufacturing', ar: 'تصنيع' },
      suppliers: { en: 'Suppliers', ar: 'موردين' },
      maintenance: { en: 'Maintenance', ar: 'صيانة' },
      hazardous: { en: 'Hazardous Materials', ar: 'مواد خطرة' }
    };
    return language === 'ar' ? labels[category]?.ar || category : labels[category]?.en || category;
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      healthcare: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
      laboratories: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/30 dark:text-cyan-300',
      consulting: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
      training: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300',
      manufacturing: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300',
      suppliers: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300',
      maintenance: 'bg-slate-100 text-slate-800 dark:bg-slate-900/30 dark:text-slate-300',
      hazardous: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
    };
    return colors[category] || 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300';
  };

  // Renewal policy summary data
  const renewalFee = Math.round(track.feeAmount * 0.7);
  const renewalInfo = [
    {
      icon: DollarSign,
      labelEn: 'Renewal Fee',
      labelAr: 'رسوم التجديد',
      valueEn: `${renewalFee} SAR`,
      valueAr: `${renewalFee} ر.س`,
      color: 'text-green-500'
    },
    {
      icon: Calendar,
      labelEn: 'Submit Before',
      labelAr: 'التقديم قبل',
      valueEn: '90 days prior',
      valueAr: '90 يوماً قبل الانتهاء',
      color: 'text-blue-500'
    },
    {
      icon: Clock,
      labelEn: 'Validity',
      labelAr: 'الصلاحية',
      valueEn: `${track.validityYears} years`,
      valueAr: `${track.validityYears} سنوات`,
      color: 'text-amber-500'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="glass-card overflow-hidden"
    >
      {/* Card Header - Always Visible */}
      <div
        className="p-6 cursor-pointer hover:bg-muted/30 transition-colors"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-xl bg-secondary/10 border border-secondary/20 shrink-0">
            <IconComponent className="w-8 h-8 text-secondary" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 flex-wrap mb-1">
                   <h3 className="text-lg font-semibold">
                     {language === 'ar' ? track.typeAr : track.typeEn}
                   </h3>
                   <Badge className={getCategoryColor(track.category)}>
                     {getCategoryLabel(track.category)}
                   </Badge>
                   {track.dependency && (
                     <Badge variant="outline" className="text-xs text-muted-foreground border-muted-foreground/30">
                       {language === 'ar' 
                         ? `يتطلب: ${tracks.find(t => t.id === track.dependency?.requiredTrackId)?.typeAr || ''}`
                         : `Requires: ${tracks.find(t => t.id === track.dependency?.requiredTrackId)?.typeEn || ''}`
                       }
                     </Badge>
                   )}
                 </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Badge variant="outline" className="whitespace-nowrap">
                  {track.fees} / {track.validityYears} {language === 'ar' ? 'سنوات' : 'years'}
                </Badge>
                {isExpanded ? (
                  <ChevronUp className="w-5 h-5 text-muted-foreground" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-muted-foreground" />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Expandable Content */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 border-t border-border/50">
              <div className="grid md:grid-cols-2 gap-6 pt-6">
                {/* Requirements - Show first 3 */}
                <div>
                  <h4 className="font-medium mb-3 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-secondary" />
                    {language === 'ar' ? 'المتطلبات' : 'Requirements'}
                  </h4>
                  <ul className="space-y-2">
                    {requirements.map((req, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Privileges - Show first 3 */}
                <div>
                  <h4 className="font-medium mb-3 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    {language === 'ar' ? 'المميزات' : 'Privileges'}
                  </h4>
                  <ul className="space-y-2">
                    {privileges.slice(0, 3).map((priv, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                        <span>{priv}</span>
                      </li>
                    ))}
                    {privileges.length > 3 && (
                      <li className="text-sm text-muted-foreground italic">
                        {language === 'ar' 
                          ? `+${privileges.length - 3} مميزات إضافية...`
                          : `+${privileges.length - 3} more privileges...`
                        }
                      </li>
                    )}
                  </ul>
                </div>

                {/* Related Job Titles */}
                <div>
                  <h4 className="font-medium mb-3 flex items-center gap-2">
                    <Users className="w-4 h-4 text-blue-500" />
                    {language === 'ar' ? 'المسميات الوظيفية ذات الصلة' : 'Related Job Titles'}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {jobTitles.slice(0, 3).map((title, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        {title}
                      </Badge>
                    ))}
                    {jobTitles.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{jobTitles.length - 3}
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Fees */}
                <div>
                  <h4 className="font-medium mb-3 flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-amber-500" />
                    {language === 'ar' ? 'الرسوم' : 'Fees'}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {track.fees} - {language === 'ar' ? `صالح لمدة ${track.validityYears} سنوات` : `Valid for ${track.validityYears} years`}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 pt-4 border-t border-border/50 flex flex-wrap gap-3">
                <Button variant="outline" onClick={handleViewDetailsClick} className="gap-2">
                  <Eye className="w-4 h-4" />
                  {language === 'ar' ? 'عرض التفاصيل' : 'View Details'}
                </Button>
                <Button onClick={handleApply} className="gap-2">
                  {language === 'ar' ? 'تقدم بطلب الآن' : 'Apply Now'}
                  <ArrowRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
                </Button>
              </div>

              {/* Renewal Policy Summary */}
              <div className="mt-4 pt-4 border-t border-border/50">
                <h4 className="font-medium mb-3 flex items-center gap-2 text-sm">
                  <RefreshCw className="w-4 h-4 text-secondary" />
                  {language === 'ar' ? 'ملخص سياسة التجديد' : 'Renewal Policy Summary'}
                </h4>
                <div className="grid grid-cols-3 gap-3">
                  {renewalInfo.map((info, idx) => (
                    <div key={idx} className="p-2 rounded-lg bg-muted/30 text-center">
                      <info.icon className={`w-4 h-4 mx-auto mb-1 ${info.color}`} />
                      <p className="text-xs text-muted-foreground">
                        {language === 'ar' ? info.labelAr : info.labelEn}
                      </p>
                      <p className="text-sm font-medium">
                        {language === 'ar' ? info.valueAr : info.valueEn}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
