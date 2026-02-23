import { createContext, useContext, useState, ReactNode } from 'react';

export interface JobRole {
  id: string;
  title: string;
  titleAr: string;
  code: string;
}

export type OrganizationType = 'healthcare_facility' | 'consulting_firm' | 'training_institution' | 'elearning_provider';

// Kawader eligibility fields
export type EducationLevel = 'highSchool' | 'diploma' | 'bachelors' | 'masters' | 'phd';
export type SpecializationGroup = 'osh_occupational_medicine' | 'environmental_health' | 'technical_engineering' | 'non_technical';

export interface User {
  id: string;
  fullName: string;
  fullNameAr?: string;
  email: string;
  country: string;
  region: string;
  mobileNumber: string;
  jobRole?: JobRole;
  yearsOfExperience?: number;
  userType: 'individual' | 'organization';
  organizationType?: OrganizationType;
  accreditationStatus: 'none' | 'pending' | 'active' | 'expired';
  profileCompleteness: number;
  createdAt: Date;
  // Kawader eligibility fields
  educationLevel?: EducationLevel;
  specializationGroup?: SpecializationGroup;
  hasNeboshIgc?: boolean;
}

export interface Region {
  code: string;
  name: string;
  nameAr: string;
}

interface UserContextType {
  user: User | null;
  isAuthenticated: boolean;
  countries: { code: string; name: string; nameAr: string }[];
  regions: Region[];
  login: (userData: Omit<User, 'id' | 'createdAt' | 'accreditationStatus' | 'profileCompleteness' | 'userType'>, userType: 'individual' | 'organization') => void;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => void;
}

const countries = [
  { code: 'SA', name: 'Saudi Arabia', nameAr: 'المملكة العربية السعودية' },
  { code: 'AE', name: 'United Arab Emirates', nameAr: 'الإمارات العربية المتحدة' },
  { code: 'KW', name: 'Kuwait', nameAr: 'الكويت' },
  { code: 'BH', name: 'Bahrain', nameAr: 'البحرين' },
  { code: 'QA', name: 'Qatar', nameAr: 'قطر' },
  { code: 'OM', name: 'Oman', nameAr: 'عُمان' },
];

const regions: Region[] = [
  { code: 'riyadh', name: 'Riyadh', nameAr: 'الرياض' },
  { code: 'jeddah', name: 'Jeddah', nameAr: 'جدة' },
  { code: 'mecca', name: 'Mecca', nameAr: 'مكة المكرمة' },
  { code: 'medina', name: 'Medina', nameAr: 'المدينة المنورة' },
  { code: 'dammam', name: 'Dammam', nameAr: 'الدمام' },
  { code: 'khobar', name: 'Khobar', nameAr: 'الخبر' },
  { code: 'dhahran', name: 'Dhahran', nameAr: 'الظهران' },
  { code: 'tabuk', name: 'Tabuk', nameAr: 'تبوك' },
  { code: 'abha', name: 'Abha', nameAr: 'أبها' },
  { code: 'khamis', name: 'Khamis Mushait', nameAr: 'خميس مشيط' },
  { code: 'taif', name: 'Taif', nameAr: 'الطائف' },
  { code: 'buraidah', name: 'Buraidah', nameAr: 'بريدة' },
  { code: 'hail', name: 'Hail', nameAr: 'حائل' },
  { code: 'najran', name: 'Najran', nameAr: 'نجران' },
  { code: 'jazan', name: 'Jazan', nameAr: 'جازان' },
];

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>({
    id: 'user-1',
    fullName: 'Mohammed Abdullah Al-Rashid',
    fullNameAr: 'محمد عبدالله الراشد',
    email: 'm.alrashid@example.com',
    country: 'SA',
    region: 'riyadh',
    mobileNumber: '+966 5X XXX XXXX',
    userType: 'individual',
    accreditationStatus: 'active',
    profileCompleteness: 85,
    createdAt: new Date(),
  });

  const login = (userData: Omit<User, 'id' | 'createdAt' | 'accreditationStatus' | 'profileCompleteness' | 'userType'>, userType: 'individual' | 'organization') => {
    const newUser: User = {
      ...userData,
      id: 'user-1',
      userType: userType,
      accreditationStatus: 'none',
      profileCompleteness: 40,
      createdAt: new Date(),
    };
    setUser(newUser);
  };

  const logout = () => {
    setUser(null);
  };

  const updateProfile = (updates: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...updates });
    }
  };

  return (
    <UserContext.Provider value={{
      user,
      isAuthenticated: !!user,
      countries,
      regions,
      login,
      logout,
      updateProfile,
    }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}
