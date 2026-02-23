import { createContext, useContext, useState, ReactNode } from 'react';

export type ExamStatus = 'not_scheduled' | 'scheduled' | 'in_progress' | 'completed' | 'passed' | 'failed';

export interface ExamQuestion {
  id: string;
  question: string;
  questionAr: string;
  options: { id: string; text: string; textAr: string }[];
  correctOptionId: string;
}

export interface ExamBookingSlot {
  id: string;
  date: Date;
  time: string;
  available: boolean;
}

export interface Exam {
  id: string;
  applicationId: string;
  userId: string;
  trackId: string;
  status: ExamStatus;
  scheduledDate?: Date;
  scheduledTime?: string;
  questions: ExamQuestion[];
  answers: Record<string, string>;
  score?: number;
  passingScore: number;
  duration: number; // in minutes
  startedAt?: Date;
  completedAt?: Date;
}

interface ExamContextType {
  exams: Exam[];
  availableSlots: ExamBookingSlot[];
  createExam: (applicationId: string, userId: string, trackId: string) => Exam;
  bookExam: (examId: string, slotId: string) => void;
  startExam: (examId: string) => void;
  submitAnswer: (examId: string, questionId: string, answerId: string) => void;
  completeExam: (examId: string) => { passed: boolean; score: number };
  getExamByApplication: (applicationId: string) => Exam | undefined;
  getExamById: (id: string) => Exam | undefined;
}

const mockQuestions: ExamQuestion[] = [
  {
    id: 'q1',
    question: 'What is the primary purpose of a safety audit?',
    questionAr: 'ما هو الغرض الأساسي من تدقيق السلامة؟',
    options: [
      { id: 'a', text: 'To find someone to blame', textAr: 'للعثور على شخص للإلقاء اللوم عليه' },
      { id: 'b', text: 'To identify hazards and ensure compliance', textAr: 'لتحديد المخاطر وضمان الامتثال' },
      { id: 'c', text: 'To reduce employee wages', textAr: 'لتقليل رواتب الموظفين' },
      { id: 'd', text: 'To increase work hours', textAr: 'لزيادة ساعات العمل' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'q2',
    question: 'What does PPE stand for?',
    questionAr: 'ماذا تعني PPE؟',
    options: [
      { id: 'a', text: 'Personal Protective Equipment', textAr: 'معدات الحماية الشخصية' },
      { id: 'b', text: 'Private Protection Entity', textAr: 'كيان الحماية الخاصة' },
      { id: 'c', text: 'Public Prevention Exercise', textAr: 'تمرين الوقاية العامة' },
      { id: 'd', text: 'Professional Performance Evaluation', textAr: 'تقييم الأداء المهني' },
    ],
    correctOptionId: 'a',
  },
  {
    id: 'q3',
    question: 'Which of the following is a common workplace hazard?',
    questionAr: 'أي مما يلي يعتبر خطراً شائعاً في مكان العمل؟',
    options: [
      { id: 'a', text: 'Clean floors', textAr: 'الأرضيات النظيفة' },
      { id: 'b', text: 'Good lighting', textAr: 'الإضاءة الجيدة' },
      { id: 'c', text: 'Exposed electrical wires', textAr: 'الأسلاك الكهربائية المكشوفة' },
      { id: 'd', text: 'Organized workspace', textAr: 'مساحة عمل منظمة' },
    ],
    correctOptionId: 'c',
  },
];

const mockSlots: ExamBookingSlot[] = [
  { id: 'slot-1', date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), time: '09:00 AM', available: true },
  { id: 'slot-2', date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), time: '02:00 PM', available: true },
  { id: 'slot-3', date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), time: '09:00 AM', available: true },
  { id: 'slot-4', date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), time: '02:00 PM', available: false },
  { id: 'slot-5', date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), time: '09:00 AM', available: true },
];

const ExamContext = createContext<ExamContextType | undefined>(undefined);

export function ExamProvider({ children }: { children: ReactNode }) {
  const [exams, setExams] = useState<Exam[]>([]);

  const createExam = (applicationId: string, userId: string, trackId: string): Exam => {
    const exam: Exam = {
      id: `exam-${Date.now()}`,
      applicationId,
      userId,
      trackId,
      status: 'not_scheduled',
      questions: mockQuestions,
      answers: {},
      passingScore: 70,
      duration: 30,
    };
    
    setExams(prev => [...prev, exam]);
    return exam;
  };

  const bookExam = (examId: string, slotId: string) => {
    const slot = mockSlots.find(s => s.id === slotId);
    if (!slot) return;

    setExams(prev => prev.map(e => 
      e.id === examId 
        ? { 
            ...e, 
            status: 'scheduled' as ExamStatus, 
            scheduledDate: slot.date,
            scheduledTime: slot.time,
          }
        : e
    ));
  };

  const startExam = (examId: string) => {
    setExams(prev => prev.map(e => 
      e.id === examId 
        ? { ...e, status: 'in_progress' as ExamStatus, startedAt: new Date() }
        : e
    ));
  };

  const submitAnswer = (examId: string, questionId: string, answerId: string) => {
    setExams(prev => prev.map(e => 
      e.id === examId 
        ? { ...e, answers: { ...e.answers, [questionId]: answerId } }
        : e
    ));
  };

  const completeExam = (examId: string): { passed: boolean; score: number } => {
    const exam = exams.find(e => e.id === examId);
    if (!exam) return { passed: false, score: 0 };

    let correctAnswers = 0;
    exam.questions.forEach(q => {
      if (exam.answers[q.id] === q.correctOptionId) {
        correctAnswers++;
      }
    });

    const score = Math.round((correctAnswers / exam.questions.length) * 100);
    const passed = score >= exam.passingScore;

    setExams(prev => prev.map(e => 
      e.id === examId 
        ? { 
            ...e, 
            status: passed ? 'passed' : 'failed',
            score,
            completedAt: new Date(),
          }
        : e
    ));

    return { passed, score };
  };

  const getExamByApplication = (applicationId: string) => {
    return exams.find(e => e.applicationId === applicationId);
  };

  const getExamById = (id: string) => {
    return exams.find(e => e.id === id);
  };

  return (
    <ExamContext.Provider value={{
      exams,
      availableSlots: mockSlots,
      createExam,
      bookExam,
      startExam,
      submitAnswer,
      completeExam,
      getExamByApplication,
      getExamById,
    }}>
      {children}
    </ExamContext.Provider>
  );
}

export function useExam() {
  const context = useContext(ExamContext);
  if (context === undefined) {
    throw new Error('useExam must be used within an ExamProvider');
  }
  return context;
}
