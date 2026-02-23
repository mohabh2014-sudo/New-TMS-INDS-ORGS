import { CheckCircle2, Circle, AlertCircle, XCircle } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useLanguage } from '@/contexts/LanguageContext';
import { User } from '@/contexts/UserContext';
import { cn } from '@/lib/utils';

interface EligibilityCheckModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user: User;
}

interface Requirement {
  name: string;
  nameAr: string;
  status: 'complete' | 'pending' | 'required';
  value: string;
  valueAr: string;
}

export function EligibilityCheckModal({ open, onOpenChange, user }: EligibilityCheckModalProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  // Mock eligibility data based on user's profile
  const eligibilityData = {
    currentLevel: {
      title: user?.jobRole?.title || 'Safety Officer',
      titleAr: user?.jobRole?.titleAr || 'مسؤول السلامة',
      code: user?.jobRole?.code || '12-3456',
    },
    nextLevel: {
      title: 'Senior Safety Specialist',
      titleAr: 'أخصائي سلامة أول',
      code: '12-3471',
    },
    eligibilityStatus: 'pending' as const,
    overallProgress: 68,
    requirements: [
      { 
        name: 'Profile Completeness', 
        nameAr: 'اكتمال الملف الشخصي',
        status: 'complete' as const, 
        value: `${user?.profileCompleteness || 40}%`,
        valueAr: `${user?.profileCompleteness || 40}٪`
      },
      { 
        name: 'Valid Qualification', 
        nameAr: 'مؤهل صالح',
        status: 'complete' as const, 
        value: "Bachelor's Degree",
        valueAr: 'درجة البكالوريوس'
      },
      { 
        name: 'Experience Years', 
        nameAr: 'سنوات الخبرة',
        status: 'pending' as const, 
        value: '2/3 years',
        valueAr: '2/3 سنوات'
      },
      { 
        name: 'Kawader Certificate', 
        nameAr: 'شهادة كوادر',
        status: 'required' as const, 
        value: 'Not Uploaded',
        valueAr: 'غير مرفوعة'
      },
      { 
        name: 'Qualifying Exam', 
        nameAr: 'الاختبار التأهيلي',
        status: 'required' as const, 
        value: 'Not Taken',
        valueAr: 'لم يتم الاختبار'
      },
    ] as Requirement[],
  };

  const getStatusIcon = (status: Requirement['status']) => {
    switch (status) {
      case 'complete':
        return <CheckCircle2 className="w-5 h-5 text-tertiary" />;
      case 'pending':
        return <AlertCircle className="w-5 h-5 text-secondary" />;
      case 'required':
        return <XCircle className="w-5 h-5 text-destructive" />;
    }
  };

  const getStatusLabel = (status: Requirement['status']) => {
    switch (status) {
      case 'complete':
        return isRTL ? 'مكتمل' : 'Complete';
      case 'pending':
        return isRTL ? 'قيد التقدم' : 'In Progress';
      case 'required':
        return isRTL ? 'مطلوب' : 'Required';
    }
  };

  const getStatusColor = (status: Requirement['status']) => {
    switch (status) {
      case 'complete':
        return 'bg-tertiary/10 text-tertiary border-tertiary/20';
      case 'pending':
        return 'bg-secondary/10 text-secondary border-secondary/20';
      case 'required':
        return 'bg-destructive/10 text-destructive border-destructive/20';
    }
  };

  const completedCount = eligibilityData.requirements.filter(r => r.status === 'complete').length;
  const totalCount = eligibilityData.requirements.length;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-primary" />
            {isRTL ? 'حالة الأهلية' : 'Eligibility Status'}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Current & Next Level */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-muted/30">
              <p className="text-xs text-muted-foreground mb-1">
                {isRTL ? 'المستوى الحالي' : 'Current Level'}
              </p>
              <p className="font-semibold text-sm">
                {isRTL ? eligibilityData.currentLevel.titleAr : eligibilityData.currentLevel.title}
              </p>
              <p className="text-xs text-muted-foreground">
                {eligibilityData.currentLevel.code}
              </p>
            </div>
            <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
              <p className="text-xs text-muted-foreground mb-1">
                {isRTL ? 'المستوى التالي' : 'Next Level'}
              </p>
              <p className="font-semibold text-sm text-primary">
                {isRTL ? eligibilityData.nextLevel.titleAr : eligibilityData.nextLevel.title}
              </p>
              <p className="text-xs text-primary/70">
                {eligibilityData.nextLevel.code}
              </p>
            </div>
          </div>

          {/* Overall Progress */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">
                {isRTL ? 'التقدم الإجمالي' : 'Overall Progress'}
              </span>
              <span className="text-sm text-muted-foreground">
                {completedCount}/{totalCount} {isRTL ? 'مكتمل' : 'complete'}
              </span>
            </div>
            <Progress value={eligibilityData.overallProgress} className="h-3" />
            <p className="text-xs text-muted-foreground text-center">
              {eligibilityData.overallProgress}% {isRTL ? 'نحو المستوى التالي' : 'toward next level'}
            </p>
          </div>

          {/* Requirements List */}
          <div className="space-y-3">
            <h4 className="text-sm font-medium">
              {isRTL ? 'المتطلبات' : 'Requirements'}
            </h4>
            <div className="space-y-2">
              {eligibilityData.requirements.map((req, index) => (
                <div
                  key={index}
                  className={cn(
                    "p-3 rounded-lg border flex items-center justify-between",
                    getStatusColor(req.status)
                  )}
                >
                  <div className="flex items-center gap-3">
                    {getStatusIcon(req.status)}
                    <div>
                      <p className="text-sm font-medium">
                        {isRTL ? req.nameAr : req.name}
                      </p>
                      <p className="text-xs opacity-80">
                        {isRTL ? req.valueAr : req.value}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs px-2 py-1 rounded-full bg-background/50">
                    {getStatusLabel(req.status)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1" onClick={() => onOpenChange(false)}>
              {isRTL ? 'إغلاق' : 'Close'}
            </Button>
            <Button className="flex-1">
              {isRTL ? 'استكمال المتطلبات' : 'Complete Requirements'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
