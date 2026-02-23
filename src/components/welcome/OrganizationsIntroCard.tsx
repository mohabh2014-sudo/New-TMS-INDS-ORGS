import { motion, AnimatePresence } from 'framer-motion';
import { Landmark, TrendingUp, Handshake } from 'lucide-react';
import { StrategicObjectiveCard } from './StrategicObjectiveCard';

interface OrganizationsIntroCardProps {
  isOpen: boolean;
  isRTL: boolean;
}

export function OrganizationsIntroCard({
  isOpen,
  isRTL
}: OrganizationsIntroCardProps) {
  const strategicObjectives = [{
    icon: Landmark,
    titleAr: 'الحوكمة',
    titleEn: 'Governance',
    descAr: 'تعزيز الحوكمة من خلال اعتماد المنشآت وفق معايير موحدة',
    descEn: 'Strengthen governance through accrediting organizations according to unified standards'
  }, {
    icon: TrendingUp,
    titleAr: 'تحسين الأداء',
    titleEn: 'Performance',
    descAr: 'رفع القدرة التنافسية للمنشآت',
    descEn: 'Raise organizational competitiveness'
  }, {
    icon: Handshake,
    titleAr: 'تعزيز الثقة',
    titleEn: 'Trust',
    descAr: 'بين مقدمي الخدمات والمنتجات أفرادًا ومنشآت',
    descEn: 'Build trust between service providers'
  }];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }} 
          animate={{ opacity: 1, height: 'auto' }} 
          exit={{ opacity: 0, height: 0 }} 
          transition={{ duration: 0.4, ease: 'easeInOut' }} 
          className="overflow-hidden"
        >
          <div className="mt-6 p-6 rounded-xl liquid-glass border-primary/30" onClick={(e) => e.stopPropagation()}>
            {/* Title */}
            <h3 className="text-lg font-bold mb-4 text-primary">
              {isRTL ? 'المنشآت — مقدمة' : 'Organizations — Introduction'}
            </h3>

            {/* Introduction Content */}
            <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
              {isRTL ? 'يهدف نظام ترخيص واعتماد مقدمي ومزاولي خدمات السلامة والصحة المهنية، سواء كانوا أفرادًا أو منشآت، إلى ربط اعتماد المنشآت باعتماد الأفراد والخدمات المرتبطة بها، بما يضمن تكامل الأدوار، وتوحيد المعايير، والارتقاء بجودة خدمات ومنتجات السلامة والصحة المهنية على المستوى الوطني.' : 'The licensing and accreditation system for occupational safety and health service providers and practitioners, whether individuals or organizations, aims to link the accreditation of organizations to the accreditation of individuals and their associated services, ensuring the integration of roles, the unification of standards, and the elevation of the quality of occupational safety and health services and products at the national level.'}
            </p>

            {/* Benefits Section */}
            <div className="mb-6 p-4 rounded-lg bg-background/30 border border-border/20">
              <h4 className="font-semibold text-sm mb-3">
                {isRTL ? 'الفوائد المتوقعة:' : 'Expected Benefits:'}
              </h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>
                    {isRTL ? 'رفع جودة خدمات ومنتجات السلامة والصحة المهنية' : 'Raise the quality of OSH services and products'}
                  </span>
                </li>
              </ul>
            </div>

            {/* Strategic Objectives Title */}
            <h4 className="font-semibold text-sm mb-4">
              {isRTL ? 'الأهداف الاستراتيجية:' : 'Strategic Objectives:'}
            </h4>

            {/* Strategic Objective Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {strategicObjectives.map((obj, index) => (
                <StrategicObjectiveCard 
                  key={obj.titleEn} 
                  icon={obj.icon} 
                  titleAr={obj.titleAr} 
                  titleEn={obj.titleEn} 
                  descAr={obj.descAr} 
                  descEn={obj.descEn} 
                  isRTL={isRTL} 
                  delay={0.1 + index * 0.1} 
                />
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
