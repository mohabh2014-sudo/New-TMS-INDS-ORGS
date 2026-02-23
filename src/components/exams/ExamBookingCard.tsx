import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, CheckCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { ExamBookingSlot } from '@/contexts/ExamContext';
import { format, isSameDay } from 'date-fns';
import { ar, enUS } from 'date-fns/locale';

interface ExamBookingCardProps {
  availableSlots: ExamBookingSlot[];
  onBook: (slotId: string) => void;
  isLoading?: boolean;
}

export function ExamBookingCard({ availableSlots, onBook, isLoading }: ExamBookingCardProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  const locale = isRTL ? ar : enUS;

  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);

  // Get unique dates
  const uniqueDates = availableSlots.reduce((acc, slot) => {
    const exists = acc.find(d => isSameDay(d, slot.date));
    if (!exists) acc.push(slot.date);
    return acc;
  }, [] as Date[]);

  // Get slots for selected date
  const slotsForDate = selectedDate 
    ? availableSlots.filter(s => isSameDay(s.date, selectedDate))
    : [];

  const selectedSlot = availableSlots.find(s => s.id === selectedSlotId);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="glass-card"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 rounded-xl bg-primary/10">
          <Calendar className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h2 className="text-xl font-bold">
            {isRTL ? 'حجز موعد الاختبار' : 'Book Your Exam'}
          </h2>
          <p className="text-sm text-muted-foreground">
            {isRTL ? 'اختر التاريخ والوقت المناسب' : 'Select a convenient date and time'}
          </p>
        </div>
      </div>

      {/* Date Selection */}
      <div className="mb-6">
        <h3 className="font-medium mb-3">
          {isRTL ? 'التواريخ المتاحة' : 'Available Dates'}
        </h3>
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
          {uniqueDates.map((date, index) => (
            <motion.button
              key={date.toISOString()}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => {
                setSelectedDate(date);
                setSelectedSlotId(null);
              }}
              className={`p-3 rounded-lg border text-center transition-all ${
                selectedDate && isSameDay(selectedDate, date)
                  ? 'border-primary bg-primary/10 ring-2 ring-primary/30'
                  : 'border-border hover:border-primary/50 hover:bg-muted/50'
              }`}
            >
              <div className="text-xs text-muted-foreground">
                {format(date, 'EEE', { locale })}
              </div>
              <div className="text-lg font-bold">
                {format(date, 'd', { locale })}
              </div>
              <div className="text-xs text-muted-foreground">
                {format(date, 'MMM', { locale })}
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Time Slots */}
      {selectedDate && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mb-6"
        >
          <h3 className="font-medium mb-3">
            {isRTL ? 'الأوقات المتاحة' : 'Available Times'}
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {slotsForDate.map((slot) => (
              <button
                key={slot.id}
                disabled={!slot.available}
                onClick={() => setSelectedSlotId(slot.id)}
                className={`p-3 rounded-lg border flex items-center justify-center gap-2 transition-all ${
                  !slot.available
                    ? 'opacity-50 cursor-not-allowed bg-muted/30'
                    : selectedSlotId === slot.id
                      ? 'border-primary bg-primary/10 ring-2 ring-primary/30'
                      : 'border-border hover:border-primary/50 hover:bg-muted/50'
                }`}
              >
                <Clock className="h-4 w-4" />
                <span className="font-medium">{slot.time}</span>
                {selectedSlotId === slot.id && (
                  <CheckCircle className="h-4 w-4 text-primary" />
                )}
              </button>
            ))}
          </div>
        </motion.div>
      )}

      {/* Selected Slot Summary */}
      {selectedSlot && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 rounded-lg bg-primary/5 border border-primary/20 mb-6"
        >
          <h4 className="font-medium mb-2">
            {isRTL ? 'الموعد المحدد' : 'Selected Appointment'}
          </h4>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span>{format(selectedSlot.date, 'EEEE, MMMM d, yyyy', { locale })}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span>{selectedSlot.time}</span>
            </div>
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            {isRTL ? 'مدة الاختبار: 30 دقيقة' : 'Exam duration: 30 minutes'}
          </p>
        </motion.div>
      )}

      <Button
        onClick={() => selectedSlotId && onBook(selectedSlotId)}
        disabled={!selectedSlotId || isLoading}
        className="w-full"
        size="lg"
      >
        {isLoading 
          ? (isRTL ? 'جاري الحجز...' : 'Booking...') 
          : (isRTL ? 'تأكيد الحجز' : 'Confirm Booking')
        }
      </Button>
    </motion.div>
  );
}
