import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Building2, X } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type RoleType = 'individual' | 'organization';
type AuthMode = 'login' | 'signup';

interface RoleSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: AuthMode;
  isRTL: boolean;
}

export function RoleSelectionModal({ isOpen, onClose, mode, isRTL }: RoleSelectionModalProps) {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState<RoleType | null>(null);

  const handleContinue = () => {
    if (selectedRole) {
      const signupParam = mode === 'signup' ? '&signup=true' : '';
      navigate(`/login?role=${selectedRole}${signupParam}`);
      onClose();
    }
  };

  const handleRoleSelect = (role: RoleType) => {
    setSelectedRole(role);
  };

  const title = mode === 'login' 
    ? (isRTL ? 'مرحباً بعودتك!' : 'Welcome Back!')
    : (isRTL ? 'إنشاء حساب جديد' : 'Create an Account');

  const subtitle = mode === 'login'
    ? (isRTL ? 'اختر طريقة تسجيل الدخول' : 'Select how you\'d like to login')
    : (isRTL ? 'ما نوع الحساب؟' : 'What type of account?');

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md liquid-glass-modal border-border/30">
        <DialogTitle className="sr-only">{title}</DialogTitle>
        <div className="text-center mb-6">
          <motion.h2 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl font-bold mb-2"
          >
            {title}
          </motion.h2>
          <p className="text-muted-foreground">{subtitle}</p>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          {/* Individual Option */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleRoleSelect('individual')}
            className={cn(
              "p-4 rounded-xl text-center transition-all duration-300",
              selectedRole === 'individual'
                ? "liquid-glass-active"
                : "liquid-glass"
            )}
          >
            <div className={cn(
              "w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 transition-colors",
              selectedRole === 'individual'
                ? "bg-primary/40 text-primary-foreground"
                : "bg-primary/20 text-primary"
            )}>
              <User className="w-6 h-6" />
            </div>
            <h3 className="font-semibold mb-1">
              {isRTL ? 'الأفراد' : 'Individual'}
            </h3>
            <p className="text-xs text-muted-foreground">
              {isRTL ? 'الاعتماد الشخصي' : 'Personal accreditation'}
            </p>
          </motion.button>

          {/* Organization Option */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleRoleSelect('organization')}
            className={cn(
              "p-4 rounded-xl text-center transition-all duration-300",
              selectedRole === 'organization'
                ? "liquid-glass-active"
                : "liquid-glass"
            )}
          >
            <div className={cn(
              "w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 transition-colors",
              selectedRole === 'organization'
                ? "bg-primary/40 text-primary-foreground"
                : "bg-primary/20 text-primary"
            )}>
              <Building2 className="w-6 h-6" />
            </div>
            <h3 className="font-semibold mb-1">
              {isRTL ? 'المنشآت' : 'Organization'}
            </h3>
            <p className="text-xs text-muted-foreground">
              {isRTL ? 'إدارة المنشأة' : 'Establishment management'}
            </p>
          </motion.button>
        </div>

        <Button
          onClick={handleContinue}
          disabled={!selectedRole}
          className="w-full"
          size="lg"
        >
          {isRTL ? 'متابعة' : 'Continue'}
        </Button>
      </DialogContent>
    </Dialog>
  );
}
