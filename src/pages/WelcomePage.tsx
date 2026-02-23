import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Eye, Award, ScrollText, Target,
  CheckCircle2, GraduationCap, FileText, TrendingUp, Shield, 
  Briefcase, ClipboardCheck, BadgeCheck, ChevronDown
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import hse1 from '@/assets/hse/hse1.jpg';
import hse2 from '@/assets/hse/hse2.webp';
import hse3 from '@/assets/hse/hse3.jpg';
import orgBuilding from '@/assets/hse/org-building.jpg';
import { SectionWithMockup } from '@/components/ui/section-with-mockup';
import { Logo } from '@/components/Logo';
import { LanguageToggle } from '@/components/LanguageToggle';
import { ThemeToggle } from '@/components/ThemeToggle';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';
import { AnimatedBackground } from '@/components/welcome/AnimatedBackground';
import { IndividualsIntroCard } from '@/components/welcome/IndividualsIntroCard';
import { OrganizationsIntroCard } from '@/components/welcome/OrganizationsIntroCard';
import { RoleAuthButtons } from '@/components/welcome/RoleAuthButtons';
import { FeatureCard } from '@/components/welcome/FeatureCard';
import { WhyChooseSection } from '@/components/welcome/WhyChooseSection';

const individualBenefits = [
  { icon: GraduationCap, textEn: '21 Accreditation Tracks', textAr: '21 مسار اعتماد' },
  { icon: FileText, textEn: 'Professional Certification', textAr: 'شهادات مهنية' },
  { icon: TrendingUp, textEn: 'Career Progression', textAr: 'تطور مهني' },
  { icon: BadgeCheck, textEn: 'Digital ID Card', textAr: 'بطاقة هوية رقمية' },
];

const organizationBenefits = [
  { icon: Shield, textEn: '8 Accreditation Categories', textAr: '8 فئات اعتماد' },
  { icon: Briefcase, textEn: 'Regulatory Compliance', textAr: 'امتثال تنظيمي' },
  { icon: Award, textEn: 'Virtual License', textAr: 'رخصة افتراضية' },
];

export default function WelcomePage() {
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  const [showIndividualDetails, setShowIndividualDetails] = useState(false);
  const [showOrganizationDetails, setShowOrganizationDetails] = useState(false);
  
  const individualDetailsRef = useRef<HTMLDivElement>(null);
  const organizationDetailsRef = useRef<HTMLDivElement>(null);

  // Scroll to Individual details when expanded
  useEffect(() => {
    if (showIndividualDetails && individualDetailsRef.current) {
      setTimeout(() => {
        individualDetailsRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest'
        });
      }, 100);
    }
  }, [showIndividualDetails]);

  // Scroll to Organization details when expanded
  useEffect(() => {
    if (showOrganizationDetails && organizationDetailsRef.current) {
      setTimeout(() => {
        organizationDetailsRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest'
        });
      }, 100);
    }
  }, [showOrganizationDetails]);

  return (
    <div 
      className="min-h-screen flex flex-col relative"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      {/* Animated Background */}
      <AnimatedBackground />

      {/* Header */}
      <header className="relative z-10 border-b border-border/20 bg-background/30 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Logo className="h-10" />
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <LanguageToggle />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-8 md:py-12 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-8"
          >
            {/* Main Tagline */}
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 leading-tight">
              {isRTL 
                ? 'بوابتك للاعتمادات المهنية في مجال السلامة والصحة المهنية'
                : 'Your Gateway to Professional Accreditation in Occupational Safety & Health'
              }
            </h1>
            <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto">
              {isRTL
                ? 'المجلس الوطني للسلامة والصحة المهنية — تمكين المهنيين والمنشآت لرفع معايير السلامة بما يتوافق مع رؤية 2030'
                : 'National Council for Occupational Safety & Health — Empowering professionals and organizations to elevate safety standards aligned with Vision 2030'
              }
            </p>
          </motion.div>

          {/* Feature Cards Row */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <FeatureCard
              icon={Eye}
              titleAr="الرؤية"
              titleEn="Vision"
              isRTL={isRTL}
              delay={0.1}
            />
            <FeatureCard
              icon={ScrollText}
              titleAr="الرسالة"
              titleEn="Mission"
              isRTL={isRTL}
              delay={0.2}
            />
            <FeatureCard
              icon={Target}
              titleAr="الأهداف"
              titleEn="Goals"
              isRTL={isRTL}
              delay={0.3}
            />
          </div>

          {/* Role Selection Label */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-center mb-6"
          >
            <h2 className="text-xl font-semibold mb-2">
              {isRTL ? 'اختر نوع الخدمة' : 'Select Your Service'}
            </h2>
          </motion.div>

          {/* Persona Sections with Mockup Effect */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8"
          >
            {/* Individual Section */}
            <motion.div
              className="rounded-3xl overflow-hidden transition-all duration-300 liquid-glass p-6 md:p-8 ring-1 ring-primary/20 hover:ring-2 hover:ring-primary/30 h-full flex flex-col"
            >
              <SectionWithMockup
                title={
                  <span className="text-primary">
                    {isRTL ? 'الأفراد' : 'Individuals'}
                  </span>
                }
                description={
                  <>
                    <p className="mb-3">
                      {isRTL 
                        ? 'استكشف مساراتك المهنية واعتمد خبراتك في مجال السلامة والصحة المهنية مع شهادات معترف بها وطنياً'
                        : 'Explore your career pathways and certify your expertise in occupational safety and health with nationally recognized credentials'
                      }
                    </p>
                    <div className="grid grid-cols-2 gap-2 p-3 rounded-xl bg-muted/30 border border-border/30">
                      {individualBenefits.map((benefit, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-secondary flex-shrink-0" />
                          <span className="text-sm">{isRTL ? benefit.textAr : benefit.textEn}</span>
                        </div>
                      ))}
                    </div>
                  </>
                }
                primaryImageSrc={hse1}
                secondaryImageSrc={hse2}
                accentColor="primary"
                isRTL={isRTL}
                compact={true}
              />

              {/* Auth Buttons - Embedded in Individual Section */}
              <div className="mt-auto pt-4">
              <RoleAuthButtons 
                role="individual" 
                isRTL={isRTL} 
                accentColor="primary" 
              />

              {/* Learn More Toggle */}
              <div className="mt-4 flex justify-center">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowIndividualDetails(!showIndividualDetails)}
                  className="text-muted-foreground hover:text-primary gap-2"
                >
                  <span>{isRTL ? 'معرفة المزيد' : 'Learn More'}</span>
                  <ChevronDown className={cn(
                    "w-4 h-4 transition-transform duration-200",
                    showIndividualDetails && "rotate-180"
                  )} />
                </Button>
              </div>

              {/* Individuals Intro Card */}
              <div ref={individualDetailsRef}>
                <IndividualsIntroCard isOpen={showIndividualDetails} isRTL={isRTL} />
              </div>
              </div>
            </motion.div>

            {/* Organization Section */}
            <motion.div
              className="rounded-3xl overflow-hidden transition-all duration-300 liquid-glass p-6 md:p-8 ring-1 ring-secondary/20 hover:ring-2 hover:ring-secondary/30 h-full flex flex-col"
            >
              <SectionWithMockup
                title={
                  <span className="text-secondary">
                    {isRTL ? 'المنشآت' : 'Organizations'}
                  </span>
                }
                description={
                  <>
                    <p className="mb-3">
                      {isRTL 
                        ? 'أدِر اعتماد منشأتك وطور خدماتك في مجال السلامة والصحة المهنية مع الاعتراف الرسمي'
                        : "Manage your establishment's accreditation and develop your OSH services with official recognition"
                      }
                    </p>
                    <div className="grid grid-cols-2 gap-2 p-3 rounded-xl bg-muted/30 border border-border/30">
                      {organizationBenefits.map((benefit, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-tertiary flex-shrink-0" />
                          <span className="text-sm">{isRTL ? benefit.textAr : benefit.textEn}</span>
                        </div>
                      ))}
                    </div>
                  </>
                }
                primaryImageSrc={orgBuilding}
                secondaryImageSrc={hse1}
                reverseLayout={true}
                accentColor="secondary"
                isRTL={isRTL}
                compact={true}
              />

              {/* Auth Buttons - Embedded in Organization Section */}
              <div className="mt-auto pt-4">
                <RoleAuthButtons 
                  role="organization" 
                  isRTL={isRTL} 
                  accentColor="secondary" 
                />

                {/* Learn More Toggle */}
                <div className="mt-4 flex justify-center">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowOrganizationDetails(!showOrganizationDetails)}
                    className="text-muted-foreground hover:text-secondary gap-2"
                  >
                    <span>{isRTL ? 'معرفة المزيد' : 'Learn More'}</span>
                    <ChevronDown className={cn(
                      "w-4 h-4 transition-transform duration-200",
                      showOrganizationDetails && "rotate-180"
                    )} />
                  </Button>
                </div>

                {/* Organizations Intro Card */}
                <div ref={organizationDetailsRef}>
                  <OrganizationsIntroCard isOpen={showOrganizationDetails} isRTL={isRTL} />
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Why Choose NCOSH Section */}
          <WhyChooseSection isRTL={isRTL} />
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-6 border-t border-border/20 bg-background/30 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          {/* NCOSH Logo Watermark */}
          <div className="flex justify-center mb-4">
            <Logo className="h-8 opacity-30" />
          </div>
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p className="text-center md:text-start">
              © 2026 {isRTL ? 'المجلس الوطني للسلامة والصحة المهنية' : 'National Council for Occupational Safety and Health'}
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-foreground transition-colors">
                {isRTL ? 'الشروط والأحكام' : 'Terms & Conditions'}
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                {isRTL ? 'سياسة الخصوصية' : 'Privacy Policy'}
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                {isRTL ? 'الدعم الفني' : 'Technical Support'}
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
