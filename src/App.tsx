import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { AuthProvider } from "@/contexts/AuthContext";
import { UserProvider } from "@/contexts/UserContext";
import { TracksProvider } from "@/contexts/TracksContext";
import { NewTracksProvider } from "@/contexts/NewTracksContext";
import { OrganizationTracksProvider } from "@/contexts/OrganizationTracksContext";
import { ApplicationProvider } from "@/contexts/ApplicationContext";
import { PaymentProvider } from "@/contexts/PaymentContext";
import { ExamProvider } from "@/contexts/ExamContext";
import { CertificateProvider } from "@/contexts/CertificateContext";
import { NotificationProvider } from "@/contexts/NotificationContext";
import { EligibilityEngineProvider } from "@/contexts/EligibilityEngineContext";
import { AccountDocumentsProvider } from "@/contexts/AccountDocumentsContext";
import { MembershipProvider } from "@/contexts/MembershipContext";

// Shared Pages
import WelcomePage from "@/pages/WelcomePage";
import LoginPage from "@/pages/shared/LoginPage";
import NotFound from "@/pages/NotFound";
import VerifyMemberPage from "@/pages/shared/VerifyMemberPage";
// Individual Portal Pages
import IndDashboardPage from "@/pages/ind/IndDashboardPage";
import IndProfilePage from "@/pages/ind/IndProfilePage";
import IndTracksPage from "@/pages/ind/IndTracksPage";
import IndNotificationsPage from "@/pages/ind/IndNotificationsPage";
import IndSettingsPage from "@/pages/ind/IndSettingsPage";

// Organization Portal Pages
import OrgDashboardPage from "@/pages/org/OrgDashboardPage";
import OrgProfilePage from "@/pages/org/OrgProfilePage";
import OrgTracksPage from "@/pages/org/OrgTracksPage";

// Legacy member pages (for remaining routes during migration)
import TrackDetailsPage from "@/pages/member/TrackDetailsPage";
import ApplicationInitiationPage from "@/pages/member/ApplicationInitiationPage";
import KawaderApplicationPage from "@/pages/ind/KawaderApplicationPage";
import PaymentPage from "@/pages/member/PaymentPage";
import ApplicationStatusPage from "@/pages/member/ApplicationStatusPage";
import CoursePage from "@/pages/member/CoursePage";
import ExamBookingPage from "@/pages/member/ExamBookingPage";
import ExamPage from "@/pages/member/ExamPage";
import ExamResultsPage from "@/pages/member/ExamResultsPage";
import CertificatePage from "@/pages/member/CertificatePage";
import CertificatePaymentPage from "@/pages/member/CertificatePaymentPage";
import OrganizationCertificatePage from "@/pages/member/OrganizationCertificatePage";
import OrganizationCertificatePaymentPage from "@/pages/member/OrganizationCertificatePaymentPage";
import OrganizationTrackDetailsPage from "@/pages/member/OrganizationTrackDetailsPage";
import OrganizationApplicationPage from "@/pages/member/OrganizationApplicationPage";
import OrganizationRenewalPage from "@/pages/member/OrganizationRenewalPage";
import OrganizationRenewalPaymentPage from "@/pages/member/OrganizationRenewalPaymentPage";
import IndividualRenewalPage from "@/pages/member/IndividualRenewalPage";
import IndividualRenewalPaymentPage from "@/pages/member/IndividualRenewalPaymentPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <AuthProvider>
        <UserProvider>
          <TracksProvider>
            <NewTracksProvider>
              <OrganizationTracksProvider>
                <ApplicationProvider>
                  <PaymentProvider>
                    <ExamProvider>
                      <CertificateProvider>
                        <NotificationProvider>
                          <EligibilityEngineProvider>
                            <AccountDocumentsProvider>
                              <MembershipProvider>
                              <TooltipProvider>
                               <Toaster />
                               <Sonner />
                          <BrowserRouter>
                            <Routes>
                              {/* Root redirects to Welcome */}
                              <Route path="/" element={<Navigate to="/welcome" replace />} />
                              
                              {/* Shared Routes */}
                              <Route path="/welcome" element={<WelcomePage />} />
                              <Route path="/login" element={<LoginPage />} />
                              <Route path="/verify/:membershipId" element={<VerifyMemberPage />} />
                              
                              {/* ============ INDIVIDUAL PORTAL ============ */}
                              <Route path="/ind/dashboard" element={<IndDashboardPage />} />
                              <Route path="/ind/profile" element={<IndProfilePage />} />
                              <Route path="/ind/tracks" element={<IndTracksPage />} />
                              <Route path="/ind/track/:trackId" element={<TrackDetailsPage />} />
                              <Route path="/ind/apply/kawader-practitioner" element={<KawaderApplicationPage />} />
                              <Route path="/ind/apply/kawader-professional" element={<KawaderApplicationPage />} />
                              <Route path="/ind/apply/:trackId" element={<ApplicationInitiationPage />} />
                              <Route path="/ind/payment/:applicationId" element={<PaymentPage />} />
                              <Route path="/ind/application/:applicationId" element={<ApplicationStatusPage />} />
                              <Route path="/ind/course/:applicationId" element={<CoursePage />} />
                              <Route path="/ind/exam/book/:applicationId" element={<ExamBookingPage />} />
                              <Route path="/ind/exam/:examId" element={<ExamPage />} />
                              <Route path="/ind/exam/:examId/results" element={<ExamResultsPage />} />
                              <Route path="/ind/certificate/:certificateId" element={<CertificatePage />} />
                              <Route path="/ind/certificate-payment/:applicationId" element={<CertificatePaymentPage />} />
                              <Route path="/ind/renewal/:certificateId" element={<IndividualRenewalPage />} />
                              <Route path="/ind/renewal-payment/:applicationId" element={<IndividualRenewalPaymentPage />} />
                              <Route path="/ind/notifications" element={<IndNotificationsPage />} />
                              <Route path="/ind/settings" element={<IndSettingsPage />} />
                              
                              {/* ============ ORGANIZATION PORTAL ============ */}
                              <Route path="/org/dashboard" element={<OrgDashboardPage />} />
                              <Route path="/org/profile" element={<OrgProfilePage />} />
                              <Route path="/org/tracks" element={<OrgTracksPage />} />
                              <Route path="/org/track/:trackId" element={<OrganizationTrackDetailsPage />} />
                              <Route path="/org/apply/:trackId" element={<OrganizationApplicationPage />} />
                              <Route path="/org/apply" element={<OrganizationApplicationPage />} />
                              <Route path="/org/application/:applicationId" element={<ApplicationStatusPage />} />
                              <Route path="/org/certificate/:certificateId" element={<OrganizationCertificatePage />} />
                              <Route path="/org/certificate-payment/:applicationId" element={<OrganizationCertificatePaymentPage />} />
                              <Route path="/org/renewal/:certificateId" element={<OrganizationRenewalPage />} />
                              <Route path="/org/renewal-payment/:applicationId" element={<OrganizationRenewalPaymentPage />} />
                              <Route path="/org/notifications" element={<IndNotificationsPage />} />
                              <Route path="/org/settings" element={<IndSettingsPage />} />
                              
{/* Legacy routes - redirect to new structure */}
<Route path="/home" element={<Navigate to="/ind/dashboard" replace />} />
<Route path="/profile" element={<Navigate to="/ind/profile" replace />} />
<Route path="/tracks" element={<Navigate to="/ind/tracks" replace />} />
<Route path="/accreditation" element={<Navigate to="/org/tracks" replace />} />
<Route path="/organization-apply" element={<Navigate to="/org/apply" replace />} />
<Route path="/organization-apply/:trackId" element={<Navigate to="/org/apply/:trackId" replace />} />
                              
                              <Route path="*" element={<NotFound />} />
                            </Routes>
                          </BrowserRouter>
                          </TooltipProvider>
                          </MembershipProvider>
                        </AccountDocumentsProvider>
                      </EligibilityEngineProvider>
                    </NotificationProvider>
                  </CertificateProvider>
                </ExamProvider>
              </PaymentProvider>
            </ApplicationProvider>
          </OrganizationTracksProvider>
        </NewTracksProvider>
      </TracksProvider>
    </UserProvider>
  </AuthProvider>
</LanguageProvider>
</QueryClientProvider>
);

export default App;
