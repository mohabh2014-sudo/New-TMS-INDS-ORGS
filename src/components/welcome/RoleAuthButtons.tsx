import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { KeyRound, UserPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface RoleAuthButtonsProps {
  role: 'individual' | 'organization';
  isRTL: boolean;
  accentColor?: 'primary' | 'secondary';
}

export function RoleAuthButtons({ role, isRTL, accentColor = 'primary' }: RoleAuthButtonsProps) {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate(`/login?role=${role}`);
  };

  const handleSignUp = () => {
    navigate(`/login?role=${role}&signup=true`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.1 }}
      className={cn(
        "mt-6 p-6 rounded-xl border",
        accentColor === 'primary' 
          ? "bg-primary/5 border-primary/20" 
          : "bg-secondary/5 border-secondary/20"
      )}
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex flex-col sm:flex-row gap-4 justify-center mb-4">
        <Button
          size="lg"
          onClick={handleLogin}
          className={cn(
            "min-w-[140px] gap-2",
            accentColor === 'secondary' && "bg-secondary text-secondary-foreground hover:bg-secondary/90"
          )}
        >
          <KeyRound className="w-4 h-4" />
          {isRTL ? 'تسجيل الدخول' : 'Login'}
        </Button>
        <Button
          size="lg"
          variant="outline"
          onClick={handleSignUp}
          className={cn(
            "min-w-[140px] gap-2",
            accentColor === 'primary' 
              ? "border-primary/30 hover:bg-primary/10" 
              : "border-secondary/30 hover:bg-secondary/10"
          )}
        >
          <UserPlus className="w-4 h-4" />
          {isRTL ? 'إنشاء حساب جديد' : 'Sign Up'}
        </Button>
      </div>
    </motion.div>
  );
}
