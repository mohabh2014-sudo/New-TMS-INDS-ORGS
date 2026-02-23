import { createContext, useContext, useState, ReactNode } from 'react';

export interface Notification {
  id: string;
  type: 'application' | 'payment' | 'exam' | 'certificate' | 'system';
  title: string;
  titleAr: string;
  message: string;
  messageAr: string;
  read: boolean;
  createdAt: Date;
  link?: string;
}

interface NotificationContextType {
  notifications: Notification[];
  unreadCount: number;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  addNotification: (notification: Omit<Notification, 'id' | 'createdAt' | 'read'>) => void;
}

const mockNotifications: Notification[] = [
  // Individual Document Rejection Notification
  {
    id: 'n-ind-doc-rejected',
    type: 'application',
    title: 'Documents Require Revision',
    titleAr: 'المستندات تتطلب تعديل',
    message: 'Some documents in your Safety Cadre application need revision. Please upload updated versions.',
    messageAr: 'بعض المستندات في طلب كادر السلامة تحتاج تعديل. يرجى رفع نسخ محدثة.',
    read: false,
    createdAt: new Date(Date.now() - 3600000 * 3), // 3 hours ago
    link: '/ind/application/app-ind-doc-rejected?scrollTo=doc-national-id'
  },
  // Organization Document Rejection Notification
  {
    id: 'n-org-doc-rejected',
    type: 'application',
    title: 'Organization Documents Need Update',
    titleAr: 'مستندات المنشأة تحتاج تحديث',
    message: 'Your Healthcare accreditation documents require revision. Please update and resubmit.',
    messageAr: 'مستندات اعتماد الرعاية الصحية تحتاج تعديل. يرجى التحديث وإعادة الإرسال.',
    read: false,
    createdAt: new Date(Date.now() - 3600000 * 5), // 5 hours ago
    link: '/org/application/app-org-doc-rejected?scrollTo=doc-cr'
  },
  // Individual Approved Notification
  {
    id: 'n-ind-approved',
    type: 'application',
    title: 'Application Approved!',
    titleAr: 'تمت الموافقة على الطلب!',
    message: 'Congratulations! Your Safety Cadre application has been approved. You can now proceed to the course.',
    messageAr: 'تهانينا! تمت الموافقة على طلب كادر السلامة. يمكنك الآن المتابعة إلى الدورة.',
    read: false,
    createdAt: new Date(Date.now() - 1800000), // 30 mins ago
    link: '/ind/application/app-approved'
  },
  // Organization Approved Notification
  {
    id: 'n-org-approved',
    type: 'application',
    title: 'Organization Accreditation Approved',
    titleAr: 'تمت الموافقة على اعتماد المنشأة',
    message: 'Al-Shifa Medical Center healthcare accreditation has been approved. Proceed to certificate payment.',
    messageAr: 'تمت الموافقة على اعتماد مركز الشفاء الطبي للرعاية الصحية. تابع إلى دفع رسوم الشهادة.',
    read: false,
    createdAt: new Date(Date.now() - 7200000), // 2 hours ago
    link: '/org/application/app-org-approved'
  },
  {
    id: 'n0',
    type: 'exam',
    title: 'Proctored Test Available',
    titleAr: 'الاختبار المراقب متاح',
    message: 'You are now eligible to take the proctored test. Click here to access the testing platform and begin your exam.',
    messageAr: 'أنت الآن مؤهل لإجراء الاختبار المراقب. انقر هنا للوصول إلى منصة الاختبار وبدء اختبارك.',
    read: false,
    createdAt: new Date(Date.now() - 7200000), // 2 hours ago
    link: 'http://209.38.218.224:3070/'
  },
  {
    id: 'n1',
    type: 'application',
    title: 'Application Under Review',
    titleAr: 'الطلب قيد المراجعة',
    message: 'Your Safety Cadre application is currently under review by our team.',
    messageAr: 'طلب كادر السلامة الخاص بك قيد المراجعة حاليًا من قبل فريقنا.',
    read: false,
    createdAt: new Date(),
    link: '/ind/application/app-under-review'
  },
  {
    id: 'n2',
    type: 'payment',
    title: 'Payment Received',
    titleAr: 'تم استلام الدفعة',
    message: 'Your payment of 500 SAR has been processed successfully.',
    messageAr: 'تمت معالجة دفعتك البالغة 500 ريال بنجاح.',
    read: false,
    createdAt: new Date(Date.now() - 3600000),
    link: '/ind/payment/pay-1'
  },
  {
    id: 'n4',
    type: 'certificate',
    title: 'Certificate Ready',
    titleAr: 'الشهادة جاهزة',
    message: 'Your certificate is ready for download.',
    messageAr: 'شهادتك جاهزة للتحميل.',
    read: true,
    createdAt: new Date(Date.now() - 86400000 * 2),
    link: '/certificate/cert-1'
  },
  {
    id: 'n5',
    type: 'system',
    title: 'Welcome to NCOSH',
    titleAr: 'مرحباً بك في نكوش',
    message: 'Thank you for registering. Complete your profile to get started.',
    messageAr: 'شكراً لتسجيلك. أكمل ملفك الشخصي للبدء.',
    read: true,
    createdAt: new Date(Date.now() - 86400000 * 7),
    link: '/profile'
  },
];

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const addNotification = (notification: Omit<Notification, 'id' | 'createdAt' | 'read'>) => {
    const newNotification: Notification = {
      ...notification,
      id: `n-${Date.now()}`,
      createdAt: new Date(),
      read: false,
    };
    setNotifications(prev => [newNotification, ...prev]);
  };

  return (
    <NotificationContext.Provider value={{
      notifications,
      unreadCount,
      markAsRead,
      markAllAsRead,
      addNotification,
    }}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
}
