import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { IndLayout } from '@/components/ind/IndLayout';
import { AnimatedBackground } from '@/components/welcome/AnimatedBackground';
import { useLanguage } from '@/contexts/LanguageContext';
import { useExam } from '@/contexts/ExamContext';
import { useApplication } from '@/contexts/ApplicationContext';
import { useUser } from '@/contexts/UserContext';
import { ExamBookingCard } from '@/components/exams/ExamBookingCard';
import { toast } from 'sonner';

export default function ExamBookingPage() {
  const { applicationId } = useParams();
  const navigate = useNavigate();
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  const { user } = useUser();
  const { getApplicationById } = useApplication();
  const { availableSlots, createExam, bookExam, getExamByApplication } = useExam();

  const application = getApplicationById(applicationId || '');
  let exam = getExamByApplication(applicationId || '');

  const handleBook = (slotId: string) => {
    if (!application || !user) return;

    if (!exam) {
      exam = createExam(application.id, user.id, application.trackId);
    }

    bookExam(exam.id, slotId);
    toast.success(isRTL ? 'تم حجز موعد الاختبار بنجاح' : 'Exam booked successfully');
    navigate(`/exam/${exam.id}`);
  };

  const BackIcon = isRTL ? ArrowRight : ArrowLeft;

  return (
    <IndLayout>
      <div className="relative min-h-[calc(100vh-200px)]">
        <AnimatedBackground />
        <div className="relative z-10 max-w-2xl mx-auto space-y-6">
        <button
          onClick={() => navigate(`/course/${applicationId}`)}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <BackIcon className="h-4 w-4" />
          {isRTL ? 'العودة للدورة' : 'Back to Course'}
        </button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="hero-glass-card text-center"
        >
          <h1 className="text-2xl font-bold mb-2">
            {isRTL ? 'حجز موعد الاختبار' : 'Book Your Exam'}
          </h1>
          <p className="text-muted-foreground">
            {isRTL ? 'اختر التاريخ والوقت المناسب لك' : 'Select a convenient date and time for your exam'}
          </p>
        </motion.div>

        <ExamBookingCard
          availableSlots={availableSlots}
          onBook={handleBook}
        />
        </div>
      </div>
    </IndLayout>
  );
}
