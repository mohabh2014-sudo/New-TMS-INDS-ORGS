import { createContext, useContext, useState, ReactNode } from 'react';

export type PaymentStatus = 'pending' | 'processing' | 'success' | 'failed' | 'timeout';
export type PaymentType = 'review_fee' | 'certificate_fee' | 'exam_fee' | 'course_fee';

export interface Payment {
  id: string;
  applicationId: string;
  userId: string;
  type: PaymentType;
  amount: number;
  currency: string;
  status: PaymentStatus;
  method?: 'credit_card' | 'bank_transfer' | 'sadad';
  transactionId?: string;
  createdAt: Date;
  completedAt?: Date;
}

interface PaymentContextType {
  payments: Payment[];
  currentPayment: Payment | null;
  createPayment: (applicationId: string, userId: string, type: PaymentType, amount: number) => Payment;
  processPayment: (paymentId: string, method: Payment['method']) => Promise<PaymentStatus>;
  getPaymentsByApplication: (applicationId: string) => Payment[];
  getPaymentById: (id: string) => Payment | undefined;
}

const PaymentContext = createContext<PaymentContextType | undefined>(undefined);

export function PaymentProvider({ children }: { children: ReactNode }) {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [currentPayment, setCurrentPayment] = useState<Payment | null>(null);

  const createPayment = (applicationId: string, userId: string, type: PaymentType, amount: number): Payment => {
    const payment: Payment = {
      id: `pay-${Date.now()}`,
      applicationId,
      userId,
      type,
      amount,
      currency: 'SAR',
      status: 'pending',
      createdAt: new Date(),
    };
    
    setPayments(prev => [...prev, payment]);
    setCurrentPayment(payment);
    return payment;
  };

  const processPayment = async (paymentId: string, method: Payment['method']): Promise<PaymentStatus> => {
    // Update payment to processing
    setPayments(prev => prev.map(p => 
      p.id === paymentId 
        ? { ...p, status: 'processing' as PaymentStatus, method }
        : p
    ));

    // Simulate payment processing with mock gateway
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Mock success (90% success rate for demo)
    const isSuccess = Math.random() > 0.1;
    const finalStatus: PaymentStatus = isSuccess ? 'success' : 'failed';

    setPayments(prev => prev.map(p => 
      p.id === paymentId 
        ? { 
            ...p, 
            status: finalStatus, 
            transactionId: isSuccess ? `TXN-${Date.now()}` : undefined,
            completedAt: isSuccess ? new Date() : undefined,
          }
        : p
    ));

    return finalStatus;
  };

  const getPaymentsByApplication = (applicationId: string) => {
    return payments.filter(p => p.applicationId === applicationId);
  };

  const getPaymentById = (id: string) => {
    return payments.find(p => p.id === id);
  };

  return (
    <PaymentContext.Provider value={{
      payments,
      currentPayment,
      createPayment,
      processPayment,
      getPaymentsByApplication,
      getPaymentById,
    }}>
      {children}
    </PaymentContext.Provider>
  );
}

export function usePayment() {
  const context = useContext(PaymentContext);
  if (context === undefined) {
    throw new Error('usePayment must be used within a PaymentProvider');
  }
  return context;
}
