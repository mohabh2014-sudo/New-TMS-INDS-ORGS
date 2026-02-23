import { motion } from 'framer-motion';
import { Edit, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useLanguage } from '@/contexts/LanguageContext';

interface ProfileHeaderProps {
  fullName: string;
  fullNameAr?: string;
  email: string;
  profileCompleteness: number;
  onEdit: () => void;
}

export function ProfileHeader({ 
  fullName, 
  fullNameAr, 
  email, 
  profileCompleteness, 
  onEdit 
}: ProfileHeaderProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const displayName = isRTL && fullNameAr ? fullNameAr : fullName;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-6"
    >
      <div className="flex items-start gap-4">
        {/* Avatar */}
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-primary-foreground text-2xl font-bold shadow-lg">
          {getInitials(fullName)}
        </div>

        {/* Info */}
        <div className="flex-1">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-xl font-bold text-foreground">{displayName}</h2>
              <p className="text-muted-foreground text-sm">{email}</p>
            </div>
            <Button variant="outline" size="sm" onClick={onEdit}>
              <Edit className="w-4 h-4 me-2" />
              {isRTL ? 'تعديل' : 'Edit'}
            </Button>
          </div>

          {/* Profile Completeness */}
          <div className="mt-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">
                {isRTL ? 'اكتمال الملف الشخصي' : 'Profile Completeness'}
              </span>
              <span className="text-sm font-medium text-foreground">
                {profileCompleteness}%
              </span>
            </div>
            <Progress value={profileCompleteness} className="h-2" />
            {profileCompleteness === 100 && (
              <div className="flex items-center gap-1 mt-2 text-green-600 text-sm">
                <CheckCircle className="w-4 h-4" />
                <span>{isRTL ? 'الملف مكتمل!' : 'Profile complete!'}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
