import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Hash, Search, ArrowRight, AlertCircle, Building2, Check, ChevronsUpDown } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTracks } from '@/contexts/TracksContext';
import { useOrganizationTracks } from '@/contexts/OrganizationTracksContext';
import { useUser } from '@/contexts/UserContext';
import { cn } from '@/lib/utils';

interface JobCodeModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface CodeItem {
  code: string;
  titleEn: string;
  titleAr: string;
  trackId: string;
  trackNameEn: string;
  trackNameAr: string;
}

export function JobCodeModal({ open, onOpenChange }: JobCodeModalProps) {
  const { language } = useLanguage();
  const { tracks: indTracks } = useTracks();
  const { tracks: orgTracks } = useOrganizationTracks();
  const { user } = useUser();
  const navigate = useNavigate();
  const isRTL = language === 'ar';

  const isOrganization = user?.userType === 'organization';

  const [comboboxOpen, setComboboxOpen] = useState(false);
  const [selectedCode, setSelectedCode] = useState<string>('');
  const [hasSearched, setHasSearched] = useState(false);

  // Extract all codes from tracks, grouped by track
  const { allCodes, codesByTrack } = useMemo(() => {
    const codes: CodeItem[] = [];
    const byTrack: Record<string, CodeItem[]> = {};

    if (isOrganization) {
      orgTracks.forEach(track => {
        const trackCodes: CodeItem[] = [];
        track.activityCodes?.forEach(code => {
          const item: CodeItem = {
            code: code.code,
            titleEn: code.title_en,
            titleAr: code.title_ar,
            trackId: track.id,
            trackNameEn: track.typeEn || '',
            trackNameAr: track.typeAr || '',
          };
          codes.push(item);
          trackCodes.push(item);
        });
        if (trackCodes.length > 0) {
          byTrack[track.id] = trackCodes;
        }
      });
    } else {
      indTracks.forEach(track => {
        const trackCodes: CodeItem[] = [];
        track.classificationCodes?.forEach(code => {
          const item: CodeItem = {
            code: code.code,
            titleEn: code.title,
            titleAr: code.titleAr,
            trackId: track.id,
            trackNameEn: track.title || '',
            trackNameAr: track.titleAr || '',
          };
          codes.push(item);
          trackCodes.push(item);
        });
        if (trackCodes.length > 0) {
          byTrack[track.id] = trackCodes;
        }
      });
    }

    return { allCodes: codes, codesByTrack: byTrack };
  }, [isOrganization, orgTracks, indTracks]);

  // Find tracks with exact code match
  const findExactMatches = (code: string) => {
    const q = code.trim().toLowerCase();
    if (!q) return [];
    
    if (isOrganization) {
      return orgTracks.filter(track =>
        track.activityCodes?.some(c => c.code.toLowerCase() === q)
      );
    } else {
      return indTracks.filter(track =>
        track.classificationCodes?.some(c => c.code.toLowerCase() === q)
      );
    }
  };

  // Filter tracks based on selected code (partial match for display)
  const matchingTracks = useMemo(() => {
    if (!selectedCode) return [];
    
    if (isOrganization) {
      return orgTracks.filter(track =>
        track.activityCodes?.some(code =>
          code.code.toLowerCase().includes(selectedCode.toLowerCase()) ||
          code.title_en.toLowerCase().includes(selectedCode.toLowerCase()) ||
          code.title_ar.toLowerCase().includes(selectedCode.toLowerCase())
        )
      );
    } else {
      return indTracks.filter(track =>
        track.classificationCodes?.some(code =>
          code.code.toLowerCase().includes(selectedCode.toLowerCase())
        )
      );
    }
  }, [selectedCode, isOrganization, orgTracks, indTracks]);

  const handleTrackClick = (trackId: string) => {
    onOpenChange(false);
    requestAnimationFrame(() => {
      navigate(isOrganization ? `/org/track/${trackId}` : `/ind/track/${trackId}`);
    });
  };

  const handleCodeSelect = (code: string) => {
    setSelectedCode(code);
    setComboboxOpen(false);
    
    const exactMatches = findExactMatches(code);
    if (exactMatches.length === 1) {
      handleTrackClick(exactMatches[0].id);
    } else {
      setHasSearched(true);
    }
  };

  const handleViewAllTracks = () => {
    onOpenChange(false);
    requestAnimationFrame(() => {
      navigate(isOrganization ? '/org/tracks' : '/ind/tracks');
    });
  };

  const selectedCodeItem = allCodes.find(c => c.code === selectedCode);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg liquid-glass-modal border-white/10">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <div className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center border",
              isOrganization 
                ? "bg-primary/20 border-primary/30" 
                : "bg-secondary/20 border-secondary/30"
            )}>
              {isOrganization 
                ? <Building2 className="w-5 h-5 text-primary" />
                : <Hash className="w-5 h-5 text-secondary" />
              }
            </div>
            <span className="text-foreground">
              {isOrganization
                ? (isRTL ? 'البحث برمز النشاط' : 'Search by Activity Code')
                : (isRTL ? 'البحث برمز الوظيفة' : 'Search by Job Code')
              }
            </span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 pt-4">
          {/* Searchable Combobox */}
          <Popover open={comboboxOpen} onOpenChange={setComboboxOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                role="combobox"
                aria-expanded={comboboxOpen}
                className={cn(
                  "w-full justify-between h-auto min-h-[44px] py-2 px-3",
                  "bg-background/50 border-white/10 hover:bg-background/80",
                  !selectedCode && "text-muted-foreground"
                )}
              >
                <div className={cn("flex items-center gap-2 text-left", isRTL && "flex-row-reverse text-right")}>
                  <Search className="w-4 h-4 shrink-0 opacity-50" />
                  {selectedCodeItem ? (
                    <div className="flex flex-col gap-0.5">
                      <span className="font-mono text-sm font-medium">{selectedCodeItem.code}</span>
                      <span className="text-xs text-muted-foreground line-clamp-1">
                        {isRTL ? selectedCodeItem.titleAr : selectedCodeItem.titleEn}
                      </span>
                    </div>
                  ) : (
                    <span>
                      {isOrganization
                        ? (isRTL ? 'اختر أو ابحث عن رمز النشاط...' : 'Select or search activity code...')
                        : (isRTL ? 'اختر أو ابحث عن رمز الوظيفة...' : 'Select or search job code...')
                      }
                    </span>
                  )}
                </div>
                <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </PopoverTrigger>
            <PopoverContent 
              className="w-[var(--radix-popover-trigger-width)] p-0 bg-popover border-border z-[100]" 
              align="start"
              sideOffset={4}
            >
              <Command className="bg-transparent">
                <CommandInput 
                  placeholder={isOrganization
                    ? (isRTL ? 'ابحث برقم أو اسم النشاط...' : 'Search by code or title...')
                    : (isRTL ? 'ابحث برقم أو اسم الوظيفة...' : 'Search by code or title...')
                  }
                  className="h-10"
                />
                <CommandList className="max-h-[300px]">
                  <CommandEmpty>
                    {isRTL ? 'لم يتم العثور على رموز' : 'No codes found'}
                  </CommandEmpty>
                  {Object.entries(codesByTrack).map(([trackId, codes]) => {
                    const trackName = isRTL ? codes[0]?.trackNameAr : codes[0]?.trackNameEn;
                    return (
                      <CommandGroup key={trackId} heading={trackName} className="[&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:text-muted-foreground [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5">
                        {codes.map((codeItem) => (
                          <CommandItem
                            key={`${trackId}-${codeItem.code}`}
                            value={`${codeItem.code} ${codeItem.titleEn} ${codeItem.titleAr}`}
                            onSelect={() => handleCodeSelect(codeItem.code)}
                            className="cursor-pointer"
                          >
                            <Check
                              className={cn(
                                "mr-2 h-4 w-4",
                                selectedCode === codeItem.code ? "opacity-100" : "opacity-0"
                              )}
                            />
                            <div className={cn("flex flex-col gap-0.5 flex-1 min-w-0", isRTL && "text-right")}>
                              <span className="font-mono text-sm">{codeItem.code}</span>
                              <span className="text-xs text-muted-foreground line-clamp-1">
                                {isRTL ? codeItem.titleAr : codeItem.titleEn}
                              </span>
                            </div>
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    );
                  })}
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>

          {/* Helper Text */}
          <p className="text-sm text-muted-foreground">
            {isOrganization
              ? (isRTL 
                  ? 'اختر رمز النشاط التجاري للعثور على مسارات اعتماد المنشآت المناسبة'
                  : 'Select your commercial activity code to find matching organization accreditation tracks'
                )
              : (isRTL 
                  ? 'اختر رمز التصنيف السعودي الموحد للمهن (SSOC) للعثور على المسارات المناسبة'
                  : 'Select your Saudi Standard Classification of Occupations (SSOC) code to find matching tracks'
                )
            }
          </p>

          {/* Results */}
          <AnimatePresence mode="wait">
            {hasSearched && matchingTracks.length > 1 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-3"
              >
                <p className="text-sm font-medium">
                  {isRTL 
                    ? `تم العثور على ${matchingTracks.length} مسار مطابق`
                    : `Found ${matchingTracks.length} matching tracks`
                  }
                </p>
                <div className="space-y-2 max-h-[300px] overflow-y-auto">
                  {matchingTracks.map((track: any) => {
                    const matchingCode = isOrganization
                      ? track.activityCodes?.find(
                          (code: any) => code.code.toLowerCase().includes(selectedCode.toLowerCase())
                        )
                      : track.classificationCodes?.find(
                          (code: any) => code.code.toLowerCase().includes(selectedCode.toLowerCase())
                        );
                    return (
                      <motion.button
                        key={track.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        onClick={() => handleTrackClick(track.id)}
                        className="w-full p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 text-left group"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium mb-1 group-hover:text-primary transition-colors">
                              {isOrganization
                                ? (isRTL ? track.typeAr : track.typeEn)
                                : (isRTL ? track.titleAr : track.title)
                              }
                            </h4>
                            {matchingCode && (
                              <Badge variant="secondary" className="font-mono text-xs">
                                {matchingCode.code}
                              </Badge>
                            )}
                            {isOrganization && matchingCode && (
                              <p className="text-xs text-muted-foreground mt-1">
                                {isRTL ? matchingCode.title_ar : matchingCode.title_en}
                              </p>
                            )}
                          </div>
                          <ArrowRight className={cn(
                            "w-4 h-4 text-muted-foreground group-hover:text-primary transition-all",
                            "group-hover:translate-x-1",
                            isRTL && "rotate-180 group-hover:-translate-x-1"
                          )} />
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {hasSearched && matchingTracks.length === 0 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="p-6 rounded-xl bg-white/5 border border-white/10 text-center"
              >
                <AlertCircle className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                <p className="font-medium mb-1">
                  {isRTL ? 'لم يتم العثور على مسارات' : 'No tracks found'}
                </p>
                <p className="text-sm text-muted-foreground mb-4">
                  {isRTL 
                    ? `لا توجد مسارات تطابق الرمز "${selectedCode}"`
                    : `No tracks match the code "${selectedCode}"`
                  }
                </p>
                <Button variant="outline" onClick={handleViewAllTracks}>
                  {isRTL ? 'عرض جميع المسارات' : 'View All Tracks'}
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </DialogContent>
    </Dialog>
  );
}
