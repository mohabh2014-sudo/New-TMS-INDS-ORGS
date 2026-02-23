import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { ExamQuestion as ExamQuestionType } from '@/contexts/ExamContext';

interface ExamQuestionProps {
  question: ExamQuestionType;
  questionNumber: number;
  totalQuestions: number;
  selectedAnswer: string | null;
  onSelectAnswer: (answerId: string) => void;
}

export function ExamQuestion({
  question,
  questionNumber,
  totalQuestions,
  selectedAnswer,
  onSelectAnswer,
}: ExamQuestionProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  return (
    <motion.div
      key={question.id}
      initial={{ opacity: 0, x: isRTL ? -20 : 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: isRTL ? 20 : -20 }}
      transition={{ duration: 0.3 }}
      className="glass-card"
    >
      <div className="mb-6">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
          <span className="px-2 py-1 rounded-md bg-primary/10 text-primary font-medium">
            {isRTL 
              ? `السؤال ${questionNumber} من ${totalQuestions}` 
              : `Question ${questionNumber} of ${totalQuestions}`
            }
          </span>
        </div>
        <h2 className="text-xl font-bold leading-relaxed">
          {isRTL ? question.questionAr : question.question}
        </h2>
      </div>

      <div className="space-y-3">
        {question.options.map((option, index) => {
          const isSelected = selectedAnswer === option.id;
          const optionLabel = String.fromCharCode(65 + index); // A, B, C, D

          return (
            <motion.button
              key={option.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => onSelectAnswer(option.id)}
              className={`w-full p-4 rounded-lg border text-start transition-all flex items-center gap-4 ${
                isSelected
                  ? 'border-primary bg-primary/10 ring-2 ring-primary/30'
                  : 'border-border hover:border-primary/50 hover:bg-muted/50'
              }`}
            >
              <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors ${
                isSelected
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground'
              }`}>
                {optionLabel}
              </div>
              <span className={`flex-1 ${isSelected ? 'font-medium' : ''}`}>
                {isRTL ? option.textAr : option.text}
              </span>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}
