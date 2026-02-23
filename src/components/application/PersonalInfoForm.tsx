import { useLanguage } from '@/contexts/LanguageContext';
import { useUser } from '@/contexts/UserContext';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DatePicker } from '@/components/ui/date-picker';
import { User, CreditCard, Calendar, Phone, MapPin, Briefcase } from 'lucide-react';
import { format, parse, isValid } from 'date-fns';
import { motion } from 'framer-motion';

interface PersonalInfo {
  fullName: string;
  nationalId: string;
  dateOfBirth: string;
  region: string;
  phoneNumber: string;
  yearsOfExperience: string;
}

interface PersonalInfoFormProps {
  data: PersonalInfo;
  onChange: (data: PersonalInfo) => void;
  errors?: Partial<Record<keyof PersonalInfo, string>>;
}

const experienceOptions = [
  { value: '0', labelEn: 'Less than 1 year', labelAr: 'أقل من سنة' },
  { value: '1', labelEn: '1-2 years', labelAr: '1-2 سنوات' },
  { value: '3', labelEn: '3-5 years', labelAr: '3-5 سنوات' },
  { value: '6', labelEn: '6-10 years', labelAr: '6-10 سنوات' },
  { value: '11', labelEn: '11-15 years', labelAr: '11-15 سنوات' },
  { value: '16', labelEn: '16-20 years', labelAr: '16-20 سنة' },
  { value: '21', labelEn: 'More than 20 years', labelAr: 'أكثر من 20 سنة' },
];

export function PersonalInfoForm({ data, onChange, errors }: PersonalInfoFormProps) {
  const { language } = useLanguage();
  const { regions } = useUser();
  const isRTL = language === 'ar';

  const handleChange = (field: keyof PersonalInfo, value: string) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.1, ease: 'easeOut' }}
      className="glass-card p-6"
    >
      <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
        <User className="w-5 h-5 text-primary" />
        {isRTL ? 'المعلومات الشخصية' : 'Personal Information'}
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Full Name */}
        <div className="space-y-2">
          <Label htmlFor="fullName" className="flex items-center gap-2">
            <User className="w-4 h-4 text-muted-foreground" />
            {isRTL ? 'الاسم الكامل (كما في الهوية)' : 'Full Name (as per ID)'}
            <span className="text-destructive">*</span>
          </Label>
          <Input
            id="fullName"
            value={data.fullName}
            onChange={(e) => handleChange('fullName', e.target.value)}
            placeholder={data.fullName ? undefined : (isRTL ? 'أحمد حسن' : 'Ahmed Hassan')}
            className={errors?.fullName ? 'border-destructive' : ''}
            dir={isRTL ? 'rtl' : 'ltr'}
          />
          {errors?.fullName && (
            <p className="text-sm text-destructive">{errors.fullName}</p>
          )}
        </div>

        {/* National ID */}
        <div className="space-y-2">
          <Label htmlFor="nationalId" className="flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-muted-foreground" />
            {isRTL ? 'رقم الهوية الوطنية' : 'National ID Number'}
            <span className="text-destructive">*</span>
          </Label>
          <Input
            id="nationalId"
            value={data.nationalId}
            onChange={(e) => {
              const value = e.target.value.replace(/\D/g, '').slice(0, 10);
              handleChange('nationalId', value);
            }}
            placeholder={data.nationalId ? undefined : '10XXXXXXXX'}
            className={errors?.nationalId ? 'border-destructive' : ''}
            maxLength={10}
          />
          {errors?.nationalId && (
            <p className="text-sm text-destructive">{errors.nationalId}</p>
          )}
        </div>

        {/* Date of Birth */}
        <div className="space-y-2">
          <Label htmlFor="dateOfBirth" className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-muted-foreground" />
            {isRTL ? 'تاريخ الميلاد' : 'Date of Birth'}
            <span className="text-destructive">*</span>
          </Label>
          <DatePicker
            value={data.dateOfBirth ? (() => {
              const parsed = parse(data.dateOfBirth, 'yyyy-MM-dd', new Date());
              return isValid(parsed) ? parsed : undefined;
            })() : undefined}
            onChange={(date) => handleChange('dateOfBirth', date ? format(date, 'yyyy-MM-dd') : '')}
            placeholder={isRTL ? 'اختر تاريخ الميلاد' : 'Select date of birth'}
            disabled={(date) => date > new Date() || date < new Date('1900-01-01')}
            error={!!errors?.dateOfBirth}
          />
          {errors?.dateOfBirth && (
            <p className="text-sm text-destructive">{errors.dateOfBirth}</p>
          )}
        </div>

        {/* Region / City */}
        <div className="space-y-2">
          <Label htmlFor="region" className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-muted-foreground" />
            {isRTL ? 'المنطقة / المدينة' : 'Region / City'}
            <span className="text-destructive">*</span>
          </Label>
          <Select
            value={data.region}
            onValueChange={(value) => handleChange('region', value)}
          >
            <SelectTrigger 
              id="region"
              className={errors?.region ? 'border-destructive' : ''}
            >
              <SelectValue placeholder={isRTL ? 'اختر المنطقة' : 'Select Region'} />
            </SelectTrigger>
            <SelectContent className="bg-background border border-border z-50">
              {regions.map((region) => (
                <SelectItem key={region.code} value={region.code}>
                  {isRTL ? region.nameAr : region.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors?.region && (
            <p className="text-sm text-destructive">{errors.region}</p>
          )}
        </div>

        {/* Phone Number */}
        <div className="space-y-2">
          <Label htmlFor="phoneNumber" className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-muted-foreground" />
            {isRTL ? 'رقم الهاتف' : 'Phone Number'}
            <span className="text-destructive">*</span>
          </Label>
          <Input
            id="phoneNumber"
            type="tel"
            value={data.phoneNumber}
            onChange={(e) => handleChange('phoneNumber', e.target.value)}
            placeholder={data.phoneNumber ? undefined : '+966 5X XXX XXXX'}
            className={errors?.phoneNumber ? 'border-destructive' : ''}
            maxLength={15}
          />
          {errors?.phoneNumber && (
            <p className="text-sm text-destructive">{errors.phoneNumber}</p>
          )}
        </div>

        {/* Years of Experience */}
        <div className="space-y-2">
          <Label htmlFor="yearsOfExperience" className="flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-muted-foreground" />
            {isRTL ? 'سنوات الخبرة' : 'Years of Experience'}
            <span className="text-destructive">*</span>
          </Label>
          <Select
            value={data.yearsOfExperience}
            onValueChange={(value) => handleChange('yearsOfExperience', value)}
          >
            <SelectTrigger 
              id="yearsOfExperience"
              className={errors?.yearsOfExperience ? 'border-destructive' : ''}
            >
              <SelectValue placeholder={isRTL ? 'اختر سنوات الخبرة' : 'Select experience'} />
            </SelectTrigger>
            <SelectContent className="bg-background border border-border z-50">
              {experienceOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {isRTL ? option.labelAr : option.labelEn}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors?.yearsOfExperience && (
            <p className="text-sm text-destructive">{errors.yearsOfExperience}</p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
