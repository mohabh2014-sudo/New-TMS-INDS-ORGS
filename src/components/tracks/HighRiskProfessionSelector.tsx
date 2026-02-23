import { useState, useMemo } from 'react';
import { CheckCircle2, X, Search } from 'lucide-react';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { highRiskProfessions, type HighRiskProfession } from '@/data/high-risk-professions';
import { cn } from '@/lib/utils';

interface HighRiskProfessionSelectorProps {
  selectedProfession: HighRiskProfession | null;
  onSelect: (profession: HighRiskProfession | null) => void;
}

export function HighRiskProfessionSelector({
  selectedProfession,
  onSelect,
}: HighRiskProfessionSelectorProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProfessions = useMemo(() => {
    if (!searchQuery.trim()) return highRiskProfessions;
    
    const query = searchQuery.toLowerCase().trim();
    return highRiskProfessions.filter(
      (profession) =>
        profession.code.includes(query) ||
        profession.titleEn.toLowerCase().includes(query) ||
        profession.titleAr.includes(query)
    );
  }, [searchQuery]);

  return (
    <div className="space-y-4">
      {/* Selected Profession Display */}
      {selectedProfession && (
        <div className="p-4 rounded-lg bg-tertiary/10 border border-tertiary/30">
          <div className={cn(
            "flex items-center justify-between gap-3",
            isRTL && "flex-row-reverse"
          )}>
            <div className={cn(
              "flex items-center gap-3",
              isRTL && "flex-row-reverse"
            )}>
              <CheckCircle2 className="w-5 h-5 text-tertiary flex-shrink-0" />
              <div className={isRTL ? "text-right" : "text-left"}>
                <div className={cn(
                  "flex items-center gap-2 flex-wrap",
                  isRTL && "flex-row-reverse justify-end"
                )}>
                  <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">
                    {selectedProfession.code}
                  </code>
                  <span className="font-medium">
                    {isRTL ? selectedProfession.titleAr : selectedProfession.titleEn}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  {isRTL ? selectedProfession.titleEn : selectedProfession.titleAr}
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onSelect(null)}
              className="flex-shrink-0"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Search and List */}
      <Command className="border rounded-lg bg-background" shouldFilter={false}>
        <CommandInput
          placeholder={isRTL ? 'ابحث بالاسم أو الرمز...' : 'Search by title or code...'}
          value={searchQuery}
          onValueChange={setSearchQuery}
          className={isRTL ? "text-right" : "text-left"}
        />
        <CommandList className="max-h-[400px]">
          <CommandEmpty className="py-6 text-center text-sm text-muted-foreground">
            {isRTL ? 'لم يتم العثور على نتائج' : 'No results found'}
          </CommandEmpty>
          <CommandGroup>
            {filteredProfessions.map((profession) => {
              const isSelected = selectedProfession?.code === profession.code;
              return (
                <CommandItem
                  key={profession.code}
                  value={profession.code}
                  onSelect={() => onSelect(isSelected ? null : profession)}
                  className={cn(
                    "cursor-pointer py-3 px-3",
                    isSelected && "bg-tertiary/10",
                    isRTL && "flex-row-reverse"
                  )}
                >
                  <div className={cn(
                    "flex items-start gap-3 w-full",
                    isRTL && "flex-row-reverse"
                  )}>
                    <code className="px-2 py-0.5 bg-primary/10 rounded text-xs font-mono text-primary flex-shrink-0 mt-0.5">
                      {profession.code}
                    </code>
                    <div className={cn("flex-1 min-w-0", isRTL && "text-right")}>
                      <p className="font-medium truncate">
                        {isRTL ? profession.titleAr : profession.titleEn}
                      </p>
                      <p className="text-sm text-muted-foreground truncate">
                        {isRTL ? profession.titleEn : profession.titleAr}
                      </p>
                    </div>
                    {isSelected && (
                      <CheckCircle2 className="w-4 h-4 text-tertiary flex-shrink-0 mt-0.5" />
                    )}
                  </div>
                </CommandItem>
              );
            })}
          </CommandGroup>
        </CommandList>
      </Command>

      {/* Count indicator */}
      <p className={cn(
        "text-xs text-muted-foreground",
        isRTL && "text-right"
      )}>
        {isRTL 
          ? `عرض ${filteredProfessions.length} من ${highRiskProfessions.length} مهنة`
          : `Showing ${filteredProfessions.length} of ${highRiskProfessions.length} professions`
        }
      </p>
    </div>
  );
}
