import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useLanguage } from '@/contexts/LanguageContext';
import { User, Mail, Phone, Briefcase, CreditCard } from 'lucide-react';

interface AuthorizedPerson {
  name: string;
  nationalId: string;
  position: string;
  email: string;
  phone: string;
}

interface AuthorizedPersonFormProps {
  data: AuthorizedPerson;
  onChange: (data: AuthorizedPerson) => void;
  errors?: Partial<Record<keyof AuthorizedPerson, string>>;
}

export function AuthorizedPersonForm({ data, onChange, errors }: AuthorizedPersonFormProps) {
  const { language, isRTL } = useLanguage();

  const handleChange = (field: keyof AuthorizedPerson) => (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange({ ...data, [field]: e.target.value });
  };

  const fields = [
    {
      id: 'name' as const,
      icon: User,
      labelEn: 'Full Name',
      labelAr: 'الاسم الكامل',
      placeholderEn: 'Enter authorized person\'s full name',
      placeholderAr: 'أدخل الاسم الكامل للشخص المفوض',
      type: 'text',
    },
    {
      id: 'nationalId' as const,
      icon: CreditCard,
      labelEn: 'National ID',
      labelAr: 'رقم الهوية الوطنية',
      placeholderEn: '10-digit National ID',
      placeholderAr: 'رقم الهوية المكون من 10 أرقام',
      type: 'text',
      maxLength: 10,
      pattern: '[0-9]*',
    },
    {
      id: 'position' as const,
      icon: Briefcase,
      labelEn: 'Position / Title',
      labelAr: 'المنصب / اللقب الوظيفي',
      placeholderEn: 'e.g., Safety Director, OSH Manager',
      placeholderAr: 'مثال: مدير السلامة، مدير الصحة المهنية',
      type: 'text',
    },
    {
      id: 'email' as const,
      icon: Mail,
      labelEn: 'Email Address',
      labelAr: 'البريد الإلكتروني',
      placeholderEn: 'email@organization.com',
      placeholderAr: 'email@organization.com',
      type: 'email',
    },
    {
      id: 'phone' as const,
      icon: Phone,
      labelEn: 'Phone Number',
      labelAr: 'رقم الهاتف',
      placeholderEn: '+966 5XX XXX XXXX',
      placeholderAr: '+966 5XX XXX XXXX',
      type: 'tel',
      maxLength: 15,
    },
  ];

  return (
    <Card className="glass-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <User className="w-5 h-5 text-primary" />
          {isRTL ? 'بيانات الشخص المفوض' : 'Authorized Person Details'}
        </CardTitle>
        <p className="text-sm text-muted-foreground mt-1">
          {isRTL 
            ? 'أدخل بيانات الشخص المخول بتمثيل المنظمة في هذا الطلب'
            : 'Enter details of the person authorized to represent the organization in this application'
          }
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4">
          {fields.map((field) => (
            <div key={field.id} className="space-y-2">
              <Label 
                htmlFor={field.id} 
                className="flex items-center gap-2 text-sm font-medium"
              >
                <field.icon className="w-4 h-4 text-muted-foreground" />
                {isRTL ? field.labelAr : field.labelEn}
                <span className="text-destructive">*</span>
              </Label>
              <Input
                id={field.id}
                type={field.type}
                value={data[field.id]}
                onChange={handleChange(field.id)}
                placeholder={isRTL ? field.placeholderAr : field.placeholderEn}
                maxLength={field.maxLength}
                pattern={field.pattern}
                className={errors?.[field.id] ? 'border-destructive' : ''}
                dir={field.id === 'email' ? 'ltr' : undefined}
              />
              {errors?.[field.id] && (
                <p className="text-sm text-destructive">{errors[field.id]}</p>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
