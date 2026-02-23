import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, PartyPopper, ArrowRight, ArrowLeft, CreditCard, Building2, Award, Download } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

interface OrganizationApprovalCardProps {
  organizationName: string;
  trackName: string;
  accreditationNumber?: string;
  validityYears?: number;
  onProceedToPayment: () => void;
}

export function OrganizationApprovalCard({ 
  organizationName, 
  trackName, 
  accreditationNumber = 'ACC-ORG-2026-0042',
  validityYears = 3,
  onProceedToPayment 
}: OrganizationApprovalCardProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  const Arrow = isRTL ? ArrowLeft : ArrowRight;
  
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    setShowConfetti(true);
    const timer = setTimeout(() => setShowConfetti(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  const benefits = [
    {
      icon: Award,
      titleEn: 'Official NCOSH Accreditation',
      titleAr: 'اعتماد رسمي من المجلس الوطني',
      descriptionEn: 'Your organization is now officially recognized',
      descriptionAr: 'منشأتك الآن معترف بها رسميًا',
    },
    {
      icon: Building2,
      titleEn: 'Enhanced Credibility',
      titleAr: 'مصداقية معززة',
      descriptionEn: 'Demonstrate your commitment to OSH standards',
      descriptionAr: 'أظهر التزامك بمعايير السلامة والصحة المهنية',
    },
    {
      icon: Download,
      titleEn: 'Digital Certificate',
      titleAr: 'شهادة رقمية',
      descriptionEn: 'Download your official accreditation certificate',
      descriptionAr: 'حمّل شهادة الاعتماد الرسمية',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="relative"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      {/* Confetti Animation */}
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ 
                top: -20, 
                left: `${Math.random() * 100}%`,
                rotate: 0,
                scale: 1
              }}
              animate={{ 
                top: '100%',
                rotate: Math.random() * 360,
                scale: Math.random() * 0.5 + 0.5
              }}
              transition={{ 
                duration: Math.random() * 2 + 1,
                delay: Math.random() * 0.5,
                ease: 'easeIn'
              }}
              className={cn(
                'absolute w-3 h-3 rounded-sm',
                ['bg-primary', 'bg-tertiary', 'bg-warning', 'bg-secondary'][i % 4]
              )}
            />
          ))}
        </div>
      )}

      {/* Main Celebration Card */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
        className="glass-card border-2 border-tertiary/30 p-8 text-center mb-6"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.4, type: 'spring', stiffness: 300 }}
          className="w-24 h-24 rounded-full bg-tertiary/10 flex items-center justify-center mx-auto mb-6"
        >
          <Building2 className="w-14 h-14 text-tertiary" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center justify-center gap-2 mb-2">
            <PartyPopper className="w-6 h-6 text-warning" />
            <h2 className="text-2xl font-bold text-tertiary">
              {isRTL ? 'تهانينا!' : 'Congratulations!'}
            </h2>
            <PartyPopper className="w-6 h-6 text-warning scale-x-[-1]" />
          </div>
          
          <p className="text-xl font-semibold text-foreground mb-1">
            {organizationName}
          </p>
          
          <p className="text-lg text-foreground mb-4">
            {isRTL 
              ? 'تم اعتماد منشأتكم رسميًا!' 
              : 'Your organization has been officially accredited!'}
          </p>
          
          <div className="inline-flex flex-col items-center gap-2 p-4 bg-muted/30 rounded-lg">
            <p className="text-sm text-muted-foreground">
              {isRTL ? 'المسار' : 'Track'}: <span className="font-medium text-foreground">{trackName}</span>
            </p>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="text-sm">
                {isRTL ? 'رقم الاعتماد' : 'Accreditation #'}: {accreditationNumber}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">
              {isRTL ? 'الصلاحية' : 'Valid for'}: <span className="font-medium text-foreground">{validityYears} {isRTL ? 'سنوات' : 'years'}</span>
            </p>
          </div>
        </motion.div>
      </motion.div>

      {/* Benefits Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="glass-card p-6 mb-6"
      >
        <h3 className="text-lg font-semibold mb-4">
          {isRTL ? 'مزايا الاعتماد' : 'Accreditation Benefits'}
        </h3>
        
        <div className="space-y-4">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                className="flex items-center gap-4"
              >
                <div className="w-10 h-10 rounded-full bg-tertiary/10 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-tertiary" />
                </div>
                <div className="flex-1">
                  <span className="font-medium">
                    {isRTL ? benefit.titleAr : benefit.titleEn}
                  </span>
                  <p className="text-sm text-muted-foreground">
                    {isRTL ? benefit.descriptionAr : benefit.descriptionEn}
                  </p>
                </div>
                <CheckCircle className="w-5 h-5 text-tertiary flex-shrink-0" />
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* CTA Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
      >
        <Button onClick={onProceedToPayment} size="lg" className="w-full">
          <CreditCard className="w-4 h-4 me-2" />
          {isRTL ? 'دفع رسوم الشهادة وتنزيلها' : 'Pay Certificate Fee & Download'}
          <Arrow className="w-4 h-4 ms-2" />
        </Button>
      </motion.div>
    </motion.div>
  );
}
