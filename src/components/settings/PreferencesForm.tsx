import { Globe, Moon, Mail } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { SettingsSection } from './SettingsSection';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTheme } from 'next-themes';

export function PreferencesForm() {
  const { language, setLanguage } = useLanguage();
  const { theme, setTheme } = useTheme();
  const isRTL = language === 'ar';

  return (
    <div className="space-y-6">
      {/* Appearance */}
      <SettingsSection
        title={isRTL ? 'المظهر' : 'Appearance'}
        description={isRTL ? 'تخصيص شكل ومظهر التطبيق' : 'Customize how the app looks and feels'}
        icon={Globe}
      >
        {/* Language */}
        <div className="flex items-center justify-between">
          <div>
            <Label className="text-base">{isRTL ? 'اللغة' : 'Language'}</Label>
            <p className="text-sm text-muted-foreground">
              {isRTL ? 'اختر لغتك المفضلة' : 'Choose your preferred language'}
            </p>
          </div>
          <Select value={language} onValueChange={(v) => setLanguage(v as 'en' | 'ar')}>
            <SelectTrigger className="w-[150px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="en">English</SelectItem>
              <SelectItem value="ar">العربية</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Theme */}
        <div className="flex items-center justify-between">
          <div>
            <Label className="text-base">{isRTL ? 'السمة' : 'Theme'}</Label>
            <p className="text-sm text-muted-foreground">
              {isRTL ? 'اختر الوضع الفاتح أو الداكن' : 'Choose light or dark mode'}
            </p>
          </div>
          <Select value={theme} onValueChange={setTheme}>
            <SelectTrigger className="w-[150px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="light">{isRTL ? 'فاتح' : 'Light'}</SelectItem>
              <SelectItem value="dark">{isRTL ? 'داكن' : 'Dark'}</SelectItem>
              <SelectItem value="system">{isRTL ? 'النظام' : 'System'}</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </SettingsSection>

      {/* Notifications */}
      <SettingsSection
        title={isRTL ? 'الإشعارات' : 'Notifications'}
        description={isRTL ? 'إدارة طريقة استلام التحديثات' : 'Manage how you receive updates'}
        icon={Mail}
      >
        {/* Email Notifications */}
        <div className="flex items-center justify-between">
          <div>
            <Label className="text-base">{isRTL ? 'إشعارات البريد الإلكتروني' : 'Email Notifications'}</Label>
            <p className="text-sm text-muted-foreground">
              {isRTL ? 'استلام التحديثات عبر البريد الإلكتروني' : 'Receive updates via email'}
            </p>
          </div>
          <Switch defaultChecked />
        </div>

        {/* SMS Notifications */}
        <div className="flex items-center justify-between">
          <div>
            <Label className="text-base">{isRTL ? 'إشعارات الرسائل النصية' : 'SMS Notifications'}</Label>
            <p className="text-sm text-muted-foreground">
              {isRTL ? 'استلام التحديثات عبر الرسائل النصية' : 'Receive updates via SMS'}
            </p>
          </div>
          <Switch />
        </div>
      </SettingsSection>
    </div>
  );
}
