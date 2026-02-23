import { motion } from 'framer-motion';
import { BookOpen, CheckCircle, Play } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

interface Module {
  id: string;
  title: string;
  titleAr: string;
  duration: string;
  completed: boolean;
}

interface CourseProgressCardProps {
  courseTitle: string;
  courseTitleAr: string;
  progress: number;
  modules: Module[];
  currentModuleIndex: number;
  onContinue: () => void;
  onCompleteModule: (moduleId: string) => void;
}

export function CourseProgressCard({
  courseTitle,
  courseTitleAr,
  progress,
  modules,
  currentModuleIndex,
  onContinue,
  onCompleteModule,
}: CourseProgressCardProps) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  const completedModules = modules.filter(m => m.completed).length;
  const isComplete = progress >= 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="glass-card"
    >
      <div className="flex items-start gap-4 mb-6">
        <div className="p-3 rounded-xl bg-primary/10">
          <BookOpen className="h-6 w-6 text-primary" />
        </div>
        <div className="flex-1">
          <h2 className="text-xl font-bold">
            {isRTL ? courseTitleAr : courseTitle}
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            {isRTL 
              ? `${completedModules} من ${modules.length} وحدات مكتملة`
              : `${completedModules} of ${modules.length} modules completed`
            }
          </p>
        </div>
      </div>

      <div className="mb-6">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-muted-foreground">
            {isRTL ? 'التقدم' : 'Progress'}
          </span>
          <span className="font-medium">{progress}%</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <div className="space-y-3 mb-6">
        {modules.map((module, index) => (
          <motion.div
            key={module.id}
            initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2, delay: index * 0.1 }}
            className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${
              module.completed 
                ? 'bg-green-500/10' 
                : index === currentModuleIndex 
                  ? 'bg-primary/10 ring-1 ring-primary/30' 
                  : 'bg-muted/30'
            }`}
          >
            <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
              module.completed 
                ? 'bg-green-500 text-white' 
                : index === currentModuleIndex
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground'
            }`}>
              {module.completed ? (
                <CheckCircle className="h-4 w-4" />
              ) : (
                <span className="text-sm font-medium">{index + 1}</span>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className={`font-medium truncate ${module.completed ? 'text-green-600 dark:text-green-400' : ''}`}>
                {isRTL ? module.titleAr : module.title}
              </p>
              <p className="text-xs text-muted-foreground">{module.duration}</p>
            </div>
            {index === currentModuleIndex && !module.completed && (
              <Button
                size="sm"
                onClick={() => onCompleteModule(module.id)}
                className="flex-shrink-0"
              >
                <Play className="h-3 w-3 mr-1" />
                {isRTL ? 'ابدأ' : 'Start'}
              </Button>
            )}
          </motion.div>
        ))}
      </div>

      {!isComplete && (
        <Button onClick={onContinue} className="w-full" size="lg">
          <Play className="h-4 w-4 mr-2" />
          {isRTL ? 'متابعة التعلم' : 'Continue Learning'}
        </Button>
      )}

      {isComplete && (
        <div className="flex items-center gap-2 p-3 rounded-lg bg-green-500/10 text-green-600 dark:text-green-400">
          <CheckCircle className="h-5 w-5" />
          <span className="font-medium">
            {isRTL ? 'تم إكمال الدورة!' : 'Course Completed!'}
          </span>
        </div>
      )}
    </motion.div>
  );
}
