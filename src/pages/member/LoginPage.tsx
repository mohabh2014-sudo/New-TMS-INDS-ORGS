import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, UserCircle, User, Building2, Sparkles, ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Logo } from '@/components/Logo';
import { LanguageToggle } from '@/components/LanguageToggle';
import { ThemeToggle } from '@/components/ThemeToggle';
import { AnimatedBackground } from '@/components/welcome/AnimatedBackground';
import { useLanguage } from '@/contexts/LanguageContext';
import { useUser } from '@/contexts/UserContext';
import { cn } from '@/lib/utils';

export default function LoginPage() {
  const { language } = useLanguage();
  const { login, countries, regions } = useUser();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const isRTL = language === 'ar';

  // Get role and signup mode from URL query parameters
  const roleFromUrl = searchParams.get('role') as 'individual' | 'organization' | null;
  const signupFromUrl = searchParams.get('signup') === 'true';
  const isRoleLocked = !!roleFromUrl;

  const [isSignUp, setIsSignUp] = useState(signupFromUrl);
  const [showPassword, setShowPassword] = useState(false);
  const [userType, setUserType] = useState<'individual' | 'organization'>(roleFromUrl || 'individual');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    country: 'SA',
    region: '',
    mobileNumber: '',
    yearsOfExperience: '',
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
  const [isLoading, setIsLoading] = useState(false);

  // Update state when URL params change
  useEffect(() => {
    if (roleFromUrl) {
      setUserType(roleFromUrl);
    }
    if (signupFromUrl) {
      setIsSignUp(true);
    }
  }, [roleFromUrl, signupFromUrl]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    login({
      fullName: formData.fullName || (userType === 'organization' ? 'Safety Solutions Co.' : 'Ahmed Hassan'),
      email: formData.email || (userType === 'organization' ? 'info@safetysolutions.com' : 'ahmed.hassan@email.com'),
      country: formData.country || 'SA',
      region: formData.region || 'riyadh',
      mobileNumber: formData.mobileNumber || '+966 5X XXX XXXX',
      yearsOfExperience: formData.yearsOfExperience ? parseInt(formData.yearsOfExperience) : undefined,
    }, userType);
    navigate('/home');

    setIsLoading(false);
  };

  return (
    <div 
      className="min-h-screen flex flex-col relative"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      {/* Animated HSE Background */}
      <AnimatedBackground />

      {/* Content Layer */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Header */}
        <header className="liquid-glass rounded-none border-x-0 border-t-0 sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <Logo className="h-10" />
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <LanguageToggle />
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 container mx-auto px-4 py-8 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="w-full max-w-md"
          >
            <div className="liquid-glass-modal p-8">
              {/* Header */}
              <div className="text-center mb-8">
                <motion.div 
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.4 }}
                  className="inline-flex items-center justify-center w-16 h-16 rounded-full login-icon-container mb-4"
                >
                  <UserCircle className="w-8 h-8 text-primary" />
                </motion.div>
                <h1 className="text-2xl font-bold mb-2 gradient-text">
                  {isRTL ? (isSignUp ? 'إنشاء حساب جديد' : 'مرحباً بعودتك') : (isSignUp ? 'Create Account' : 'Welcome Back')}
                </h1>
                <p className="text-muted-foreground">
                  {isRTL 
                    ? (isSignUp ? 'أنشئ حسابك للبدء' : 'سجّل دخولك للمتابعة')
                    : (isSignUp ? 'Create your account to get started' : 'Sign in to continue')
                  }
                </p>
              </div>

              {/* Role Indicator (when locked from URL) or Role Selection */}
              {isRoleLocked ? (
                <div className="mb-6">
                  <div className="flex items-center justify-center gap-3">
                    <Badge 
                      variant="secondary" 
                      className={cn(
                        "gap-2 px-4 py-2 text-sm",
                        userType === 'individual' 
                          ? "bg-secondary/20 text-secondary border-secondary/30" 
                          : "bg-primary/20 text-primary border-primary/30"
                      )}
                    >
                      {userType === 'individual' 
                        ? <User className="w-4 h-4" /> 
                        : <Building2 className="w-4 h-4" />
                      }
                      {userType === 'individual' 
                        ? (isRTL ? 'حساب فردي' : 'Individual Account') 
                        : (isRTL ? 'حساب منشأة' : 'Organization Account')
                      }
                    </Badge>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => navigate('/')}
                      className="text-muted-foreground hover:text-foreground"
                    >
                      {isRTL ? <ArrowRight className="w-4 h-4 ml-1" /> : <ArrowLeft className="w-4 h-4 mr-1" />}
                      {isRTL ? 'تغيير' : 'Change'}
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="mb-6">
                  <Label className="mb-3 block text-center text-muted-foreground">
                    {isRTL ? 'أنا:' : 'I am:'}
                  </Label>
                  <div className="grid grid-cols-2 gap-3">
                    <motion.button
                      type="button"
                      onClick={() => setUserType('individual')}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={cn(
                        "p-4 rounded-xl transition-all duration-300 flex flex-col items-center gap-2",
                        "liquid-glass-card",
                        userType === 'individual'
                          ? "liquid-glass-active border-secondary/50 shadow-[0_0_20px_-5px_hsl(var(--secondary)/0.4)]"
                          : "hover:border-secondary/30"
                      )}
                    >
                      <div className={cn(
                        "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300",
                        userType === 'individual' 
                          ? "bg-secondary/20 text-secondary" 
                          : "bg-white/10 text-muted-foreground"
                      )}>
                        <User className="w-5 h-5" />
                      </div>
                      <span className={cn(
                        "font-medium text-sm transition-colors",
                        userType === 'individual' ? "text-secondary" : "text-foreground"
                      )}>
                        {isRTL ? 'فرد' : 'Individual'}
                      </span>
                    </motion.button>
                    
                    <motion.button
                      type="button"
                      onClick={() => setUserType('organization')}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={cn(
                        "p-4 rounded-xl transition-all duration-300 flex flex-col items-center gap-2",
                        "liquid-glass-card",
                        userType === 'organization'
                          ? "liquid-glass-active border-primary/50 shadow-[0_0_20px_-5px_hsl(var(--primary)/0.4)]"
                          : "hover:border-primary/30"
                      )}
                    >
                      <div className={cn(
                        "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300",
                        userType === 'organization' 
                          ? "bg-primary/20 text-primary" 
                          : "bg-white/10 text-muted-foreground"
                      )}>
                        <Building2 className="w-5 h-5" />
                      </div>
                      <span className={cn(
                        "font-medium text-sm transition-colors",
                        userType === 'organization' ? "text-primary" : "text-foreground"
                      )}>
                        {isRTL ? 'منشأة' : 'Organization'}
                      </span>
                    </motion.button>
                  </div>
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {isSignUp && (
                  <div className="space-y-2">
                    <Label htmlFor="fullName">
                      {userType === 'organization' 
                        ? (isRTL ? 'اسم المنشأة' : 'Organization Name')
                        : (isRTL ? 'الاسم الكامل' : 'Full Name')}
                    </Label>
                    <Input
                      id="fullName"
                      className="liquid-glass-input"
                      placeholder={formData.fullName ? undefined : (
                        userType === 'organization'
                          ? (isRTL ? 'شركة حلول السلامة' : 'Safety Solutions Co.')
                          : (isRTL ? 'أحمد حسن' : 'Ahmed Hassan')
                      )}
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="email">{isRTL ? 'البريد الإلكتروني' : 'Email'}</Label>
                  <Input
                    id="email"
                    type="email"
                    className="liquid-glass-input"
                    placeholder={formData.email ? undefined : (
                      userType === 'organization'
                        ? 'info@company.com'
                        : 'ahmed.hassan@email.com'
                    )}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">{isRTL ? 'كلمة المرور' : 'Password'}</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      className={cn("liquid-glass-input", isRTL ? 'pl-10' : 'pr-10')}
                      placeholder={formData.password ? undefined : '••••••••'}
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className={cn(
                        "absolute top-0 h-full hover:bg-transparent",
                        isRTL ? 'left-0' : 'right-0'
                      )}
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4 text-muted-foreground" /> : <Eye className="h-4 w-4 text-muted-foreground" />}
                    </Button>
                  </div>
                </div>

                {isSignUp && (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="country">{isRTL ? 'البلد' : 'Country'}</Label>
                      <Select
                        value={formData.country}
                        onValueChange={(value) => setFormData({ ...formData, country: value })}
                      >
                        <SelectTrigger id="country" className="liquid-glass-input">
                          <SelectValue placeholder={isRTL ? 'اختر البلد' : 'Select Country'} />
                        </SelectTrigger>
                        <SelectContent className="liquid-glass-select">
                          {countries.map((country) => (
                            <SelectItem key={country.code} value={country.code}>
                              {isRTL ? country.nameAr : country.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="region">{isRTL ? 'المنطقة / المدينة' : 'Region / City'}</Label>
                      <Select
                        value={formData.region}
                        onValueChange={(value) => setFormData({ ...formData, region: value })}
                      >
                        <SelectTrigger id="region" className="liquid-glass-input">
                          <SelectValue placeholder={isRTL ? 'اختر المنطقة' : 'Select Region'} />
                        </SelectTrigger>
                        <SelectContent className="liquid-glass-select">
                          {regions.map((region) => (
                            <SelectItem key={region.code} value={region.code}>
                              {isRTL ? region.nameAr : region.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="mobile">{isRTL ? 'رقم الجوال' : 'Mobile Number'}</Label>
                      <Input
                        id="mobile"
                        className="liquid-glass-input"
                        placeholder={formData.mobileNumber ? undefined : '+966 5X XXX XXXX'}
                        value={formData.mobileNumber}
                        onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
                      />
                    </div>

                    {userType === 'individual' && (
                      <>
                        <div className="space-y-2">
                          <Label htmlFor="yearsOfExperience">{isRTL ? 'سنوات الخبرة' : 'Years of Experience'}</Label>
                          <Select
                            value={formData.yearsOfExperience}
                            onValueChange={(value) => setFormData({ ...formData, yearsOfExperience: value })}
                          >
                            <SelectTrigger id="yearsOfExperience" className="liquid-glass-input">
                              <SelectValue placeholder={isRTL ? 'اختر سنوات الخبرة' : 'Select experience'} />
                            </SelectTrigger>
                            <SelectContent className="liquid-glass-select">
                              {experienceOptions.map((option) => (
                                <SelectItem key={option.value} value={option.value}>
                                  {isRTL ? option.labelAr : option.labelEn}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </>
                    )}
                  </>
                )}

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button 
                    type="submit" 
                    className="w-full mt-6 btn-gradient h-12 text-base font-semibold" 
                    size="lg"
                    disabled={isLoading}
                  >
                    <Sparkles className="w-4 h-4 mr-2" />
                    {isLoading 
                      ? (isRTL ? 'جاري التحميل...' : 'Loading...')
                      : (isSignUp 
                          ? (isRTL ? 'إنشاء الحساب' : 'Create Account')
                          : (isRTL ? 'تسجيل الدخول' : 'Sign In')
                        )
                    }
                  </Button>
                </motion.div>
              </form>

              {/* Toggle */}
              <div className="mt-6 text-center">
                <p className="text-sm text-muted-foreground">
                  {isSignUp 
                    ? (isRTL ? 'لديك حساب بالفعل؟' : 'Already have an account?')
                    : (isRTL ? 'ليس لديك حساب؟' : "Don't have an account?")
                  }
                  <Button
                    variant="link"
                    className="px-1 text-primary hover:text-primary/80"
                    onClick={() => setIsSignUp(!isSignUp)}
                  >
                    {isSignUp 
                      ? (isRTL ? 'سجّل دخولك' : 'Sign In')
                      : (isRTL ? 'أنشئ حساباً' : 'Sign Up')
                    }
                  </Button>
                </p>
              </div>

              {/* Demo Notice */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-4 p-3 rounded-xl liquid-glass-card text-center"
              >
                <p className="text-xs text-muted-foreground">
                  {isRTL 
                    ? '💡 للعرض التجريبي: اختر نوع الحساب واضغط تسجيل الدخول'
                    : '💡 For demo: Select account type and click Sign In'
                  }
                </p>
              </motion.div>
            </div>
          </motion.div>
        </main>

        {/* Footer */}
        <footer className="py-4 text-center text-sm text-muted-foreground">
          © 2026 NCOSH Member Portal
        </footer>
      </div>
    </div>
  );
}
