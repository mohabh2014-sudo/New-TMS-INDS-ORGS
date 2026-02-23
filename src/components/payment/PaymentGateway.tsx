import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { CreditCard, Building2, Receipt, Loader2, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type PaymentMethod = 'credit_card' | 'bank_transfer' | 'sadad';
type PaymentResult = 'success' | 'failed' | 'timeout';

interface PaymentGatewayProps {
  amount: number;
  onPaymentComplete: (result: PaymentResult, transactionId?: string) => void;
  isProcessing: boolean;
  setIsProcessing: (processing: boolean) => void;
}

export function PaymentGateway({ 
  amount, 
  onPaymentComplete, 
  isProcessing, 
  setIsProcessing 
}: PaymentGatewayProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('credit_card');
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    return parts.length ? parts.join(' ') : value;
  };

  const formatExpiryDate = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return `${v.substring(0, 2)}/${v.substring(2, 4)}`;
    }
    return v;
  };

  const handlePayment = async () => {
    setIsProcessing(true);

    // Simulate payment processing (2-4 seconds)
    await new Promise(resolve => setTimeout(resolve, 2000 + Math.random() * 2000));

    // Mock payment result: 90% success, 5% failed, 5% timeout
    const random = Math.random();
    let result: PaymentResult;
    
    if (random < 0.9) {
      result = 'success';
    } else if (random < 0.95) {
      result = 'failed';
    } else {
      result = 'timeout';
    }

    const transactionId = result === 'success' 
      ? `TXN-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
      : undefined;

    setIsProcessing(false);
    onPaymentComplete(result, transactionId);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.1, ease: 'easeOut' }}
      className="glass-card p-6"
    >
      <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
        <CreditCard className="w-5 h-5 text-primary" />
        {isRTL ? 'طريقة الدفع' : 'Payment Method'}
      </h3>

      <RadioGroup
        value={paymentMethod}
        onValueChange={(value) => setPaymentMethod(value as PaymentMethod)}
        className="space-y-3 mb-6"
      >
        <div className={`flex items-center space-x-3 rtl:space-x-reverse p-4 rounded-lg border transition-all ${paymentMethod === 'credit_card' ? 'border-primary bg-primary/5' : 'border-border'}`}>
          <RadioGroupItem value="credit_card" id="credit_card" />
          <Label htmlFor="credit_card" className="flex items-center gap-3 cursor-pointer flex-1">
            <CreditCard className="w-5 h-5 text-muted-foreground" />
            <div>
              <p className="font-medium">{isRTL ? 'بطاقة ائتمان / مدى' : 'Credit Card / Mada'}</p>
              <p className="text-xs text-muted-foreground">Visa, Mastercard, Mada</p>
            </div>
          </Label>
        </div>

        <div className={`flex items-center space-x-3 rtl:space-x-reverse p-4 rounded-lg border transition-all ${paymentMethod === 'bank_transfer' ? 'border-primary bg-primary/5' : 'border-border'}`}>
          <RadioGroupItem value="bank_transfer" id="bank_transfer" />
          <Label htmlFor="bank_transfer" className="flex items-center gap-3 cursor-pointer flex-1">
            <Building2 className="w-5 h-5 text-muted-foreground" />
            <div>
              <p className="font-medium">{isRTL ? 'تحويل بنكي' : 'Bank Transfer'}</p>
              <p className="text-xs text-muted-foreground">{isRTL ? 'جميع البنوك السعودية' : 'All Saudi banks'}</p>
            </div>
          </Label>
        </div>

        <div className={`flex items-center space-x-3 rtl:space-x-reverse p-4 rounded-lg border transition-all ${paymentMethod === 'sadad' ? 'border-primary bg-primary/5' : 'border-border'}`}>
          <RadioGroupItem value="sadad" id="sadad" />
          <Label htmlFor="sadad" className="flex items-center gap-3 cursor-pointer flex-1">
            <Receipt className="w-5 h-5 text-muted-foreground" />
            <div>
              <p className="font-medium">SADAD</p>
              <p className="text-xs text-muted-foreground">{isRTL ? 'نظام سداد للمدفوعات' : 'Saudi Payment System'}</p>
            </div>
          </Label>
        </div>
      </RadioGroup>

      <AnimatePresence mode="wait">
        {paymentMethod === 'credit_card' && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-4 mb-6"
          >
            <div className="space-y-2">
              <Label htmlFor="cardNumber">{isRTL ? 'رقم البطاقة' : 'Card Number'}</Label>
              <Input
                id="cardNumber"
                value={cardNumber}
                onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                placeholder={cardNumber ? undefined : '4111 1111 1111 1111'}
                maxLength={19}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="expiryDate">{isRTL ? 'تاريخ الانتهاء' : 'Expiry Date'}</Label>
                <Input
                  id="expiryDate"
                  value={expiryDate}
                  onChange={(e) => setExpiryDate(formatExpiryDate(e.target.value))}
                  placeholder={expiryDate ? undefined : 'MM/YY'}
                  maxLength={5}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cvv">CVV</Label>
                <Input
                  id="cvv"
                  type="password"
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
                  placeholder={cvv ? undefined : '***'}
                  maxLength={4}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Button
        onClick={handlePayment}
        disabled={isProcessing}
        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-12 text-lg"
      >
        {isProcessing ? (
          <span className="flex items-center gap-2">
            <Loader2 className="w-5 h-5 animate-spin" />
            {isRTL ? 'جاري المعالجة...' : 'Processing...'}
          </span>
        ) : (
          <span className="flex items-center gap-2">
            <Lock className="w-5 h-5" />
            {isRTL ? `ادفع ${amount} ر.س` : `Pay ${amount} SAR`}
          </span>
        )}
      </Button>

      <p className="text-xs text-muted-foreground text-center mt-4 flex items-center justify-center gap-1">
        <Lock className="w-3 h-3" />
        {isRTL ? 'الدفع آمن ومشفر' : 'Payment is secure and encrypted'}
      </p>
    </motion.div>
  );
}
