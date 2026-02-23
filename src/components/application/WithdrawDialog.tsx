import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, X } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface WithdrawDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  trackName: string;
  isLoading?: boolean;
}

export function WithdrawDialog({ 
  isOpen, 
  onClose, 
  onConfirm, 
  trackName,
  isLoading 
}: WithdrawDialogProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md" dir={isRTL ? 'rtl' : 'ltr'}>
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-destructive" />
            </div>
            <div>
              <DialogTitle className="text-xl">
                {isRTL ? 'سحب الطلب' : 'Withdraw Application'}
              </DialogTitle>
              <DialogDescription className="mt-1">
                {isRTL ? `طلب ${trackName}` : `${trackName} Application`}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="py-4">
          <div className="bg-destructive/5 border border-destructive/20 rounded-lg p-4">
            <h4 className="font-medium text-destructive mb-2">
              {isRTL ? 'تحذير مهم' : 'Important Warning'}
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-destructive mt-0.5">•</span>
                {isRTL 
                  ? 'سيتم إلغاء طلبك بشكل دائم' 
                  : 'Your application will be permanently cancelled'}
              </li>
              <li className="flex items-start gap-2">
                <span className="text-destructive mt-0.5">•</span>
                {isRTL 
                  ? 'لن يتم استرداد أي رسوم مدفوعة' 
                  : 'Any fees paid will not be refunded'}
              </li>
              <li className="flex items-start gap-2">
                <span className="text-destructive mt-0.5">•</span>
                {isRTL 
                  ? 'يمكنك تقديم طلب جديد لاحقًا' 
                  : 'You can submit a new application later'}
              </li>
            </ul>
          </div>

          <p className="mt-4 text-sm text-muted-foreground">
            {isRTL 
              ? 'هل أنت متأكد أنك تريد سحب هذا الطلب؟ لا يمكن التراجع عن هذا الإجراء.' 
              : 'Are you sure you want to withdraw this application? This action cannot be undone.'}
          </p>
        </div>

        <DialogFooter className="flex gap-3 sm:gap-3">
          <Button
            variant="outline"
            onClick={onClose}
            disabled={isLoading}
            className="flex-1"
          >
            {isRTL ? 'إلغاء' : 'Cancel'}
          </Button>
          <Button
            variant="destructive"
            onClick={onConfirm}
            disabled={isLoading}
            className="flex-1"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <span className="animate-spin">⏳</span>
                {isRTL ? 'جاري السحب...' : 'Withdrawing...'}
              </span>
            ) : (
              isRTL ? 'تأكيد السحب' : 'Confirm Withdrawal'
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
