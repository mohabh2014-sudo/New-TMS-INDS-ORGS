import { motion } from 'framer-motion';
import { Shield } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useUser } from '@/contexts/UserContext';

export function LandingHero() {
  const { language } = useLanguage();
  const { user } = useUser();

  const isOrganization = user?.userType === 'organization';

  return (
    <section className="relative min-h-[50vh] flex items-center justify-center py-16 px-4">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Shield Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-6"
        >
          <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20">
            <Shield className="w-12 h-12 text-primary" />
          </div>
        </motion.div>

        {/* Portal Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-2">
            {language === 'ar' ? 'بوابة الاعتمادات الوطنية' : 'Accreditation Gateway'}
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mt-4 max-w-3xl mx-auto">
            {isOrganization 
              ? (language === 'ar' 
                  ? 'اعتماد المنشآت والمؤسسات في السلامة والصحة المهنية'
                  : 'Facility and enterprise accreditation in occupational safety and health')
              : (language === 'ar' 
                  ? 'مسارك نحو الاعتماد المهني في السلامة والصحة المهنية'
                  : 'Your path to professional OSH accreditation')}
          </p>
        </motion.div>

        {/* User type indicator */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
            {isOrganization 
              ? (language === 'ar' ? '🏢 حساب منشأة' : '🏢 Organization Account')
              : (language === 'ar' ? '👤 حساب فردي' : '👤 Individual Account')}
          </span>
        </motion.div>
      </div>
    </section>
  );
}
