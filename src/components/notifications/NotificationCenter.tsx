import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, CheckCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useNotifications, Notification } from '@/contexts/NotificationContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { NotificationItem } from './NotificationItem';
import { useNavigate } from 'react-router-dom';

type FilterType = 'all' | 'unread' | 'application' | 'payment' | 'exam' | 'certificate';

export function NotificationCenter() {
  const { notifications, markAsRead, markAllAsRead, unreadCount } = useNotifications();
  const { language } = useLanguage();
  const navigate = useNavigate();
  const [filter, setFilter] = useState<FilterType>('all');
  const isRTL = language === 'ar';

  const filteredNotifications = notifications.filter((n) => {
    if (filter === 'all') return true;
    if (filter === 'unread') return !n.read;
    return n.type === filter;
  });

  const handleNotificationClick = (notification: Notification) => {
    markAsRead(notification.id);
    if (notification.link) {
      const isExternal = notification.link.startsWith('http://') || notification.link.startsWith('https://');
      if (isExternal) {
        window.open(notification.link, '_blank', 'noopener,noreferrer');
      } else {
        navigate(notification.link);
      }
    }
  };

  const groupByDate = (notifications: Notification[]) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    const groups: { label: string; labelAr: string; notifications: Notification[] }[] = [
      { label: 'Today', labelAr: 'اليوم', notifications: [] },
      { label: 'Yesterday', labelAr: 'أمس', notifications: [] },
      { label: 'Earlier', labelAr: 'سابقاً', notifications: [] },
    ];

    notifications.forEach((n) => {
      const nDate = new Date(n.createdAt);
      nDate.setHours(0, 0, 0, 0);

      if (nDate.getTime() === today.getTime()) {
        groups[0].notifications.push(n);
      } else if (nDate.getTime() === yesterday.getTime()) {
        groups[1].notifications.push(n);
      } else {
        groups[2].notifications.push(n);
      }
    });

    return groups.filter((g) => g.notifications.length > 0);
  };

  const groupedNotifications = groupByDate(filteredNotifications);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bell className="w-5 h-5 text-primary" />
          <h2 className="text-lg font-semibold">
            {isRTL ? 'الإشعارات' : 'Notifications'}
          </h2>
          {unreadCount > 0 && (
            <span className="px-2 py-0.5 bg-primary/10 text-primary text-sm font-medium rounded-full">
              {unreadCount}
            </span>
          )}
        </div>
        {unreadCount > 0 && (
          <Button variant="ghost" size="sm" onClick={markAllAsRead}>
            <CheckCheck className="w-4 h-4 me-2" />
            {isRTL ? 'تحديد الكل كمقروء' : 'Mark all as read'}
          </Button>
        )}
      </div>

      {/* Filters */}
      <Tabs value={filter} onValueChange={(v) => setFilter(v as FilterType)}>
        <TabsList className="w-full justify-start overflow-x-auto">
          <TabsTrigger value="all">{isRTL ? 'الكل' : 'All'}</TabsTrigger>
          <TabsTrigger value="unread">{isRTL ? 'غير مقروء' : 'Unread'}</TabsTrigger>
          <TabsTrigger value="application">{isRTL ? 'الطلبات' : 'Applications'}</TabsTrigger>
          <TabsTrigger value="payment">{isRTL ? 'المدفوعات' : 'Payments'}</TabsTrigger>
        </TabsList>

        <TabsContent value={filter} className="mt-4">
          {filteredNotifications.length === 0 ? (
            <div className="glass-card p-8 text-center">
              <Bell className="w-12 h-12 mx-auto text-muted-foreground/50 mb-3" />
              <p className="text-muted-foreground">
                {isRTL ? 'لا توجد إشعارات للعرض' : 'No notifications to show'}
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {groupedNotifications.map((group) => (
                <div key={group.label}>
                  <h3 className="text-sm font-medium text-muted-foreground mb-2">
                    {isRTL ? group.labelAr : group.label}
                  </h3>
                  <div className="glass-card divide-y divide-border/50">
                    {group.notifications.map((notification) => (
                      <NotificationItem
                        key={notification.id}
                        notification={notification}
                        onClick={() => handleNotificationClick(notification)}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
