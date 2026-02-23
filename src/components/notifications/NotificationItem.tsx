import { FileText, CreditCard, ClipboardCheck, Award, Info } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/LanguageContext';
import { Notification } from '@/contexts/NotificationContext';
import { formatDistanceToNow } from 'date-fns';
import { ar } from 'date-fns/locale';

interface NotificationItemProps {
  notification: Notification;
  onClick: () => void;
  compact?: boolean;
}

const typeIcons = {
  application: FileText,
  payment: CreditCard,
  exam: ClipboardCheck,
  certificate: Award,
  system: Info,
};

const typeColors = {
  application: 'text-blue-500 bg-blue-500/10',
  payment: 'text-green-500 bg-green-500/10',
  exam: 'text-purple-500 bg-purple-500/10',
  certificate: 'text-yellow-500 bg-yellow-500/10',
  system: 'text-gray-500 bg-gray-500/10',
};

export function NotificationItem({ notification, onClick, compact }: NotificationItemProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  const Icon = typeIcons[notification.type];
  const colorClass = typeColors[notification.type];

  const title = isRTL ? notification.titleAr : notification.title;
  const message = isRTL ? notification.messageAr : notification.message;

  const timeAgo = formatDistanceToNow(notification.createdAt, {
    addSuffix: true,
    locale: isRTL ? ar : undefined,
  });

  return (
    <button
      onClick={onClick}
      className={cn(
        'w-full text-start p-3 hover:bg-muted/50 transition-colors flex gap-3',
        !notification.read && 'bg-primary/5',
        compact ? 'border-b last:border-b-0' : 'rounded-lg'
      )}
    >
      {/* Icon */}
      <div className={cn('w-10 h-10 rounded-full flex items-center justify-center shrink-0', colorClass)}>
        <Icon className="w-5 h-5" />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <p className={cn('text-sm font-medium truncate', !notification.read && 'font-semibold')}>
            {title}
          </p>
          {!notification.read && (
            <span className="w-2 h-2 rounded-full bg-primary shrink-0 mt-1.5" />
          )}
        </div>
        {!compact && (
          <p className="text-sm text-muted-foreground line-clamp-2 mt-0.5">
            {message}
          </p>
        )}
        <p className="text-xs text-muted-foreground mt-1">
          {timeAgo}
        </p>
      </div>
    </button>
  );
}
