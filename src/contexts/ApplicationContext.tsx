import { createContext, useContext, useState, ReactNode } from 'react';

export type ApplicationStatus = 
  | 'draft'
  | 'submitted'
  | 'under_review'
  | 'changes_required'
  | 'professional_evaluation'
  | 'approved'
  | 'rejected'
  | 'withdrawn'
  | 'expired'
  | 'course_required'
  | 'exam_ready'
  | 'exam_passed'
  | 'exam_failed'
  | 'certificate_payment'
  | 'certified';

export interface UploadedDocument {
  id: string;
  name: string;
  type: string;
  size: number;
  uploadedAt: Date;
  url?: string;
}

export interface ApplicationDocument {
  id: string;
  documentType: 
    | 'national_id' 
    | 'cv' 
    | 'training_certificate' 
    | 'kawader_certificate'
    | 'educational_certificate'
    | 'experience_certificate'
    | 'nebosh_certificate'
    | 'other_training'
    | 'personal_photo'
    | 'additional'
    | 'other';
  files: UploadedDocument[];
  isRequired: boolean;
  maxSize: number; // in MB
  allowedFormats: string[];
}

// Kawader track IDs for specialized document handling
const KAWADER_TRACKS = ['kawader-practitioner', 'kawader-professional'];

// Get documents for Kawader tracks with dynamic NEBOSH requirement
export const getDocumentsForKawaderTrack = (hasNeboshIgc: boolean): ApplicationDocument[] => {
  const baseDocuments: ApplicationDocument[] = [
    {
      id: 'doc-educational',
      documentType: 'educational_certificate',
      files: [],
      isRequired: true,
      maxSize: 10,
      allowedFormats: ['pdf', 'jpg', 'png'],
    },
    {
      id: 'doc-experience',
      documentType: 'experience_certificate',
      files: [],
      isRequired: true,
      maxSize: 10,
      allowedFormats: ['pdf', 'jpg', 'png'],
    },
  ];

  if (hasNeboshIgc) {
    baseDocuments.push({
      id: 'doc-nebosh',
      documentType: 'nebosh_certificate',
      files: [],
      isRequired: true,
      maxSize: 10,
      allowedFormats: ['pdf'],
    });
  }

  return baseDocuments;
};

// Kawader eligibility data interface
export interface KawaderEligibilityData {
  educationLevel: string;
  specializationGroup: string;
  yearsOfExperience: number;
  hasNeboshIgc: boolean;
}

// List of tracks requiring specialized OSH documents
const OSH_SPECIALIZED_TRACKS = [
  'osh-expert',
  'osh-consultant',
  'osh-advisor',
  'osh-engineer',
  'osh-supervisor',
  'osh-ms-auditor',
  'osh-inspector',
  'osh-trainer',
  'ergonomic-specialist',
  'loss-evaluator',
  'actuarial-analyst',
  'incidents-lead-investigator',
  'incidents-investigator',
  'osh-technician'
];

export const getDocumentsForTrack = (trackId: string): ApplicationDocument[] => {
  if (OSH_SPECIALIZED_TRACKS.includes(trackId)) {
    return [
      {
        id: 'doc-kawader',
        documentType: 'kawader_certificate',
        files: [],
        isRequired: true,
        maxSize: 10,
        allowedFormats: ['pdf'],
      },
      {
        id: 'doc-educational',
        documentType: 'educational_certificate',
        files: [],
        isRequired: true,
        maxSize: 10,
        allowedFormats: ['pdf', 'jpg', 'png'],
      },
      {
        id: 'doc-experience',
        documentType: 'experience_certificate',
        files: [],
        isRequired: true,
        maxSize: 10,
        allowedFormats: ['pdf', 'jpg', 'png'],
      },
      {
        id: 'doc-other-training',
        documentType: 'other_training',
        files: [],
        isRequired: false,
        maxSize: 10,
        allowedFormats: ['pdf', 'jpg', 'png'],
      },
      {
        id: 'doc-personal-photo',
        documentType: 'personal_photo',
        files: [],
        isRequired: false,
        maxSize: 5,
        allowedFormats: ['jpg', 'png'],
      },
    ];
  }
  
  // Default documents for other tracks
  return [
    {
      id: 'doc-national-id',
      documentType: 'national_id',
      files: [],
      isRequired: true,
      maxSize: 5,
      allowedFormats: ['pdf', 'jpg', 'png'],
    },
    {
      id: 'doc-cv',
      documentType: 'cv',
      files: [],
      isRequired: true,
      maxSize: 10,
      allowedFormats: ['pdf'],
    },
    {
      id: 'doc-training-certs',
      documentType: 'training_certificate',
      files: [],
      isRequired: true,
      maxSize: 5,
      allowedFormats: ['pdf', 'jpg'],
    },
  ];
};

export interface ChangeRequest {
  fieldId: string;
  fieldName: string;
  reason: string;
  requestedAt: Date;
}

export interface DocumentRejection {
  documentId: string;
  documentType: string;
  reason: string;
  reasonAr: string;
  rejectedAt: Date;
}

export interface StatusChange {
  fromStatus: ApplicationStatus;
  toStatus: ApplicationStatus;
  changedAt: Date;
  reason?: string;
  message?: string;
}

// Track reference details for application pre-fill
export interface TrackDetails {
  titleEn: string;
  titleAr: string;
  classificationCode: string;
  reviewFee: number;
  certificateFee: number;
}

export interface OrganizationInfo {
  nameEn: string;
  nameAr: string;
  crNumber: string;
  crExpiry: string;
  region: string;
  city: string;
  address: string;
  phone: string;
  email: string;
  website?: string;
}

export interface AuthorizedPerson {
  name: string;
  nationalId: string;
  position: string;
  email: string;
  phone: string;
}

// Account document reference (for linking reusable documents)
export interface AccountDocumentRef {
  id: string;
  accountDocumentId: string;
  documentType: string;
  attachedAt: Date;
  documentVersionAtAttach: number;
  source: 'account';
  // Application-specific review state (NEVER shared across applications)
  reviewStatus?: 'pending' | 'approved' | 'rejected';
  reviewNotes?: string;
  reviewedAt?: Date;
}

// Application-specific document (non-reusable)
export interface ApplicationSpecificDoc {
  id: string;
  documentType: string;
  documentTypeEn: string;
  documentTypeAr: string;
  file: UploadedDocument | null;
  uploadedAt: Date;
  sourceApplicationId: string;
  source: 'application';
  isReusable: false;
  // Application-specific review state
  reviewStatus?: 'pending' | 'approved' | 'rejected';
  reviewNotes?: string;
  reviewedAt?: Date;
}

export interface Application {
  id: string;
  userId: string;
  trackId: string;
  status: ApplicationStatus;
  applicantType: 'individual' | 'organization';
  personalInfo: {
    fullName: string;
    nationalId: string;
    dateOfBirth: string;
    region: string;
    phoneNumber: string;
  };
  documents: ApplicationDocument[];
  declarationAccepted: boolean;
  changeRequests?: ChangeRequest[];
  rejectionReason?: string;
  rejectedDocuments?: DocumentRejection[];
  submittedAt?: Date;
  reviewFeePaymentId?: string;
  certificateFeePaymentId?: string;
  courseId?: string;
  examId?: string;
  certificateId?: string;
  statusHistory?: StatusChange[];
  createdAt: Date;
  updatedAt: Date;
  // Track reference fields for historical records (individual)
  trackTitleEn?: string;
  trackTitleAr?: string;
  trackClassificationCode?: string;
  trackReviewFee?: number;
  trackCertificateFee?: number;
  // Organization-specific fields
  organizationInfo?: OrganizationInfo;
  authorizedPerson?: AuthorizedPerson;
  organizationTrackId?: string;
  organizationTrackTitleEn?: string;
  organizationTrackTitleAr?: string;
  organizationTrackFee?: number;
  organizationTrackValidityYears?: number;
  // Renewal-specific fields
  isRenewal?: boolean;
  originalCertificateId?: string;
  renewalFee?: number;
  trackNameEn?: string;
  trackNameAr?: string;
  // Kawader-specific fields
  kawaderEligibilityData?: KawaderEligibilityData;
  // Account-level document references (Phase 1 extension)
  accountDocumentRefs?: AccountDocumentRef[];
  // Application-specific documents (non-reusable)
  applicationSpecificDocs?: ApplicationSpecificDoc[];
}

interface ApplicationContextType {
  applications: Application[];
  currentApplication: Application | null;
  createApplication: (trackId: string, userId: string, trackDetails?: TrackDetails) => Application;
  updateApplication: (id: string, updates: Partial<Application>) => void;
  submitApplication: (id: string) => void;
  withdrawApplication: (id: string) => void;
  getApplicationsByUser: (userId: string) => Application[];
  getApplicationById: (id: string) => Application | undefined;
  setCurrentApplication: (application: Application | null) => void;
  saveDraft: (id: string, data: Partial<Application>) => void;
  resubmitChanges: (id: string, updates: Partial<Application>) => void;
  expireApplication: (id: string) => void;
  advanceToCourse: (id: string) => void;
  advanceToExam: (id: string) => void;
  markExamPassed: (id: string) => void;
  markExamFailed: (id: string) => void;
  advanceToCertificatePayment: (id: string) => void;
  markCertified: (id: string, certificateId: string) => void;
  createRenewalApplication: (
    userId: string,
    originalCertificateId: string,
    organizationInfo: OrganizationInfo,
    authorizedPerson: AuthorizedPerson,
    trackId: string,
    originalFee: number,
    trackNameEn?: string,
    trackNameAr?: string
  ) => Application;
  createIndividualRenewalApplication: (
    userId: string,
    originalCertificateId: string,
    trackId: string,
    holderName: string,
    holderNameAr: string,
    originalFee: number,
    trackNameEn?: string,
    trackNameAr?: string
  ) => Application;
}

const ApplicationContext = createContext<ApplicationContextType | undefined>(undefined);

// Mock applications for testing different statuses
const mockApplications: Application[] = [
  {
    id: 'app-under-review',
    userId: 'user-1',
    trackId: 'safety-cadre',
    status: 'under_review',
    applicantType: 'individual',
    personalInfo: {
      fullName: 'Ahmed Hassan',
      nationalId: '1234567890',
      dateOfBirth: '1990-01-15',
      region: 'riyadh',
      phoneNumber: '+966512345678',
    },
    documents: [],
    declarationAccepted: true,
    submittedAt: new Date('2024-01-05'),
    statusHistory: [
      { fromStatus: 'draft', toStatus: 'submitted', changedAt: new Date('2024-01-05T09:00:00'), message: 'Application submitted' },
      { fromStatus: 'submitted', toStatus: 'under_review', changedAt: new Date('2024-01-05T09:05:00'), message: 'Payment confirmed - Review started' },
    ],
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-05'),
    trackTitleEn: 'Safety Cadre',
    trackTitleAr: 'كادر السلامة',
    trackClassificationCode: '21490701',
    trackReviewFee: 500,
    trackCertificateFee: 300,
  },
  {
    id: 'app-changes-required',
    userId: 'user-1',
    trackId: 'safety-cadre',
    status: 'changes_required',
    applicantType: 'individual',
    personalInfo: {
      fullName: 'Ahmed Hassan',
      nationalId: '1234567890',
      dateOfBirth: '1990-01-15',
      region: 'riyadh',
      phoneNumber: '+966512345678',
    },
    documents: [],
    declarationAccepted: true,
    changeRequests: [
      { fieldId: 'national_id', fieldName: 'National ID Document', reason: 'Document is expired. Please upload a valid ID.', requestedAt: new Date() },
      { fieldId: 'cv', fieldName: 'CV', reason: 'CV is missing recent work experience.', requestedAt: new Date() }
    ],
    submittedAt: new Date('2024-01-03'),
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-07'),
  },
  {
    id: 'app-approved',
    userId: 'user-1',
    trackId: 'safety-cadre',
    status: 'approved',
    applicantType: 'individual',
    personalInfo: {
      fullName: 'Ahmed Hassan',
      nationalId: '1234567890',
      dateOfBirth: '1990-01-15',
      region: 'jeddah',
      phoneNumber: '+966512345678',
    },
    documents: [],
    declarationAccepted: true,
    submittedAt: new Date('2024-01-01'),
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-10'),
  },
  {
    id: 'app-rejected',
    userId: 'user-1',
    trackId: 'safety-cadre',
    status: 'rejected',
    applicantType: 'individual',
    personalInfo: {
      fullName: 'Ahmed Hassan',
      nationalId: '1234567890',
      dateOfBirth: '1990-01-15',
      region: 'dammam',
      phoneNumber: '+966512345678',
    },
    documents: [],
    declarationAccepted: true,
    rejectionReason: 'Insufficient qualifications for this track. The submitted training certificates do not meet the minimum requirements for Safety Cadre certification.',
    submittedAt: new Date('2024-01-01'),
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-10'),
  },
  {
    id: 'app-withdrawn',
    userId: 'user-1',
    trackId: 'safety-cadre',
    status: 'withdrawn',
    applicantType: 'individual',
    personalInfo: {
      fullName: 'Ahmed Hassan',
      nationalId: '1234567890',
      dateOfBirth: '1990-01-15',
      region: 'mecca',
      phoneNumber: '+966512345678',
    },
    documents: [],
    declarationAccepted: true,
    submittedAt: new Date('2024-01-01'),
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-08'),
  },
  {
    id: 'app-expired',
    userId: 'user-1',
    trackId: 'safety-cadre',
    status: 'expired',
    applicantType: 'individual',
    personalInfo: {
      fullName: 'Ahmed Hassan',
      nationalId: '1234567890',
      dateOfBirth: '1990-01-15',
      region: 'tabuk',
      phoneNumber: '+966512345678',
    },
    documents: [],
    declarationAccepted: true,
    submittedAt: new Date('2023-11-01'),
    createdAt: new Date('2023-11-01'),
    updatedAt: new Date('2024-01-01'),
  },
  // Organization Application - Under Review
  {
    id: 'app-org-under-review',
    userId: 'user-1',
    trackId: 'osh-consulting',
    status: 'under_review',
    applicantType: 'organization',
    personalInfo: {
      fullName: 'Eng. Ahmed Al-Qahtani',
      nationalId: '1234567890',
      dateOfBirth: '1985-05-15',
      region: 'riyadh',
      phoneNumber: '+966555000111',
    },
    documents: [
      {
        id: 'doc-cr',
        documentType: 'national_id',
        files: [{ id: 'f1', name: 'CR_Certificate.pdf', type: 'application/pdf', size: 2048000, uploadedAt: new Date() }],
        isRequired: true,
        maxSize: 10,
        allowedFormats: ['pdf'],
      }
    ],
    declarationAccepted: true,
    submittedAt: new Date('2024-01-08'),
    statusHistory: [
      { fromStatus: 'draft', toStatus: 'submitted', changedAt: new Date('2024-01-08T09:00:00'), message: 'Application submitted' },
      { fromStatus: 'submitted', toStatus: 'under_review', changedAt: new Date('2024-01-08T09:05:00'), message: 'Payment confirmed - Review started' },
    ],
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-08'),
    organizationInfo: {
      nameEn: 'Al-Salama Consulting Co.',
      nameAr: 'شركة السلامة للاستشارات',
      crNumber: '1012345678',
      crExpiry: '2027-12-30',
      region: 'Riyadh',
      city: 'Riyadh',
      address: 'Al Olaya District, Building 123',
      phone: '+966555000111',
      email: 'info@alsalama.sa',
      website: 'www.alsalama.sa'
    },
    authorizedPerson: {
      name: 'Eng. Ahmed Al-Qahtani',
      nationalId: '1234567890',
      position: 'CEO',
      email: 'ahmed@alsalama.sa',
      phone: '+966555000111'
    },
    organizationTrackId: 'osh-consulting',
    organizationTrackTitleEn: 'OSH Consulting Service Providers',
    organizationTrackTitleAr: 'المنشآت الاستشارية و مكاتب الدراسات المتخصصة في السلامة والصحة المهنية',
    organizationTrackFee: 2500,
    organizationTrackValidityYears: 3,
  },
  // Individual Application - Document Rejection (changes_required)
  {
    id: 'app-ind-doc-rejected',
    userId: 'user-1',
    trackId: 'safety-cadre',
    status: 'changes_required',
    applicantType: 'individual',
    personalInfo: {
      fullName: 'Khalid Al-Fahad',
      nationalId: '1122334455',
      dateOfBirth: '1988-07-22',
      region: 'riyadh',
      phoneNumber: '+966512345999',
    },
    documents: [
      {
        id: 'doc-national-id',
        documentType: 'national_id',
        files: [{ id: 'f1', name: 'expired_national_id.pdf', type: 'application/pdf', size: 1024000, uploadedAt: new Date('2024-01-02') }],
        isRequired: true,
        maxSize: 5,
        allowedFormats: ['pdf', 'jpg', 'png'],
      },
      {
        id: 'doc-cv',
        documentType: 'cv',
        files: [{ id: 'f2', name: 'my_resume.pdf', type: 'application/pdf', size: 2048000, uploadedAt: new Date('2024-01-02') }],
        isRequired: true,
        maxSize: 10,
        allowedFormats: ['pdf'],
      },
      {
        id: 'doc-training-certs',
        documentType: 'training_certificate',
        files: [{ id: 'f3', name: 'training_cert.pdf', type: 'application/pdf', size: 512000, uploadedAt: new Date('2024-01-02') }],
        isRequired: true,
        maxSize: 5,
        allowedFormats: ['pdf', 'jpg'],
      }
    ],
    declarationAccepted: true,
    submittedAt: new Date('2024-01-02'),
    statusHistory: [
      { fromStatus: 'draft', toStatus: 'submitted', changedAt: new Date('2024-01-02T10:00:00'), message: 'Application submitted' },
      { fromStatus: 'submitted', toStatus: 'under_review', changedAt: new Date('2024-01-02T10:05:00'), message: 'Payment confirmed - Review started' },
      { fromStatus: 'under_review', toStatus: 'changes_required', changedAt: new Date('2024-01-04T14:30:00'), message: 'Documents require revision' },
    ],
    rejectedDocuments: [
      {
        documentId: 'doc-national-id',
        documentType: 'national_id',
        reason: 'Document is expired. Please upload a valid National ID that is not expired.',
        reasonAr: 'الوثيقة منتهية الصلاحية. يرجى رفع هوية وطنية سارية المفعول.',
        rejectedAt: new Date('2024-01-04T14:30:00'),
      },
      {
        documentId: 'doc-cv',
        documentType: 'cv',
        reason: 'CV is missing recent work experience (last 2 years). Please update and resubmit.',
        reasonAr: 'السيرة الذاتية لا تتضمن خبرات العمل الأخيرة (آخر سنتين). يرجى التحديث وإعادة الإرسال.',
        rejectedAt: new Date('2024-01-04T14:30:00'),
      }
    ],
    changeRequests: [
      { fieldId: 'national_id', fieldName: 'National ID Document', reason: 'Document is expired. Please upload a valid National ID.', requestedAt: new Date('2024-01-04T14:30:00') },
      { fieldId: 'cv', fieldName: 'CV', reason: 'CV is missing recent work experience (last 2 years).', requestedAt: new Date('2024-01-04T14:30:00') }
    ],
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-04'),
    trackTitleEn: 'Safety Cadre',
    trackTitleAr: 'كادر السلامة',
    trackClassificationCode: '21490701',
    trackReviewFee: 500,
    trackCertificateFee: 300,
  },
];

export function ApplicationProvider({ children }: { children: ReactNode }) {
  const [applications, setApplications] = useState<Application[]>(mockApplications);
  const [currentApplication, setCurrentApplication] = useState<Application | null>(null);

  const createApplication = (trackId: string, userId: string, trackDetails?: TrackDetails): Application => {
    const newApplication: Application = {
      id: `app-${Date.now()}`,
      userId,
      trackId,
      status: 'draft',
      applicantType: 'individual',
      personalInfo: {
        fullName: '',
        nationalId: '',
        dateOfBirth: '',
        region: '',
        phoneNumber: '',
      },
      documents: getDocumentsForTrack(trackId),
      declarationAccepted: false,
      createdAt: new Date(),
      updatedAt: new Date(),
      // Store track details if provided
      trackTitleEn: trackDetails?.titleEn,
      trackTitleAr: trackDetails?.titleAr,
      trackClassificationCode: trackDetails?.classificationCode,
      trackReviewFee: trackDetails?.reviewFee,
      trackCertificateFee: trackDetails?.certificateFee,
    };
    
    setApplications(prev => [...prev, newApplication]);
    setCurrentApplication(newApplication);
    return newApplication;
  };

  const updateApplication = (id: string, updates: Partial<Application>) => {
    setApplications(prev => prev.map(app => 
      app.id === id 
        ? { ...app, ...updates, updatedAt: new Date() }
        : app
    ));
    
    if (currentApplication?.id === id) {
      setCurrentApplication(prev => prev ? { ...prev, ...updates, updatedAt: new Date() } : null);
    }
  };

  const submitApplication = (id: string) => {
    updateApplication(id, {
      status: 'submitted',
      submittedAt: new Date(),
    });
  };

  const withdrawApplication = (id: string) => {
    updateApplication(id, { status: 'withdrawn' });
  };

  const getApplicationsByUser = (userId: string) => {
    return applications.filter(app => app.userId === userId);
  };

  const getApplicationById = (id: string) => {
    return applications.find(app => app.id === id);
  };

  const saveDraft = (id: string, data: Partial<Application>) => {
    updateApplication(id, { ...data, status: 'draft' });
  };

  const resubmitChanges = (id: string, updates: Partial<Application>) => {
    updateApplication(id, {
      ...updates,
      status: 'under_review',
      changeRequests: [],
    });
  };

  const expireApplication = (id: string) => {
    updateApplication(id, { status: 'expired' });
  };

  const advanceToCourse = (id: string) => {
    updateApplication(id, { status: 'course_required' });
  };

  const advanceToExam = (id: string) => {
    updateApplication(id, { status: 'exam_ready' });
  };

  const markExamPassed = (id: string) => {
    updateApplication(id, { status: 'exam_passed' });
  };

  const markExamFailed = (id: string) => {
    updateApplication(id, { status: 'exam_failed' });
  };

  const advanceToCertificatePayment = (id: string) => {
    updateApplication(id, { status: 'certificate_payment' });
  };

  const markCertified = (id: string, certificateId: string) => {
    updateApplication(id, { status: 'certified', certificateId });
  };

  const createRenewalApplication = (
    userId: string,
    originalCertificateId: string,
    organizationInfo: OrganizationInfo,
    authorizedPerson: AuthorizedPerson,
    trackId: string,
    originalFee: number,
    trackNameEn?: string,
    trackNameAr?: string
  ): Application => {
    const renewalFee = originalFee * 0.7;
    
    const newApplication: Application = {
      id: `renewal-${Date.now()}`,
      userId,
      trackId,
      status: 'submitted',
      applicantType: 'organization',
      isRenewal: true,
      originalCertificateId,
      renewalFee,
      organizationInfo,
      authorizedPerson,
      trackNameEn,
      trackNameAr,
      personalInfo: {
        fullName: authorizedPerson.name,
        nationalId: authorizedPerson.nationalId,
        dateOfBirth: '',
        region: organizationInfo.region,
        phoneNumber: authorizedPerson.phone,
      },
      documents: [],
      declarationAccepted: true,
      submittedAt: new Date(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    setApplications(prev => [...prev, newApplication]);
    return newApplication;
  };

  const createIndividualRenewalApplication = (
    userId: string,
    originalCertificateId: string,
    trackId: string,
    holderName: string,
    holderNameAr: string,
    originalFee: number,
    trackNameEn?: string,
    trackNameAr?: string
  ): Application => {
    const renewalFee = originalFee * 0.7;
    
    const newApplication: Application = {
      id: `renewal-ind-${Date.now()}`,
      userId,
      trackId,
      status: 'submitted',
      applicantType: 'individual',
      isRenewal: true,
      originalCertificateId,
      renewalFee,
      trackNameEn,
      trackNameAr,
      personalInfo: {
        fullName: holderName,
        nationalId: '',
        dateOfBirth: '',
        region: '',
        phoneNumber: '',
      },
      documents: [],
      declarationAccepted: true,
      submittedAt: new Date(),
      createdAt: new Date(),
      updatedAt: new Date(),
      trackTitleEn: trackNameEn,
      trackTitleAr: trackNameAr,
    };
    
    setApplications(prev => [...prev, newApplication]);
    return newApplication;
  };

  return (
    <ApplicationContext.Provider value={{
      applications,
      currentApplication,
      createApplication,
      updateApplication,
      submitApplication,
      withdrawApplication,
      getApplicationsByUser,
      getApplicationById,
      setCurrentApplication,
      saveDraft,
      resubmitChanges,
      expireApplication,
      advanceToCourse,
      advanceToExam,
      markExamPassed,
      markExamFailed,
      advanceToCertificatePayment,
      markCertified,
      createRenewalApplication,
      createIndividualRenewalApplication,
    }}>
      {children}
    </ApplicationContext.Provider>
  );
}

export function useApplication() {
  const context = useContext(ApplicationContext);
  if (context === undefined) {
    throw new Error('useApplication must be used within an ApplicationProvider');
  }
  return context;
}
