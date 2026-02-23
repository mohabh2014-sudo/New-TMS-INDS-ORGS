import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Send, AlertTriangle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ExamTimer } from './ExamTimer';
import { ExamQuestion } from './ExamQuestion';
import { ExamQuestion as ExamQuestionType } from '@/contexts/ExamContext';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface ExamInterfaceProps {
  questions: ExamQuestionType[];
  answers: Record<string, string>;
  durationMinutes: number;
  startedAt: Date;
  onSubmitAnswer: (questionId: string, answerId: string) => void;
  onComplete: () => void;
}

export function ExamInterface({
  questions,
  answers,
  durationMinutes,
  startedAt,
  onSubmitAnswer,
  onComplete,
}: ExamInterfaceProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  const [currentIndex, setCurrentIndex] = useState(0);
  const [showSubmitDialog, setShowSubmitDialog] = useState(false);

  const currentQuestion = questions[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const progress = (answeredCount / questions.length) * 100;

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handleSelectAnswer = (answerId: string) => {
    onSubmitAnswer(currentQuestion.id, answerId);
  };

  const handleTimeUp = () => {
    onComplete();
  };

  const unansweredCount = questions.length - answeredCount;

  return (
    <div className="space-y-6">
      {/* Header with Timer */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <ExamTimer
          durationMinutes={durationMinutes}
          startedAt={startedAt}
          onTimeUp={handleTimeUp}
        />
        <div className="text-sm text-muted-foreground">
          {isRTL 
            ? `تم الإجابة على ${answeredCount} من ${questions.length}` 
            : `${answeredCount} of ${questions.length} answered`
          }
        </div>
      </div>

      {/* Progress Bar */}
      <div>
        <Progress value={progress} className="h-2" />
      </div>

      {/* Question */}
      <AnimatePresence mode="wait">
        <ExamQuestion
          key={currentQuestion.id}
          question={currentQuestion}
          questionNumber={currentIndex + 1}
          totalQuestions={questions.length}
          selectedAnswer={answers[currentQuestion.id] || null}
          onSelectAnswer={handleSelectAnswer}
        />
      </AnimatePresence>

      {/* Question Navigation Dots */}
      <div className="flex justify-center gap-2 flex-wrap">
        {questions.map((q, index) => (
          <button
            key={q.id}
            onClick={() => setCurrentIndex(index)}
            className={`w-8 h-8 rounded-full text-sm font-medium transition-all ${
              index === currentIndex
                ? 'bg-primary text-primary-foreground scale-110'
                : answers[q.id]
                  ? 'bg-green-500 text-white'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            {index + 1}
          </button>
        ))}
      </div>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between gap-4">
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={currentIndex === 0}
        >
          {isRTL ? (
            <>
              <ChevronRight className="h-4 w-4 ml-2" />
              {isRTL ? 'السابق' : 'Previous'}
            </>
          ) : (
            <>
              <ChevronLeft className="h-4 w-4 mr-2" />
              Previous
            </>
          )}
        </Button>

        {currentIndex < questions.length - 1 ? (
          <Button onClick={handleNext}>
            {isRTL ? (
              <>
                {isRTL ? 'التالي' : 'Next'}
                <ChevronLeft className="h-4 w-4 mr-2" />
              </>
            ) : (
              <>
                Next
                <ChevronRight className="h-4 w-4 ml-2" />
              </>
            )}
          </Button>
        ) : (
          <Button onClick={() => setShowSubmitDialog(true)}>
            <Send className="h-4 w-4 mr-2" />
            {isRTL ? 'إرسال الاختبار' : 'Submit Exam'}
          </Button>
        )}
      </div>

      {/* Submit Confirmation Dialog */}
      <AlertDialog open={showSubmitDialog} onOpenChange={setShowSubmitDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {isRTL ? 'تأكيد إرسال الاختبار' : 'Confirm Exam Submission'}
            </AlertDialogTitle>
            <AlertDialogDescription className="space-y-2">
              {unansweredCount > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 p-3 rounded-lg bg-yellow-500/10 text-yellow-600 dark:text-yellow-400"
                >
                  <AlertTriangle className="h-5 w-5" />
                  <span>
                    {isRTL 
                      ? `لديك ${unansweredCount} أسئلة بدون إجابة` 
                      : `You have ${unansweredCount} unanswered question${unansweredCount > 1 ? 's' : ''}`
                    }
                  </span>
                </motion.div>
              )}
              <p>
                {isRTL
                  ? 'هل أنت متأكد من إرسال الاختبار؟ لا يمكنك تغيير إجاباتك بعد الإرسال.'
                  : 'Are you sure you want to submit your exam? You cannot change your answers after submission.'
                }
              </p>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>
              {isRTL ? 'إلغاء' : 'Cancel'}
            </AlertDialogCancel>
            <AlertDialogAction onClick={onComplete}>
              {isRTL ? 'تأكيد الإرسال' : 'Confirm Submission'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
