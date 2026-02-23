import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle } from 'lucide-react';
import { IndLayout } from '@/components/ind/IndLayout';
import { AnimatedBackground } from '@/components/welcome/AnimatedBackground';
import { useLanguage } from '@/contexts/LanguageContext';
import { useApplication } from '@/contexts/ApplicationContext';
import { useTracks } from '@/contexts/TracksContext';
import { CourseProgressCard } from '@/components/courses/CourseProgressCard';
import { Button } from '@/components/ui/button';

const mockModules = [
  { id: 'm1', title: 'Introduction to Safety', titleAr: 'مقدمة في السلامة', duration: '15 min', completed: true },
  { id: 'm2', title: 'Hazard Identification', titleAr: 'تحديد المخاطر', duration: '20 min', completed: true },
  { id: 'm3', title: 'Risk Assessment', titleAr: 'تقييم المخاطر', duration: '25 min', completed: false },
  { id: 'm4', title: 'Emergency Response', titleAr: 'الاستجابة للطوارئ', duration: '20 min', completed: false },
  { id: 'm5', title: 'Final Review', titleAr: 'المراجعة النهائية', duration: '15 min', completed: false },
];

export default function CoursePage() {
  const { applicationId } = useParams();
  const navigate = useNavigate();
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  const { getApplicationById, advanceToExam } = useApplication();
  const { getTrackById } = useTracks();

  const [modules, setModules] = useState(mockModules);
  const [courseCompleted, setCourseCompleted] = useState(false);
  
  const application = getApplicationById(applicationId || '');
  const track = application ? getTrackById(application.trackId) : null;

  const completedCount = modules.filter(m => m.completed).length;
  const progress = Math.round((completedCount / modules.length) * 100);
  const currentModuleIndex = modules.findIndex(m => !m.completed);
  const isComplete = progress >= 100;

  // Update application status when course is completed
  useEffect(() => {
    if (isComplete && !courseCompleted && application) {
      advanceToExam(application.id);
      setCourseCompleted(true);
    }
  }, [isComplete, courseCompleted, application, advanceToExam]);

  const handleCompleteModule = (moduleId: string) => {
    setModules(prev => prev.map(m => 
      m.id === moduleId ? { ...m, completed: true } : m
    ));
  };

  const BackIcon = isRTL ? ArrowRight : ArrowLeft;

  return (
    <IndLayout>
      <div className="relative min-h-[calc(100vh-200px)]">
        <AnimatedBackground />
        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
        <button
          onClick={() => navigate(`/application/${applicationId}`)}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <BackIcon className="h-4 w-4" />
          {isRTL ? 'العودة للطلب' : 'Back to Application'}
        </button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="hero-glass-card"
        >
          <div className="flex items-center gap-3 mb-2">
            <BookOpen className="h-6 w-6 text-primary" />
            <h1 className="text-2xl font-bold">
              {isRTL ? 'الدورة المطلوبة' : 'Required Course'}
            </h1>
          </div>
          <p className="text-muted-foreground">
            {isRTL 
              ? `أكمل هذه الدورة للتأهل للاختبار - ${track?.titleAr || ''}`
              : `Complete this course to qualify for the exam - ${track?.title || ''}`
            }
          </p>
        </motion.div>

        <CourseProgressCard
          courseTitle="Safety Fundamentals"
          courseTitleAr="أساسيات السلامة"
          progress={progress}
          modules={modules}
          currentModuleIndex={currentModuleIndex === -1 ? modules.length - 1 : currentModuleIndex}
          onContinue={() => {
            if (currentModuleIndex !== -1) {
              handleCompleteModule(modules[currentModuleIndex].id);
            }
          }}
          onCompleteModule={handleCompleteModule}
        />

        {isComplete && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-full bg-green-500/20">
                <CheckCircle className="h-6 w-6 text-green-500" />
              </div>
              <div>
                <h3 className="font-bold text-green-600 dark:text-green-400">
                  {isRTL ? 'تم إكمال الدورة!' : 'Course Completed!'}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {isRTL ? 'أنت الآن مؤهل لحجز موعد الاختبار' : 'You are now eligible to book your exam'}
                </p>
              </div>
            </div>
            <Button onClick={() => navigate(`/exam/book/${applicationId}`)} className="w-full" size="lg">
              {isRTL ? 'حجز موعد الاختبار' : 'Book Exam Appointment'}
            </Button>
          </motion.div>
        )}
        </div>
      </div>
    </IndLayout>
  );
}
