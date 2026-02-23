import { useLanguage } from '@/contexts/LanguageContext';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { ShieldCheck, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

interface DeclarationCheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  error?: string;
  isOrganization?: boolean;
}

export function DeclarationCheckbox({ checked, onChange, error, isOrganization = false }: DeclarationCheckboxProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  const individualDeclarationEn = 'By proceeding, I confirm that all provided information and documents are true and accurate. I understand that a non-refundable review fee will be charged for verification. I consent to NCOSH reviewing my submitted documents in accordance with regulatory requirements.';
  
  const individualDeclarationAr = 'بالمتابعة، أؤكد أن جميع المعلومات والمستندات المقدمة صحيحة ودقيقة. أفهم أنه سيتم فرض رسوم مراجعة غير قابلة للاسترداد للتحقق. أوافق على قيام المجلس الوطني للسلامة والصحة المهنية بمراجعة المستندات المقدمة وفقًا للمتطلبات التنظيمية.';

  const organizationDeclarationEn = 'I, as the authorized representative of the organization, confirm that all information and documents provided are true and accurate. I understand that a non-refundable review fee will be charged for verification. The organization commits to maintaining OSH standards and complying with all regulatory requirements set by NCOSH.';
  
  const organizationDeclarationAr = 'أنا، بصفتي الممثل المفوض للمنشأة، أؤكد أن جميع المعلومات والمستندات المقدمة صحيحة ودقيقة. أفهم أنه سيتم فرض رسوم مراجعة غير قابلة للاسترداد للتحقق. تلتزم المنشأة بالحفاظ على معايير السلامة والصحة المهنية والامتثال لجميع المتطلبات التنظيمية التي يحددها المجلس الوطني للسلامة والصحة المهنية.';

  const declarationText = isOrganization
    ? (isRTL ? organizationDeclarationAr : organizationDeclarationEn)
    : (isRTL ? individualDeclarationAr : individualDeclarationEn);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.3, ease: 'easeOut' }}
      className={`glass-card p-6 ${error ? 'border-destructive' : ''}`}
    >
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <ShieldCheck className="w-5 h-5 text-primary" />
        {isRTL ? 'الإقرار والتأكيد' : 'Declaration & Confirmation'}
      </h3>

      <div className="space-y-4">
        {/* Declaration Text */}
        <div className="p-4 bg-muted/30 rounded-lg border border-border/50">
          <p className="text-sm leading-relaxed text-foreground">
            {declarationText}
          </p>
        </div>

        {/* Checkbox */}
        <div className="flex items-start gap-3">
          <Checkbox
            id="declaration"
            checked={checked}
            onCheckedChange={(checked) => onChange(checked as boolean)}
            className="mt-0.5"
          />
          <Label 
            htmlFor="declaration" 
            className="text-sm leading-relaxed cursor-pointer font-medium"
          >
            {isRTL 
              ? 'لقد قرأت وأوافق على الإقرار والتأكيد.'
              : 'I have read and agree to the Declaration & Confirmation.'
            }
          </Label>
        </div>

        {error && (
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm text-destructive flex items-center gap-1"
          >
            <AlertCircle className="w-4 h-4" />
            {error}
          </motion.p>
        )}
      </div>
    </motion.div>
  );
}
