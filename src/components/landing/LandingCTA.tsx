import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, User, Building2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useUser } from '@/contexts/UserContext';

export function LandingCTA() {
  const { language } = useLanguage();
  const { user } = useUser();
  const navigate = useNavigate();
  const isRTL = language === 'ar';

  const isOrganization = user?.userType === 'organization';

  const handleProfileClick = () => {
    navigate('/profile');
  };

  const handleJourneyClick = () => {
    if (isOrganization) {
      navigate('/accreditation');
    } else {
      navigate('/tracks');
    }
  };

  return (
    <section className="py-16 px-4">
      <div className="container mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card p-8 md:p-12 text-center"
        >
          <div className="flex justify-center mb-6">
            <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20">
              {isOrganization ? (
                <Building2 className="w-10 h-10 text-primary" />
              ) : (
                <User className="w-10 h-10 text-primary" />
              )}
            </div>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            {language === 'ar' 
              ? 'هل أنت مستعد لبدء رحلتك؟'
              : 'Ready to start your journey?'}
          </h2>

          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            {language === 'ar'
              ? 'استكشف ملفك الشخصي وابدأ رحلة الاعتماد الخاصة بك'
              : 'Explore your profile and begin your accreditation journey'}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              variant="outline"
              onClick={handleProfileClick}
              className="min-w-[180px] gap-2"
            >
              <User className="w-4 h-4" />
              {language === 'ar' ? 'ملفي الشخصي' : 'My Profile'}
            </Button>

            <Button 
              size="lg" 
              onClick={handleJourneyClick}
              className="min-w-[180px] gap-2"
            >
              {isOrganization 
                ? (language === 'ar' ? 'اعتماد المنشأة' : 'Organization Accreditation')
                : (language === 'ar' ? 'ابدأ رحلتي' : 'Start My Journey')}
              <ArrowRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
