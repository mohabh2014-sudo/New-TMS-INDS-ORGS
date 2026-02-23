import { useParams, useNavigate } from 'react-router-dom';
import { IndLayout } from '@/components/ind/IndLayout';
import { AnimatedBackground } from '@/components/welcome/AnimatedBackground';
import { useLanguage } from '@/contexts/LanguageContext';
import { useExam } from '@/contexts/ExamContext';
import { useApplication } from '@/contexts/ApplicationContext';
import { ExamResultCard } from '@/components/exams/ExamResultCard';
import { differenceInMinutes } from 'date-fns';

export default function ExamResultsPage() {
  const { examId } = useParams();
  const navigate = useNavigate();
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  const { getExamById } = useExam();
  const { getApplicationById, markExamPassed, markExamFailed } = useApplication();

  const exam = getExamById(examId || '');
  const application = exam ? getApplicationById(exam.applicationId) : null;

  // Update application status based on exam result
  if (exam && exam.completedAt && application) {
    if (exam.status === 'passed' && application.status !== 'exam_passed') {
      markExamPassed(application.id);
    } else if (exam.status === 'failed' && application.status !== 'exam_failed') {
      markExamFailed(application.id);
    }
  }

  if (!exam || !exam.completedAt) {
    return (
      <IndLayout>
        <div className="max-w-2xl mx-auto text-center py-12">
          <p className="text-muted-foreground">
            {isRTL ? 'النتائج غير متاحة' : 'Results not available'}
          </p>
        </div>
      </IndLayout>
    );
  }

  const timeTaken = exam.startedAt 
    ? differenceInMinutes(exam.completedAt, exam.startedAt)
    : exam.duration;

  return (
    <IndLayout>
      <div className="relative min-h-[calc(100vh-200px)]">
        <AnimatedBackground />
        <div className="relative z-10 max-w-xl mx-auto">
        <ExamResultCard
          passed={exam.status === 'passed'}
          score={exam.score || 0}
          passingScore={exam.passingScore}
          timeTaken={timeTaken}
          onProceedToPayment={() => navigate(`/certificate-payment/${exam.applicationId}`)}
          onRetake={() => navigate(`/exam/book/${exam.applicationId}`)}
          onReviewMaterial={() => navigate(`/course/${exam.applicationId}`)}
        />
        </div>
      </div>
    </IndLayout>
  );
}
