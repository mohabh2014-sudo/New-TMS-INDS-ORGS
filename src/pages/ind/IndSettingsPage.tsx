import { motion } from 'framer-motion';
import { ArrowLeft, Settings, Key, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useNavigate } from 'react-router-dom';
import { PreferencesForm } from '@/components/settings/PreferencesForm';
import { SettingsSection } from '@/components/settings/SettingsSection';
import { AnimatedBackground } from '@/components/welcome/AnimatedBackground';
import { toast } from 'sonner';

export default function IndSettingsPage() {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const isRTL = language === 'ar';

  const handleChangePassword = () => {
    toast.info(isRTL ? 'ستتوفر وظيفة تغيير كلمة المرور قريباً' : 'Password change functionality will be available soon');
  };

  const handleDeleteAccount = () => {
    toast.error(isRTL ? 'لا يمكن التراجع عن هذا الإجراء. يرجى التواصل مع الدعم.' : 'This action cannot be undone. Please contact support.');
  };

  return (
    <div className="min-h-screen bg-background relative">
      <AnimatedBackground />
      <div className="relative z-10 container mx-auto px-4 py-6 max-w-3xl">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => navigate('/ind/profile')}
          className="mb-6"
        >
          <ArrowLeft className={`w-4 h-4 ${isRTL ? 'ms-2 rotate-180' : 'me-2'}`} />
          {isRTL ? 'العودة للملف الشخصي' : 'Back to Profile'}
        </Button>

        {/* Page Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Settings className="w-5 h-5 text-primary" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">
              {isRTL ? 'الإعدادات' : 'Settings'}
            </h1>
          </div>
          <p className="text-muted-foreground">
            {isRTL ? 'تخصيص تجربتك وإدارة حسابك' : 'Customize your experience and manage your account'}
          </p>
        </motion.div>

        {/* Settings Content */}
        <div className="space-y-6">
          <PreferencesForm />

          {/* Account Section */}
          <SettingsSection
            title={isRTL ? 'الحساب' : 'Account'}
            description={isRTL ? 'إدارة أمان حسابك وبياناتك' : 'Manage your account security and data'}
            icon={Key}
          >
            {/* Change Password */}
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">{isRTL ? 'تغيير كلمة المرور' : 'Change Password'}</p>
                <p className="text-sm text-muted-foreground">
                  {isRTL ? 'تحديث كلمة مرور حسابك' : 'Update your account password'}
                </p>
              </div>
              <Button variant="outline" onClick={handleChangePassword}>
                {isRTL ? 'تغيير' : 'Change'}
              </Button>
            </div>

            {/* Delete Account */}
            <div className="flex items-center justify-between pt-4 border-t">
              <div>
                <p className="font-medium text-destructive">
                  {isRTL ? 'حذف الحساب' : 'Delete Account'}
                </p>
                <p className="text-sm text-muted-foreground">
                  {isRTL ? 'حذف حسابك وبياناتك نهائياً' : 'Permanently delete your account and data'}
                </p>
              </div>
              <Button variant="destructive" onClick={handleDeleteAccount}>
                <Trash2 className="w-4 h-4 me-2" />
                {isRTL ? 'حذف' : 'Delete'}
              </Button>
            </div>
          </SettingsSection>
        </div>
      </div>
    </div>
  );
}
