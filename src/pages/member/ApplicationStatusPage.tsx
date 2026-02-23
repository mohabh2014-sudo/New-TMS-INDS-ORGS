import { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Home, RefreshCw, BookOpen, Calendar, Award, CreditCard, RotateCcw } from 'lucide-react';
import { IndLayout } from '@/components/ind/IndLayout';
import { AnimatedBackground } from '@/components/welcome/AnimatedBackground';
import { useLanguage } from '@/contexts/LanguageContext';
import { useApplication } from '@/contexts/ApplicationContext';
import { useTracks } from '@/contexts/TracksContext';
import { useOrganizationTracks } from '@/contexts/OrganizationTracksContext';
import { useCertificate } from '@/contexts/CertificateContext';
import { Button } from '@/components/ui/button';
import { ApplicationTimeline } from '@/components/application/ApplicationTimeline';
import { ApplicationStatusBadge } from '@/components/application/ApplicationStatusBadge';
import { StatusCard } from '@/components/application/StatusCard';
import { OrganizationStatusCard } from '@/components/application/OrganizationStatusCard';
import { ChangesRequiredForm } from '@/components/application/ChangesRequiredForm';
import { RejectedDocumentsSection } from '@/components/application/RejectedDocumentsSection';
import { WithdrawDialog } from '@/components/application/WithdrawDialog';
import { RejectionCard } from '@/components/application/RejectionCard';
import { ApprovalCelebration } from '@/components/application/ApprovalCelebration';
import { OrganizationApprovalCard } from '@/components/application/OrganizationApprovalCard';
import { ApplicantInfoCard } from '@/components/application/ApplicantInfoCard';
import { OrganizationApplicantInfoCard } from '@/components/application/OrganizationApplicantInfoCard';
import { StatusUpdatesCard } from '@/components/application/StatusUpdatesCard';

export default function ApplicationStatusPage() {
  const { applicationId } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  const Arrow = isRTL ? ArrowRight : ArrowLeft;
  
  const { getApplicationById, updateApplication, withdrawApplication, advanceToCourse } = useApplication();
  const { getTrackById } = useTracks();
  const { getTrackById: getOrgTrackById } = useOrganizationTracks();
  const { getCertificateById } = useCertificate();
  
  const [showWithdrawDialog, setShowWithdrawDialog] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Get scrollTo parameter for rejected document highlighting
  const scrollToDocumentId = searchParams.get('scrollTo');
  
  const application = applicationId ? getApplicationById(applicationId) : null;
  const isOrganizationApplication = application?.applicantType === 'organization';
  const track = application && !isOrganizationApplication ? getTrackById(application.trackId) : null;
  const orgTrack = application && isOrganizationApplication && application.organizationTrackId 
    ? getOrgTrackById(application.organizationTrackId) 
    : null;

  const handleWithdraw = async () => {
    if (!applicationId) return;
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    withdrawApplication(applicationId);
    setShowWithdrawDialog(false);
    setIsSubmitting(false);
  };

  const handleResubmit = async (updates: Record<string, string | File>) => {
    if (!applicationId) return;
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Clear change requests and rejected documents, set back to under_review
    updateApplication(applicationId, {
      status: 'under_review',
      changeRequests: [],
      rejectedDocuments: [],
    });
    
    setIsSubmitting(false);
  };

  const handleDocumentResubmit = async (updatedFiles: Record<string, File>) => {
    if (!applicationId) return;
    setIsSubmitting(true);
    
    // Simulate API call - in real app, would upload files
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Clear rejected documents and change requests, set back to under_review
    updateApplication(applicationId, {
      status: 'under_review',
      changeRequests: [],
      rejectedDocuments: [],
    });
    
    setIsSubmitting(false);
  };

  const handleProceedToNextStep = () => {
    if (!application) return;
    
    // First advance to course status
    advanceToCourse(application.id);
    
    // Navigate to course
    navigate(`/course/${application.id}`);
  };

  const handleStartCourse = () => {
    if (!application) return;
    navigate(`/course/${application.id}`);
  };

  const handleBookExam = () => {
    if (!application) return;
    navigate(`/exam/book/${application.id}`);
  };

  const handlePayCertificateFee = () => {
    if (!application) return;
    if (application.applicantType === 'organization') {
      navigate(`/organization-certificate-payment/${application.id}`);
    } else {
      navigate(`/certificate-payment/${application.id}`);
    }
  };

  const handleViewCertificate = () => {
    if (!application || !application.certificateId) return;
    if (application.applicantType === 'organization') {
      navigate(`/organization-certificate/${application.certificateId}`);
    } else {
      navigate(`/certificate/${application.certificateId}`);
    }
  };

  const handleRetakeExam = () => {
    if (!application) return;
    navigate(`/exam/book/${application.id}`);
  };

  const handleReviewMaterial = () => {
    if (!application) return;
    navigate(`/course/${application.id}`);
  };

  const handleBrowseTracks = () => {
    navigate('/tracks');
  };

  const handleContactSupport = () => {
    // In a real app, this would open a support dialog or navigate to support page
    window.open('mailto:support@ncosh.gov.sa', '_blank');
  };

  const handleStartNewApplication = () => {
    navigate('/tracks');
  };

  const handleGoHome = () => {
    navigate('/profile');
  };

  if (!application) {
    return (
      <IndLayout>
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="hero-glass-card text-center py-12"
          >
            <h1 className="text-2xl font-bold mb-4">
              {isRTL ? 'الطلب غير موجود' : 'Application Not Found'}
            </h1>
            <p className="text-muted-foreground mb-6">
              {isRTL 
                ? 'لم نتمكن من العثور على الطلب المطلوب.' 
                : "We couldn't find the application you're looking for."}
            </p>
            <Button onClick={handleGoHome}>
              <Home className="w-4 h-4 me-2" />
              {isRTL ? 'العودة للرئيسية' : 'Back to Home'}
            </Button>
          </motion.div>
        </div>
      </IndLayout>
    );
  }

  const trackName = isOrganizationApplication
    ? (isRTL ? (orgTrack?.typeAr || application.organizationTrackTitleAr) : (orgTrack?.typeEn || application.organizationTrackTitleEn))
    : (track ? (isRTL ? track.titleAr : track.title) : (isRTL ? 'المسار' : 'Track'));

  return (
    <IndLayout>
      <div className="relative min-h-[calc(100vh-200px)]">
        <AnimatedBackground />
        <div className="relative z-10 max-w-4xl mx-auto space-y-6" dir={isRTL ? 'rtl' : 'ltr'}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <Button
            variant="ghost"
            onClick={handleGoHome}
            className="flex items-center gap-2"
          >
            <Arrow className="w-4 h-4" />
            {isRTL ? 'العودة للملف الشخصي' : 'Back to Profile'}
          </Button>
          
          <ApplicationStatusBadge status={application.status} size="lg" />
        </motion.div>

        {/* Page Title */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-center"
        >
          <h1 className="text-2xl font-bold mb-2">
            {isRTL ? 'حالة الطلب' : 'Application Status'}
          </h1>
          <p className="text-muted-foreground">
            {trackName}
          </p>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-6"
        >
          <ApplicationTimeline 
            applicationStatus={application.status}
            submittedAt={application.submittedAt}
          />
        </motion.div>

        {/* Status-Specific Content */}
        {application.status === 'under_review' && (
          <>
            {isOrganizationApplication ? (
              <OrganizationStatusCard 
                status={application.status} 
                organizationName={isRTL ? application.organizationInfo?.nameAr : application.organizationInfo?.nameEn}
                estimatedDays={5} 
              />
            ) : (
              <StatusCard status={application.status} estimatedDays={3} />
            )}
            
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              {isOrganizationApplication ? (
                <OrganizationApplicantInfoCard application={application} />
              ) : (
                <ApplicantInfoCard 
                  trackId={application.trackId}
                  applicantType={application.applicantType}
                />
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
            >
              <StatusUpdatesCard 
                statusHistory={application.statusHistory}
                submittedAt={application.submittedAt}
                currentStatus={application.status}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex justify-center"
            >
              <Button 
                variant="outline" 
                onClick={() => setShowWithdrawDialog(true)}
                className="text-destructive hover:text-destructive hover:bg-destructive/10"
              >
                {isRTL ? 'سحب الطلب' : 'Withdraw Application'}
              </Button>
            </motion.div>
          </>
        )}

        {application.status === 'changes_required' && (
          <>
            <StatusCard status={application.status} />
            
            {/* Show RejectedDocumentsSection if there are rejected documents */}
            {application.rejectedDocuments && application.rejectedDocuments.length > 0 ? (
              <RejectedDocumentsSection
                application={application}
                scrollToDocumentId={scrollToDocumentId}
                onResubmit={handleDocumentResubmit}
                isSubmitting={isSubmitting}
              />
            ) : application.changeRequests && application.changeRequests.length > 0 ? (
              <ChangesRequiredForm 
                changeRequests={application.changeRequests}
                onResubmit={handleResubmit}
                isSubmitting={isSubmitting}
              />
            ) : null}
          </>
        )}

        {application.status === 'professional_evaluation' && (
          <>
            <StatusCard status={application.status} />
            
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <ApplicantInfoCard 
                trackId={application.trackId}
                applicantType={application.applicantType}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-center text-sm text-muted-foreground"
            >
              {isRTL 
                ? 'طلبك مقفل حاليًا للتقييم. سيتم إعلامك عند اكتمال المراجعة.' 
                : 'Your application is currently locked for evaluation. You will be notified when the review is complete.'}
            </motion.div>
          </>
        )}

        {application.status === 'approved' && (
          isOrganizationApplication ? (
            <OrganizationApprovalCard 
              organizationName={isRTL ? (application.organizationInfo?.nameAr || '') : (application.organizationInfo?.nameEn || '')}
              trackName={trackName || ''}
              validityYears={application.organizationTrackValidityYears || 3}
              onProceedToPayment={handlePayCertificateFee}
            />
          ) : (
            <ApprovalCelebration 
              trackName={trackName || ''}
              onProceed={handleProceedToNextStep}
              requiresCourse={true}
            />
          )
        )}

        {application.status === 'rejected' && (
          <RejectionCard 
            reason={application.rejectionReason || ''}
            onBrowseTracks={handleBrowseTracks}
            onContactSupport={handleContactSupport}
          />
        )}

        {application.status === 'withdrawn' && (
          <>
            <StatusCard status={application.status} />
            
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex justify-center"
            >
              <Button onClick={handleStartNewApplication} size="lg">
                <RefreshCw className="w-4 h-4 me-2" />
                {isRTL ? 'تقديم طلب جديد' : 'Start New Application'}
              </Button>
            </motion.div>
          </>
        )}

        {application.status === 'expired' && (
          <>
            <StatusCard status={application.status} />
            
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex justify-center"
            >
              <Button onClick={handleStartNewApplication} size="lg">
                <RefreshCw className="w-4 h-4 me-2" />
                {isRTL ? 'إعادة تقديم الطلب' : 'Restart Application'}
              </Button>
            </motion.div>
          </>
        )}

        {/* Course Required Status */}
        {application.status === 'course_required' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card text-center"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-500/20 mb-4">
              <BookOpen className="h-8 w-8 text-blue-500" />
            </div>
            <h2 className="text-xl font-bold mb-2">
              {isRTL ? 'الدورة التدريبية مطلوبة' : 'Course Required'}
            </h2>
            <p className="text-muted-foreground mb-6">
              {isRTL 
                ? 'أكمل الدورة التدريبية للتأهل للاختبار'
                : 'Complete the required course to qualify for the exam'
              }
            </p>
            <Button onClick={handleStartCourse} size="lg" className="w-full max-w-xs">
              <BookOpen className="w-4 h-4 me-2" />
              {isRTL ? 'بدء الدورة' : 'Start Course'}
            </Button>
          </motion.div>
        )}

        {/* Exam Ready Status */}
        {application.status === 'exam_ready' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card text-center"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-purple-500/20 mb-4">
              <Calendar className="h-8 w-8 text-purple-500" />
            </div>
            <h2 className="text-xl font-bold mb-2">
              {isRTL ? 'جاهز للاختبار' : 'Ready for Exam'}
            </h2>
            <p className="text-muted-foreground mb-6">
              {isRTL 
                ? 'أكملت الدورة بنجاح. يمكنك الآن حجز موعد الاختبار'
                : 'You have completed the course. You can now book your exam appointment'
              }
            </p>
            <Button onClick={handleBookExam} size="lg" className="w-full max-w-xs">
              <Calendar className="w-4 h-4 me-2" />
              {isRTL ? 'حجز موعد الاختبار' : 'Book Exam Appointment'}
            </Button>
          </motion.div>
        )}

        {/* Exam Passed Status */}
        {application.status === 'exam_passed' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card text-center"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-500/20 mb-4">
              <Award className="h-8 w-8 text-green-500" />
            </div>
            <h2 className="text-xl font-bold mb-2 text-green-600 dark:text-green-400">
              {isRTL ? '🎉 مبروك! اجتزت الاختبار' : '🎉 Congratulations! You Passed'}
            </h2>
            <p className="text-muted-foreground mb-6">
              {isRTL 
                ? 'أكمل دفع رسوم الشهادة لإصدار شهادتك الرسمية'
                : 'Complete the certificate fee payment to issue your official certificate'
              }
            </p>
            <Button onClick={handlePayCertificateFee} size="lg" className="w-full max-w-xs">
              <CreditCard className="w-4 h-4 me-2" />
              {isRTL ? 'دفع رسوم الشهادة (345 ر.س)' : 'Pay Certificate Fee (345 SAR)'}
            </Button>
          </motion.div>
        )}

        {/* Exam Failed Status */}
        {application.status === 'exam_failed' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card text-center"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-500/20 mb-4">
              <RotateCcw className="h-8 w-8 text-red-500" />
            </div>
            <h2 className="text-xl font-bold mb-2">
              {isRTL ? 'لم تجتز الاختبار' : 'Exam Not Passed'}
            </h2>
            <p className="text-muted-foreground mb-6">
              {isRTL 
                ? 'لا تقلق! يمكنك مراجعة المواد وإعادة الاختبار بعد 7 أيام'
                : "Don't worry! You can review the material and retake the exam after 7 days"
              }
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button onClick={handleReviewMaterial} variant="outline" size="lg">
                <BookOpen className="w-4 h-4 me-2" />
                {isRTL ? 'مراجعة المواد' : 'Review Material'}
              </Button>
              <Button onClick={handleRetakeExam} size="lg">
                <Calendar className="w-4 h-4 me-2" />
                {isRTL ? 'حجز موعد جديد' : 'Schedule Retake'}
              </Button>
            </div>
          </motion.div>
        )}

        {/* Certificate Payment Status */}
        {application.status === 'certificate_payment' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card text-center"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-amber-500/20 mb-4">
              <CreditCard className="h-8 w-8 text-amber-500" />
            </div>
            <h2 className="text-xl font-bold mb-2">
              {isRTL ? 'دفع رسوم الشهادة' : 'Certificate Payment Pending'}
            </h2>
            <p className="text-muted-foreground mb-6">
              {isRTL 
                ? 'أكمل دفع رسوم الشهادة لإصدار شهادتك'
                : 'Complete the certificate fee payment to issue your certificate'
              }
            </p>
            <Button onClick={handlePayCertificateFee} size="lg" className="w-full max-w-xs">
              <CreditCard className="w-4 h-4 me-2" />
              {isRTL ? 'إكمال الدفع' : 'Complete Payment'}
            </Button>
          </motion.div>
        )}

        {/* Certified Status */}
        {application.status === 'certified' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card text-center"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 mb-4">
              <Award className="h-8 w-8 text-white" />
            </div>
            <h2 className="text-xl font-bold mb-2 text-amber-600 dark:text-amber-400">
              {isRTL ? '🎓 معتمد رسمياً' : '🎓 Officially Certified'}
            </h2>
            <p className="text-muted-foreground mb-6">
              {isRTL 
                ? 'تهانينا! لقد حصلت على شهادة الاعتماد الرسمية'
                : 'Congratulations! You have received your official accreditation certificate'
              }
            </p>
            <Button onClick={handleViewCertificate} size="lg" className="w-full max-w-xs">
              <Award className="w-4 h-4 me-2" />
              {isRTL ? 'عرض الشهادة' : 'View Certificate'}
            </Button>
          </motion.div>
        )}

        {/* Withdraw Dialog */}
        <WithdrawDialog
          isOpen={showWithdrawDialog}
          onClose={() => setShowWithdrawDialog(false)}
          onConfirm={handleWithdraw}
          trackName={trackName}
          isLoading={isSubmitting}
        />
        </div>
      </div>
    </IndLayout>
  );
}
