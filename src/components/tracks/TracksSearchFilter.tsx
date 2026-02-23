import { useState } from 'react';
import { Search, Filter, X, SlidersHorizontal } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';

export interface TrackFilters {
  search: string;
  category: string;
  feeRange: string;
  validity: string;
  authority: string;
  status: string;
}

interface TracksSearchFilterProps {
  filters: TrackFilters;
  onFiltersChange: (filters: TrackFilters) => void;
  authorities: string[];
}

export function TracksSearchFilter({ 
  filters, 
  onFiltersChange,
  authorities 
}: TracksSearchFilterProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  const [isOpen, setIsOpen] = useState(false);

  const categories = [
    { value: 'all', labelEn: 'All Categories', labelAr: 'جميع الفئات' },
    { value: 'general', labelEn: 'General', labelAr: 'عام' },
    { value: 'engineering', labelEn: 'Engineering', labelAr: 'هندسة' },
    { value: 'health', labelEn: 'Health', labelAr: 'صحة' },
    { value: 'inspection', labelEn: 'Inspection', labelAr: 'تفتيش' },
    { value: 'training', labelEn: 'Training', labelAr: 'تدريب' },
  ];

  const feeRanges = [
    { value: 'all', labelEn: 'All Fees', labelAr: 'جميع الرسوم' },
    { value: 'under-400', labelEn: 'Under 400 SAR', labelAr: 'أقل من 400 ر.س' },
    { value: '400-500', labelEn: '400 - 500 SAR', labelAr: '400 - 500 ر.س' },
    { value: 'over-500', labelEn: 'Over 500 SAR', labelAr: 'أكثر من 500 ر.س' },
  ];

  const validityOptions = [
    { value: 'all', labelEn: 'All Durations', labelAr: 'جميع المدد' },
    { value: '2', labelEn: '2 years', labelAr: 'سنتان' },
    { value: '3', labelEn: '3 years', labelAr: '3 سنوات' },
  ];

  const statusOptions = [
    { value: 'all', labelEn: 'All Statuses', labelAr: 'جميع الحالات' },
    { value: 'eligible', labelEn: 'Eligible', labelAr: 'مؤهل' },
    { value: 'obtained', labelEn: 'Obtained', labelAr: 'تم الحصول عليه' },
  ];

  const updateFilter = (key: keyof TrackFilters, value: string) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const clearFilters = () => {
    onFiltersChange({
      search: '',
      category: 'all',
      feeRange: 'all',
      validity: 'all',
      authority: 'all',
      status: 'all',
    });
  };

  const activeFiltersCount = Object.entries(filters).filter(
    ([key, value]) => key !== 'search' && value !== 'all' && value !== ''
  ).length;

  const getActiveFilterLabels = () => {
    const labels: string[] = [];
    
    if (filters.category !== 'all') {
      const cat = categories.find(c => c.value === filters.category);
      if (cat) labels.push(isRTL ? cat.labelAr : cat.labelEn);
    }
    if (filters.feeRange !== 'all') {
      const fee = feeRanges.find(f => f.value === filters.feeRange);
      if (fee) labels.push(isRTL ? fee.labelAr : fee.labelEn);
    }
    if (filters.validity !== 'all') {
      const val = validityOptions.find(v => v.value === filters.validity);
      if (val) labels.push(isRTL ? val.labelAr : val.labelEn);
    }
    if (filters.authority !== 'all') {
      labels.push(filters.authority);
    }
    if (filters.status !== 'all') {
      const stat = statusOptions.find(s => s.value === filters.status);
      if (stat) labels.push(isRTL ? stat.labelAr : stat.labelEn);
    }
    
    return labels;
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className={cn(
            "absolute top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground",
            isRTL ? "right-3" : "left-3"
          )} />
          <Input
            placeholder={isRTL ? 'ابحث بالاسم أو الكود...' : 'Search by name or code...'}
            value={filters.search}
            onChange={(e) => updateFilter('search', e.target.value)}
            className={cn("h-10", isRTL ? "pr-10" : "pl-10")}
          />
          {filters.search && (
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                "absolute top-1/2 -translate-y-1/2 h-6 w-6",
                isRTL ? "left-2" : "right-2"
              )}
              onClick={() => updateFilter('search', '')}
            >
              <X className="w-3 h-3" />
            </Button>
          )}
        </div>

        {/* Filter Button */}
        <Popover open={isOpen} onOpenChange={setIsOpen}>
          <PopoverTrigger asChild>
            <Button variant="outline" className="gap-2 shrink-0">
              <SlidersHorizontal className="w-4 h-4" />
              {isRTL ? 'تصفية' : 'Filters'}
              {activeFiltersCount > 0 && (
                <Badge variant="secondary" className="h-5 px-1.5 text-xs">
                  {activeFiltersCount}
                </Badge>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80 p-4 bg-background" align={isRTL ? 'start' : 'end'}>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-medium">
                  {isRTL ? 'خيارات التصفية' : 'Filter Options'}
                </h4>
                {activeFiltersCount > 0 && (
                  <Button variant="ghost" size="sm" onClick={clearFilters}>
                    {isRTL ? 'مسح الكل' : 'Clear all'}
                  </Button>
                )}
              </div>

              {/* Category Filter */}
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">
                  {isRTL ? 'الفئة' : 'Category'}
                </label>
                <Select value={filters.category} onValueChange={(v) => updateFilter('category', v)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat.value} value={cat.value}>
                        {isRTL ? cat.labelAr : cat.labelEn}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Fee Range Filter */}
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">
                  {isRTL ? 'نطاق الرسوم' : 'Fee Range'}
                </label>
                <Select value={filters.feeRange} onValueChange={(v) => updateFilter('feeRange', v)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {feeRanges.map((fee) => (
                      <SelectItem key={fee.value} value={fee.value}>
                        {isRTL ? fee.labelAr : fee.labelEn}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Validity Filter */}
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">
                  {isRTL ? 'مدة الصلاحية' : 'Validity Duration'}
                </label>
                <Select value={filters.validity} onValueChange={(v) => updateFilter('validity', v)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {validityOptions.map((val) => (
                      <SelectItem key={val.value} value={val.value}>
                        {isRTL ? val.labelAr : val.labelEn}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Authority Filter */}
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">
                  {isRTL ? 'الجهة المرتبطة' : 'Related Authority'}
                </label>
                <Select value={filters.authority} onValueChange={(v) => updateFilter('authority', v)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">
                      {isRTL ? 'جميع الجهات' : 'All Authorities'}
                    </SelectItem>
                    {authorities.map((auth) => (
                      <SelectItem key={auth} value={auth}>
                        {auth}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Status Filter */}
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">
                  {isRTL ? 'الحالة' : 'Status'}
                </label>
                <Select value={filters.status} onValueChange={(v) => updateFilter('status', v)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {statusOptions.map((stat) => (
                      <SelectItem key={stat.value} value={stat.value}>
                        {isRTL ? stat.labelAr : stat.labelEn}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </PopoverContent>
        </Popover>
      </div>

      {/* Active Filter Chips */}
      {activeFiltersCount > 0 && (
        <div className="flex flex-wrap gap-2">
          {getActiveFilterLabels().map((label, index) => (
            <Badge key={index} variant="secondary" className="gap-1.5 px-2.5 py-1">
              {label}
              <X 
                className="w-3 h-3 cursor-pointer hover:text-destructive" 
                onClick={() => {
                  // Find and clear the corresponding filter
                  if (filters.category !== 'all' && categories.find(c => (isRTL ? c.labelAr : c.labelEn) === label)) {
                    updateFilter('category', 'all');
                  } else if (filters.feeRange !== 'all' && feeRanges.find(f => (isRTL ? f.labelAr : f.labelEn) === label)) {
                    updateFilter('feeRange', 'all');
                  } else if (filters.validity !== 'all' && validityOptions.find(v => (isRTL ? v.labelAr : v.labelEn) === label)) {
                    updateFilter('validity', 'all');
                  } else if (filters.authority !== 'all' && label === filters.authority) {
                    updateFilter('authority', 'all');
                  } else if (filters.status !== 'all' && statusOptions.find(s => (isRTL ? s.labelAr : s.labelEn) === label)) {
                    updateFilter('status', 'all');
                  }
                }}
              />
            </Badge>
          ))}
          <Button variant="ghost" size="sm" onClick={clearFilters} className="h-6 text-xs">
            {isRTL ? 'مسح الكل' : 'Clear all'}
          </Button>
        </div>
      )}
    </div>
  );
}
