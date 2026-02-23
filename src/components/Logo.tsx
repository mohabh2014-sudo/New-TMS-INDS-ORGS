import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import logoEn from '@/assets/logo-en.png';
import logoAr from '@/assets/logo-ar.png';

interface LogoProps {
  className?: string;
  to?: string;
}

export function Logo({ className = 'h-10', to }: LogoProps) {
  const { language } = useLanguage();
  const logo = language === 'ar' ? logoAr : logoEn;

  const imgElement = (
    <img 
      src={logo} 
      alt="NCOSH Logo" 
      className={className}
    />
  );

  if (to) {
    return (
      <Link to={to} className="cursor-pointer">
        {imgElement}
      </Link>
    );
  }

  return imgElement;
}
