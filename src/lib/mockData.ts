// Mock data for the Accreditation & Membership Admin Hub

export type UserRole = 'admin' | 'authorized_person' | 'applicant';

export type ApplicationStatus = 
  | 'pending'
  | 'in_review'
  | 'awaiting_applicant_action'
  | 'training_required'
  | 'payment_pending'
  | 'conditions_pending'
  | 'granted'
  | 'rejected';

// Entity Type: WHO is applying (Individual or Organization)
export type EntityType = 'individual' | 'organization';

// Organization Types (subtypes for organizations)
export type OrganizationType = 'healthcare_facility' | 'consulting_firm' | 'training_institution' | 'elearning_provider';

// Accreditation Role: WHAT they're applying for
export type AccreditationRole = 'investigator' | 'cadre' | 'instructor';

// Keep ApplicantType as alias for backward compatibility
export type ApplicantType = AccreditationRole;

export type DocumentStatus = 'pending' | 'approved' | 'rejected' | 'requires_revision';

// Role-specific data interfaces
export interface InstructorData {
  teachingExperience: number; // years
  specializations: string[];
  certifications: string[];
  currentInstitution?: string;
}

export interface InvestigatorData {
  researchExperience: number; // years
  publications: string[];
  fieldOfExpertise: string;
  currentProjects?: number;
}

export interface CadreData {
  yearsOfExperience: number;
  currentPosition: string;
  department: string;
  supervisorName?: string;
}

export type RoleData = InstructorData | InvestigatorData | CadreData;

export interface MockUser {
  id: string;
  email: string;
  name: string;
  nameAr: string;
  role: UserRole;
  password: string;
}

export type DocumentCategory = 'identification' | 'qualification' | 'experience' | 'certification' | 'other';

export interface Document {
  id: string;
  name: string;
  nameAr: string;
  type: string;
  category: DocumentCategory;
  uploadedAt: string;
  status: DocumentStatus;
  reviewNotes?: string;
  reviewedBy?: string;
  reviewedAt?: string;
  url?: string;
  fileSize: number;
  fileType: string;
  version: number;
}

export interface TimelineEvent {
  id: string;
  date: string;
  action: string;
  actionAr: string;
  actor: string;
  actorRole: 'admin' | 'authorized_person' | 'applicant' | 'system';
  notes?: string;
}

export interface Condition {
  id: string;
  description: string;
  descriptionAr: string;
  dueDate: string;
  completed: boolean;
  completedAt?: string;
}

export interface Applicant {
  id: string;
  name: string;
  nameAr: string;
  email: string;
  phone: string;
  nationalId: string;
  entityType: EntityType;
  organizationType?: OrganizationType;
  role: AccreditationRole;
  // Keep 'type' for backward compatibility
  type: ApplicantType;
  organization?: string;
  organizationAr?: string;
  roleData?: RoleData;
}

// Helper function to get organization type label
export const getOrganizationTypeLabel = (type: OrganizationType, language: 'en' | 'ar'): string => {
  const labels: Record<OrganizationType, { en: string; ar: string }> = {
    healthcare_facility: { en: 'Healthcare Facility', ar: 'منشأة صحية' },
    consulting_firm: { en: 'Consulting Firm', ar: 'شركة استشارية' },
    training_institution: { en: 'Training Institution', ar: 'مؤسسة تدريبية' },
    elearning_provider: { en: 'E-Learning Provider', ar: 'مزود التعلم الإلكتروني' },
  };
  return labels[type]?.[language] || type;
};

// ============= REVIEWERS MANAGEMENT =============

export type ReviewerType = 'individual' | 'organization';
export type ReviewerSubtypeIndividual = 
  | 'occupational_physician'
  | 'occupational_nurse'
  | 'osh_expert'
  | 'osh_consultant'
  | 'osh_advisor'
  | 'osh_engineer'
  | 'osh_supervisor'
  | 'osh_ms_auditor'
  | 'osh_inspector'
  | 'osh_trainer'
  | 'ergonomic_specialist'
  | 'loss_evaluator'
  | 'actuarial_analyst'
  | 'incidents_lead_investigator'
  | 'incidents_investigator'
  | 'osh_technician'
  | 'high_risk_professions_license';
export type ReviewerSubtypeOrganization = 'healthcare_facility' | 'consulting_firm' | 'training_institution' | 'elearning_provider';
export type ReviewerStatus = 'active' | 'inactive';

export interface Reviewer {
  id: string;
  fullName: string;
  fullNameAr: string;
  email: string;
  phone?: string;
  reviewerType: ReviewerType;
  subtype: ReviewerSubtypeIndividual | ReviewerSubtypeOrganization;
  status: ReviewerStatus;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export const mockReviewers: Reviewer[] = [
  {
    id: 'reviewer-1',
    fullName: 'Fahad Al-Harbi',
    fullNameAr: 'فهد الحربي',
    email: 'fahad.reviewer@ncosh.gov.sa',
    phone: '+966 50 111 1111',
    reviewerType: 'individual',
    subtype: 'incidents_lead_investigator',
    status: 'active',
    notes: 'Senior investigator reviewer with 10+ years experience',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-12-01T09:00:00Z',
  },
  {
    id: 'reviewer-2',
    fullName: 'Sara Al-Malki',
    fullNameAr: 'سارة المالكي',
    email: 'sara.reviewer@ncosh.gov.sa',
    phone: '+966 50 222 2222',
    reviewerType: 'individual',
    subtype: 'osh_expert',
    status: 'active',
    createdAt: '2024-02-20T11:00:00Z',
    updatedAt: '2024-11-15T14:00:00Z',
  },
  {
    id: 'reviewer-3',
    fullName: 'Mohammed Al-Qahtani',
    fullNameAr: 'محمد القحطاني',
    email: 'mohammed.reviewer@ncosh.gov.sa',
    phone: '+966 50 333 3333',
    reviewerType: 'individual',
    subtype: 'osh_trainer',
    status: 'active',
    notes: 'Specializes in training institution reviews',
    createdAt: '2024-03-10T09:30:00Z',
    updatedAt: '2024-12-05T16:00:00Z',
  },
  {
    id: 'reviewer-4',
    fullName: 'Noura Al-Dosari',
    fullNameAr: 'نورة الدوسري',
    email: 'noura.reviewer@ncosh.gov.sa',
    phone: '+966 50 444 4444',
    reviewerType: 'organization',
    subtype: 'healthcare_facility',
    status: 'active',
    createdAt: '2024-04-05T08:00:00Z',
    updatedAt: '2024-12-10T11:00:00Z',
  },
  {
    id: 'reviewer-5',
    fullName: 'Khalid Al-Rashid',
    fullNameAr: 'خالد الراشد',
    email: 'khalid.reviewer@ncosh.gov.sa',
    reviewerType: 'organization',
    subtype: 'consulting_firm',
    status: 'active',
    createdAt: '2024-05-12T14:00:00Z',
    updatedAt: '2024-11-20T10:00:00Z',
  },
  {
    id: 'reviewer-6',
    fullName: 'Aisha Al-Zahrani',
    fullNameAr: 'عائشة الزهراني',
    email: 'aisha.reviewer@ncosh.gov.sa',
    phone: '+966 50 666 6666',
    reviewerType: 'organization',
    subtype: 'training_institution',
    status: 'inactive',
    notes: 'On leave until Q1 2025',
    createdAt: '2024-06-01T12:00:00Z',
    updatedAt: '2024-10-01T09:00:00Z',
  },
  {
    id: 'reviewer-7',
    fullName: 'Omar Al-Ghamdi',
    fullNameAr: 'عمر الغامدي',
    email: 'omar.reviewer@ncosh.gov.sa',
    reviewerType: 'organization',
    subtype: 'elearning_provider',
    status: 'active',
    createdAt: '2024-07-20T15:00:00Z',
    updatedAt: '2024-12-12T08:00:00Z',
  },
  // Additional reviewers for better monitoring data
  {
    id: 'reviewer-8',
    fullName: 'Ahmed Al-Salem',
    fullNameAr: 'أحمد السالم',
    email: 'ahmed.reviewer@ncosh.gov.sa',
    phone: '+966 50 888 8888',
    reviewerType: 'individual',
    subtype: 'osh_engineer',
    status: 'active',
    notes: 'Expert in OSH engineering evaluations',
    createdAt: '2024-08-01T10:00:00Z',
    updatedAt: '2024-12-20T09:00:00Z',
  },
  {
    id: 'reviewer-9',
    fullName: 'Fatima Al-Otaibi',
    fullNameAr: 'فاطمة العتيبي',
    email: 'fatima.reviewer@ncosh.gov.sa',
    phone: '+966 50 999 9999',
    reviewerType: 'individual',
    subtype: 'incidents_investigator',
    status: 'active',
    createdAt: '2024-09-15T11:00:00Z',
    updatedAt: '2024-12-18T14:00:00Z',
  },
  {
    id: 'reviewer-10',
    fullName: 'Youssef Al-Mutairi',
    fullNameAr: 'يوسف المطيري',
    email: 'youssef.reviewer@ncosh.gov.sa',
    reviewerType: 'organization',
    subtype: 'consulting_firm',
    status: 'active',
    notes: 'Consulting firm specialist',
    createdAt: '2024-10-01T09:00:00Z',
    updatedAt: '2024-12-22T10:00:00Z',
  },
];

// Helper function to get reviewer subtype label
export function getReviewerSubtypeLabel(
  type: ReviewerType,
  subtype: ReviewerSubtypeIndividual | ReviewerSubtypeOrganization,
  language: 'en' | 'ar'
): string {
  if (type === 'individual') {
    const labels: Record<ReviewerSubtypeIndividual, { en: string; ar: string }> = {
      occupational_physician: { en: 'Occupational Physician', ar: 'طبيب مهني' },
      occupational_nurse: { en: 'Occupational Nurse', ar: 'ممرض مهني' },
      osh_expert: { en: 'OSH Expert', ar: 'خبير السلامة والصحة المهنية' },
      osh_consultant: { en: 'OSH Consultant', ar: 'مستشار السلامة والصحة المهنية' },
      osh_advisor: { en: 'OSH Advisor', ar: 'مستشار السلامة والصحة المهنية' },
      osh_engineer: { en: 'OSH Engineer', ar: 'مهندس السلامة والصحة المهنية' },
      osh_supervisor: { en: 'OSH Supervisor', ar: 'مشرف السلامة والصحة المهنية' },
      osh_ms_auditor: { en: 'OSH MS Auditor', ar: 'مدقق نظام إدارة السلامة والصحة المهنية' },
      osh_inspector: { en: 'OSH Inspector', ar: 'مفتش السلامة والصحة المهنية' },
      osh_trainer: { en: 'OSH Trainer', ar: 'مدرب السلامة والصحة المهنية' },
      ergonomic_specialist: { en: 'Ergonomic Specialist', ar: 'أخصائي بيئة العمل' },
      loss_evaluator: { en: 'Loss Evaluator', ar: 'مقيم الخسائر' },
      actuarial_analyst: { en: 'Actuarial Analyst', ar: 'محلل اكتواري' },
      incidents_lead_investigator: { en: 'Incidents Lead Investigator', ar: 'محقق رئيسي للحوادث' },
      incidents_investigator: { en: 'Incidents Investigator', ar: 'محقق الحوادث' },
      osh_technician: { en: 'OSH Technician', ar: 'فني السلامة والصحة المهنية' },
      high_risk_professions_license: { en: 'High-Risk Professions License', ar: 'ترخيص المهن عالية الخطورة' },
    };
    return labels[subtype as ReviewerSubtypeIndividual]?.[language] || subtype;
  } else {
    const labels: Record<ReviewerSubtypeOrganization, { en: string; ar: string }> = {
      healthcare_facility: { en: 'Healthcare Facility', ar: 'منشأة صحية' },
      consulting_firm: { en: 'Consulting Firm', ar: 'شركة استشارية' },
      training_institution: { en: 'Training Institution', ar: 'مؤسسة تدريبية' },
      elearning_provider: { en: 'E-Learning Provider', ar: 'مزود التعلم الإلكتروني' },
    };
    return labels[subtype as ReviewerSubtypeOrganization]?.[language] || subtype;
  }
}

// Reviewer Assignment
export interface ReviewerAssignment {
  reviewerId: string;
  reviewerName: string;
  reviewerNameAr: string;
  assignedBy: string;
  assignedByAr: string;
  assignedAt: string;
  expectedCompletionDate?: string;
  adminNote?: string;
  progress: number;
}

export interface Application {
  id: string;
  applicant: Applicant;
  status: ApplicationStatus;
  submittedAt: string;
  lastUpdated: string;
  documents: Document[];
  timeline: TimelineEvent[];
  conditions: Condition[];
  assignedApprover?: string;
  assignedReviewer?: string;
  reviewerAssignment?: ReviewerAssignment;
  notes?: string;
}

// Mock Users
export const mockUsers: MockUser[] = [
  { 
    id: 'admin-1', 
    email: 'admin@ncosh.gov.sa', 
    name: 'Ahmed Al-Rashid', 
    nameAr: 'أحمد الراشد', 
    role: 'admin', 
    password: 'demo123' 
  },
  { 
    id: 'admin-2', 
    email: 'sara.admin@ncosh.gov.sa', 
    name: 'Sara Al-Otaibi', 
    nameAr: 'سارة العتيبي', 
    role: 'admin', 
    password: 'demo123' 
  },
  { 
    id: 'authorized-1', 
    email: 'authorized@ncosh.gov.sa', 
    name: 'Fahad Al-Harbi', 
    nameAr: 'فهد الحربي', 
    role: 'authorized_person', 
    password: 'demo123' 
  },
  { 
    id: 'authorized-2', 
    email: 'sara.authorized@ncosh.gov.sa', 
    name: 'Sara Al-Malki', 
    nameAr: 'سارة المالكي', 
    role: 'authorized_person', 
    password: 'demo123' 
  },
  { 
    id: 'authorized-3', 
    email: 'khalid.authorized@ncosh.gov.sa', 
    name: 'Khalid Al-Dosari', 
    nameAr: 'خالد الدوسري', 
    role: 'authorized_person', 
    password: 'demo123' 
  },
  { 
    id: 'authorized-4', 
    email: 'nora.authorized@ncosh.gov.sa', 
    name: 'Nora Al-Qahtani', 
    nameAr: 'نورة القحطاني', 
    role: 'authorized_person', 
    password: 'demo123' 
  },
];

// Note categories for admin notes
export const noteCategories = [
  { id: 'missing_info', en: 'Missing Information', ar: 'معلومات ناقصة' },
  { id: 'invalid_document', en: 'Invalid Document', ar: 'مستند غير صالح' },
  { id: 'expired_certification', en: 'Expired Certification', ar: 'شهادة منتهية الصلاحية' },
  { id: 'incomplete_form', en: 'Incomplete Form', ar: 'نموذج غير مكتمل' },
  { id: 'qualification_mismatch', en: 'Qualification Mismatch', ar: 'عدم تطابق المؤهلات' },
  { id: 'duplicate_application', en: 'Duplicate Application', ar: 'طلب مكرر' },
  { id: 'verification_required', en: 'Verification Required', ar: 'التحقق مطلوب' },
  { id: 'other', en: 'Other', ar: 'أخرى' }
];

// Sample document types
export const documentTypes = {
  investigator: [
    { id: 'id_copy', en: 'National ID Copy', ar: 'صورة الهوية الوطنية' },
    { id: 'cv', en: 'Curriculum Vitae', ar: 'السيرة الذاتية' },
    { id: 'certificates', en: 'Educational Certificates', ar: 'الشهادات التعليمية' },
    { id: 'experience', en: 'Experience Letters', ar: 'خطابات الخبرة' },
    { id: 'training', en: 'Training Certificates', ar: 'شهادات التدريب' },
  ],
  cadre: [
    { id: 'id_copy', en: 'National ID Copy', ar: 'صورة الهوية الوطنية' },
    { id: 'cv', en: 'Curriculum Vitae', ar: 'السيرة الذاتية' },
    { id: 'medical_cert', en: 'Medical Certificate', ar: 'الشهادة الطبية' },
    { id: 'clearance', en: 'Security Clearance', ar: 'التصريح الأمني' },
  ],
  instructor: [
    { id: 'id_copy', en: 'National ID Copy', ar: 'صورة الهوية الوطنية' },
    { id: 'cv', en: 'Curriculum Vitae', ar: 'السيرة الذاتية' },
    { id: 'teaching_cert', en: 'Teaching Certification', ar: 'شهادة التدريس' },
    { id: 'specialization', en: 'Specialization Documents', ar: 'وثائق التخصص' },
  ],
};

// Generate mock applications
export const mockApplications: Application[] = [
  // Pending Applications
  {
    id: 'APP-2024-001',
    applicant: {
      id: 'applicant-1',
      name: 'Mohammed Al-Harbi',
      nameAr: 'محمد الحربي',
      email: 'mohammed.h@example.com',
      phone: '+966 50 123 4567',
      nationalId: '1098765432',
      entityType: 'organization',
      organizationType: 'consulting_firm',
      role: 'investigator',
      type: 'investigator',
      organization: 'Saudi Aramco',
      organizationAr: 'أرامكو السعودية',
      roleData: {
        researchExperience: 8,
        publications: ['Safety Management Systems in Oil & Gas', 'Industrial Hazard Assessment'],
        fieldOfExpertise: 'Industrial Safety',
        currentProjects: 3,
      } as InvestigatorData,
    },
    status: 'pending',
    submittedAt: '2024-12-15T10:30:00Z',
    lastUpdated: '2024-12-15T10:30:00Z',
    documents: [
      { id: 'doc-1', name: 'National ID Copy', nameAr: 'صورة الهوية', type: 'id_copy', category: 'identification', uploadedAt: '2024-12-15T10:30:00Z', status: 'pending', fileSize: 524288, fileType: 'pdf', version: 1 },
      { id: 'doc-2', name: 'Curriculum Vitae', nameAr: 'السيرة الذاتية', type: 'cv', category: 'qualification', uploadedAt: '2024-12-15T10:31:00Z', status: 'pending', fileSize: 1048576, fileType: 'pdf', version: 1 },
      { id: 'doc-3', name: 'PhD Certificate', nameAr: 'شهادة الدكتوراه', type: 'certificates', category: 'qualification', uploadedAt: '2024-12-15T10:32:00Z', status: 'pending', fileSize: 2097152, fileType: 'pdf', version: 1 },
      { id: 'doc-4', name: 'Aramco Employment Letter', nameAr: 'خطاب التوظيف من أرامكو', type: 'experience', category: 'experience', uploadedAt: '2024-12-15T10:33:00Z', status: 'pending', fileSize: 307200, fileType: 'pdf', version: 1 },
      { id: 'doc-5', name: 'Passport Photo', nameAr: 'صورة جواز السفر', type: 'passport', category: 'identification', uploadedAt: '2024-12-15T10:34:00Z', status: 'pending', fileSize: 153600, fileType: 'jpg', version: 1 },
    ],
    timeline: [
      { id: 'ev-1', date: '2024-12-15T10:30:00Z', action: 'Application submitted', actionAr: 'تم تقديم الطلب', actor: 'Mohammed Al-Harbi', actorRole: 'applicant' },
    ],
    conditions: [],
    reviewerAssignment: {
      reviewerId: 'reviewer-2',
      reviewerName: 'Sara Al-Malki',
      reviewerNameAr: 'سارة المالكي',
      assignedBy: 'Ahmed Al-Rashid',
      assignedByAr: 'أحمد الراشد',
      assignedAt: '2024-12-17T10:00:00Z',
      expectedCompletionDate: '2025-01-10T10:00:00Z',
      adminNote: 'Priority review - cadre application',
      progress: 0,
    },
  },
  {
    id: 'APP-2024-002',
    applicant: {
      id: 'applicant-2',
      name: 'Fatima Al-Zahrani',
      nameAr: 'فاطمة الزهراني',
      email: 'fatima.z@example.com',
      phone: '+966 55 234 5678',
      nationalId: '1087654321',
      entityType: 'individual',
      role: 'cadre',
      type: 'cadre',
      roleData: {
        yearsOfExperience: 5,
        currentPosition: 'Safety Officer',
        department: 'Industrial Safety',
      } as CadreData,
    },
    status: 'pending',
    submittedAt: '2024-12-16T09:00:00Z',
    lastUpdated: '2024-12-16T09:00:00Z',
    documents: [
      { id: 'doc-6', name: 'National ID Copy', nameAr: 'صورة الهوية', type: 'id_copy', category: 'identification', uploadedAt: '2024-12-16T09:00:00Z', status: 'pending', fileSize: 460800, fileType: 'pdf', version: 1 },
      { id: 'doc-7', name: 'Medical Certificate', nameAr: 'الشهادة الطبية', type: 'medical_cert', category: 'certification', uploadedAt: '2024-12-16T09:01:00Z', status: 'pending', fileSize: 819200, fileType: 'pdf', version: 1 },
      { id: 'doc-8', name: 'Security Clearance', nameAr: 'التصريح الأمني', type: 'clearance', category: 'certification', uploadedAt: '2024-12-16T09:02:00Z', status: 'pending', fileSize: 614400, fileType: 'pdf', version: 1 },
    ],
    timeline: [
      { id: 'ev-2', date: '2024-12-16T09:00:00Z', action: 'Application submitted', actionAr: 'تم تقديم الطلب', actor: 'Fatima Al-Zahrani', actorRole: 'applicant' },
    ],
    conditions: [],
  },
  // In Review Applications
  {
    id: 'APP-2024-003',
    applicant: {
      id: 'applicant-3',
      name: 'Omar Saeed',
      nameAr: 'عمر سعيد',
      email: 'omar.s@example.com',
      phone: '+966 54 345 6789',
      nationalId: '1076543210',
      entityType: 'organization',
      organizationType: 'training_institution',
      role: 'instructor',
      type: 'instructor',
      organization: 'King Saud University',
      organizationAr: 'جامعة الملك سعود',
      roleData: {
        teachingExperience: 12,
        specializations: ['Chemical Safety', 'Industrial Hygiene', 'Risk Assessment'],
        certifications: ['NEBOSH International General Certificate', 'OSHA 30-Hour Construction', 'Certified Safety Professional (CSP)'],
        currentInstitution: 'King Saud University',
      } as InstructorData,
    },
    status: 'in_review',
    submittedAt: '2024-12-10T14:00:00Z',
    lastUpdated: '2024-12-18T11:00:00Z',
    documents: [
      { id: 'doc-9', name: 'National ID Copy', nameAr: 'صورة الهوية', type: 'id_copy', category: 'identification', uploadedAt: '2024-12-10T14:00:00Z', status: 'approved', reviewedBy: 'Khalid Al-Dosari', reviewedAt: '2024-12-18T10:00:00Z', fileSize: 512000, fileType: 'pdf', version: 1 },
      { id: 'doc-10', name: 'Curriculum Vitae', nameAr: 'السيرة الذاتية', type: 'cv', category: 'qualification', uploadedAt: '2024-12-10T14:01:00Z', status: 'approved', reviewedBy: 'Khalid Al-Dosari', reviewedAt: '2024-12-18T10:05:00Z', fileSize: 1536000, fileType: 'pdf', version: 2 },
      { id: 'doc-11', name: 'Teaching Certification', nameAr: 'شهادة التدريس', type: 'teaching_cert', category: 'certification', uploadedAt: '2024-12-10T14:02:00Z', status: 'pending', fileSize: 2048000, fileType: 'pdf', version: 1 },
      { id: 'doc-12', name: 'NEBOSH Certificate', nameAr: 'شهادة نيبوش', type: 'training', category: 'certification', uploadedAt: '2024-12-10T14:03:00Z', status: 'approved', reviewedBy: 'Khalid Al-Dosari', reviewedAt: '2024-12-18T10:10:00Z', fileSize: 1024000, fileType: 'pdf', version: 1 },
      { id: 'doc-13', name: 'OSHA Certificate', nameAr: 'شهادة أوشا', type: 'training', category: 'certification', uploadedAt: '2024-12-10T14:04:00Z', status: 'requires_revision', reviewNotes: 'Certificate appears to be expired. Please provide a current certification.', reviewedBy: 'Khalid Al-Dosari', reviewedAt: '2024-12-18T10:15:00Z', fileSize: 921600, fileType: 'pdf', version: 1 },
      { id: 'doc-14', name: 'Professional Photo', nameAr: 'صورة شخصية', type: 'photo', category: 'identification', uploadedAt: '2024-12-10T14:05:00Z', status: 'approved', fileSize: 204800, fileType: 'jpg', version: 1 },
    ],
    timeline: [
      { id: 'ev-3', date: '2024-12-10T14:00:00Z', action: 'Application submitted', actionAr: 'تم تقديم الطلب', actor: 'Omar Saeed', actorRole: 'applicant' },
      { id: 'ev-4', date: '2024-12-12T09:00:00Z', action: 'Assigned to reviewer', actionAr: 'تم التعيين للمراجع', actor: 'System', actorRole: 'system' },
      { id: 'ev-5', date: '2024-12-18T11:00:00Z', action: 'Documents review started', actionAr: 'بدأت مراجعة المستندات', actor: 'Khalid Al-Dosari', actorRole: 'authorized_person' },
    ],
    conditions: [],
    assignedApprover: 'approver-1',
    reviewerAssignment: {
      reviewerId: 'reviewer-3',
      reviewerName: 'Mohammed Al-Qahtani',
      reviewerNameAr: 'محمد القحطاني',
      assignedBy: 'Ahmed Al-Rashid',
      assignedByAr: 'أحمد الراشد',
      assignedAt: '2024-12-12T09:00:00Z',
      expectedCompletionDate: '2024-12-25T10:00:00Z',
      adminNote: 'Instructor review - check OSHA certificate validity',
      progress: 67,
    },
  },
  {
    id: 'APP-2024-004',
    applicant: {
      id: 'applicant-4',
      name: 'Aisha Al-Mutairi',
      nameAr: 'عائشة المطيري',
      email: 'aisha.m@example.com',
      phone: '+966 56 456 7890',
      nationalId: '1065432109',
      entityType: 'organization',
      organizationType: 'consulting_firm',
      role: 'investigator',
      type: 'investigator',
      organization: 'SABIC',
      organizationAr: 'سابك',
      roleData: {
        researchExperience: 6,
        publications: ['Petrochemical Safety Standards', 'Environmental Hazard Analysis'],
        fieldOfExpertise: 'Chemical Engineering Safety',
        currentProjects: 2,
      } as InvestigatorData,
    },
    status: 'in_review',
    submittedAt: '2024-12-08T11:30:00Z',
    lastUpdated: '2024-12-17T15:00:00Z',
    documents: [
      { id: 'doc-15', name: 'National ID Copy', nameAr: 'صورة الهوية', type: 'id_copy', category: 'identification', uploadedAt: '2024-12-08T11:30:00Z', status: 'approved', fileSize: 486400, fileType: 'pdf', version: 1 },
      { id: 'doc-16', name: 'Curriculum Vitae', nameAr: 'السيرة الذاتية', type: 'cv', category: 'qualification', uploadedAt: '2024-12-08T11:31:00Z', status: 'pending', fileSize: 1433600, fileType: 'docx', version: 1 },
      { id: 'doc-17', name: 'Masters Degree Certificate', nameAr: 'شهادة الماجستير', type: 'certificates', category: 'qualification', uploadedAt: '2024-12-08T11:32:00Z', status: 'approved', fileSize: 1843200, fileType: 'pdf', version: 1 },
      { id: 'doc-18', name: 'SABIC Experience Letter', nameAr: 'خطاب خبرة سابك', type: 'experience', category: 'experience', uploadedAt: '2024-12-08T11:33:00Z', status: 'pending', fileSize: 358400, fileType: 'pdf', version: 1 },
      { id: 'doc-19', name: 'Research Publications', nameAr: 'البحوث المنشورة', type: 'publications', category: 'qualification', uploadedAt: '2024-12-08T11:34:00Z', status: 'requires_revision', reviewNotes: 'Please provide DOI links or journal references for verification.', fileSize: 5242880, fileType: 'pdf', version: 1 },
    ],
    timeline: [
      { id: 'ev-6', date: '2024-12-08T11:30:00Z', action: 'Application submitted', actionAr: 'تم تقديم الطلب', actor: 'Aisha Al-Mutairi', actorRole: 'applicant' },
      { id: 'ev-7', date: '2024-12-17T15:00:00Z', action: 'Review in progress', actionAr: 'المراجعة قيد التنفيذ', actor: 'Nora Al-Qahtani', actorRole: 'authorized_person' },
    ],
    conditions: [],
    assignedApprover: 'approver-2',
    reviewerAssignment: {
      reviewerId: 'reviewer-1',
      reviewerName: 'Fahad Al-Harbi',
      reviewerNameAr: 'فهد الحربي',
      assignedBy: 'Ahmed Al-Rashid',
      assignedByAr: 'أحمد الراشد',
      assignedAt: '2024-12-10T11:00:00Z',
      expectedCompletionDate: '2024-12-20T10:00:00Z',
      adminNote: 'Verify publications with DOI links',
      progress: 40,
    },
  },
  // Awaiting Applicant Action
  {
    id: 'APP-2024-005',
    applicant: {
      id: 'applicant-5',
      name: 'Yousef Al-Ghamdi',
      nameAr: 'يوسف الغامدي',
      email: 'yousef.g@example.com',
      phone: '+966 57 567 8901',
      nationalId: '1054321098',
      entityType: 'individual',
      role: 'cadre',
      type: 'cadre',
      roleData: {
        yearsOfExperience: 3,
        currentPosition: 'Junior Safety Officer',
        department: 'Workplace Safety',
      } as CadreData,
    },
    status: 'awaiting_applicant_action',
    submittedAt: '2024-12-05T08:00:00Z',
    lastUpdated: '2024-12-19T10:00:00Z',
    documents: [
      { id: 'doc-20', name: 'National ID Copy', nameAr: 'صورة الهوية', type: 'id_copy', category: 'identification', uploadedAt: '2024-12-05T08:00:00Z', status: 'approved', reviewedBy: 'Khalid Al-Dosari', reviewedAt: '2024-12-06T09:00:00Z', fileSize: 471040, fileType: 'pdf', version: 1 },
      { id: 'doc-21', name: 'Curriculum Vitae', nameAr: 'السيرة الذاتية', type: 'cv', category: 'qualification', uploadedAt: '2024-12-05T08:01:00Z', status: 'requires_revision', reviewNotes: 'Missing work experience details for the last 3 years. Please update and resubmit.', reviewedBy: 'Khalid Al-Dosari', reviewedAt: '2024-12-06T09:15:00Z', fileSize: 1126400, fileType: 'pdf', version: 1 },
      { id: 'doc-22', name: 'Medical Fitness Certificate', nameAr: 'شهادة اللياقة الطبية', type: 'medical_cert', category: 'certification', uploadedAt: '2024-12-05T08:02:00Z', status: 'rejected', reviewNotes: 'Certificate is from an unauthorized medical facility. Please obtain from an approved hospital.', reviewedBy: 'Khalid Al-Dosari', reviewedAt: '2024-12-06T09:20:00Z', fileSize: 768000, fileType: 'pdf', version: 1 },
      { id: 'doc-23', name: 'Safety Training Certificate', nameAr: 'شهادة تدريب السلامة', type: 'training', category: 'certification', uploadedAt: '2024-12-05T08:03:00Z', status: 'approved', fileSize: 614400, fileType: 'pdf', version: 1 },
    ],
    timeline: [
      { id: 'ev-8', date: '2024-12-05T08:00:00Z', action: 'Application submitted', actionAr: 'تم تقديم الطلب', actor: 'Yousef Al-Ghamdi', actorRole: 'applicant' },
      { id: 'ev-9', date: '2024-12-19T10:00:00Z', action: 'Document revision requested', actionAr: 'طلب تعديل المستند', actor: 'Khalid Al-Dosari', actorRole: 'authorized_person', notes: 'CV needs work experience details' },
    ],
    conditions: [],
    assignedApprover: 'approver-1',
    reviewerAssignment: {
      reviewerId: 'reviewer-8',
      reviewerName: 'Ahmed Al-Salem',
      reviewerNameAr: 'أحمد السالم',
      assignedBy: 'Ahmed Al-Rashid',
      assignedByAr: 'أحمد الراشد',
      assignedAt: '2024-12-06T09:00:00Z',
      expectedCompletionDate: '2024-12-15T10:00:00Z',
      adminNote: 'CV revision requested - follow up',
      progress: 75,
    },
  },
  // Training Required
  {
    id: 'APP-2024-006',
    applicant: {
      id: 'applicant-6',
      name: 'Noura Al-Otaibi',
      nameAr: 'نورة العتيبي',
      email: 'noura.o@example.com',
      phone: '+966 58 678 9012',
      nationalId: '1043210987',
      entityType: 'individual',
      role: 'instructor',
      type: 'instructor',
      roleData: {
        teachingExperience: 4,
        specializations: ['Fire Safety', 'Emergency Response'],
        certifications: ['First Aid Instructor'],
        currentInstitution: 'Private Training Center',
      } as InstructorData,
    },
    status: 'training_required',
    submittedAt: '2024-11-28T13:00:00Z',
    lastUpdated: '2024-12-20T09:00:00Z',
    documents: [
      { id: 'doc-24', name: 'National ID Copy', nameAr: 'صورة الهوية', type: 'id_copy', category: 'identification', uploadedAt: '2024-11-28T13:00:00Z', status: 'approved', fileSize: 512000, fileType: 'pdf', version: 1 },
      { id: 'doc-25', name: 'CV', nameAr: 'السيرة الذاتية', type: 'cv', category: 'qualification', uploadedAt: '2024-11-28T13:01:00Z', status: 'approved', fileSize: 1228800, fileType: 'pdf', version: 2 },
      { id: 'doc-26', name: 'First Aid Instructor Certificate', nameAr: 'شهادة مدرب الإسعافات الأولية', type: 'teaching_cert', category: 'certification', uploadedAt: '2024-11-28T13:02:00Z', status: 'approved', fileSize: 870400, fileType: 'pdf', version: 1 },
      { id: 'doc-27', name: 'Fire Safety Certificate', nameAr: 'شهادة السلامة من الحريق', type: 'training', category: 'certification', uploadedAt: '2024-11-28T13:03:00Z', status: 'approved', fileSize: 716800, fileType: 'pdf', version: 1 },
      { id: 'doc-28', name: 'Bachelor Degree', nameAr: 'شهادة البكالوريوس', type: 'certificates', category: 'qualification', uploadedAt: '2024-11-28T13:04:00Z', status: 'approved', fileSize: 1638400, fileType: 'pdf', version: 1 },
    ],
    timeline: [
      { id: 'ev-10', date: '2024-11-28T13:00:00Z', action: 'Application submitted', actionAr: 'تم تقديم الطلب', actor: 'Noura Al-Otaibi', actorRole: 'applicant' },
      { id: 'ev-11', date: '2024-12-20T09:00:00Z', action: 'Training assigned', actionAr: 'تم تعيين التدريب', actor: 'Admin', actorRole: 'admin', notes: 'Safety training required' },
    ],
    conditions: [
      { id: 'cond-1', description: 'Complete safety training course', descriptionAr: 'إكمال دورة التدريب على السلامة', dueDate: '2025-01-15', completed: false },
    ],
  },
  // Payment Pending
  {
    id: 'APP-2024-007',
    applicant: {
      id: 'applicant-7',
      name: 'Saleh Al-Shammari',
      nameAr: 'صالح الشمري',
      email: 'saleh.sh@example.com',
      phone: '+966 59 789 0123',
      nationalId: '1032109876',
      entityType: 'organization',
      organizationType: 'healthcare_facility',
      role: 'investigator',
      type: 'investigator',
      organization: 'National Water Company',
      organizationAr: 'شركة المياه الوطنية',
      roleData: {
        researchExperience: 10,
        publications: ['Water Safety Standards', 'Utility Infrastructure Safety'],
        fieldOfExpertise: 'Water Treatment Safety',
        currentProjects: 4,
      } as InvestigatorData,
    },
    status: 'payment_pending',
    submittedAt: '2024-11-20T10:00:00Z',
    lastUpdated: '2024-12-21T14:00:00Z',
    documents: [
      { id: 'doc-29', name: 'National ID Copy', nameAr: 'صورة الهوية', type: 'id_copy', category: 'identification', uploadedAt: '2024-11-20T10:00:00Z', status: 'approved', fileSize: 491520, fileType: 'pdf', version: 1 },
      { id: 'doc-30', name: 'Curriculum Vitae', nameAr: 'السيرة الذاتية', type: 'cv', category: 'qualification', uploadedAt: '2024-11-20T10:01:00Z', status: 'approved', fileSize: 1331200, fileType: 'pdf', version: 1 },
      { id: 'doc-31', name: 'PhD Certificate', nameAr: 'شهادة الدكتوراه', type: 'certificates', category: 'qualification', uploadedAt: '2024-11-20T10:02:00Z', status: 'approved', fileSize: 2150400, fileType: 'pdf', version: 1 },
      { id: 'doc-32', name: 'Water Safety Research Paper', nameAr: 'بحث سلامة المياه', type: 'publications', category: 'qualification', uploadedAt: '2024-11-20T10:03:00Z', status: 'approved', fileSize: 3145728, fileType: 'pdf', version: 1 },
      { id: 'doc-33', name: 'NWC Experience Letter', nameAr: 'خطاب خبرة المياه الوطنية', type: 'experience', category: 'experience', uploadedAt: '2024-11-20T10:04:00Z', status: 'approved', fileSize: 409600, fileType: 'pdf', version: 1 },
      { id: 'doc-34', name: 'Professional Photo', nameAr: 'صورة شخصية', type: 'photo', category: 'identification', uploadedAt: '2024-11-20T10:05:00Z', status: 'approved', fileSize: 256000, fileType: 'png', version: 1 },
    ],
    timeline: [
      { id: 'ev-12', date: '2024-11-20T10:00:00Z', action: 'Application submitted', actionAr: 'تم تقديم الطلب', actor: 'Saleh Al-Shammari', actorRole: 'applicant' },
      { id: 'ev-13', date: '2024-12-21T14:00:00Z', action: 'Payment invoice generated', actionAr: 'تم إنشاء فاتورة الدفع', actor: 'System', actorRole: 'system' },
    ],
    conditions: [],
    reviewerAssignment: {
      reviewerId: 'reviewer-4',
      reviewerName: 'Noura Al-Dosari',
      reviewerNameAr: 'نورة الدوسري',
      assignedBy: 'Ahmed Al-Rashid',
      assignedByAr: 'أحمد الراشد',
      assignedAt: '2024-11-25T10:00:00Z',
      expectedCompletionDate: '2024-12-15T10:00:00Z',
      adminNote: 'Healthcare facility investigator - complete review',
      progress: 100,
    },
  },
  {
    id: 'APP-2024-008',
    applicant: {
      id: 'applicant-8',
      name: 'Layla Al-Ahmadi',
      nameAr: 'ليلى الأحمدي',
      email: 'layla.a@example.com',
      phone: '+966 50 890 1234',
      nationalId: '1021098765',
      entityType: 'individual',
      role: 'cadre',
      type: 'cadre',
      roleData: {
        yearsOfExperience: 7,
        currentPosition: 'Senior Safety Coordinator',
        department: 'Environmental Health & Safety',
      } as CadreData,
    },
    status: 'conditions_pending',
    submittedAt: '2024-11-15T16:00:00Z',
    lastUpdated: '2024-12-22T11:00:00Z',
    documents: [
      { id: 'doc-35', name: 'National ID Copy', nameAr: 'صورة الهوية', type: 'id_copy', category: 'identification', uploadedAt: '2024-11-15T16:00:00Z', status: 'approved', fileSize: 524288, fileType: 'pdf', version: 1 },
      { id: 'doc-36', name: 'Curriculum Vitae', nameAr: 'السيرة الذاتية', type: 'cv', category: 'qualification', uploadedAt: '2024-11-15T16:01:00Z', status: 'approved', fileSize: 1433600, fileType: 'docx', version: 3 },
      { id: 'doc-37', name: 'EHS Coordinator Certificate', nameAr: 'شهادة منسق الصحة والسلامة', type: 'training', category: 'certification', uploadedAt: '2024-11-15T16:02:00Z', status: 'approved', fileSize: 819200, fileType: 'pdf', version: 1 },
      { id: 'doc-38', name: 'Employment Contract', nameAr: 'عقد العمل', type: 'experience', category: 'experience', uploadedAt: '2024-11-15T16:03:00Z', status: 'approved', fileSize: 665600, fileType: 'pdf', version: 1 },
    ],
    timeline: [
      { id: 'ev-14', date: '2024-11-15T16:00:00Z', action: 'Application submitted', actionAr: 'تم تقديم الطلب', actor: 'Layla Al-Ahmadi', actorRole: 'applicant' },
      { id: 'ev-15', date: '2024-12-22T11:00:00Z', action: 'Conditional approval granted', actionAr: 'تمت الموافقة المشروطة', actor: 'Admin', actorRole: 'admin' },
    ],
    conditions: [
      { id: 'cond-2', description: 'Submit medical fitness certificate', descriptionAr: 'تقديم شهادة اللياقة الطبية', dueDate: '2025-01-10', completed: false },
      { id: 'cond-3', description: 'Complete background check', descriptionAr: 'إكمال التحقق من الخلفية', dueDate: '2025-01-20', completed: true, completedAt: '2024-12-25T10:00:00Z' },
    ],
  },
  // Granted
  {
    id: 'APP-2024-009',
    applicant: {
      id: 'applicant-9',
      name: 'Abdullah Al-Rashid',
      nameAr: 'عبدالله الراشد',
      email: 'abdullah.r@example.com',
      phone: '+966 55 901 2345',
      nationalId: '1010987654',
      entityType: 'organization',
      organizationType: 'healthcare_facility',
      role: 'investigator',
      type: 'investigator',
      organization: 'Ministry of Health',
      organizationAr: 'وزارة الصحة',
      roleData: {
        researchExperience: 15,
        publications: ['Healthcare Safety Protocols', 'Hospital Hazard Management', 'Infection Control Standards'],
        fieldOfExpertise: 'Healthcare Safety',
        currentProjects: 5,
      } as InvestigatorData,
    },
    status: 'granted',
    submittedAt: '2024-10-01T09:00:00Z',
    lastUpdated: '2024-11-30T10:00:00Z',
    documents: [
      { id: 'doc-39', name: 'National ID Copy', nameAr: 'صورة الهوية', type: 'id_copy', category: 'identification', uploadedAt: '2024-10-01T09:00:00Z', status: 'approved', fileSize: 512000, fileType: 'pdf', version: 1 },
      { id: 'doc-40', name: 'Curriculum Vitae', nameAr: 'السيرة الذاتية', type: 'cv', category: 'qualification', uploadedAt: '2024-10-01T09:01:00Z', status: 'approved', fileSize: 1740800, fileType: 'pdf', version: 2 },
      { id: 'doc-41', name: 'Healthcare Safety Protocols Paper', nameAr: 'بحث بروتوكولات سلامة الرعاية الصحية', type: 'publications', category: 'qualification', uploadedAt: '2024-10-01T09:02:00Z', status: 'approved', fileSize: 4194304, fileType: 'pdf', version: 1 },
      { id: 'doc-42', name: 'MOH Experience Letter', nameAr: 'خطاب خبرة وزارة الصحة', type: 'experience', category: 'experience', uploadedAt: '2024-10-01T09:03:00Z', status: 'approved', fileSize: 389120, fileType: 'pdf', version: 1 },
      { id: 'doc-43', name: 'Professional Photo', nameAr: 'صورة شخصية', type: 'photo', category: 'identification', uploadedAt: '2024-10-01T09:04:00Z', status: 'approved', fileSize: 184320, fileType: 'jpg', version: 1 },
    ],
    timeline: [
      { id: 'ev-16', date: '2024-10-01T09:00:00Z', action: 'Application submitted', actionAr: 'تم تقديم الطلب', actor: 'Abdullah Al-Rashid', actorRole: 'applicant' },
      { id: 'ev-17', date: '2024-11-30T10:00:00Z', action: 'Accreditation granted', actionAr: 'تم منح الاعتماد', actor: 'Admin', actorRole: 'admin' },
    ],
    conditions: [],
    reviewerAssignment: {
      reviewerId: 'reviewer-4',
      reviewerName: 'Noura Al-Dosari',
      reviewerNameAr: 'نورة الدوسري',
      assignedBy: 'Ahmed Al-Rashid',
      assignedByAr: 'أحمد الراشد',
      assignedAt: '2024-10-15T10:00:00Z',
      expectedCompletionDate: '2024-11-15T10:00:00Z',
      progress: 100,
    },
  },
  {
    id: 'APP-2024-010',
    applicant: {
      id: 'applicant-10',
      name: 'Maha Al-Fahad',
      nameAr: 'مها الفهد',
      email: 'maha.f@example.com',
      phone: '+966 54 012 3456',
      nationalId: '1009876543',
      entityType: 'organization',
      organizationType: 'training_institution',
      role: 'instructor',
      type: 'instructor',
      organization: 'Princess Nourah University',
      organizationAr: 'جامعة الأميرة نورة',
      roleData: {
        teachingExperience: 10,
        specializations: ['Workplace Ergonomics', 'Occupational Health'],
        certifications: ['Certified Ergonomics Associate', 'OSHA Safety Trainer'],
        currentInstitution: 'Princess Nourah University',
      } as InstructorData,
    },
    status: 'granted',
    submittedAt: '2024-09-15T11:00:00Z',
    lastUpdated: '2024-11-15T14:00:00Z',
    documents: [
      { id: 'doc-44', name: 'National ID Copy', nameAr: 'صورة الهوية', type: 'id_copy', category: 'identification', uploadedAt: '2024-09-15T11:00:00Z', status: 'approved', fileSize: 471040, fileType: 'pdf', version: 1 },
      { id: 'doc-45', name: 'Curriculum Vitae', nameAr: 'السيرة الذاتية', type: 'cv', category: 'qualification', uploadedAt: '2024-09-15T11:01:00Z', status: 'approved', fileSize: 1587200, fileType: 'pdf', version: 1 },
      { id: 'doc-46', name: 'Ergonomics Associate Certificate', nameAr: 'شهادة اخصائي بيئة العمل', type: 'teaching_cert', category: 'certification', uploadedAt: '2024-09-15T11:02:00Z', status: 'approved', fileSize: 921600, fileType: 'pdf', version: 1 },
      { id: 'doc-47', name: 'OSHA Trainer Certificate', nameAr: 'شهادة مدرب أوشا', type: 'training', category: 'certification', uploadedAt: '2024-09-15T11:03:00Z', status: 'approved', fileSize: 1024000, fileType: 'pdf', version: 1 },
      { id: 'doc-48', name: 'University Employment Letter', nameAr: 'خطاب توظيف الجامعة', type: 'experience', category: 'experience', uploadedAt: '2024-09-15T11:04:00Z', status: 'approved', fileSize: 358400, fileType: 'pdf', version: 1 },
    ],
    timeline: [
      { id: 'ev-18', date: '2024-09-15T11:00:00Z', action: 'Application submitted', actionAr: 'تم تقديم الطلب', actor: 'Maha Al-Fahad', actorRole: 'applicant' },
      { id: 'ev-19', date: '2024-11-15T14:00:00Z', action: 'Accreditation granted', actionAr: 'تم منح الاعتماد', actor: 'Admin', actorRole: 'admin' },
    ],
    conditions: [],
    reviewerAssignment: {
      reviewerId: 'reviewer-3',
      reviewerName: 'Mohammed Al-Qahtani',
      reviewerNameAr: 'محمد القحطاني',
      assignedBy: 'Ahmed Al-Rashid',
      assignedByAr: 'أحمد الراشد',
      assignedAt: '2024-09-20T10:00:00Z',
      expectedCompletionDate: '2024-10-20T10:00:00Z',
      progress: 100,
    },
  },
  {
    id: 'APP-2024-011',
    applicant: {
      id: 'applicant-11',
      name: 'Hassan Al-Jaber',
      nameAr: 'حسن الجابر',
      email: 'hassan.j@example.com',
      phone: '+966 56 123 4567',
      nationalId: '1098765430',
      entityType: 'individual',
      role: 'cadre',
      type: 'cadre',
      roleData: {
        yearsOfExperience: 2,
        currentPosition: 'Safety Trainee',
        department: 'Operations',
      } as CadreData,
    },
    status: 'rejected',
    submittedAt: '2024-11-01T10:00:00Z',
    lastUpdated: '2024-12-01T16:00:00Z',
    documents: [
      { id: 'doc-49', name: 'National ID Copy', nameAr: 'صورة الهوية', type: 'id_copy', category: 'identification', uploadedAt: '2024-11-01T10:00:00Z', status: 'rejected', reviewNotes: 'Document has expired. Please provide a valid, unexpired National ID.', reviewedBy: 'Khalid Al-Dosari', reviewedAt: '2024-11-15T14:00:00Z', fileSize: 460800, fileType: 'pdf', version: 1 },
      { id: 'doc-50', name: 'Curriculum Vitae', nameAr: 'السيرة الذاتية', type: 'cv', category: 'qualification', uploadedAt: '2024-11-01T10:01:00Z', status: 'rejected', reviewNotes: 'CV is incomplete and does not meet minimum requirements.', reviewedBy: 'Khalid Al-Dosari', reviewedAt: '2024-11-15T14:05:00Z', fileSize: 614400, fileType: 'pdf', version: 1 },
      { id: 'doc-51', name: 'Training Certificate', nameAr: 'شهادة التدريب', type: 'training', category: 'certification', uploadedAt: '2024-11-01T10:02:00Z', status: 'approved', fileSize: 768000, fileType: 'pdf', version: 1 },
    ],
    timeline: [
      { id: 'ev-20', date: '2024-11-01T10:00:00Z', action: 'Application submitted', actionAr: 'تم تقديم الطلب', actor: 'Hassan Al-Jaber', actorRole: 'applicant' },
      { id: 'ev-21', date: '2024-12-01T16:00:00Z', action: 'Application rejected', actionAr: 'تم رفض الطلب', actor: 'Admin', actorRole: 'admin', notes: 'Failed to provide valid documentation' },
    ],
    conditions: [],
    reviewerAssignment: {
      reviewerId: 'reviewer-2',
      reviewerName: 'Sara Al-Malki',
      reviewerNameAr: 'سارة المالكي',
      assignedBy: 'Ahmed Al-Rashid',
      assignedByAr: 'أحمد الراشد',
      assignedAt: '2024-11-05T10:00:00Z',
      expectedCompletionDate: '2024-11-20T10:00:00Z',
      adminNote: 'Documentation issues identified',
      progress: 100,
    },
  },
  {
    id: 'APP-2024-012',
    applicant: {
      id: 'applicant-12',
      name: 'Reem Al-Subaie',
      nameAr: 'ريم السبيعي',
      email: 'reem.s@example.com',
      phone: '+966 57 234 5678',
      nationalId: '1087654320',
      entityType: 'individual',
      role: 'investigator',
      type: 'investigator',
      roleData: {
        researchExperience: 4,
        publications: ['Construction Site Safety Assessment'],
        fieldOfExpertise: 'Construction Safety',
        currentProjects: 1,
      } as InvestigatorData,
    },
    status: 'pending',
    submittedAt: '2024-12-20T08:00:00Z',
    lastUpdated: '2024-12-20T08:00:00Z',
    documents: [
      { id: 'doc-52', name: 'National ID Copy', nameAr: 'صورة الهوية', type: 'id_copy', category: 'identification', uploadedAt: '2024-12-20T08:00:00Z', status: 'pending', fileSize: 501760, fileType: 'pdf', version: 1 },
      { id: 'doc-53', name: 'Curriculum Vitae', nameAr: 'السيرة الذاتية', type: 'cv', category: 'qualification', uploadedAt: '2024-12-20T08:01:00Z', status: 'pending', fileSize: 1228800, fileType: 'pdf', version: 1 },
      { id: 'doc-54', name: 'Construction Safety Assessment Paper', nameAr: 'بحث تقييم سلامة البناء', type: 'publications', category: 'qualification', uploadedAt: '2024-12-20T08:02:00Z', status: 'pending', fileSize: 2621440, fileType: 'pdf', version: 1 },
      { id: 'doc-55', name: 'Passport Photo', nameAr: 'صورة جواز السفر', type: 'passport', category: 'identification', uploadedAt: '2024-12-20T08:03:00Z', status: 'pending', fileSize: 163840, fileType: 'png', version: 1 },
    ],
    timeline: [
      { id: 'ev-22', date: '2024-12-20T08:00:00Z', action: 'Application submitted', actionAr: 'تم تقديم الطلب', actor: 'Reem Al-Subaie', actorRole: 'applicant' },
    ],
    conditions: [],
    reviewerAssignment: {
      reviewerId: 'reviewer-9',
      reviewerName: 'Fatima Al-Otaibi',
      reviewerNameAr: 'فاطمة العتيبي',
      assignedBy: 'Ahmed Al-Rashid',
      assignedByAr: 'أحمد الراشد',
      assignedAt: '2024-12-21T10:00:00Z',
      expectedCompletionDate: '2025-01-05T10:00:00Z',
      adminNote: 'New investigator application',
      progress: 0,
    },
  },
  {
    id: 'APP-2024-013',
    applicant: {
      id: 'applicant-13',
      name: 'Faisal Al-Qahtani',
      nameAr: 'فيصل القحطاني',
      email: 'faisal.q@example.com',
      phone: '+966 58 345 6789',
      nationalId: '1076543209',
      entityType: 'organization',
      role: 'instructor',
      type: 'instructor',
      organization: 'King Abdulaziz University',
      organizationAr: 'جامعة الملك عبدالعزيز',
      roleData: {
        teachingExperience: 8,
        specializations: ['Electrical Safety', 'Machine Guarding'],
        certifications: ['Master Electrician Safety Certification', 'Industrial Safety Trainer'],
        currentInstitution: 'King Abdulaziz University',
      } as InstructorData,
    },
    status: 'in_review',
    submittedAt: '2024-12-12T15:00:00Z',
    lastUpdated: '2024-12-22T09:00:00Z',
    documents: [
      { id: 'doc-56', name: 'National ID Copy', nameAr: 'صورة الهوية', type: 'id_copy', category: 'identification', uploadedAt: '2024-12-12T15:00:00Z', status: 'approved', reviewedBy: 'Nora Al-Qahtani', reviewedAt: '2024-12-20T09:00:00Z', fileSize: 486400, fileType: 'pdf', version: 1 },
      { id: 'doc-57', name: 'Curriculum Vitae', nameAr: 'السيرة الذاتية', type: 'cv', category: 'qualification', uploadedAt: '2024-12-12T15:01:00Z', status: 'approved', reviewedBy: 'Nora Al-Qahtani', reviewedAt: '2024-12-20T09:05:00Z', fileSize: 1536000, fileType: 'pdf', version: 1 },
      { id: 'doc-58', name: 'Electrical Safety Certification', nameAr: 'شهادة السلامة الكهربائية', type: 'teaching_cert', category: 'certification', uploadedAt: '2024-12-12T15:02:00Z', status: 'pending', fileSize: 870400, fileType: 'pdf', version: 1 },
      { id: 'doc-59', name: 'Machine Guarding Training', nameAr: 'تدريب حماية الآلات', type: 'training', category: 'certification', uploadedAt: '2024-12-12T15:03:00Z', status: 'pending', fileSize: 1024000, fileType: 'pdf', version: 1 },
      { id: 'doc-60', name: 'KAU Employment Letter', nameAr: 'خطاب توظيف جامعة الملك عبدالعزيز', type: 'experience', category: 'experience', uploadedAt: '2024-12-12T15:04:00Z', status: 'pending', fileSize: 409600, fileType: 'pdf', version: 1 },
    ],
    timeline: [
      { id: 'ev-23', date: '2024-12-12T15:00:00Z', action: 'Application submitted', actionAr: 'تم تقديم الطلب', actor: 'Faisal Al-Qahtani', actorRole: 'applicant' },
      { id: 'ev-24', date: '2024-12-22T09:00:00Z', action: 'Under review', actionAr: 'قيد المراجعة', actor: 'Nora Al-Qahtani', actorRole: 'authorized_person' },
    ],
    conditions: [],
    assignedApprover: 'approver-2',
    reviewerAssignment: {
      reviewerId: 'reviewer-3',
      reviewerName: 'Mohammed Al-Qahtani',
      reviewerNameAr: 'محمد القحطاني',
      assignedBy: 'Ahmed Al-Rashid',
      assignedByAr: 'أحمد الراشد',
      assignedAt: '2024-12-15T10:00:00Z',
      expectedCompletionDate: '2024-12-28T10:00:00Z',
      adminNote: 'Instructor - verify electrical certification',
      progress: 40,
    },
  },
  {
    id: 'APP-2024-014',
    applicant: {
      id: 'applicant-14',
      name: 'Tariq Al-Maliki',
      nameAr: 'طارق المالكي',
      email: 'tariq.m@example.com',
      phone: '+966 59 456 7890',
      nationalId: '1065432108',
      entityType: 'individual',
      role: 'cadre',
      type: 'cadre',
      roleData: {
        yearsOfExperience: 12,
        currentPosition: 'Safety Manager',
        department: 'Corporate Safety',
        supervisorName: 'Ahmed Al-Rashid',
      } as CadreData,
    },
    status: 'granted',
    submittedAt: '2024-08-20T12:00:00Z',
    lastUpdated: '2024-10-20T10:00:00Z',
    documents: [
      { id: 'doc-61', name: 'National ID Copy', nameAr: 'صورة الهوية', type: 'id_copy', category: 'identification', uploadedAt: '2024-08-20T12:00:00Z', status: 'approved', fileSize: 524288, fileType: 'pdf', version: 1 },
      { id: 'doc-62', name: 'Curriculum Vitae', nameAr: 'السيرة الذاتية', type: 'cv', category: 'qualification', uploadedAt: '2024-08-20T12:01:00Z', status: 'approved', fileSize: 1843200, fileType: 'pdf', version: 2 },
      { id: 'doc-63', name: 'Safety Manager Certification', nameAr: 'شهادة مدير السلامة', type: 'training', category: 'certification', uploadedAt: '2024-08-20T12:02:00Z', status: 'approved', fileSize: 1126400, fileType: 'pdf', version: 1 },
      { id: 'doc-64', name: 'Corporate Safety Experience Letter', nameAr: 'خطاب خبرة السلامة المؤسسية', type: 'experience', category: 'experience', uploadedAt: '2024-08-20T12:03:00Z', status: 'approved', fileSize: 460800, fileType: 'pdf', version: 1 },
    ],
    timeline: [
      { id: 'ev-25', date: '2024-08-20T12:00:00Z', action: 'Application submitted', actionAr: 'تم تقديم الطلب', actor: 'Tariq Al-Maliki', actorRole: 'applicant' },
      { id: 'ev-26', date: '2024-10-20T10:00:00Z', action: 'Accreditation granted', actionAr: 'تم منح الاعتماد', actor: 'Admin', actorRole: 'admin' },
    ],
    conditions: [],
    reviewerAssignment: {
      reviewerId: 'reviewer-2',
      reviewerName: 'Sara Al-Malki',
      reviewerNameAr: 'سارة المالكي',
      assignedBy: 'Ahmed Al-Rashid',
      assignedByAr: 'أحمد الراشد',
      assignedAt: '2024-09-01T10:00:00Z',
      expectedCompletionDate: '2024-10-01T10:00:00Z',
      progress: 100,
    },
  },
  {
    id: 'APP-2024-015',
    applicant: {
      id: 'applicant-15',
      name: 'Huda Al-Enazi',
      nameAr: 'هدى العنزي',
      email: 'huda.e@example.com',
      phone: '+966 50 567 8901',
      nationalId: '1054321097',
      entityType: 'organization',
      role: 'investigator',
      type: 'investigator',
      organization: 'STC',
      organizationAr: 'الاتصالات السعودية',
      roleData: {
        researchExperience: 7,
        publications: ['Telecom Infrastructure Safety', 'EMF Safety Guidelines'],
        fieldOfExpertise: 'Telecommunications Safety',
        currentProjects: 2,
      } as InvestigatorData,
    },
    status: 'payment_pending',
    submittedAt: '2024-11-25T14:00:00Z',
    lastUpdated: '2024-12-23T11:00:00Z',
    documents: [
      { id: 'doc-65', name: 'National ID Copy', nameAr: 'صورة الهوية', type: 'id_copy', category: 'identification', uploadedAt: '2024-11-25T14:00:00Z', status: 'approved', fileSize: 501760, fileType: 'pdf', version: 1 },
      { id: 'doc-66', name: 'Curriculum Vitae', nameAr: 'السيرة الذاتية', type: 'cv', category: 'qualification', uploadedAt: '2024-11-25T14:01:00Z', status: 'approved', fileSize: 1433600, fileType: 'pdf', version: 1 },
      { id: 'doc-67', name: 'Telecom Infrastructure Safety Paper', nameAr: 'بحث سلامة البنية التحتية للاتصالات', type: 'publications', category: 'qualification', uploadedAt: '2024-11-25T14:02:00Z', status: 'approved', fileSize: 3670016, fileType: 'pdf', version: 1 },
      { id: 'doc-68', name: 'STC Experience Letter', nameAr: 'خطاب خبرة الاتصالات السعودية', type: 'experience', category: 'experience', uploadedAt: '2024-11-25T14:03:00Z', status: 'approved', fileSize: 389120, fileType: 'pdf', version: 1 },
      { id: 'doc-69', name: 'Professional Photo', nameAr: 'صورة شخصية', type: 'photo', category: 'identification', uploadedAt: '2024-11-25T14:04:00Z', status: 'approved', fileSize: 225280, fileType: 'jpg', version: 1 },
    ],
    timeline: [
      { id: 'ev-27', date: '2024-11-25T14:00:00Z', action: 'Application submitted', actionAr: 'تم تقديم الطلب', actor: 'Huda Al-Enazi', actorRole: 'applicant' },
      { id: 'ev-28', date: '2024-12-23T11:00:00Z', action: 'Awaiting payment', actionAr: 'في انتظار الدفع', actor: 'System', actorRole: 'system' },
    ],
    conditions: [],
    reviewerAssignment: {
      reviewerId: 'reviewer-10',
      reviewerName: 'Youssef Al-Mutairi',
      reviewerNameAr: 'يوسف المطيري',
      assignedBy: 'Ahmed Al-Rashid',
      assignedByAr: 'أحمد الراشد',
      assignedAt: '2024-12-01T10:00:00Z',
      expectedCompletionDate: '2024-12-20T10:00:00Z',
      progress: 100,
    },
  },
];

// Payment types
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded' | 'overdue' | 'partial';
export type PaymentMethod = 'bank_transfer' | 'credit_card' | 'sadad';
export type PaymentStageStatus = 'upcoming' | 'pending' | 'paid' | 'overdue' | 'waived';
export type PaymentPlanType = 'single' | 'installments';

// NEW: Payment Stage Types for dynamic stage creation
export type PaymentStageType = 
  | 'application'   // Initial application fee
  | 'review'        // Document review fee
  | 'exam'          // Exam/test fee
  | 'retake'        // Exam retake fee
  | 'training'      // Training program fee
  | 'certificate'   // Certificate issuance fee
  | 'renewal';      // Future: renewal fees

// NEW: Fee Configuration interface
export interface FeeConfiguration {
  type: PaymentStageType;
  baseAmount: number;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
}

// NEW: Fee configurations for all stage types
export const feeConfigurations: FeeConfiguration[] = [
  { 
    type: 'application', 
    baseAmount: 1500, 
    name: 'Application Fee', 
    nameAr: 'رسوم الطلب',
    description: 'Initial application processing fee',
    descriptionAr: 'رسوم معالجة الطلب الأولية'
  },
  { 
    type: 'review', 
    baseAmount: 2000, 
    name: 'Review Fee', 
    nameAr: 'رسوم المراجعة',
    description: 'Document review and evaluation fee',
    descriptionAr: 'رسوم مراجعة وتقييم المستندات'
  },
  { 
    type: 'exam', 
    baseAmount: 1000, 
    name: 'Exam Fee', 
    nameAr: 'رسوم الاختبار',
    description: 'Examination and assessment fee',
    descriptionAr: 'رسوم الاختبار والتقييم'
  },
  { 
    type: 'retake', 
    baseAmount: 500, 
    name: 'Retake Fee', 
    nameAr: 'رسوم إعادة الاختبار',
    description: 'Exam retake processing fee',
    descriptionAr: 'رسوم معالجة إعادة الاختبار'
  },
  { 
    type: 'training', 
    baseAmount: 3000, 
    name: 'Training Fee', 
    nameAr: 'رسوم التدريب',
    description: 'Training program enrollment fee',
    descriptionAr: 'رسوم التسجيل في برنامج التدريب'
  },
  { 
    type: 'certificate', 
    baseAmount: 1500, 
    name: 'Certificate Fee', 
    nameAr: 'رسوم الشهادة',
    description: 'Certificate issuance fee',
    descriptionAr: 'رسوم إصدار الشهادة'
  },
  { 
    type: 'renewal', 
    baseAmount: 1000, 
    name: 'Renewal Fee', 
    nameAr: 'رسوم التجديد',
    description: 'License renewal fee',
    descriptionAr: 'رسوم تجديد الترخيص'
  },
];

export interface PaymentItem {
  id: string;
  description: string;
  descriptionAr: string;
  amount: number;
}

export interface PaymentEvent {
  id: string;
  date: string;
  action: string;
  actionAr: string;
  actor: string;
  actorRole: 'admin' | 'system' | 'applicant';
}

export interface PaymentStage {
  id: string;
  stageNumber: number;
  stageType: PaymentStageType; // NEW: Stage type for categorization
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  amount: number;
  dueDate: string;
  status: PaymentStageStatus;
  paidAt?: string;
  method?: PaymentMethod;
  invoiceNumber: string;
  createdAt?: string;      // NEW: Track when stage was added
  createdReason?: string;  // NEW: Why stage was added
}

export interface Payment {
  id: string;
  applicationId: string;
  invoiceNumber: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
  dueDate: string;
  paidAt?: string;
  method?: PaymentMethod;
  items: PaymentItem[];
  history: PaymentEvent[];
  // Multi-stage payment support
  planType: PaymentPlanType;
  stages?: PaymentStage[];
  totalAmount?: number;
  paidAmount?: number;
}

// Mock Payments with multi-stage support
export const mockPayments: Payment[] = [
  // Multi-stage payment (installments)
  {
    id: 'PAY-2024-001',
    applicationId: 'APP-2024-007',
    invoiceNumber: 'INV-2024-001',
    amount: 5000,
    totalAmount: 5000,
    paidAmount: 1500,
    currency: 'SAR',
    status: 'partial',
    dueDate: '2025-01-15',
    planType: 'installments',
    stages: [
      {
        id: 'STG-001-1',
        stageNumber: 1,
        stageType: 'application',
        name: 'Application Fee',
        nameAr: 'رسوم الطلب',
        description: 'Initial application processing fee',
        descriptionAr: 'رسوم معالجة الطلب الأولية',
        amount: 1500,
        dueDate: '2024-12-15',
        status: 'paid',
        paidAt: '2024-12-14T10:30:00Z',
        method: 'sadad',
        invoiceNumber: 'INV-2024-001-S1',
      },
      {
        id: 'STG-001-2',
        stageNumber: 2,
        stageType: 'review',
        name: 'Review Fee',
        nameAr: 'رسوم المراجعة',
        description: 'Document review and evaluation fee',
        descriptionAr: 'رسوم مراجعة وتقييم المستندات',
        amount: 2000,
        dueDate: '2025-01-15',
        status: 'pending',
        invoiceNumber: 'INV-2024-001-S2',
      },
      {
        id: 'STG-001-3',
        stageNumber: 3,
        stageType: 'certificate',
        name: 'Certificate Fee',
        nameAr: 'رسوم الشهادة',
        description: 'Accreditation certificate issuance fee',
        descriptionAr: 'رسوم إصدار شهادة الاعتماد',
        amount: 1500,
        dueDate: '2025-02-15',
        status: 'upcoming',
        invoiceNumber: 'INV-2024-001-S3',
      },
    ],
    items: [
      { id: 'item-1', description: 'Application Fee', descriptionAr: 'رسوم الطلب', amount: 1500 },
      { id: 'item-2', description: 'Review Fee', descriptionAr: 'رسوم المراجعة', amount: 2000 },
      { id: 'item-3', description: 'Certificate Fee', descriptionAr: 'رسوم الشهادة', amount: 1500 },
    ],
    history: [
      { id: 'ph-1', date: '2024-12-01T14:00:00Z', action: 'Invoice generated', actionAr: 'تم إنشاء الفاتورة', actor: 'System', actorRole: 'system' },
      { id: 'ph-2', date: '2024-12-14T10:30:00Z', action: 'Stage 1 payment received via SADAD', actionAr: 'تم استلام دفعة المرحلة 1 عبر سداد', actor: 'System', actorRole: 'system' },
    ],
  },
  // Overdue multi-stage payment
  {
    id: 'PAY-2024-002',
    applicationId: 'APP-2024-015',
    invoiceNumber: 'INV-2024-002',
    amount: 4500,
    totalAmount: 4500,
    paidAmount: 0,
    currency: 'SAR',
    status: 'overdue',
    dueDate: '2024-12-20',
    planType: 'installments',
    stages: [
      {
        id: 'STG-002-1',
        stageNumber: 1,
        stageType: 'application',
        name: 'Application Fee',
        nameAr: 'رسوم الطلب',
        description: 'Initial application processing fee',
        descriptionAr: 'رسوم معالجة الطلب الأولية',
        amount: 1500,
        dueDate: '2024-12-20',
        status: 'overdue',
        invoiceNumber: 'INV-2024-002-S1',
      },
      {
        id: 'STG-002-2',
        stageNumber: 2,
        stageType: 'review',
        name: 'Review Fee',
        nameAr: 'رسوم المراجعة',
        description: 'Document review and evaluation fee',
        descriptionAr: 'رسوم مراجعة وتقييم المستندات',
        amount: 2000,
        dueDate: '2025-01-20',
        status: 'upcoming',
        invoiceNumber: 'INV-2024-002-S2',
      },
      {
        id: 'STG-002-3',
        stageNumber: 3,
        stageType: 'certificate',
        name: 'Certificate Fee',
        nameAr: 'رسوم الشهادة',
        description: 'Accreditation certificate issuance fee',
        descriptionAr: 'رسوم إصدار شهادة الاعتماد',
        amount: 1000,
        dueDate: '2025-02-20',
        status: 'upcoming',
        invoiceNumber: 'INV-2024-002-S3',
      },
    ],
    items: [
      { id: 'item-4', description: 'Application Fee', descriptionAr: 'رسوم الطلب', amount: 1500 },
      { id: 'item-5', description: 'Review Fee', descriptionAr: 'رسوم المراجعة', amount: 2000 },
      { id: 'item-6', description: 'Certificate Fee', descriptionAr: 'رسوم الشهادة', amount: 1000 },
    ],
    history: [
      { id: 'ph-3', date: '2024-12-10T11:00:00Z', action: 'Invoice generated', actionAr: 'تم إنشاء الفاتورة', actor: 'System', actorRole: 'system' },
      { id: 'ph-4', date: '2024-12-18T09:00:00Z', action: 'Payment reminder sent', actionAr: 'تم إرسال تذكير الدفع', actor: 'Ahmed Al-Rashid', actorRole: 'admin' },
    ],
  },
  // Single payment - fully paid
  {
    id: 'PAY-2024-003',
    applicationId: 'APP-2024-009',
    invoiceNumber: 'INV-2024-003',
    amount: 2500,
    totalAmount: 2500,
    paidAmount: 2500,
    currency: 'SAR',
    status: 'paid',
    dueDate: '2024-11-20',
    paidAt: '2024-11-18T10:30:00Z',
    method: 'sadad',
    planType: 'single',
    items: [
      { id: 'item-7', description: 'Accreditation Application Fee', descriptionAr: 'رسوم طلب الاعتماد', amount: 2000 },
      { id: 'item-8', description: 'Processing Fee', descriptionAr: 'رسوم المعالجة', amount: 500 },
    ],
    history: [
      { id: 'ph-5', date: '2024-11-10T09:00:00Z', action: 'Invoice generated', actionAr: 'تم إنشاء الفاتورة', actor: 'System', actorRole: 'system' },
      { id: 'ph-6', date: '2024-11-18T10:30:00Z', action: 'Payment received via SADAD', actionAr: 'تم استلام الدفع عبر سداد', actor: 'System', actorRole: 'system' },
    ],
  },
  // Single payment - fully paid
  {
    id: 'PAY-2024-004',
    applicationId: 'APP-2024-010',
    invoiceNumber: 'INV-2024-004',
    amount: 2500,
    totalAmount: 2500,
    paidAmount: 2500,
    currency: 'SAR',
    status: 'paid',
    dueDate: '2024-11-01',
    paidAt: '2024-10-28T14:00:00Z',
    method: 'bank_transfer',
    planType: 'single',
    items: [
      { id: 'item-9', description: 'Accreditation Application Fee', descriptionAr: 'رسوم طلب الاعتماد', amount: 2000 },
      { id: 'item-10', description: 'Processing Fee', descriptionAr: 'رسوم المعالجة', amount: 500 },
    ],
    history: [
      { id: 'ph-7', date: '2024-10-15T09:00:00Z', action: 'Invoice generated', actionAr: 'تم إنشاء الفاتورة', actor: 'System', actorRole: 'system' },
      { id: 'ph-8', date: '2024-10-28T14:00:00Z', action: 'Payment received via bank transfer', actionAr: 'تم استلام الدفع عبر التحويل البنكي', actor: 'Sara Al-Otaibi', actorRole: 'admin' },
    ],
  },
  // Multi-stage fully paid
  {
    id: 'PAY-2024-005',
    applicationId: 'APP-2024-011',
    invoiceNumber: 'INV-2024-005',
    amount: 4000,
    totalAmount: 4000,
    paidAmount: 4000,
    currency: 'SAR',
    status: 'paid',
    dueDate: '2024-10-15',
    paidAt: '2024-10-10T09:00:00Z',
    planType: 'installments',
    stages: [
      {
        id: 'STG-005-1',
        stageNumber: 1,
        stageType: 'application',
        name: 'Application Fee',
        nameAr: 'رسوم الطلب',
        description: 'Initial application processing fee',
        descriptionAr: 'رسوم معالجة الطلب الأولية',
        amount: 1500,
        dueDate: '2024-09-15',
        status: 'paid',
        paidAt: '2024-09-10T10:00:00Z',
        method: 'credit_card',
        invoiceNumber: 'INV-2024-005-S1',
      },
      {
        id: 'STG-005-2',
        stageNumber: 2,
        stageType: 'review',
        name: 'Review Fee',
        nameAr: 'رسوم المراجعة',
        description: 'Document review and evaluation fee',
        descriptionAr: 'رسوم مراجعة وتقييم المستندات',
        amount: 1500,
        dueDate: '2024-10-01',
        status: 'paid',
        paidAt: '2024-09-28T14:00:00Z',
        method: 'credit_card',
        invoiceNumber: 'INV-2024-005-S2',
      },
      {
        id: 'STG-005-3',
        stageNumber: 3,
        stageType: 'certificate',
        name: 'Certificate Fee',
        nameAr: 'رسوم الشهادة',
        description: 'Accreditation certificate issuance fee',
        descriptionAr: 'رسوم إصدار شهادة الاعتماد',
        amount: 1000,
        dueDate: '2024-10-15',
        status: 'paid',
        paidAt: '2024-10-10T09:00:00Z',
        method: 'credit_card',
        invoiceNumber: 'INV-2024-005-S3',
      },
    ],
    items: [
      { id: 'item-11', description: 'Application Fee', descriptionAr: 'رسوم الطلب', amount: 1500 },
      { id: 'item-12', description: 'Review Fee', descriptionAr: 'رسوم المراجعة', amount: 1500 },
      { id: 'item-13', description: 'Certificate Fee', descriptionAr: 'رسوم الشهادة', amount: 1000 },
    ],
    history: [
      { id: 'ph-9', date: '2024-09-01T09:00:00Z', action: 'Invoice generated', actionAr: 'تم إنشاء الفاتورة', actor: 'System', actorRole: 'system' },
      { id: 'ph-10', date: '2024-09-10T10:00:00Z', action: 'Stage 1 payment received', actionAr: 'تم استلام دفعة المرحلة 1', actor: 'System', actorRole: 'system' },
      { id: 'ph-11', date: '2024-09-28T14:00:00Z', action: 'Stage 2 payment received', actionAr: 'تم استلام دفعة المرحلة 2', actor: 'System', actorRole: 'system' },
      { id: 'ph-12', date: '2024-10-10T09:00:00Z', action: 'Stage 3 payment received - Payment complete', actionAr: 'تم استلام دفعة المرحلة 3 - اكتمل الدفع', actor: 'System', actorRole: 'system' },
    ],
  },
  // Single payment - pending
  {
    id: 'PAY-2024-006',
    applicationId: 'APP-2024-012',
    invoiceNumber: 'INV-2024-006',
    amount: 2000,
    totalAmount: 2000,
    paidAmount: 0,
    currency: 'SAR',
    status: 'pending',
    dueDate: '2025-01-30',
    planType: 'single',
    items: [
      { id: 'item-14', description: 'Accreditation Application Fee', descriptionAr: 'رسوم طلب الاعتماد', amount: 1500 },
      { id: 'item-15', description: 'Processing Fee', descriptionAr: 'رسوم المعالجة', amount: 500 },
    ],
    history: [
      { id: 'ph-13', date: '2024-12-25T09:00:00Z', action: 'Invoice generated', actionAr: 'تم إنشاء الفاتورة', actor: 'System', actorRole: 'system' },
    ],
  },
];

// Helper functions for multi-stage payments
export function getPaymentProgress(payment: Payment): number {
  if (!payment.stages || payment.stages.length === 0) {
    return payment.status === 'paid' ? 100 : 0;
  }
  const paidStages = payment.stages.filter(s => s.status === 'paid').length;
  return Math.round((paidStages / payment.stages.length) * 100);
}

export function getStagesSummary(payment: Payment): { paid: number; total: number } {
  if (!payment.stages || payment.stages.length === 0) {
    return { paid: payment.status === 'paid' ? 1 : 0, total: 1 };
  }
  return {
    paid: payment.stages.filter(s => s.status === 'paid').length,
    total: payment.stages.length,
  };
}

export function getCurrentDueStage(payment: Payment): PaymentStage | undefined {
  if (!payment.stages) return undefined;
  return payment.stages.find(s => s.status === 'pending' || s.status === 'overdue');
}

export function getNextDueDate(payment: Payment): string | undefined {
  const currentStage = getCurrentDueStage(payment);
  return currentStage?.dueDate || payment.dueDate;
}

export function getStageStatusConfig(status: PaymentStageStatus): {
  color: string;
  bgColor: string;
  borderColor: string;
} {
  const configs: Record<PaymentStageStatus, { color: string; bgColor: string; borderColor: string }> = {
    upcoming: { color: 'text-muted-foreground', bgColor: 'bg-muted/50', borderColor: 'border-muted' },
    pending: { color: 'text-orange-600', bgColor: 'bg-orange-500/10', borderColor: 'border-orange-500/20' },
    paid: { color: 'text-green-600', bgColor: 'bg-green-500/10', borderColor: 'border-green-500/20' },
    overdue: { color: 'text-red-600', bgColor: 'bg-red-500/10', borderColor: 'border-red-500/20' },
    waived: { color: 'text-blue-600', bgColor: 'bg-blue-500/10', borderColor: 'border-blue-500/20' },
  };
  return configs[status] || configs.upcoming;
}

// Helper function to get status color
export function getStatusColor(status: ApplicationStatus): string {
  const colors: Record<ApplicationStatus, string> = {
    pending: 'gray',
    in_review: 'teal',
    awaiting_applicant_action: 'orange',
    training_required: 'orange',
    payment_pending: 'orange',
    conditions_pending: 'orange',
    granted: 'green',
    rejected: 'red',
  };
  return colors[status] || 'gray';
}

// Helper function to get applicant type label (backward compatible)
export function getApplicantTypeLabel(type: ApplicantType, language: 'en' | 'ar'): string {
  const labels: Record<ApplicantType, { en: string; ar: string }> = {
    investigator: { en: 'Investigator', ar: 'محقق' },
    cadre: { en: 'Cadre', ar: 'كادر' },
    instructor: { en: 'Instructor', ar: 'مدرب' },
  };
  return labels[type]?.[language] || type;
}

// Helper function to get role label
export function getRoleLabel(role: AccreditationRole, language: 'en' | 'ar'): string {
  return getApplicantTypeLabel(role, language);
}

// Helper function to get entity type label
export function getEntityTypeLabel(type: EntityType, language: 'en' | 'ar'): string {
  const labels: Record<EntityType, { en: string; ar: string }> = {
    individual: { en: 'Individual', ar: 'فرد' },
    organization: { en: 'Organization', ar: 'منظمة' },
  };
  return labels[type]?.[language] || type;
}

// Helper function to get role configuration (icon, colors)
export function getRoleConfig(role: AccreditationRole): { 
  color: string; 
  bgColor: string; 
  iconName: string;
} {
  const configs: Record<AccreditationRole, { color: string; bgColor: string; iconName: string }> = {
    instructor: { color: 'text-green-600', bgColor: 'bg-green-500/10', iconName: 'GraduationCap' },
    investigator: { color: 'text-blue-600', bgColor: 'bg-blue-500/10', iconName: 'Microscope' },
    cadre: { color: 'text-orange-600', bgColor: 'bg-orange-500/10', iconName: 'Users' },
  };
  return configs[role] || configs.cadre;
}

// Helper function to get entity type configuration
export function getEntityTypeConfig(type: EntityType): { 
  color: string; 
  bgColor: string; 
  iconName: string;
} {
  const configs: Record<EntityType, { color: string; bgColor: string; iconName: string }> = {
    individual: { color: 'text-blue-600', bgColor: 'bg-blue-500/10', iconName: 'User' },
    organization: { color: 'text-purple-600', bgColor: 'bg-purple-500/10', iconName: 'Building2' },
  };
  return configs[type] || configs.individual;
}
