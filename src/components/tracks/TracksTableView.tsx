import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, ExternalLink, ArrowUpDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';
import type { Track, EligibilityStatus } from '@/contexts/TracksContext';

interface TracksTableViewProps {
  tracks: Track[];
  getStatus: (trackId: string) => EligibilityStatus;
  onApply: (trackId: string) => void;
  onViewDetails: (trackId: string) => void;
}

type SortField = 'title' | 'code' | 'fee' | 'validity';
type SortDirection = 'asc' | 'desc';

export function TracksTableView({ 
  tracks, 
  getStatus, 
  onApply, 
  onViewDetails 
}: TracksTableViewProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());
  const [sortField, setSortField] = useState<SortField>('title');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');

  const toggleRow = (trackId: string) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded.has(trackId)) {
      newExpanded.delete(trackId);
    } else {
      newExpanded.add(trackId);
    }
    setExpandedRows(newExpanded);
  };

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const sortedTracks = [...tracks].sort((a, b) => {
    let comparison = 0;
    
    switch (sortField) {
      case 'title':
        comparison = (isRTL ? a.titleAr : a.title).localeCompare(isRTL ? b.titleAr : b.title);
        break;
      case 'code':
        comparison = (a.classificationCodes[0]?.code || '').localeCompare(b.classificationCodes[0]?.code || '');
        break;
      case 'fee':
        comparison = a.feeAmount - b.feeAmount;
        break;
      case 'validity':
        comparison = a.validityYears - b.validityYears;
        break;
    }
    
    return sortDirection === 'asc' ? comparison : -comparison;
  });

  const statusBadgeConfig = {
    obtained: {
      className: 'bg-tertiary/15 text-tertiary border-tertiary/30',
      labelEn: 'Obtained',
      labelAr: 'تم الحصول عليه',
    },
    eligible: {
      className: 'bg-tertiary/15 text-tertiary border-tertiary/30',
      labelEn: 'Eligible',
      labelAr: 'مؤهل',
    },
    locked: {
      className: 'bg-muted text-muted-foreground border-muted',
      labelEn: 'Not Eligible',
      labelAr: 'غير مؤهل',
    },
  };

  const SortButton = ({ field, children }: { field: SortField; children: React.ReactNode }) => (
    <Button
      variant="ghost"
      size="sm"
      className="h-8 px-2 gap-1 font-medium"
      onClick={() => handleSort(field)}
    >
      {children}
      <ArrowUpDown className={cn(
        "w-3 h-3 transition-opacity",
        sortField === field ? "opacity-100" : "opacity-40"
      )} />
    </Button>
  );

  return (
    <div className="glass-card overflow-hidden">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-8"></TableHead>
              <TableHead>
                <SortButton field="title">
                  {isRTL ? 'الاسم' : 'Name'}
                </SortButton>
              </TableHead>
              <TableHead className="hidden md:table-cell">
                <SortButton field="code">
                  {isRTL ? 'الكود' : 'Code'}
                </SortButton>
              </TableHead>
              <TableHead className="hidden lg:table-cell">
                {isRTL ? 'الفئة' : 'Category'}
              </TableHead>
              <TableHead>
                <SortButton field="fee">
                  {isRTL ? 'الرسوم' : 'Fee'}
                </SortButton>
              </TableHead>
              <TableHead className="hidden sm:table-cell">
                {isRTL ? 'الحالة' : 'Status'}
              </TableHead>
              <TableHead className="text-center">
                {isRTL ? 'الإجراءات' : 'Actions'}
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedTracks.map((track) => {
              const status = getStatus(track.id);
              const isExpanded = expandedRows.has(track.id);
              const badgeConfig = statusBadgeConfig[status];

              return (
                <Collapsible key={track.id} asChild open={isExpanded} onOpenChange={() => toggleRow(track.id)}>
                  <>
                    <TableRow className={cn(
                      "cursor-pointer transition-colors",
                      status === 'locked' && "opacity-60"
                    )}>
                      <TableCell className="p-2">
                        <CollapsibleTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-7 w-7">
                            {isExpanded ? (
                              <ChevronUp className="w-4 h-4" />
                            ) : (
                              <ChevronDown className="w-4 h-4" />
                            )}
                          </Button>
                        </CollapsibleTrigger>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-0.5">
                          <p className="font-medium">{isRTL ? track.titleAr : track.title}</p>
                          <p className="text-xs text-muted-foreground hidden lg:block">
                            {isRTL ? track.title : track.titleAr}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell className="hidden md:table-cell font-mono text-sm">
                        {track.classificationCodes[0]?.code || '-'}
                      </TableCell>
                      <TableCell className="hidden lg:table-cell">
                        <Badge variant="outline" className="capitalize">
                          {isRTL ? getCategoryAr(track.category) : track.category}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <span className="font-semibold">
                          {track.feeAmount} {isRTL ? 'ر.س' : 'SAR'}
                        </span>
                      </TableCell>
                      <TableCell className="hidden sm:table-cell">
                        <Badge variant="outline" className={badgeConfig.className}>
                          {isRTL ? badgeConfig.labelAr : badgeConfig.labelEn}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center justify-center gap-2">
                          {status !== 'locked' && (
                            <Button
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                onApply(track.id);
                              }}
                              className="h-7 px-3 text-xs"
                            >
                              {isRTL ? 'قدّم' : 'Apply'}
                            </Button>
                          )}
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              onViewDetails(track.id);
                            }}
                            className="h-7 px-2"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                    <CollapsibleContent asChild>
                      <TableRow className="bg-muted/30 hover:bg-muted/40">
                        <TableCell colSpan={7} className="p-0">
                          <AnimatePresence>
                            {isExpanded && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="px-6 py-4"
                              >
                                <div className="grid gap-4 md:grid-cols-2">
                                  {/* Privileges */}
                                  <div className="space-y-2">
                                    <h4 className="font-semibold text-sm flex items-center gap-2">
                                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                                      {isRTL ? 'الصلاحيات' : 'Privileges'}
                                    </h4>
                                    <ul className="text-sm text-muted-foreground leading-relaxed space-y-1">
                                      {(isRTL ? track.privilegesAr : track.privileges).slice(0, 3).map((priv, idx) => (
                                        <li key={idx}>• {priv}</li>
                                      ))}
                                    </ul>
                                  </div>

                                  {/* Requirements */}
                                  <div className="space-y-2">
                                    <h4 className="font-semibold text-sm flex items-center gap-2">
                                      <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                                      {isRTL ? 'المتطلبات' : 'Requirements'}
                                    </h4>
                                    <p className="text-sm text-muted-foreground leading-relaxed">
                                      {track.qualificationPaths.length > 0 
                                        ? `${track.qualificationPaths.length} ${isRTL ? 'متطلبات متاحة' : 'requirements available'}`
                                        : (isRTL ? 'لا توجد متطلبات محددة' : 'No specific requirements')}
                                    </p>
                                  </div>

                                  {/* Additional Info */}
                                  <div className="md:col-span-2 pt-2 border-t border-border/50">
                                    <div className="flex flex-wrap gap-4 text-sm">
                                      <div>
                                        <span className="text-muted-foreground">
                                          {isRTL ? 'الجهة المرتبطة:' : 'Related Authority:'}
                                        </span>
                                        <span className="font-medium mx-1.5">
                                          {isRTL ? track.relatedAuthoritiesAr : track.relatedAuthorities}
                                        </span>
                                      </div>
                                      <div>
                                        <span className="text-muted-foreground">
                                          {isRTL ? 'الصلاحية:' : 'Validity:'}
                                        </span>
                                        <span className="font-medium mx-1.5">
                                          {track.validityYears} {isRTL ? 'سنوات' : 'years'}
                                        </span>
                                      </div>
                                      <div>
                                        <span className="text-muted-foreground">
                                          {isRTL ? 'الرسوم:' : 'Fee:'}
                                        </span>
                                        <span className="font-medium mx-1.5">
                                          {track.feeAmount} {isRTL ? 'ر.س' : 'SAR'}
                                        </span>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </TableCell>
                      </TableRow>
                    </CollapsibleContent>
                  </>
                </Collapsible>
              );
            })}
          </TableBody>
        </Table>
      </div>

      {tracks.length === 0 && (
        <div className="py-12 text-center text-muted-foreground">
          {isRTL ? 'لم يتم العثور على مسارات' : 'No tracks found'}
        </div>
      )}
    </div>
  );
}

function getCategoryAr(category: string): string {
  const map: Record<string, string> = {
    engineering: 'هندسة',
    health: 'صحة',
    inspection: 'تفتيش',
    training: 'تدريب',
    general: 'عام',
  };
  return map[category] || category;
}
