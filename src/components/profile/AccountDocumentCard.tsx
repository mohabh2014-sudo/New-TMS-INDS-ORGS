import { FileText, Upload, AlertTriangle, CheckCircle2, Clock, RotateCcw, Ban } from 'lucide-react';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { useLanguage } from '@/contexts/LanguageContext';
import { AccountDocument } from '@/contexts/AccountDocumentsContext';
import { cn } from '@/lib/utils';

interface AccountDocumentCardProps {
  document: AccountDocument;
  onReplace?: (document: AccountDocument) => void;
  onView?: (document: AccountDocument) => void;
  showReuseCount?: boolean;
}

export function AccountDocumentCard({
  document,
  onReplace,
  onView,
  showReuseCount = false,
}: AccountDocumentCardProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  // Calculate status
  const isExpired = document.expiryDate && new Date(document.expiryDate) < new Date();
  const isExpiringSoon = document.expiryDate && !isExpired && 
    (new Date(document.expiryDate).getTime() - Date.now()) < 60 * 24 * 60 * 60 * 1000; // 60 days
  const isInvalidated = document.globallyInvalidated;
  const hasFile = !!document.file;

  // Count reuses
  const reuseCount = document.auditLog.filter(entry => entry.action === 'reused').length;

  // Get status badge
  const getStatusBadge = () => {
    if (isInvalidated) {
      return (
        <Badge variant="destructive" className="gap-1">
          <Ban className="w-3 h-3" />
          {isRTL ? 'غير صالح' : 'Invalidated'}
        </Badge>
      );
    }
    if (isExpired) {
      return (
        <Badge variant="destructive" className="gap-1">
          <AlertTriangle className="w-3 h-3" />
          {isRTL ? 'منتهي' : 'Expired'}
        </Badge>
      );
    }
    if (isExpiringSoon) {
      return (
        <Badge variant="secondary" className="gap-1 bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400">
          <Clock className="w-3 h-3" />
          {isRTL ? 'ينتهي قريباً' : 'Expiring Soon'}
        </Badge>
      );
    }
    if (hasFile) {
      return (
        <Badge variant="secondary" className="gap-1 bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
          <CheckCircle2 className="w-3 h-3" />
          {isRTL ? 'صالح' : 'Valid'}
        </Badge>
      );
    }
    return null;
  };

  // Format file size
  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div
      className={cn(
        'p-4 rounded-lg border transition-colors',
        isInvalidated || isExpired
          ? 'bg-muted/30 border-destructive/20'
          : 'bg-muted/30 border-border hover:bg-muted/50'
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3 min-w-0 flex-1">
          {/* Document Icon */}
          <div className={cn(
            'w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0',
            isInvalidated || isExpired
              ? 'bg-destructive/10'
              : 'bg-primary/10'
          )}>
            <FileText className={cn(
              'w-5 h-5',
              isInvalidated || isExpired
                ? 'text-destructive'
                : 'text-primary'
            )} />
          </div>

          {/* Document Info */}
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className="font-medium truncate">
                {isRTL ? document.documentTypeAr : document.documentTypeEn}
              </h4>
              {getStatusBadge()}
            </div>

            {document.file && (
              <p className="text-sm text-muted-foreground truncate mt-1">
                {document.file.name}
              </p>
            )}

            <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground flex-wrap">
              {/* Version */}
              <Tooltip>
                <TooltipTrigger asChild>
                  <span className="flex items-center gap-1">
                    <RotateCcw className="w-3 h-3" />
                    v{document.version}
                  </span>
                </TooltipTrigger>
                <TooltipContent>
                  {isRTL ? `الإصدار ${document.version}` : `Version ${document.version}`}
                </TooltipContent>
              </Tooltip>

              {/* Upload date */}
              <span>
                {isRTL ? 'رُفع: ' : 'Uploaded: '}
                {format(new Date(document.uploadedAt), 'dd MMM yyyy')}
              </span>

              {/* File size */}
              {document.file && (
                <span>{formatFileSize(document.file.size)}</span>
              )}

              {/* Expiry date */}
              {document.expiryDate && (
                <span className={cn(
                  isExpired && 'text-destructive',
                  isExpiringSoon && 'text-amber-600 dark:text-amber-400'
                )}>
                  {isRTL ? 'ينتهي: ' : 'Expires: '}
                  {format(new Date(document.expiryDate), 'dd MMM yyyy')}
                </span>
              )}

              {/* Reuse count */}
              {showReuseCount && reuseCount > 0 && (
                <span className="text-primary">
                  {isRTL ? `استُخدم ${reuseCount} مرة` : `Used ${reuseCount} times`}
                </span>
              )}
            </div>

            {/* Invalidation reason */}
            {isInvalidated && document.invalidationReason && (
              <p className="text-xs text-destructive mt-2">
                {isRTL ? 'السبب: ' : 'Reason: '}{document.invalidationReason}
              </p>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {document.file && onView && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onView(document)}
            >
              {isRTL ? 'عرض' : 'View'}
            </Button>
          )}

          {!isInvalidated && onReplace && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => onReplace(document)}
            >
              <Upload className="w-4 h-4 me-1" />
              {isRTL ? 'استبدال' : 'Replace'}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
