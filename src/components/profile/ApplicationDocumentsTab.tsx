import { FileText, ExternalLink, Clock, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useLanguage } from '@/contexts/LanguageContext';
import { useApplication, Application } from '@/contexts/ApplicationContext';
import { useTracks } from '@/contexts/TracksContext';
import { useOrganizationTracks } from '@/contexts/OrganizationTracksContext';
import { cn } from '@/lib/utils';

interface ApplicationDocumentsTabProps {
  userId: string;
  applicantType: 'individual' | 'organization';
}

export function ApplicationDocumentsTab({ userId, applicantType }: ApplicationDocumentsTabProps) {
  const { language } = useLanguage();
  const { getApplicationsByUser } = useApplication();
  const { getTrackById: getIndTrackById } = useTracks();
  const { getTrackById: getOrgTrackById } = useOrganizationTracks();
  const isRTL = language === 'ar';

  // Get all applications for the user
  const allApplications = getApplicationsByUser(userId);
  
  // Filter by applicant type
  const applications = allApplications.filter(app => app.applicantType === applicantType);

  // Group applications by status
  const activeApplications = applications.filter(app => 
    !['withdrawn', 'rejected', 'expired', 'certified'].includes(app.status)
  );
  const completedApplications = applications.filter(app => 
    ['certified'].includes(app.status)
  );
  const closedApplications = applications.filter(app => 
    ['withdrawn', 'rejected', 'expired'].includes(app.status)
  );

  // Get document label based on type
  const getDocumentLabel = (docType: string) => {
    const labels: Record<string, { en: string; ar: string }> = {
      national_id: { en: 'National ID', ar: 'الهوية الوطنية' },
      cv: { en: 'CV / Resume', ar: 'السيرة الذاتية' },
      training_certificate: { en: 'Training Certificate', ar: 'شهادة التدريب' },
      kawader_certificate: { en: 'Kawader Certificate', ar: 'شهادة كوادر' },
      educational_certificate: { en: 'Educational Certificate', ar: 'الشهادة التعليمية' },
      experience_certificate: { en: 'Experience Certificate', ar: 'شهادة الخبرة' },
      nebosh_certificate: { en: 'NEBOSH Certificate', ar: 'شهادة نيبوش' },
      other_training: { en: 'Other Training', ar: 'تدريب آخر' },
      personal_photo: { en: 'Personal Photo', ar: 'صورة شخصية' },
      other: { en: 'Other Document', ar: 'مستند آخر' },
    };
    const label = labels[docType] || { en: docType, ar: docType };
    return isRTL ? label.ar : label.en;
  };

  // Get status badge for application
  const getStatusBadge = (status: string) => {
    const statusConfig: Record<string, { variant: 'default' | 'secondary' | 'destructive' | 'outline'; icon: typeof CheckCircle2 }> = {
      certified: { variant: 'default', icon: CheckCircle2 },
      approved: { variant: 'default', icon: CheckCircle2 },
      under_review: { variant: 'secondary', icon: Clock },
      submitted: { variant: 'secondary', icon: Clock },
      changes_required: { variant: 'outline', icon: AlertCircle },
      rejected: { variant: 'destructive', icon: XCircle },
      withdrawn: { variant: 'outline', icon: XCircle },
      expired: { variant: 'outline', icon: Clock },
    };
    
    const config = statusConfig[status] || { variant: 'outline' as const, icon: Clock };
    const Icon = config.icon;
    
    return (
      <Badge variant={config.variant} className="gap-1">
        <Icon className="w-3 h-3" />
        {status.replace(/_/g, ' ')}
      </Badge>
    );
  };

  // Get track name
  const getTrackName = (app: Application) => {
    if (applicantType === 'organization') {
      const track = getOrgTrackById(app.trackId);
      return track ? (isRTL ? track.typeAr : track.typeEn) : app.trackId;
    }
    const track = getIndTrackById(app.trackId);
    return track ? (isRTL ? track.titleAr : track.title) : app.trackId;
  };

  // Render application section
  const renderApplicationSection = (apps: Application[], title: string, titleAr: string) => {
    if (apps.length === 0) return null;

    return (
      <div className="space-y-4">
        <h3 className="font-medium text-muted-foreground">
          {isRTL ? titleAr : title} ({apps.length})
        </h3>
        <Accordion type="single" collapsible className="space-y-2">
          {apps.map(app => (
            <AccordionItem
              key={app.id}
              value={app.id}
              className="border rounded-lg px-4"
            >
              <AccordionTrigger className="hover:no-underline py-3">
                <div className="flex items-center justify-between gap-4 w-full pe-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-muted/50 flex items-center justify-center">
                      <FileText className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <div className="text-start">
                      <p className="font-medium">
                        {getTrackName(app)}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {app.submittedAt
                          ? format(new Date(app.submittedAt), 'dd MMM yyyy')
                          : format(new Date(app.createdAt), 'dd MMM yyyy')}
                      </p>
                    </div>
                  </div>
                  {getStatusBadge(app.status)}
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="py-4 border-t">
                  {/* Documents List */}
                  {app.documents.length === 0 ? (
                    <p className="text-sm text-muted-foreground text-center py-4">
                      {isRTL ? 'لا توجد مستندات' : 'No documents'}
                    </p>
                  ) : (
                    <div className="space-y-2">
                      <p className="text-sm font-medium mb-3">
                        {isRTL ? 'المستندات المرفقة' : 'Attached Documents'}
                      </p>
                      {app.documents.map(doc => (
                        <div
                          key={doc.id}
                          className="flex items-center justify-between p-3 rounded-lg bg-muted/30"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <FileText className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                            <div className="min-w-0">
                              <p className="text-sm font-medium">
                                {getDocumentLabel(doc.documentType)}
                              </p>
                              {doc.files.length > 0 && (
                                <p className="text-xs text-muted-foreground truncate">
                                  {doc.files.map(f => f.name).join(', ')}
                                </p>
                              )}
                            </div>
                          </div>
                          <Badge variant="outline" className="flex-shrink-0">
                            {isRTL ? 'خاص بالطلب' : 'Application-specific'}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* View Application Link */}
                  <div className="mt-4 pt-4 border-t">
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full"
                      onClick={() => {
                        const basePath = applicantType === 'organization' ? '/org' : '/ind';
                        window.location.href = `${basePath}/application/${app.id}`;
                      }}
                    >
                      <ExternalLink className="w-4 h-4 me-2" />
                      {isRTL ? 'عرض الطلب' : 'View Application'}
                    </Button>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    );
  };

  if (applications.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center mx-auto mb-4">
          <FileText className="w-8 h-8 text-muted-foreground" />
        </div>
        <h3 className="font-medium mb-2">
          {isRTL ? 'لا توجد طلبات سابقة' : 'No past applications'}
        </h3>
        <p className="text-sm text-muted-foreground max-w-sm mx-auto">
          {isRTL
            ? 'ستظهر المستندات الخاصة بطلباتك هنا بعد تقديم أي طلب'
            : 'Application-specific documents will appear here after you submit applications'}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Info Banner */}
      <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/50 border">
        <AlertCircle className="w-5 h-5 text-muted-foreground mt-0.5 flex-shrink-0" />
        <div className="text-sm">
          <p className="font-medium mb-1">
            {isRTL ? 'مستندات للعرض فقط' : 'View-Only Documents'}
          </p>
          <p className="text-muted-foreground">
            {isRTL
              ? 'المستندات المرفقة بالطلبات لا يمكن إعادة استخدامها في طلبات أخرى. كل طلب يحتفظ بنسخته الخاصة.'
              : 'Documents attached to applications cannot be reused in other applications. Each application keeps its own copy.'}
          </p>
        </div>
      </div>

      {/* Active Applications */}
      {renderApplicationSection(activeApplications, 'Active Applications', 'الطلبات النشطة')}

      {/* Completed Applications */}
      {renderApplicationSection(completedApplications, 'Completed Applications', 'الطلبات المكتملة')}

      {/* Closed Applications */}
      {renderApplicationSection(closedApplications, 'Closed Applications', 'الطلبات المغلقة')}
    </div>
  );
}
