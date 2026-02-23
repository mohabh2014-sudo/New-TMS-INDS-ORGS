import { ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogOut, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Logo } from '@/components/Logo';
import { LanguageToggle } from '@/components/LanguageToggle';
import { ThemeToggle } from '@/components/ThemeToggle';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';

interface LayoutProps {
  children: ReactNode;
  title?: string;
}

export function Layout({ children, title }: LayoutProps) {
  const { t, isRTL } = useLanguage();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/welcome');
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 flex items-center justify-between h-16 px-4 border-b bg-card/80 backdrop-blur-md">
        <div className="flex items-center gap-4">
          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side={isRTL ? 'right' : 'left'} className="w-72">
              <div className="flex flex-col gap-4 mt-8">
                <Logo className="h-10 mb-4" />
                {user && (
                  <div className="p-4 rounded-lg bg-muted">
                    <p className="font-medium">{isRTL ? user.nameAr : user.name}</p>
                    <p className="text-sm text-muted-foreground">{user.email}</p>
                  </div>
                )}
                <Button variant="ghost" onClick={handleLogout} className="justify-start">
                  <LogOut className="h-4 w-4 mr-2" />
                  {t.nav.logout}
                </Button>
              </div>
            </SheetContent>
          </Sheet>
          
          <Link to="/">
            <Logo className="h-8 md:h-10" />
          </Link>
          
          {title && (
            <div className="hidden md:block">
              <span className="text-muted-foreground mx-2">/</span>
              <span className="font-medium">{title}</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          {user && (
            <div className="hidden md:flex items-center gap-3 mr-2">
              <div className="text-right">
                <p className="text-sm font-medium">{isRTL ? user.nameAr : user.name}</p>
                <p className="text-xs text-muted-foreground capitalize">{user.role}</p>
              </div>
            </div>
          )}
          <ThemeToggle />
          <LanguageToggle />
          {user && (
            <Button variant="ghost" size="icon" onClick={handleLogout} title={t.nav.logout}>
              <LogOut className="h-5 w-5" />
            </Button>
          )}
        </div>
      </header>

      {/* Mobile Title */}
      {title && (
        <div className="md:hidden px-4 py-2 border-b bg-muted/50">
          <h1 className="font-semibold">{title}</h1>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>
    </div>
  );
}
