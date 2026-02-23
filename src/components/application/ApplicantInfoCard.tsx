import { useLanguage } from '@/contexts/LanguageContext';
import { useTracks } from '@/contexts/TracksContext';
import { User, FileText } from 'lucide-react';
import { motion } from 'framer-motion';

interface ApplicantInfoCardProps {
  trackId: string;
  applicantType: 'individual' | 'organization';
}

export function ApplicantInfoCard({ trackId, applicantType }: ApplicantInfoCardProps) {
  const { language } = useLanguage();
  const { getTrackById } = useTracks();
  const isRTL = language === 'ar';
  
  const track = getTrackById(trackId);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="glass-card p-6"
    >
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <FileText className="w-5 h-5 text-primary" />
        {isRTL ? 'معلومات مقدم الطلب' : 'Applicant Information'}
      </h3>
      
      <div className="space-y-4">
        <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
          <div className="flex items-center gap-3">
            <User className="w-5 h-5 text-muted-foreground" />
            <span className="text-muted-foreground">
              {isRTL ? 'نوع مقدم الطلب' : 'Applicant Type'}
            </span>
          </div>
          <span className="font-medium">
            {applicantType === 'individual' 
              ? (isRTL ? 'فرد' : 'Individual')
              : (isRTL ? 'مؤسسة' : 'Organization')
            }
          </span>
        </div>
        
        <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-muted-foreground" />
            <span className="text-muted-foreground">
              {isRTL ? 'المسار' : 'Track'}
            </span>
          </div>
          <span className="font-medium text-primary">
            {track ? (isRTL ? track.titleAr : track.title) : trackId}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
