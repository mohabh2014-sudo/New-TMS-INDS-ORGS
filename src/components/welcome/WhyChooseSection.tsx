import { motion } from 'framer-motion';
import { Award, Scale, Headset, TrendingUp } from 'lucide-react';

interface WhyChooseSectionProps {
  isRTL: boolean;
}

export function WhyChooseSection({ isRTL }: WhyChooseSectionProps) {
  const benefits = [
    {
      icon: Award,
      titleAr: 'معتمد وطنيا',
      titleEn: 'Nationally Recognized',
      descAr: 'شهادات معترف بها',
      descEn: 'Certified credentials'
    },
    {
      icon: Scale,
      titleAr: 'محتوى متخصص',
      titleEn: 'Expert Content',
      descAr: 'متوافق مع التشريعات الوطنية والمعايير الدولية',
      descEn: 'Compliant with national legislation and international standards'
    },
    {
      icon: Headset,
      titleAr: 'دعم متواصل',
      titleEn: '24/7 Support',
      descAr: 'على مدار الساعة',
      descEn: 'Round the clock'
    },
    {
      icon: TrendingUp,
      titleAr: 'التطوير المستمر',
      titleEn: 'Continuous Development',
      descAr: 'تحسين الكفاءات والمعايير بشكل دائم',
      descEn: 'Continuous improvement of competencies and standards'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="liquid-glass rounded-2xl p-6 mt-8"
    >
      <h3 className="text-lg font-semibold text-center mb-6">
        {isRTL ? 'مميزات الترخيص والاعتماد من المجلس الوطني للسلامة والصحة المهنية' : 'Benefits of Licensing and Accreditation from the National Council for Occupational Safety and Health'}
      </h3>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {benefits.map((benefit, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.6 + index * 0.1 }}
            className="text-center"
          >
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-2">
              <benefit.icon className="w-5 h-5 text-primary" />
            </div>
            <h4 className="text-sm font-medium mb-1">
              {isRTL ? benefit.titleAr : benefit.titleEn}
            </h4>
            <p className="text-xs text-muted-foreground">
              {isRTL ? benefit.descAr : benefit.descEn}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
