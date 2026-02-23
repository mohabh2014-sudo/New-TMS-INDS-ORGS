import { useState } from 'react';
import { CheckCircle2, Upload, AlertTriangle, ExternalLink, FileText, Info } from 'lucide-react';
import { format } from 'date-fns';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { 
  AccountDocument, 
  useAccountDocuments,
  ReuseValidationResult,
} from '@/contexts/AccountDocumentsContext';
import { getDocumentLabel } from '@/lib/documentClassification';
import { cn } from '@/lib/utils';

export type DocumentSource = 'account' | 'upload';

export interface DocumentSelection {
  documentType: string;
  source: DocumentSource;
  accountDocumentId?: string;
  confirmed?: boolean;
}

interface AccountDocumentSelectorProps {
  documentType: string;
  documentTypeEn: string;
  documentTypeAr: string;
  isRequired: boolean;
  userId: string;
  ownerType: 'IND' | 'ORG';
  trackId: string;
  selection: DocumentSelection | null;
  onSelectionChange: (selection: DocumentSelection | null) => void;
  onUploadClick: () => void;
  uploadedFileName?: string;
}

export function AccountDocumentSelector({
  documentType,
  documentTypeEn,
  documentTypeAr,
  isRequired,
  userId,
  ownerType,
  trackId,
  selection,
  onSelectionChange,
  onUploadClick,
  uploadedFileName,
}: AccountDocumentSelectorProps) {
  const { language } = useLanguage();
  const { getEligibleDocumentsForType } = useAccountDocuments();
  const isRTL = language === 'ar';

  // Get eligible account documents for this type
  const eligibleDocs = getEligibleDocumentsForType(
    userId,
    documentType as any,
    { trackId }
  );

  const hasEligibleDocs = eligibleDocs.length > 0;
  const selectedAccountDoc = eligibleDocs.find(
    d => d.document.id === selection?.accountDocumentId
  );

  // Handle source change
  const handleSourceChange = (value: string) => {
    if (value === 'upload') {
      onSelectionChange({
        documentType,
        source: 'upload',
      });
    } else if (value === 'account' && eligibleDocs.length > 0) {
      const firstDoc = eligibleDocs[0];
      onSelectionChange({
        documentType,
        source: 'account',
        accountDocumentId: firstDoc.document.id,
        confirmed: !firstDoc.validation.requiresConfirmation,
      });
    }
  };

  // Handle document selection from account
  const handleAccountDocSelect = (docId: string) => {
    const doc = eligibleDocs.find(d => d.document.id === docId);
    if (doc) {
      onSelectionChange({
        documentType,
        source: 'account',
        accountDocumentId: docId,
        confirmed: !doc.validation.requiresConfirmation,
      });
    }
  };

  // Handle confirmation toggle
  const handleConfirmChange = (confirmed: boolean) => {
    if (selection) {
      onSelectionChange({
        ...selection,
        confirmed,
      });
    }
  };

  return (
    <div className="border rounded-lg p-4 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-primary" />
          <span className="font-medium">
            {isRTL ? documentTypeAr : documentTypeEn}
          </span>
          {isRequired && (
            <Badge variant="outline" className="text-xs">
              {isRTL ? 'مطلوب' : 'Required'}
            </Badge>
          )}
        </div>
        {selection?.source === 'account' && selection.confirmed && (
          <Badge className="bg-primary/10 text-primary gap-1">
            <CheckCircle2 className="w-3 h-3" />
            {isRTL ? 'من مستنداتي' : 'From My Documents'}
          </Badge>
        )}
      </div>

      {/* Selection Options */}
      <RadioGroup
        value={selection?.source || ''}
        onValueChange={handleSourceChange}
        className="space-y-3"
      >
        {/* Option 1: Use from Account Documents */}
        {hasEligibleDocs && (
          <div className={cn(
            'flex items-start space-x-3 rtl:space-x-reverse',
            selection?.source === 'account' && 'bg-muted/30 -mx-2 px-2 py-2 rounded-lg'
          )}>
            <RadioGroupItem value="account" id={`${documentType}-account`} className="mt-1" />
            <div className="flex-1 space-y-2">
              <Label 
                htmlFor={`${documentType}-account`}
                className="font-normal cursor-pointer"
              >
                {isRTL ? 'استخدام من مستنداتي' : 'Use from My Documents'}
              </Label>

              {selection?.source === 'account' && (
                <div className="space-y-3">
                  {/* Document options if multiple */}
                  {eligibleDocs.length === 1 ? (
                    <DocumentPreview
                      document={eligibleDocs[0].document}
                      validation={eligibleDocs[0].validation}
                      isRTL={isRTL}
                    />
                  ) : (
                    <div className="space-y-2">
                      {eligibleDocs.map(({ document, validation }) => (
                        <div
                          key={document.id}
                          onClick={() => handleAccountDocSelect(document.id)}
                          className={cn(
                            'p-3 rounded-lg border cursor-pointer transition-colors',
                            selection.accountDocumentId === document.id
                              ? 'border-primary bg-primary/5'
                              : 'border-border hover:border-primary/50'
                          )}
                        >
                          <DocumentPreview
                            document={document}
                            validation={validation}
                            isRTL={isRTL}
                            compact
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Confirmation checkbox if required */}
                  {selectedAccountDoc?.validation.requiresConfirmation && (
                    <div className="flex items-start gap-2 p-3 rounded-lg bg-amber-50 dark:bg-amber-900/20">
                      <Checkbox
                        id={`${documentType}-confirm`}
                        checked={selection.confirmed}
                        onCheckedChange={(checked) => handleConfirmChange(!!checked)}
                        className="mt-0.5"
                      />
                      <Label 
                        htmlFor={`${documentType}-confirm`}
                        className="text-sm font-normal cursor-pointer text-amber-800 dark:text-amber-200"
                      >
                        {selectedAccountDoc.validation.expiryWarning
                          ? (isRTL
                              ? `أؤكد أن هذا المستند لا يزال صالحاً (ينتهي خلال ${selectedAccountDoc.validation.daysUntilExpiry} يوماً)`
                              : `I confirm this document is still valid (expires in ${selectedAccountDoc.validation.daysUntilExpiry} days)`)
                          : (isRTL
                              ? 'أؤكد أن هذا المستند لا يزال صالحاً ومحدثاً'
                              : 'I confirm this document is still valid and up-to-date')}
                      </Label>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Option 2: Upload new */}
        <div className={cn(
          'flex items-start space-x-3 rtl:space-x-reverse',
          selection?.source === 'upload' && 'bg-muted/30 -mx-2 px-2 py-2 rounded-lg'
        )}>
          <RadioGroupItem value="upload" id={`${documentType}-upload`} className="mt-1" />
          <div className="flex-1 space-y-2">
            <Label 
              htmlFor={`${documentType}-upload`}
              className="font-normal cursor-pointer"
            >
              {hasEligibleDocs
                ? (isRTL ? 'رفع ملف جديد لهذا الطلب' : 'Upload new file for this application')
                : (isRTL ? 'رفع ملف' : 'Upload file')}
            </Label>

            {selection?.source === 'upload' && (
              <div>
                {uploadedFileName ? (
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/50">
                    <FileText className="w-4 h-4 text-primary" />
                    <span className="text-sm flex-1 truncate">{uploadedFileName}</span>
                    <Button variant="ghost" size="sm" onClick={onUploadClick}>
                      {isRTL ? 'تغيير' : 'Change'}
                    </Button>
                  </div>
                ) : (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={onUploadClick}
                    className="mt-1"
                  >
                    <Upload className="w-4 h-4 me-2" />
                    {isRTL ? 'اختر ملف' : 'Select file'}
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </RadioGroup>

      {/* No documents hint */}
      {!hasEligibleDocs && (
        <div className="flex items-start gap-2 p-3 rounded-lg bg-muted/30 text-sm">
          <Info className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
          <p className="text-muted-foreground">
            {isRTL
              ? 'لا توجد مستندات محفوظة من هذا النوع. يمكنك إضافتها من ملفك الشخصي لإعادة استخدامها.'
              : 'No saved documents of this type. Add them to your profile for future reuse.'}
          </p>
        </div>
      )}
    </div>
  );
}

// Document preview component
interface DocumentPreviewProps {
  document: AccountDocument;
  validation: ReuseValidationResult;
  isRTL: boolean;
  compact?: boolean;
}

function DocumentPreview({ document, validation, isRTL, compact }: DocumentPreviewProps) {
  return (
    <div className={cn('flex items-center gap-3', !compact && 'p-3 rounded-lg bg-muted/50')}>
      <FileText className="w-4 h-4 text-muted-foreground flex-shrink-0" />
      <div className="flex-1 min-w-0">
        <p className="text-sm truncate">{document.file?.name || 'No file'}</p>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span>v{document.version}</span>
          <span>•</span>
          <span>{format(new Date(document.uploadedAt), 'dd MMM yyyy')}</span>
          {validation.expiryWarning && (
            <>
              <span>•</span>
              <span className="text-amber-600 dark:text-amber-400 flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" />
                {isRTL
                  ? `ينتهي خلال ${validation.daysUntilExpiry} يوماً`
                  : `Expires in ${validation.daysUntilExpiry} days`}
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// Source badge component for display in application status
interface DocumentSourceBadgeProps {
  source: 'account' | 'application';
  className?: string;
}

export function DocumentSourceBadge({ source, className }: DocumentSourceBadgeProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  if (source === 'account') {
    return (
      <Badge variant="secondary" className={cn('gap-1', className)}>
        <ExternalLink className="w-3 h-3" />
        {isRTL ? 'من مستندات الحساب' : 'Account Document'}
      </Badge>
    );
  }

  return (
    <Badge variant="outline" className={cn('gap-1', className)}>
      <Upload className="w-3 h-3" />
      {isRTL ? 'مرفق بالطلب' : 'Application Upload'}
    </Badge>
  );
}
