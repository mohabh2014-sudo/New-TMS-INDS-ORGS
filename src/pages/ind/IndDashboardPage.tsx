import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Hash, Rocket, Sparkles, Target, Award, TrendingUp } from 'lucide-react';
import { IndLayout } from '@/components/ind/IndLayout';
import { useLanguage } from '@/contexts/LanguageContext';
import { useUser } from '@/contexts/UserContext';
import { HomeActionCard } from '@/components/home/HomeActionCard';
import { JobCodeModal } from '@/components/home/JobCodeModal';
import { AnimatedBackground } from '@/components/welcome/AnimatedBackground';
import { EligibleTracksSection, PotentialTracksSection, RecommendedNextStepsSection } from '@/components/eligibility';
export default function IndDashboardPage() {
  const { language } = useLanguage();
  const { user } = useUser();
  const navigate = useNavigate();
  const location = useLocation();
  const isRTL = language === 'ar';
  const [jobCodeModalOpen, setJobCodeModalOpen] = useState(false);
  const [highlightEligible, setHighlightEligible] = useState(false);
  const [highlightPotential, setHighlightPotential] = useState(false);

  // Auto-scroll to sections when navigating with hash
  useEffect(() => {
    const hash = location.hash;
    if (hash === '#eligible-section' || hash === '#potential-section') {
      const timer = setTimeout(() => {
        const element = document.getElementById(hash.slice(1));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          // Trigger highlight after scroll completes
          setTimeout(() => {
            if (hash === '#eligible-section') {
              setHighlightEligible(true);
            } else if (hash === '#potential-section') {
              setHighlightPotential(true);
            }
          }, 400);
        }
      }, 600);
      
      return () => clearTimeout(timer);
    }
  }, [location.hash]);

  const handleHighlightComplete = () => {
    setHighlightEligible(false);
  };

  const handlePotentialHighlightComplete = () => {
    setHighlightPotential(false);
  };

  const userName = user?.fullName || (isRTL ? 'أحمد حسن' : 'Ahmed Hassan');

  const actions = [
    {
      icon: Hash,
      titleEn: 'Enter Job Code',
      titleAr: 'أدخل رمز الوظيفة',
      descEn: 'Find tracks matching your job role code',
      descAr: 'ابحث عن المسارات المناسبة لرمز وظيفتك',
      onClick: () => setJobCodeModalOpen(true),
      variant: 'secondary' as const,
    },
    {
      icon: Rocket,
      titleEn: 'Start Your Journey',
      titleAr: 'ابدأ رحلتك',
      descEn: 'Begin your accreditation journey now',
      descAr: 'ابدأ رحلة الاعتماد الخاصة بك الآن',
      onClick: () => navigate('/ind/tracks'),
      variant: 'accent' as const,
    },
  ];

  const quickStats = [
    {
      labelEn: 'Active Tracks',
      labelAr: 'المسارات النشطة',
      value: '21',
      icon: Target,
    },
    {
      labelEn: 'Pending Applications',
      labelAr: 'الطلبات المعلقة',
      value: '0',
      icon: TrendingUp,
    },
    {
      labelEn: 'Certificates',
      labelAr: 'الشهادات',
      value: '0',
      icon: Award,
    },
  ];

  const didYouKnowFacts = [
    {
      titleEn: '21 Accreditation Tracks',
      titleAr: '21 مسار اعتماد',
      descEn: 'For individuals across OSH disciplines',
      descAr: 'للأفراد في مختلف تخصصات السلامة والصحة المهنية',
    },
    {
      titleEn: 'Professional Recognition',
      titleAr: 'اعتراف مهني',
      descEn: 'National certification with digital ID',
      descAr: 'شهادات وطنية مع هوية رقمية',
    },
    {
      titleEn: 'Vision 2030 Aligned',
      titleAr: 'متوافق مع رؤية 2030',
      descEn: 'Supporting national safety standards',
      descAr: 'دعم معايير السلامة الوطنية',
    },
  ];

  return (
    <IndLayout>
      <div className="relative -mt-6 -mx-4 md:-mx-6">
        {/* Full-page Animated Background */}
        <div className="fixed inset-0 z-0">
          <AnimatedBackground />
        </div>

        {/* Content Container */}
        <div className="relative z-10 min-h-screen">
          {/* Hero Section */}
          <div className="relative pt-8 pb-12 px-4 md:px-6">
            <div className="max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-center md:text-left"
              >
                {/* Floating Badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full hero-badge mb-6"
                >
                  <Sparkles className="w-4 h-4 text-secondary" />
                  <span className="text-secondary font-medium text-sm">
                    {isRTL ? 'بوابة الأفراد' : 'Individual Portal'}
                  </span>
                </motion.div>

                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                  {isRTL ? `مرحباً، ${userName}!` : `Welcome, ${userName}!`}
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto md:mx-0">
                  {isRTL
                    ? 'استكشف رحلة الاعتماد الخاصة بك، أدر ملفك الشخصي، أو استعرض جميع المسارات المتاحة.'
                    : 'Explore your accreditation journey, manage your profile, or view all available tracks.'
                  }
                </p>
              </motion.div>
            </div>
          </div>

          {/* Vision Statement Card */}
          <div className="px-4 md:px-6 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="liquid-glass-active rounded-2xl p-6 md:p-8 mb-8"
            >
              <div className="flex items-start gap-4">
                <motion.div 
                  className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center flex-shrink-0"
                  animate={{ 
                    boxShadow: [
                      '0 0 0 0 hsl(var(--primary) / 0.4)',
                      '0 0 0 10px hsl(var(--primary) / 0)',
                      '0 0 0 0 hsl(var(--primary) / 0)'
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                >
                  <Sparkles className="w-7 h-7 text-primary" />
                </motion.div>
                <div className="flex-1">
                  <h2 className="text-xl font-semibold mb-2">
                    {isRTL ? 'رؤية المجلس' : 'NCOSH Vision'}
                  </h2>
                  <p className="text-muted-foreground text-lg">
                    {isRTL
                      ? '"تعزيز السلامة والصحة المهنية من خلال الثقة والحوكمة والابتكار"'
                      : '"Advancing occupational safety and health through trust, governance, and innovation"'
                    }
                  </p>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-border/30">
                {quickStats.map((stat, index) => {
                  const StatIcon = stat.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.2 + index * 0.1 }}
                      className="text-center p-4 rounded-xl bg-white/5 border border-white/10"
                    >
                      <StatIcon className="w-5 h-5 text-primary mx-auto mb-2" />
                      <p className="text-2xl md:text-3xl font-bold text-primary">{stat.value}</p>
                      <p className="text-sm text-muted-foreground">
                        {isRTL ? stat.labelAr : stat.labelEn}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            {/* Action Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex flex-col md:flex-row gap-4 mb-8 md:justify-start"
            >
              {actions.map((action, index) => (
                <HomeActionCard
                  key={index}
                  icon={action.icon}
                  title={isRTL ? action.titleAr : action.titleEn}
                  description={isRTL ? action.descAr : action.descEn}
                  onClick={action.onClick}
                  variant={action.variant}
                  delay={0.3 + index * 0.05}
                />
              ))}
            </motion.div>

            {/* Did You Know Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="liquid-glass rounded-2xl p-6 md:p-8 mb-8"
            >
              <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-secondary" />
                {isRTL ? 'هل تعلم؟' : 'Did You Know?'}
              </h3>
              <div className="grid md:grid-cols-3 gap-4">
                {didYouKnowFacts.map((fact, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.45 + index * 0.1 }}
                    className="p-5 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/8 transition-all duration-300"
                  >
                    <h4 className="font-medium mb-2 text-foreground">
                      {isRTL ? fact.titleAr : fact.titleEn}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {isRTL ? fact.descAr : fact.descEn}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* ============ ELIGIBILITY ENGINE SECTIONS ============ */}
            {/* Section A - You Are Eligible For */}
            <EligibleTracksSection 
              highlight={highlightEligible} 
              onHighlightComplete={handleHighlightComplete} 
            />

            {/* Section B - You May Be Accredited In */}
            <PotentialTracksSection 
              highlight={highlightPotential}
              onHighlightComplete={handlePotentialHighlightComplete}
            />

            {/* Section C - Recommended Next Steps */}
            <RecommendedNextStepsSection />
          </div>
        </div>
      </div>

      {/* Job Code Modal */}
      <JobCodeModal
        open={jobCodeModalOpen}
        onOpenChange={setJobCodeModalOpen}
      />
    </IndLayout>
  );
}
