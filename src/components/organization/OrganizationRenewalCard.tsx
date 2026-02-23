import { useNavigate } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Certificate } from '@/contexts/CertificateContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  RefreshCw, 
  Calendar, 
  AlertTriangle, 
  CheckCircle2,
  Clock,
  ArrowRight,
  ArrowLeft,
  AlertCircle
} from 'lucide-react';
import { motion } from 'framer-motion';

interface OrganizationRenewalCardProps {
  certificate: Certificate;
}

export function OrganizationRenewalCard({ certificate }: OrganizationRenewalCardProps) {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  const daysUntilExpiry = Math.ceil(
    (certificate.expiryDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
  );

  const isExpired = daysUntilExpiry <= 0;
  const isUrgent = daysUntilExpiry <= 30 && !isExpired;
  const isWarning = daysUntilExpiry <= 60 && daysUntilExpiry > 30;
  const isEligible = daysUntilExpiry <= 90;

  // Calculate progress (90 days before expiry = 0%, expiry = 100%)
  const progressValue = isExpired 
    ? 100 
    : Math.max(0, Math.min(100, ((90 - daysUntilExpiry) / 90) * 100));

  const getStatusConfig = () => {
    if (isExpired) {
      return {
        color: 'text-destructive',
        bgColor: 'bg-destructive/10 border-destructive/30',
        icon: AlertCircle,
        label: isRTL ? 'منتهية الصلاحية' : 'Expired',
        description: isRTL 
          ? 'يرجى التجديد فوراً للحفاظ على الاعتماد'
          : 'Please renew immediately to maintain accreditation',
        progressColor: 'bg-destructive',
      };
    }
    if (isUrgent) {
      return {
        color: 'text-orange-600',
        bgColor: 'bg-orange-500/10 border-orange-500/30',
        icon: AlertTriangle,
        label: isRTL ? 'تجديد عاجل' : 'Urgent Renewal',
        description: isRTL 
          ? `${daysUntilExpiry} يوم متبقي - جدد الآن`
          : `${daysUntilExpiry} days remaining - renew now`,
        progressColor: 'bg-orange-500',
      };
    }
    if (isWarning) {
      return {
        color: 'text-yellow-600',
        bgColor: 'bg-yellow-500/10 border-yellow-500/30',
        icon: Clock,
        label: isRTL ? 'تجديد قريب' : 'Renewal Soon',
        description: isRTL 
          ? `${daysUntilExpiry} يوم متبقي`
          : `${daysUntilExpiry} days remaining`,
        progressColor: 'bg-yellow-500',
      };
    }
    if (isEligible) {
      return {
        color: 'text-primary',
        bgColor: 'bg-primary/10 border-primary/30',
        icon: RefreshCw,
        label: isRTL ? 'مؤهل للتجديد' : 'Eligible for Renewal',
        description: isRTL 
          ? `يمكنك التجديد الآن - ${daysUntilExpiry} يوم متبقي`
          : `You can renew now - ${daysUntilExpiry} days remaining`,
        progressColor: 'bg-primary',
      };
    }
    return {
      color: 'text-green-600',
      bgColor: 'bg-green-500/10 border-green-500/30',
      icon: CheckCircle2,
      label: isRTL ? 'نشط' : 'Active',
      description: isRTL 
        ? `${daysUntilExpiry} يوم حتى انتهاء الصلاحية`
        : `${daysUntilExpiry} days until expiry`,
      progressColor: 'bg-green-500',
    };
  };

  const status = getStatusConfig();
  const StatusIcon = status.icon;

  const handleRenew = () => {
    navigate(`/organization-renewal/${certificate.id}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
    >
      <Card className={`border-2 ${status.bgColor}`}>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base flex items-center gap-2">
              <StatusIcon className={`w-5 h-5 ${status.color}`} />
              <span className={status.color}>{status.label}</span>
            </CardTitle>
            {certificate.renewalCount && certificate.renewalCount > 0 && (
              <Badge variant="outline" className="text-xs">
                {isRTL 
                  ? `تجديد ${certificate.renewalCount}`
                  : `Renewal ${certificate.renewalCount}`}
              </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Organization Name */}
          <div>
            <p className="font-medium">
              {isRTL ? certificate.holderNameAr : certificate.holderName}
            </p>
            <p className="text-sm text-muted-foreground">
              {isRTL 
                ? certificate.organizationTrackNameAr || certificate.holderNameAr
                : certificate.organizationTrackNameEn || certificate.holderName}
            </p>
          </div>

          {/* Expiry Progress */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">
                {isRTL ? 'تاريخ الانتهاء' : 'Expiry Date'}
              </span>
              <span className={`font-medium ${status.color}`}>
                {certificate.expiryDate.toLocaleDateString(isRTL ? 'ar-SA' : 'en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric'
                })}
              </span>
            </div>
            <Progress 
              value={progressValue} 
              className="h-2"
            />
            <p className={`text-sm ${status.color}`}>
              {status.description}
            </p>
          </div>

          {/* Renewal Button */}
          {isEligible && (
            <Button
              className="w-full gap-2"
              variant={isExpired || isUrgent ? 'destructive' : 'default'}
              onClick={handleRenew}
            >
              <RefreshCw className="w-4 h-4" />
              {isRTL ? 'تجديد الآن' : 'Renew Now'}
              {isRTL ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </Button>
          )}

          {!isEligible && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground bg-muted/50 rounded-lg p-3">
              <Calendar className="w-4 h-4" />
              <span>
                {isRTL 
                  ? 'التجديد متاح قبل 90 يوماً من انتهاء الصلاحية'
                  : 'Renewal available 90 days before expiry'}
              </span>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}