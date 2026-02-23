import { Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useLanguage } from '@/contexts/LanguageContext';

interface OrganizationTrackFilterProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedType: string;
  onTypeChange: (value: string) => void;
  selectedCategory: string;
  onCategoryChange: (value: string) => void;
  onClearFilters: () => void;
}

export function OrganizationTrackFilter({
  searchQuery,
  onSearchChange,
  selectedType,
  onTypeChange,
  selectedCategory,
  onCategoryChange,
  onClearFilters
}: OrganizationTrackFilterProps) {
  const { language } = useLanguage();

  const organizationTypes = [
    { value: 'all', labelEn: 'All Types', labelAr: 'جميع الأنواع' },
    { value: 'healthcare-provider', labelEn: 'Healthcare Service Providers', labelAr: 'مقدمو الخدمات الصحية' },
    { value: 'laboratories-testing', labelEn: 'Laboratories & Testing', labelAr: 'المختبرات والاختبارات' },
    { value: 'consulting-services', labelEn: 'Consulting Services', labelAr: 'خدمات الاستشارات' },
    { value: 'training-service-providers', labelEn: 'Training Service Providers', labelAr: 'منشآت التدريب' },
    { value: 'training-online-platforms', labelEn: 'Online Training Platforms', labelAr: 'منصات التدريب الإلكتروني' },
    { value: 'manufacturing', labelEn: 'Manufacturing', labelAr: 'التصنيع' },
    { value: 'equipment-suppliers', labelEn: 'Equipment Suppliers', labelAr: 'موردو المعدات' },
    { value: 'maintenance-inspection', labelEn: 'Maintenance & Inspection', labelAr: 'الصيانة والتفتيش' },
    { value: 'hazardous-materials', labelEn: 'Hazardous Materials', labelAr: 'المواد الخطرة' }
  ];

  const categories = [
    { value: 'all', labelEn: 'All Categories', labelAr: 'جميع الفئات' },
    { value: 'healthcare', labelEn: 'Healthcare', labelAr: 'رعاية صحية' },
    { value: 'laboratories', labelEn: 'Laboratories', labelAr: 'مختبرات' },
    { value: 'consulting', labelEn: 'Consulting', labelAr: 'استشارات' },
    { value: 'training', labelEn: 'Training', labelAr: 'تدريب' },
    { value: 'manufacturing', labelEn: 'Manufacturing', labelAr: 'تصنيع' },
    { value: 'suppliers', labelEn: 'Suppliers', labelAr: 'موردين' },
    { value: 'maintenance', labelEn: 'Maintenance', labelAr: 'صيانة' },
    { value: 'hazardous', labelEn: 'Hazardous Materials', labelAr: 'مواد خطرة' }
  ];

  const hasActiveFilters = searchQuery || selectedType !== 'all' || selectedCategory !== 'all';

  return (
    <div className="glass-card p-4 mb-6">
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder={language === 'ar' ? 'البحث في مسارات اعتماد المنشآت...' : 'Search organization tracks...'}
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Category Filter */}
        <Select value={selectedCategory} onValueChange={onCategoryChange}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder={language === 'ar' ? 'الفئة' : 'Category'} />
          </SelectTrigger>
          <SelectContent>
            {categories.map((category) => (
              <SelectItem key={category.value} value={category.value}>
                {language === 'ar' ? category.labelAr : category.labelEn}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Type Filter */}
        <Select value={selectedType} onValueChange={onTypeChange}>
          <SelectTrigger className="w-full sm:w-[200px]">
            <SelectValue placeholder={language === 'ar' ? 'تصفية حسب النوع' : 'Filter by type'} />
          </SelectTrigger>
          <SelectContent>
            {organizationTypes.map((type) => (
              <SelectItem key={type.value} value={type.value}>
                {language === 'ar' ? type.labelAr : type.labelEn}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Clear Filters */}
        {hasActiveFilters && (
          <Button variant="ghost" size="icon" onClick={onClearFilters}>
            <X className="w-4 h-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
