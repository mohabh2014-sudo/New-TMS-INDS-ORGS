import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useUser } from '@/contexts/UserContext';
import { OrganizationInfoModal } from './OrganizationInfoModal';
import { Building2, Edit, MapPin, Phone, Mail, Globe, FileText, Calendar } from 'lucide-react';

export function OrganizationInfoSection() {
  const { language, isRTL } = useLanguage();
  const { user } = useUser();
  const [showEditModal, setShowEditModal] = useState(false);

  // Mock establishment data - in real app, this would come from user context or API
  const establishmentData = {
    nameEn: user?.fullName || 'Al-Salama Consulting Co.',
    nameAr: 'شركة السلامة للاستشارات',
    crNumber: '1012345678',
    crExpiry: '2027-12-30',
    region: isRTL ? 'الرياض' : 'Riyadh',
    city: isRTL ? 'الرياض' : 'Riyadh',
    address: isRTL ? 'حي العليا، شارع التحلية، مبنى 123' : 'Al Olaya District, Tahlia Street, Building 123',
    phone: '+966555000111',
    email: 'info@alsalama.sa',
    website: 'www.alsalama.sa',
  };

  const infoRows = [
    {
      icon: Building2,
      labelEn: 'Organization Name (EN)',
      labelAr: 'اسم المنظمة (إنجليزي)',
      value: establishmentData.nameEn,
    },
    {
      icon: Building2,
      labelEn: 'Organization Name (AR)',
      labelAr: 'اسم المنظمة (عربي)',
      value: establishmentData.nameAr,
    },
    {
      icon: FileText,
      labelEn: 'Commercial Registration',
      labelAr: 'السجل التجاري',
      value: establishmentData.crNumber,
    },
    {
      icon: Calendar,
      labelEn: 'CR Expiry Date',
      labelAr: 'تاريخ انتهاء السجل',
      value: new Date(establishmentData.crExpiry).toLocaleDateString(language === 'ar' ? 'ar-SA' : 'en-US'),
    },
    {
      icon: MapPin,
      labelEn: 'Region / City',
      labelAr: 'المنطقة / المدينة',
      value: `${establishmentData.region} / ${establishmentData.city}`,
    },
    {
      icon: MapPin,
      labelEn: 'Address',
      labelAr: 'العنوان',
      value: establishmentData.address,
    },
    {
      icon: Phone,
      labelEn: 'Phone',
      labelAr: 'الهاتف',
      value: establishmentData.phone,
    },
    {
      icon: Mail,
      labelEn: 'Email',
      labelAr: 'البريد الإلكتروني',
      value: establishmentData.email,
    },
    {
      icon: Globe,
      labelEn: 'Website',
      labelAr: 'الموقع الإلكتروني',
      value: establishmentData.website,
    },
  ];

  return (
    <>
      <Card className="glass-card">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Building2 className="w-5 h-5 text-primary" />
            {isRTL ? 'معلومات المنظمة' : 'Organization Information'}
          </CardTitle>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => setShowEditModal(true)}
            className="gap-2"
          >
            <Edit className="w-4 h-4" />
            {isRTL ? 'تعديل' : 'Edit'}
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            {infoRows.map((row, idx) => (
              <div 
                key={idx} 
                className="flex items-start gap-3 py-2 border-b border-border/30 last:border-0"
              >
                <row.icon className="w-4 h-4 text-muted-foreground shrink-0 mt-1" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-muted-foreground mb-0.5">
                    {isRTL ? row.labelAr : row.labelEn}
                  </p>
                  <p className="text-sm font-medium truncate">
                    {row.value}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 p-3 bg-muted/30 rounded-lg">
            <p className="text-xs text-muted-foreground">
            {isRTL 
              ? 'هذه المعلومات مأخوذة من ملف منظمتك. اضغط على "تعديل" لتحديث أي معلومات.'
              : 'This information is pulled from your organization profile. Click "Edit" to update any details.'
              }
            </p>
          </div>
        </CardContent>
      </Card>

      <OrganizationInfoModal 
        open={showEditModal} 
        onOpenChange={setShowEditModal}
      />
    </>
  );
}
