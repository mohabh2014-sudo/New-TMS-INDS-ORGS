import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Eye, 
  Route, 
  GraduationCap, 
  Layers, 
  Settings, 
  Award,
  LogOut
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { useLanguage } from '@/contexts/LanguageContext';
import { useUser } from '@/contexts/UserContext';
import { LanguageToggle } from '@/components/LanguageToggle';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Logo } from '@/components/Logo';
import { AnimatedBackground } from '@/components/welcome/AnimatedBackground';
import { LandingHero } from '@/components/landing/LandingHero';
import { LandingSection } from '@/components/landing/LandingSection';
import { LandingCTA } from '@/components/landing/LandingCTA';

export default function LandingPage() {
  const { language } = useLanguage();
  const { isAuthenticated, user, logout } = useUser();
  const navigate = useNavigate();
  const isRTL = language === 'ar';

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  // Don't render if not authenticated
  if (!isAuthenticated) {
    return null;
  }

  const isOrganization = user?.userType === 'organization';

  // Content sections - same for both user types but can be customized
  const sections = [
    {
      icon: Eye,
      titleEn: 'Forward-Looking Vision',
      titleAr: 'الرؤية الاستشرافية',
      contentEn: isOrganization 
        ? 'NCOSH envisions a future where every organization maintains the highest standards of occupational safety and health. Our accreditation framework ensures that facilities meet rigorous criteria, fostering a culture of safety excellence across the Kingdom.'
        : 'NCOSH envisions a future where every professional in occupational safety and health is equipped with the highest standards of knowledge and practice. Our accreditation framework ensures that individuals meet rigorous criteria, fostering a culture of safety excellence across the Kingdom.',
      contentAr: isOrganization
        ? 'يتطلع المجلس الوطني للسلامة والصحة المهنية إلى مستقبل تحافظ فيه كل منشأة على أعلى معايير السلامة والصحة المهنية. يضمن إطار الاعتماد لدينا أن تستوفي المنشآت معايير صارمة، مما يعزز ثقافة التميز في السلامة في جميع أنحاء المملكة.'
        : 'يتطلع المجلس الوطني للسلامة والصحة المهنية إلى مستقبل يكون فيه كل متخصص في السلامة والصحة المهنية مجهزاً بأعلى معايير المعرفة والممارسة. يضمن إطار الاعتماد لدينا أن يستوفي الأفراد معايير صارمة، مما يعزز ثقافة التميز في السلامة في جميع أنحاء المملكة.'
    },
    {
      icon: Route,
      titleEn: 'Pathways',
      titleAr: 'المسارات',
      contentEn: isOrganization
        ? 'We offer multiple pathways to accreditation for different types of organizations, including healthcare facilities, consulting firms, training institutions, and e-learning providers. Each pathway is tailored to your organization\'s specific needs and requirements.'
        : 'We offer multiple pathways to accreditation, designed to accommodate diverse backgrounds and career stages. Whether you are starting your journey in OSH or seeking to advance your credentials, our structured pathways guide you through comprehensive assessment and certification processes.',
      contentAr: isOrganization
        ? 'نقدم مسارات متعددة للاعتماد لأنواع مختلفة من المنشآت، بما في ذلك المنشآت الصحية، والشركات الاستشارية، ومؤسسات التدريب، ومزودي التعلم الإلكتروني. كل مسار مصمم خصيصاً لاحتياجات ومتطلبات منشأتك.'
        : 'نقدم مسارات متعددة للاعتماد، مصممة لاستيعاب الخلفيات المتنوعة ومراحل المهنة المختلفة. سواء كنت تبدأ رحلتك في السلامة والصحة المهنية أو تسعى لتعزيز مؤهلاتك، فإن مساراتنا المنظمة ترشدك عبر عمليات التقييم والشهادة الشاملة.'
    },
    {
      icon: GraduationCap,
      titleEn: 'Specializations',
      titleAr: 'التخصصات',
      contentEn: 'Our accreditation covers a wide range of specializations including industrial safety, fire safety, environmental health, construction safety, and more. Each specialization has tailored requirements and competencies that ensure professionals are fully prepared for their specific domain.',
      contentAr: 'يغطي اعتمادنا مجموعة واسعة من التخصصات بما في ذلك السلامة الصناعية، وسلامة الحريق، والصحة البيئية، وسلامة البناء، وغيرها. لكل تخصص متطلبات وكفاءات مخصصة تضمن أن يكون المتخصصون مستعدين تماماً لمجالهم المحدد.'
    },
    {
      icon: Layers,
      titleEn: 'Levels',
      titleAr: 'المستويات',
      contentEn: isOrganization
        ? 'Our tiered accreditation system recognizes organizations at various levels of compliance and excellence. Each level reflects increasing commitment to safety standards, operational excellence, and contribution to the national OSH ecosystem.'
        : 'Our tiered accreditation system recognizes professionals at various levels of expertise—from entry-level practitioners to senior specialists and consultants. Each level reflects increasing competence, responsibility, and contribution to the field of occupational safety and health.',
      contentAr: isOrganization
        ? 'يعترف نظام الاعتماد المتدرج لدينا بالمنشآت على مستويات مختلفة من الامتثال والتميز. يعكس كل مستوى زيادة في الالتزام بمعايير السلامة والتميز التشغيلي والمساهمة في منظومة السلامة والصحة المهنية الوطنية.'
        : 'يعترف نظام الاعتماد المتدرج لدينا بالمتخصصين على مستويات مختلفة من الخبرة—من الممارسين المبتدئين إلى المتخصصين الأكفاء والاستشاريين. يعكس كل مستوى زيادة في الكفاءة والمسؤولية والمساهمة في مجال السلامة والصحة المهنية.'
    },
    {
      icon: Settings,
      titleEn: 'Service Development',
      titleAr: 'تطوير الخدمات',
      contentEn: 'We continuously enhance our services based on feedback and evolving industry standards. Our digital platform streamlines the application process, provides real-time status updates, and offers resources for continuous professional development.',
      contentAr: 'نعمل باستمرار على تحسين خدماتنا بناءً على التغذية الراجعة ومعايير الصناعة المتطورة. تعمل منصتنا الرقمية على تبسيط عملية التقديم، وتوفير تحديثات الحالة في الوقت الفعلي، وتقديم موارد للتطوير المهني المستمر.'
    },
    {
      icon: Award,
      titleEn: 'Incentive & Excellence System',
      titleAr: 'تطوير نظام المكافآت والتميز',
      contentEn: isOrganization
        ? 'Our recognition program celebrates outstanding achievements in organizational OSH practice. Top-performing organizations receive special designations, priority access to new programs, and visibility within the professional community.'
        : 'Our recognition program celebrates outstanding achievements in OSH practice. Top performers receive special designations, priority access to advanced training, and visibility within the professional community, motivating continuous improvement and excellence.',
      contentAr: isOrganization
        ? 'يحتفل برنامج التقدير لدينا بالإنجازات المتميزة في ممارسة السلامة والصحة المهنية المؤسسية. تحصل المنشآت المتميزة على تصنيفات خاصة، وأولوية الوصول إلى البرامج الجديدة، والظهور داخل المجتمع المهني.'
        : 'يحتفل برنامج التقدير لدينا بالإنجازات المتميزة في ممارسة السلامة والصحة المهنية. يحصل المتميزون على تصنيفات خاصة، وأولوية الوصول إلى التدريب المتقدم، والظهور داخل المجتمع المهني، مما يحفز التحسين المستمر والتميز.'
    }
  ];

  return (
    <div className="min-h-screen bg-background relative" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Animated Background */}
      <AnimatedBackground />

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-lg relative">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <Logo />
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle />
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleLogout}
                    className="hover:bg-destructive/10 hover:text-destructive"
                  >
                    <LogOut className="w-4 h-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{language === 'ar' ? 'تسجيل الخروج' : 'Logout'}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="relative z-10">
        <LandingHero />
      </div>

      {/* Content Sections */}
      <section className="container mx-auto px-4 py-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold mb-4">
            {language === 'ar' ? 'اكتشف إطار الاعتماد' : 'Discover Our Accreditation Framework'}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {language === 'ar' 
              ? 'نظام شامل مصمم لرفع معايير السلامة والصحة المهنية في المملكة'
              : 'A comprehensive system designed to elevate OSH standards across the Kingdom'}
          </p>
        </motion.div>

        <div className="grid gap-6 max-w-4xl mx-auto">
          {sections.map((section, index) => (
            <LandingSection
              key={section.titleEn}
              icon={section.icon}
              titleEn={section.titleEn}
              titleAr={section.titleAr}
              contentEn={section.contentEn}
              contentAr={section.contentAr}
              index={index}
            />
          ))}
        </div>
      </section>

      {/* CTA Section at Bottom */}
      <div className="relative z-10">
        <LandingCTA />
      </div>

      {/* Footer */}
      <footer className="border-t border-border/50 py-8 relative z-10">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>
            {language === 'ar' 
              ? '© 2024 المجلس الوطني للسلامة والصحة المهنية. جميع الحقوق محفوظة.'
              : '© 2024 National Council for Occupational Safety and Health. All rights reserved.'}
          </p>
        </div>
      </footer>
    </div>
  );
}
