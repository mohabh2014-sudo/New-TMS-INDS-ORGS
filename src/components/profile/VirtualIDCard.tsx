import { motion } from 'framer-motion';
import { User, CreditCard, AlertCircle } from 'lucide-react';
import ncoshIdLogoAr from '@/assets/ncosh-id-logo-ar.png';
import ncoshIdLogoEn from '@/assets/ncosh-id-logo-en.png';
import ncoshCardLogo from '@/assets/ncosh-card-logo.png';
import { useLanguage } from '@/contexts/LanguageContext';
import { User as UserType } from '@/contexts/UserContext';
import { QRCodeGenerator } from '@/components/certificate/QRCodeGenerator';
import { IDCardDownloadButton } from './IDCardDownloadButton';
import { cn } from '@/lib/utils';
import { useMembership } from '@/contexts/MembershipContext';

interface VirtualIDCardProps {
  user: UserType;
}
export function VirtualIDCard({
  user
}: VirtualIDCardProps) {
  const {
    language
  } = useLanguage();
  const isRTL = language === 'ar';
  const { membershipId, displayCardTier, displayTierConfig } = useMembership();

  // Membership number from context
  const membershipNumber = membershipId;
  const verificationUrl = `/verify/${membershipNumber}`;

  // Show card based on tier
  const isAccredited = displayCardTier !== null;

  // ID Card data for download
  const idCardData = {
    fullName: user.fullName,
    fullNameAr: user.fullNameAr || user.fullName,
    jobTitle: user.jobRole?.title || 'Safety Officer',
    jobTitleAr: user.jobRole?.titleAr || 'مسؤول السلامة',
    jobCode: user.jobRole?.code || '12-3456',
    membershipNumber,
    verificationUrl
  };
  if (!isAccredited) {
    return <motion.div initial={{
      opacity: 0,
      y: 10
    }} animate={{
      opacity: 1,
      y: 0
    }} transition={{
      duration: 0.3,
      delay: 0.4
    }} className="glass-card p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <CreditCard className="w-5 h-5 text-primary" />
          {isRTL ? 'البطاقة الافتراضية للاعتماد' : 'Virtual Accreditation ID'}
        </h3>

        <div className="text-center py-8">
          <div className="w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-8 h-8 text-muted-foreground" />
          </div>
          <p className="text-muted-foreground max-w-xs mx-auto">
            {isRTL ? 'أكمل اعتمادك للحصول على بطاقتك الافتراضية' : 'Complete your accreditation to receive your virtual ID card'}
          </p>
        </div>
      </motion.div>;
  }
  return <motion.div initial={{
    opacity: 0,
    y: 10
  }} animate={{
    opacity: 1,
    y: 0
  }} transition={{
    duration: 0.3,
    delay: 0.4
  }} className="glass-card p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <CreditCard className="w-5 h-5 text-primary" />
          {isRTL ? 'البطاقة الافتراضية للاعتماد' : 'Virtual Accreditation ID'}
        </h3>
        <IDCardDownloadButton user={user} idCardData={idCardData} />
      </div>

      {/* Centered ID Card Container */}
      <div className="flex justify-center">
        {/* ID Card Preview - Credit Card Size */}
        <div id="virtual-id-card" className="relative overflow-hidden rounded-xl shadow-2xl border border-black/10 w-full max-w-[380px]" style={{
        aspectRatio: '1.586',
        background: displayTierConfig
          ? displayTierConfig.gradient
          : 'linear-gradient(135deg, #0e4a46 0%, #145B57 40%, #1a6d68 70%, #145B57 100%)',
        color: displayTierConfig?.textColor || '#ffffff'
      }}>
          {/* Holographic Security Pattern */}
          <div className="absolute inset-0" style={{ opacity: displayTierConfig && displayTierConfig.textColor === '#1a1a1a' ? 0.04 : 0.06 }}>
            <div className="absolute inset-0" style={{
            backgroundImage: `repeating-linear-gradient(
                45deg,
                transparent,
                transparent 2px,
                rgba(255,255,255,0.1) 2px,
                rgba(255,255,255,0.1) 4px
              )`
          }} />
          </div>

          {/* Logo Watermark */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <img src={ncoshCardLogo} alt="" className="w-32 h-32 object-contain opacity-[0.07]" />
          </div>
          
          {/* Top accent strip - tier colored */}
          <div className="absolute top-0 left-0 right-0 h-1" style={{ background: displayTierConfig
            ? `linear-gradient(90deg, transparent, ${displayTierConfig.color} 30%, ${displayTierConfig.color} 70%, transparent)`
            : 'linear-gradient(90deg, transparent, #e0882a 30%, #F79331 50%, #e0882a 70%, transparent)' }} />

          <div className="relative p-4 h-full flex flex-col">
            {/* Header with Logo */}
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="bg-white rounded-md px-2 py-1">
                  <img src={isRTL ? ncoshIdLogoAr : ncoshIdLogoEn} alt="National Council of Occupational Safety and Health" className="h-6 object-contain" />
                </div>
                {/* Tier Badge */}
                {displayTierConfig && (
                  <span
                    className="text-[8px] font-bold px-1.5 py-0.5 rounded-full"
                    style={{ backgroundColor: displayTierConfig.badgeBg, color: displayTierConfig.textColor }}
                  >
                    {displayTierConfig.labelAr} / {displayTierConfig.labelEn}
                  </span>
                )}
              </div>
              <div className="text-end">
                <p className="text-[8px] uppercase tracking-wide" style={{ color: displayTierConfig ? (displayTierConfig.textColor === '#1a1a1a' ? 'rgba(0,0,0,0.6)' : 'rgba(255,255,255,0.7)') : '#F79331' }}>
                  {isRTL ? 'رقم العضوية' : 'Member No.'}
                </p>
                <p className="text-[10px] font-mono font-medium tracking-tight">
                  {membershipNumber}
                </p>
              </div>
            </div>

            {/* Main Content */}
            <div className="flex gap-3 flex-1">
              {/* Photo Placeholder */}
              <div className="w-14 h-[68px] rounded-md backdrop-blur flex items-center justify-center flex-shrink-0" style={{ background: displayTierConfig?.textColor === '#1a1a1a' ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.15)', border: `1px solid ${displayTierConfig?.textColor === '#1a1a1a' ? 'rgba(0,0,0,0.15)' : 'rgba(255,255,255,0.2)'}` }}>
                <User className="w-6 h-6 opacity-50" />
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0 space-y-1">
                <div>
                  <p className="font-bold text-sm leading-tight truncate">{user.fullName}</p>
                  {user.fullNameAr && <p className="text-[11px] opacity-80 font-arabic truncate">{user.fullNameAr}</p>}
                </div>
                <div className="space-y-0.5">
                  <p className="text-[10px] font-medium truncate opacity-90">
                    {isRTL ? user.jobRole?.titleAr : user.jobRole?.title}
                  </p>
                  <p className="text-[11px] font-mono" style={{ color: displayTierConfig ? (displayTierConfig.textColor === '#1a1a1a' ? 'rgba(0,0,0,0.7)' : 'rgba(255,255,255,0.8)') : '#F79331' }}>
                    {user.jobRole?.code || '12-3456'}
                  </p>
                </div>
              </div>

              {/* QR Code */}
              <div className="flex-shrink-0">
                <div className="bg-white rounded p-0.5 shadow-sm">
                  <QRCodeGenerator value={verificationUrl} size={48} />
                </div>
              </div>
            </div>

          </div>
          
          {/* Bottom accent strip - tier colored */}
          <div className="absolute bottom-0 left-0 right-0 h-0.5" style={{ background: displayTierConfig
            ? `linear-gradient(90deg, transparent, ${displayTierConfig.color} 30%, ${displayTierConfig.color} 70%, transparent)`
            : 'linear-gradient(90deg, transparent, #e0882a 30%, #F79331 50%, #e0882a 70%, transparent)' }} />
        </div>
      </div>

      {/* Verification Note */}
      <p className="text-xs text-muted-foreground text-center mt-4">
        {isRTL ? 'امسح رمز QR للتحقق من صلاحية البطاقة' : 'Scan the QR code to verify card authenticity'}
      </p>
    </motion.div>;
}