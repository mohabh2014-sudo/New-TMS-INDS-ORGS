import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Building2, X, Save, MapPin, Phone, Mail, Globe, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { DatePicker } from '@/components/ui/date-picker';
import { useLanguage } from '@/contexts/LanguageContext';
import { useUser } from '@/contexts/UserContext';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { format, parse, isValid } from 'date-fns';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface OrganizationInfoModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface EstablishmentData {
  nameEn: string;
  nameAr: string;
  crNumber: string;
  crExpiry: string;
  region: string;
  city: string;
  address: string;
  phone: string;
  email: string;
  website: string;
}

export function OrganizationInfoModal({ open, onOpenChange }: OrganizationInfoModalProps) {
  const { language } = useLanguage();
  const { user, updateProfile } = useUser();
  const { toast } = useToast();
  const isRTL = language === 'ar';

  const [formData, setFormData] = useState<EstablishmentData>({
    nameEn: 'Al-Salama Consulting Co.',
    nameAr: 'شركة السلامة للاستشارات',
    crNumber: '1012345678',
    crExpiry: '2027-12-30',
    region: 'Riyadh',
    city: 'Riyadh',
    address: 'Industrial Zone 2, Building 45',
    phone: '+966555000111',
    email: 'info@alsalama.sa',
    website: 'www.alsalama.sa',
  });

  const handleChange = (field: keyof EstablishmentData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    updateProfile({
      fullName: formData.nameEn,
      fullNameAr: formData.nameAr,
    });
    
    toast({
      title: isRTL ? 'تم الحفظ بنجاح' : 'Saved Successfully',
      description: isRTL 
        ? 'تم تحديث معلومات المنظمة' 
        : 'Organization information has been updated',
    });
    
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className={cn("flex items-center gap-2", isRTL && "flex-row-reverse")}>
            <Building2 className="w-5 h-5 text-primary" />
            {isRTL ? 'تحديث معلومات المنظمة' : 'Update Organization Information'}
          </DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="basic" className="w-full mt-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="basic">
              {isRTL ? 'الأساسية' : 'Basic'}
            </TabsTrigger>
            <TabsTrigger value="registration">
              {isRTL ? 'التسجيل' : 'Registration'}
            </TabsTrigger>
            <TabsTrigger value="contact">
              {isRTL ? 'الاتصال' : 'Contact'}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="basic" className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label className={cn("text-sm font-medium flex items-center gap-2", isRTL && "flex-row-reverse")}>
                <Building2 className="w-4 h-4 text-muted-foreground" />
                {isRTL ? 'اسم المنظمة (بالإنجليزية)' : 'Organization Name (English)'}
                <span className="text-destructive">*</span>
              </Label>
              <Input
                value={formData.nameEn}
                onChange={(e) => handleChange('nameEn', e.target.value)}
                placeholder="Al-Salama Consulting Co."
                dir="ltr"
              />
            </div>

            <div className="space-y-2">
              <Label className={cn("text-sm font-medium flex items-center gap-2", isRTL && "flex-row-reverse")}>
                <Building2 className="w-4 h-4 text-muted-foreground" />
                {isRTL ? 'اسم المنظمة (بالعربية)' : 'Organization Name (Arabic)'}
                <span className="text-destructive">*</span>
              </Label>
              <Input
                value={formData.nameAr}
                onChange={(e) => handleChange('nameAr', e.target.value)}
                placeholder="شركة السلامة للاستشارات"
                dir="rtl"
              />
            </div>
          </TabsContent>

          <TabsContent value="registration" className="space-y-4 mt-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className={cn("flex items-center gap-2", isRTL && "flex-row-reverse")}>
                  <FileText className="w-4 h-4 text-muted-foreground" />
                  {isRTL ? 'رقم السجل التجاري' : 'CR Number'}
                </Label>
                <Input
                  value={formData.crNumber}
                  onChange={(e) => handleChange('crNumber', e.target.value)}
                  placeholder="1012345678"
                  dir="ltr"
                />
              </div>

              <div className="space-y-2">
                <Label className={cn("text-sm font-medium flex items-center gap-2", isRTL && "flex-row-reverse")}>
                  <FileText className="w-4 h-4 text-muted-foreground" />
                  {isRTL ? 'تاريخ انتهاء السجل' : 'CR Expiry Date'}
                </Label>
                <DatePicker
                  value={formData.crExpiry ? (() => {
                    const parsed = parse(formData.crExpiry, 'yyyy-MM-dd', new Date());
                    return isValid(parsed) ? parsed : undefined;
                  })() : undefined}
                  onChange={(date) => handleChange('crExpiry', date ? format(date, 'yyyy-MM-dd') : '')}
                  placeholder={isRTL ? 'اختر التاريخ' : 'Select date'}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className={cn("flex items-center gap-2", isRTL && "flex-row-reverse")}>
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  {isRTL ? 'المنطقة' : 'Region'}
                </Label>
                <Input
                  value={formData.region}
                  onChange={(e) => handleChange('region', e.target.value)}
                  placeholder={isRTL ? "الرياض" : "Riyadh"}
                />
              </div>

              <div className="space-y-2">
                <Label className={cn("text-sm font-medium flex items-center gap-2", isRTL && "flex-row-reverse")}>
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  {isRTL ? 'المدينة' : 'City'}
                </Label>
                <Input
                  value={formData.city}
                  onChange={(e) => handleChange('city', e.target.value)}
                  placeholder={isRTL ? "الرياض" : "Riyadh"}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className={cn("text-sm font-medium flex items-center gap-2", isRTL && "flex-row-reverse")}>
                <MapPin className="w-4 h-4 text-muted-foreground" />
                {isRTL ? 'العنوان التفصيلي' : 'Detailed Address'}
              </Label>
              <Input
                value={formData.address}
                onChange={(e) => handleChange('address', e.target.value)}
                placeholder={isRTL ? "المنطقة الصناعية 2، مبنى 45" : "Industrial Zone 2, Building 45"}
              />
            </div>
          </TabsContent>

          <TabsContent value="contact" className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label className={cn("flex items-center gap-2", isRTL && "flex-row-reverse")}>
                <Phone className="w-4 h-4 text-muted-foreground" />
                {isRTL ? 'رقم الهاتف' : 'Phone Number'}
              </Label>
              <Input
                type="tel"
                value={formData.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                placeholder="+966555000111"
                dir="ltr"
                maxLength={15}
              />
            </div>

            <div className="space-y-2">
              <Label className={cn("flex items-center gap-2", isRTL && "flex-row-reverse")}>
                <Mail className="w-4 h-4 text-muted-foreground" />
                {isRTL ? 'البريد الإلكتروني' : 'Email'}
              </Label>
              <Input
                type="email"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                placeholder="info@company.sa"
                dir="ltr"
              />
            </div>

            <div className="space-y-2">
              <Label className={cn("flex items-center gap-2", isRTL && "flex-row-reverse")}>
                <Globe className="w-4 h-4 text-muted-foreground" />
                {isRTL ? 'الموقع الإلكتروني' : 'Website'}
              </Label>
              <Input
                value={formData.website}
                onChange={(e) => handleChange('website', e.target.value)}
                placeholder="www.company.sa"
                dir="ltr"
              />
            </div>
          </TabsContent>
        </Tabs>

        <div className={cn("flex gap-3 mt-6", isRTL && "flex-row-reverse")}>
          <Button variant="outline" onClick={() => onOpenChange(false)} className="flex-1">
            {isRTL ? 'إلغاء' : 'Cancel'}
          </Button>
          <Button onClick={handleSave} className="flex-1 gap-2">
            <Save className="w-4 h-4" />
            {isRTL ? 'حفظ التغييرات' : 'Save Changes'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
