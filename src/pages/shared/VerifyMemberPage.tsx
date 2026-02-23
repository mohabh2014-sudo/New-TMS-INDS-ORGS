import { useParams } from 'react-router-dom';
import { useState } from 'react';
import { Shield, CheckCircle, XCircle, Clock, ChevronDown, ChevronUp } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useMembership, AccreditationStatus } from '@/contexts/MembershipContext';
import { useTracks } from '@/contexts/TracksContext';
import { getTierForTrack, getTierConfig, TierName } from '@/lib/tierConfig';
import { useLanguage } from '@/contexts/LanguageContext';
import ncoshIdLogoAr from '@/assets/ncosh-id-logo-ar.png';
import ncoshIdLogoEn from '@/assets/ncosh-id-logo-en.png';

function StatusBadge({ status }: { status: AccreditationStatus }) {
  switch (status) {
    case 'ACTIVE':
      return (
        <Badge className="bg-green-100 text-green-800 border-green-200">
          <CheckCircle className="w-3 h-3 mr-1" /> Active
        </Badge>
      );
    case 'EXPIRED':
      return (
        <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">
          <Clock className="w-3 h-3 mr-1" /> Expired
        </Badge>
      );
    case 'REVOKED':
      return (
        <Badge className="bg-red-100 text-red-800 border-red-200">
          <XCircle className="w-3 h-3 mr-1" /> Revoked
        </Badge>
      );
  }
}

function TierBadge({ tier }: { tier: TierName }) {
  const config = getTierConfig(tier);
  return (
    <span
      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold"
      style={{ backgroundColor: config.badgeBg, color: config.textColor }}
    >
      {config.labelAr} / {config.labelEn}
    </span>
  );
}

export default function VerifyMemberPage() {
  const { membershipId } = useParams<{ membershipId: string }>();
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  const {
    membershipId: contextMembershipId,
    accreditations,
    displayCardTier,
    displayTierConfig,
  } = useMembership();
  const { getTrackById } = useTracks();
  const [showInactive, setShowInactive] = useState(false);

  // Check if the membership ID matches our mock data
  const isValidMember = membershipId === contextMembershipId;

  if (!isValidMember) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="pt-6 text-center">
            <XCircle className="w-16 h-16 text-destructive mx-auto mb-4" />
            <h2 className="text-xl font-bold mb-2">
              {isRTL ? 'عضوية غير موجودة' : 'Membership Not Found'}
            </h2>
            <p className="text-muted-foreground">
              {isRTL
                ? `رقم العضوية "${membershipId}" غير مسجل في النظام.`
                : `Membership ID "${membershipId}" is not registered in the system.`}
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const filteredAccreditations = showInactive
    ? accreditations
    : accreditations.filter(a => a.status === 'ACTIVE');

  return (
    <div className="min-h-screen bg-background" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Header */}
      <div className="border-b bg-card">
        <div className="max-w-3xl mx-auto px-4 py-6 flex items-center gap-4">
          <img
            src={isRTL ? ncoshIdLogoAr : ncoshIdLogoEn}
            alt="NCOSH"
            className="h-10 object-contain"
          />
          <div>
            <h1 className="text-lg font-bold">
              {isRTL ? 'التحقق من العضوية' : 'Membership Verification'}
            </h1>
            <p className="text-sm text-muted-foreground">
              {isRTL
                ? 'المجلس الوطني للسلامة والصحة المهنية'
                : 'National Council for Occupational Safety and Health'}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
        {/* Member Identity Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              {isRTL ? 'معلومات العضو' : 'Member Information'}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-muted-foreground">
                  {isRTL ? 'الاسم' : 'Name'}
                </p>
                <p className="font-semibold">Demo User</p>
                <p className="text-sm text-muted-foreground">مستخدم تجريبي</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">
                  {isRTL ? 'رقم العضوية' : 'Membership No.'}
                </p>
                <p className="font-mono font-semibold">{contextMembershipId}</p>
              </div>
            </div>

            {/* Current Tier */}
            <div className="flex items-center gap-3 pt-2 border-t">
              <p className="text-sm text-muted-foreground">
                {isRTL ? 'مستوى البطاقة الحالي' : 'Current Card Tier'}:
              </p>
              {displayCardTier && displayTierConfig ? (
                <TierBadge tier={displayCardTier} />
              ) : (
                <span className="text-sm text-muted-foreground italic">
                  {isRTL ? 'غير معتمد حالياً' : 'Not currently accredited'}
                </span>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Accreditations Table */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">
                {isRTL ? 'الاعتمادات' : 'Accreditations'}
              </CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowInactive(!showInactive)}
                className="text-xs"
              >
                {showInactive
                  ? isRTL ? 'إخفاء غير النشطة' : 'Hide inactive'
                  : isRTL ? 'عرض الكل' : 'Show all'}
                {showInactive ? (
                  <ChevronUp className="w-3 h-3 ms-1" />
                ) : (
                  <ChevronDown className="w-3 h-3 ms-1" />
                )}
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{isRTL ? 'الدور' : 'Role'}</TableHead>
                  <TableHead>{isRTL ? 'المستوى' : 'Tier'}</TableHead>
                  <TableHead>{isRTL ? 'الحالة' : 'Status'}</TableHead>
                  <TableHead>{isRTL ? 'الصلاحية' : 'Validity'}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAccreditations.map((acc) => {
                  const track = getTrackById(acc.trackId);
                  const tier = getTierForTrack(acc.trackId);
                  return (
                    <TableRow key={acc.trackId}>
                      <TableCell>
                        <div>
                          <p className="font-medium text-sm">
                            {isRTL ? track?.titleAr : track?.title}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {isRTL ? track?.title : track?.titleAr}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        {tier ? <TierBadge tier={tier} /> : '—'}
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={acc.status} />
                      </TableCell>
                      <TableCell className="text-xs">
                        {acc.validityStart} → {acc.validityEnd}
                      </TableCell>
                    </TableRow>
                  );
                })}
                {filteredAccreditations.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center text-muted-foreground py-8">
                      {isRTL ? 'لا توجد اعتمادات نشطة' : 'No active accreditations'}
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
