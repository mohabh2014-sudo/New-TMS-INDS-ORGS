import { useState } from 'react';
import { motion } from 'framer-motion';
import { Save, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useLanguage } from '@/contexts/LanguageContext';
import { useUser, User, Region } from '@/contexts/UserContext';

interface ProfileFormProps {
  user: User;
  onSave: (updates: Partial<User>) => void;
  onCancel: () => void;
  isEditing: boolean;
}

export function ProfileForm({ user, onSave, onCancel, isEditing }: ProfileFormProps) {
  const { language } = useLanguage();
  const { countries, regions } = useUser();
  const isRTL = language === 'ar';

  const [formData, setFormData] = useState({
    fullName: user.fullName,
    fullNameAr: user.fullNameAr || '',
    mobileNumber: user.mobileNumber,
    country: user.country,
    region: user.region || '',
    yearsOfExperience: user.yearsOfExperience?.toString() || '',
  });

  const experienceOptions = [
    { value: '0', labelEn: 'Less than 1 year', labelAr: 'أقل من سنة' },
    { value: '1', labelEn: '1-2 years', labelAr: '1-2 سنوات' },
    { value: '3', labelEn: '3-5 years', labelAr: '3-5 سنوات' },
    { value: '6', labelEn: '6-10 years', labelAr: '6-10 سنوات' },
    { value: '11', labelEn: '11-15 years', labelAr: '11-15 سنوات' },
    { value: '16', labelEn: '16-20 years', labelAr: '16-20 سنة' },
    { value: '21', labelEn: 'More than 20 years', labelAr: 'أكثر من 20 سنة' },
  ];

  const handleSave = () => {
    onSave({
      fullName: formData.fullName,
      fullNameAr: formData.fullNameAr,
      mobileNumber: formData.mobileNumber,
      country: formData.country,
      region: formData.region,
      yearsOfExperience: formData.yearsOfExperience ? parseInt(formData.yearsOfExperience) : undefined,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-6"
    >
      <h3 className="text-lg font-semibold mb-4">
        {isRTL ? 'المعلومات الشخصية' : 'Personal Information'}
      </h3>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Full Name (English) */}
        <div className="space-y-2">
          <Label htmlFor="fullName">
            {isRTL ? 'الاسم الكامل' : 'Full Name'} (English)
          </Label>
          <Input
            id="fullName"
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            disabled={!isEditing}
          />
        </div>

        {/* Full Name (Arabic) */}
        <div className="space-y-2">
          <Label htmlFor="fullNameAr">
            الاسم الكامل (العربية)
          </Label>
          <Input
            id="fullNameAr"
            value={formData.fullNameAr}
            onChange={(e) => setFormData({ ...formData, fullNameAr: e.target.value })}
            disabled={!isEditing}
            dir="rtl"
          />
        </div>

        {/* Email (Read-only) */}
        <div className="space-y-2">
          <Label htmlFor="email">
            {isRTL ? 'البريد الإلكتروني' : 'Email Address'}
          </Label>
          <Input
            id="email"
            value={user.email}
            disabled
            className="bg-muted/50"
          />
          <p className="text-xs text-muted-foreground">
            {isRTL ? 'لا يمكن تغيير البريد الإلكتروني' : 'Email cannot be changed'}
          </p>
        </div>

        {/* Mobile Number */}
        <div className="space-y-2">
          <Label htmlFor="mobile">
            {isRTL ? 'رقم الجوال' : 'Mobile Number'}
          </Label>
          <Input
            id="mobile"
            type="tel"
            value={formData.mobileNumber}
            onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
            disabled={!isEditing}
            maxLength={15}
          />
        </div>

        {/* Country */}
        <div className="space-y-2">
          <Label>{isRTL ? 'الدولة' : 'Country'}</Label>
          <Select
            value={formData.country}
            onValueChange={(value) => setFormData({ ...formData, country: value })}
            disabled={!isEditing}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {countries.map((country) => (
                <SelectItem key={country.code} value={country.code}>
                  {isRTL ? country.nameAr : country.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Region / City */}
        <div className="space-y-2">
          <Label>{isRTL ? 'المنطقة / المدينة' : 'Region / City'}</Label>
          <Select
            value={formData.region}
            onValueChange={(value) => setFormData({ ...formData, region: value })}
            disabled={!isEditing}
          >
            <SelectTrigger>
              <SelectValue placeholder={isRTL ? 'اختر المنطقة' : 'Select Region'} />
            </SelectTrigger>
            <SelectContent>
              {regions.map((region: Region) => (
                <SelectItem key={region.code} value={region.code}>
                  {isRTL ? region.nameAr : region.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Years of Experience */}
        <div className="space-y-2">
          <Label>{isRTL ? 'سنوات الخبرة' : 'Years of Experience'}</Label>
          <Select
            value={formData.yearsOfExperience}
            onValueChange={(value) => setFormData({ ...formData, yearsOfExperience: value })}
            disabled={!isEditing}
          >
            <SelectTrigger>
              <SelectValue placeholder={isRTL ? 'اختر سنوات الخبرة' : 'Select experience'} />
            </SelectTrigger>
            <SelectContent>
              {experienceOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {isRTL ? option.labelAr : option.labelEn}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Account Type & Status */}
      <div className="mt-6 p-4 bg-muted/30 rounded-lg">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <p className="text-sm text-muted-foreground">
              {isRTL ? 'نوع الحساب' : 'Account Type'}
            </p>
            <p className="font-medium capitalize">{user.userType}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">
              {isRTL ? 'حالة الاعتماد' : 'Accreditation Status'}
            </p>
            <p className="font-medium capitalize">{user.accreditationStatus}</p>
          </div>
        </div>
      </div>

      {/* Actions */}
      {isEditing && (
        <div className="flex gap-3 mt-6">
          <Button onClick={handleSave} className="flex-1">
            <Save className="w-4 h-4 me-2" />
            {isRTL ? 'حفظ التغييرات' : 'Save Changes'}
          </Button>
          <Button variant="outline" onClick={onCancel}>
            <X className="w-4 h-4 me-2" />
            {isRTL ? 'إلغاء' : 'Cancel'}
          </Button>
        </div>
      )}
    </motion.div>
  );
}
