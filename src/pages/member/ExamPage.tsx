import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { IndLayout } from '@/components/ind/IndLayout';
import { AnimatedBackground } from '@/components/welcome/AnimatedBackground';
import { useLanguage } from '@/contexts/LanguageContext';
import { useExam } from '@/contexts/ExamContext';
import { PreExamChecklist } from '@/components/exams/PreExamChecklist';
import { ExamInterface } from '@/components/exams/ExamInterface';

export default function ExamPage() {
  const { examId } = useParams();
  const navigate = useNavigate();
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  const { getExamById, startExam, submitAnswer, completeExam } = useExam();

  const [showChecklist, setShowChecklist] = useState(true);
  
  const exam = getExamById(examId || '');

  if (!exam) {
    return (
      <IndLayout>
        <div className="max-w-2xl mx-auto text-center py-12">
          <p className="text-muted-foreground">
            {isRTL ? 'الاختبار غير موجود' : 'Exam not found'}
          </p>
        </div>
      </IndLayout>
    );
  }

  const handleStartExam = () => {
    startExam(exam.id);
    setShowChecklist(false);
  };

  const handleSubmitAnswer = (questionId: string, answerId: string) => {
    submitAnswer(exam.id, questionId, answerId);
  };

  const handleComplete = () => {
    completeExam(exam.id);
    navigate(`/exam/${exam.id}/results`);
  };

  return (
    <IndLayout>
      <div className="relative min-h-[calc(100vh-200px)]">
        <AnimatedBackground />
        <div className="relative z-10 max-w-3xl mx-auto">
        {showChecklist && exam.status !== 'in_progress' ? (
          <PreExamChecklist
            examDuration={exam.duration}
            questionCount={exam.questions.length}
            passingScore={exam.passingScore}
            onStartExam={handleStartExam}
          />
        ) : (
          <ExamInterface
            questions={exam.questions}
            answers={exam.answers}
            durationMinutes={exam.duration}
            startedAt={exam.startedAt || new Date()}
            onSubmitAnswer={handleSubmitAnswer}
            onComplete={handleComplete}
          />
        )}
        </div>
      </div>
    </IndLayout>
  );
}
