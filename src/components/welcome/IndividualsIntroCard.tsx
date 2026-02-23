import { motion, AnimatePresence } from 'framer-motion';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

interface IndividualsIntroCardProps {
  isOpen: boolean;
  isRTL: boolean;
}

export function IndividualsIntroCard({
  isOpen,
  isRTL
}: IndividualsIntroCardProps) {
  const accordionItems = [{
    id: 'pathways',
    titleAr: 'المسارات',
    titleEn: 'Pathways',
    contentAr: 'مسارات متعددة تشمل الفنيين والمشرفين والمدراء. يتم تصميم كل مسار لتناسب المراحل المختلفة من المسيرة المهنية.',
    contentEn: 'Multiple pathways for technicians, supervisors, and managers. Each pathway is designed to suit different career stages.'
  }, {
    id: 'specializations',
    titleAr: 'التخصصات',
    titleEn: 'Specializations',
    contentAr: 'تخصصات متعددة تشمل الصحة المهنية، السلامة المهنية، التحقيق، سلامة العمليات، الاستشارات. تغطي جميع جوانب السلامة والصحة المهنية.',
    contentEn: 'Multiple specializations including occupational health, occupational safety, investigation, process safety, and consulting. Covering all aspects of OSH.'
  }, {
    id: 'services',
    titleAr: 'تطوير الخدمات',
    titleEn: 'Service Development',
    contentAr: 'تطوير الخدمات وربطها بنظام النقاط لقياس الأداء. يضمن التحسين المستمر والجودة العالية.',
    contentEn: 'Service development linked to a points system for performance measurement. Ensures continuous improvement and high quality.'
  }, {
    id: 'rewards',
    titleAr: 'نظام المكافآت والتميز',
    titleEn: 'Rewards & Excellence System',
    contentAr: 'تطوير نظام المكافآت والتميز المهني. يحتفل بالإنجازات المتميزة ويحفز على الأداء العالي.',
    contentEn: 'Development of rewards and professional excellence system. Celebrates outstanding achievements and motivates high performance.'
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
            {/* Vision Title */}
            <h3 className="text-lg font-bold mb-4 text-primary">
              {isRTL ? 'الرؤية الاستشرافية لنظام ترخيص واعتماد مزاولي خدمات السلامة والصحة المهنية' : 'Forward-Looking Vision for the National OSH Accreditation System'}
            </h3>

            {/* Vision Content */}
            <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
              {isRTL ? 'تهدف المنظومة الوطنية لاعتمادات السلامة والصحة المهنية إلى حوكمة كفاءة العامل البشري وتعزيز معايير السلامة والصحة المهنية بما يتماشى مع متطلبات سوق العمل والخدمات المرتبطة بما يتوافق مع رؤية 2030 لتطوير وتعزيز وخلق بيئة عمل آمنة.' : 'The National OSH Accreditation System aims to govern human workforce competency and enhance occupational safety and health standards in line with labor market requirements and related services, aligned with Vision 2030 to develop and create a safe work environment.'}
            </p>

            {/* Accordion Sections */}
            <Accordion type="single" collapsible={true} className="space-y-2">
              {accordionItems.map((item) => (
                <AccordionItem 
                  key={item.id} 
                  value={item.id} 
                  className="border border-border/30 rounded-lg bg-background/30 overflow-hidden"
                >
                  <AccordionTrigger className="px-4 py-3 hover:no-underline hover:bg-primary/5 transition-colors">
                    <span className="font-medium text-sm">
                      {isRTL ? item.titleAr : item.titleEn}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="px-4 pb-4">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {isRTL ? item.contentAr : item.contentEn}
                    </p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
