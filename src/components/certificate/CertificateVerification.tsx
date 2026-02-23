import { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Copy, CheckCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { QRCodeGenerator } from './QRCodeGenerator';

interface CertificateVerificationProps {
  verificationCode: string;
  certificateNumber: string;
}

export function CertificateVerification({ verificationCode, certificateNumber }: CertificateVerificationProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(verificationCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="glass-card"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 rounded-xl bg-primary/10">
          <Shield className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h2 className="text-lg font-bold">
            {isRTL ? 'التحقق من الشهادة' : 'Certificate Verification'}
          </h2>
          <p className="text-sm text-muted-foreground">
            {isRTL ? 'شارك هذا الرمز للتحقق من صحة الشهادة' : 'Share this code to verify certificate authenticity'}
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Verification Code */}
        <div className="p-4 rounded-lg bg-muted/30 border border-border">
          <label className="text-sm text-muted-foreground block mb-2">
            {isRTL ? 'رمز التحقق' : 'Verification Code'}
          </label>
          <div className="flex items-center gap-2">
            <code className="flex-1 font-mono text-sm bg-background p-2 rounded border break-all">
              {verificationCode}
            </code>
            <Button
              variant="outline"
              size="sm"
              onClick={handleCopy}
              className="flex-shrink-0"
            >
              {copied ? (
                <CheckCircle className="h-4 w-4 text-green-500" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>

        {/* QR Code */}
        <div className="p-4 rounded-lg bg-muted/30 border border-border">
          <label className="text-sm text-muted-foreground block mb-2">
            {isRTL ? 'رمز QR للتحقق' : 'Verification QR Code'}
          </label>
          <div className="flex items-center gap-4">
            <div className="w-24 h-24 rounded-lg bg-white flex items-center justify-center border-2 border-border overflow-hidden">
              <QRCodeGenerator 
                value={`https://ncosh.gov.sa/verify/${verificationCode}`}
                size={88}
              />
            </div>
            <div className="text-sm text-muted-foreground">
              <p className="mb-2">
                {isRTL 
                  ? 'مسح الرمز للتحقق من صحة الشهادة عبر البوابة الرسمية' 
                  : 'Scan to verify certificate authenticity via official portal'
                }
              </p>
              <p className="text-xs opacity-70">
                {isRTL ? 'امسح بكاميرا هاتفك' : 'Scan with your phone camera'}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 p-3 rounded-lg bg-green-500/10 border border-green-500/20">
        <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
          <CheckCircle className="h-4 w-4" />
          <span className="text-sm font-medium">
            {isRTL 
              ? 'هذه الشهادة موثقة ويمكن التحقق منها' 
              : 'This certificate is authentic and verifiable'
            }
          </span>
        </div>
      </div>
    </motion.div>
  );
}
