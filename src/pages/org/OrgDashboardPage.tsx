import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Hash, User, Rocket, Sparkles, Target, Award, TrendingUp } from 'lucide-react';
import { OrgLayout } from '@/components/org/OrgLayout';
import { useLanguage } from '@/contexts/LanguageContext';
import { useUser } from '@/contexts/UserContext';
import { HomeActionCard } from '@/components/home/HomeActionCard';
import { JobCodeModal } from '@/components/home/JobCodeModal';
import { AnimatedBackground } from '@/components/welcome/AnimatedBackground';

export default function OrgDashboardPage() {
  const { language } = useLanguage();
  const { user } = useUser();
  const navigate = useNavigate();
  const isRTL = language === 'ar';
  const [jobCodeModalOpen, setJobCodeModalOpen] = useState(false);

  const userName = user?.fullName || (isRTL ? 'شركة حلول السلامة' : 'Safety Solutions Co.');

  const actions = [
    {
      icon: Hash,
      titleEn: 'Enter your commercial activity code',
      titleAr: 'أدخل رمز نشاطك التجاري',
      descEn: 'Find tracks matching your organization type',
      descAr: 'ابحث عن المسارات المناسبة لنوع منظمتك',
      onClick: () => setJobCodeModalOpen(true),
      variant: 'secondary' as const,
    },
    {
      icon: User,
      titleEn: 'Manage Profile',
      titleAr: 'إدارة الملف الشخصي',
      descEn: 'Manage your organization information',
      descAr: 'إدارة معلومات منشأتك',
      onClick: () => navigate('/org/profile'),
      variant: 'default' as const,
    },
    {
      icon: Rocket,
      titleEn: 'Start Accreditation',
      titleAr: 'ابدأ الاعتماد',
      descEn: 'Begin your accreditation journey now',
      descAr: 'ابدأ رحلة اعتماد منشأتك الآن',
      onClick: () => navigate('/org/tracks'),
      variant: 'accent' as const,
    },
  ];

  const quickStats = [
    { labelEn: 'Active Categories', labelAr: 'الفئات النشطة', value: '8', icon: Target },
    { labelEn: 'Pending Applications', labelAr: 'الطلبات المعلقة', value: '0', icon: TrendingUp },
    { labelEn: 'Licenses', labelAr: 'الرخص', value: '0', icon: Award },
  ];

  return (
    <OrgLayout>
      <div className="relative -mt-6 -mx-4 md:-mx-6">
        <div className="fixed inset-0 z-0"><AnimatedBackground /></div>
        <div className="relative z-10 min-h-screen">
          <div className="relative pt-8 pb-12 px-4 md:px-6">
            <div className="max-w-6xl mx-auto">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center md:text-left">
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="inline-flex items-center gap-2 px-4 py-2 rounded-full hero-badge mb-6">
                  <Sparkles className="w-4 h-4 text-secondary" />
                  <span className="text-secondary font-medium text-sm">{isRTL ? 'بوابة المنشآت' : 'Organization Portal'}</span>
                </motion.div>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">{isRTL ? `مرحباً، ${userName}!` : `Welcome, ${userName}!`}</h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto md:mx-0">
                  {isRTL ? 'أدر اعتماد منشأتك، استعرض المسارات المتاحة، أو تابع طلباتك.' : 'Manage your organization accreditation, explore available tracks, or track your applications.'}
                </p>
              </motion.div>
            </div>
          </div>
          <div className="px-4 md:px-6 max-w-6xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="liquid-glass-active rounded-2xl p-6 md:p-8 mb-8">
              <div className="grid grid-cols-3 gap-4">
                {quickStats.map((stat, index) => {
                  const StatIcon = stat.icon;
                  return (
                    <motion.div key={index} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + index * 0.1 }} className="text-center p-4 rounded-xl bg-white/5 border border-white/10">
                      <StatIcon className="w-5 h-5 text-secondary mx-auto mb-2" />
                      <p className="text-2xl md:text-3xl font-bold text-secondary">{stat.value}</p>
                      <p className="text-sm text-muted-foreground">{isRTL ? stat.labelAr : stat.labelEn}</p>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid md:grid-cols-2 gap-4 mb-8">
              {actions.map((action, index) => (
                <HomeActionCard key={index} icon={action.icon} title={isRTL ? action.titleAr : action.titleEn} description={isRTL ? action.descAr : action.descEn} onClick={action.onClick} variant={action.variant} delay={0.3 + index * 0.05} />
              ))}
            </motion.div>
          </div>
        </div>
      </div>
      <JobCodeModal open={jobCodeModalOpen} onOpenChange={setJobCodeModalOpen} />
    </OrgLayout>
  );
}
