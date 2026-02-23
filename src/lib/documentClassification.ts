// Document Classification System
// Defines reusable (account-level) vs application-specific documents

export type DocumentScope = 'account' | 'application';
export type DocumentOwnerType = 'IND' | 'ORG';

// Document type identifiers
export type IndAccountDocumentType =
  | 'ind_national_id'
  | 'ind_academic_certificate'
  | 'ind_professional_certificate'
  | 'ind_kawader_certificate'
  | 'ind_nebosh_certificate'
  | 'ind_professional_membership'
  | 'ind_cv'
  | 'ind_professional_license';

export type OrgAccountDocumentType =
  | 'org_cr_certificate'
  | 'org_articles_association'
  | 'org_ministry_license'
  | 'org_structure'
  | 'org_company_profile'
  | 'org_insurance_certificate';

export type ApplicationDocumentType =
  | 'app_experience_letter'
  | 'app_declaration'
  | 'app_assessment_result'
  | 'app_resubmission'
  | 'app_review_notes';

export type ConditionalReuseDocumentType =
  | 'ind_experience_certificate'
  | 'ind_training_certificate'
  | 'org_compliance_report'
  | 'org_product_certification';

export type AccountDocumentType = IndAccountDocumentType | OrgAccountDocumentType | ConditionalReuseDocumentType;

// Document type definitions with metadata
export interface DocumentTypeDefinition {
  id: AccountDocumentType | ApplicationDocumentType;
  scope: DocumentScope;
  ownerType: DocumentOwnerType | 'BOTH';
  labelEn: string;
  labelAr: string;
  descriptionEn?: string;
  descriptionAr?: string;
  isReusable: boolean;
  maxSize: number; // in MB
  allowedFormats: string[];
  hasExpiry?: boolean;
  conditionalReuse?: boolean;
}

// Individual Account Documents (Reusable)
export const IND_ACCOUNT_DOCUMENTS: DocumentTypeDefinition[] = [
  {
    id: 'ind_national_id',
    scope: 'account',
    ownerType: 'IND',
    labelEn: 'National ID / Passport',
    labelAr: 'الهوية الوطنية / جواز السفر',
    descriptionEn: 'Valid national ID card or passport',
    descriptionAr: 'بطاقة الهوية الوطنية أو جواز السفر ساري المفعول',
    isReusable: true,
    maxSize: 5,
    allowedFormats: ['pdf', 'jpg', 'png'],
    hasExpiry: true,
  },
  {
    id: 'ind_academic_certificate',
    scope: 'account',
    ownerType: 'IND',
    labelEn: 'Academic Degree Certificate',
    labelAr: 'الشهادة الأكاديمية',
    descriptionEn: 'University degree or diploma certificate',
    descriptionAr: 'شهادة الدرجة الجامعية أو الدبلوم',
    isReusable: true,
    maxSize: 10,
    allowedFormats: ['pdf', 'jpg', 'png'],
    hasExpiry: false,
  },
  {
    id: 'ind_professional_certificate',
    scope: 'account',
    ownerType: 'IND',
    labelEn: 'Professional Certificate',
    labelAr: 'الشهادة المهنية',
    descriptionEn: 'Professional certification or qualification',
    descriptionAr: 'شهادة التأهيل المهني',
    isReusable: true,
    maxSize: 10,
    allowedFormats: ['pdf'],
    hasExpiry: true,
  },
  {
    id: 'ind_kawader_certificate',
    scope: 'account',
    ownerType: 'IND',
    labelEn: 'Kawader Certificate',
    labelAr: 'شهادة كوادر',
    descriptionEn: 'Kawader professional certification',
    descriptionAr: 'شهادة كوادر المهنية',
    isReusable: true,
    maxSize: 10,
    allowedFormats: ['pdf'],
    hasExpiry: true,
  },
  {
    id: 'ind_nebosh_certificate',
    scope: 'account',
    ownerType: 'IND',
    labelEn: 'NEBOSH Certificate',
    labelAr: 'شهادة نيبوش',
    descriptionEn: 'NEBOSH IGC or equivalent certificate',
    descriptionAr: 'شهادة نيبوش IGC أو ما يعادلها',
    isReusable: true,
    maxSize: 10,
    allowedFormats: ['pdf'],
    hasExpiry: true,
  },
  {
    id: 'ind_professional_membership',
    scope: 'account',
    ownerType: 'IND',
    labelEn: 'Professional Membership',
    labelAr: 'عضوية مهنية',
    descriptionEn: 'Professional body or association membership',
    descriptionAr: 'عضوية هيئة أو جمعية مهنية',
    isReusable: true,
    maxSize: 5,
    allowedFormats: ['pdf', 'jpg', 'png'],
    hasExpiry: true,
  },
  {
    id: 'ind_cv',
    scope: 'account',
    ownerType: 'IND',
    labelEn: 'CV / Professional Profile',
    labelAr: 'السيرة الذاتية',
    descriptionEn: 'Updated curriculum vitae or resume',
    descriptionAr: 'السيرة الذاتية المحدثة',
    isReusable: true,
    maxSize: 10,
    allowedFormats: ['pdf'],
    hasExpiry: false,
  },
  {
    id: 'ind_professional_license',
    scope: 'account',
    ownerType: 'IND',
    labelEn: 'Professional License / Practice Permit',
    labelAr: 'رخصة مهنية / تصريح مزاولة',
    descriptionEn: 'Valid professional practice license or permit',
    descriptionAr: 'رخصة ممارسة مهنية أو تصريح ساري المفعول',
    isReusable: true,
    maxSize: 5,
    allowedFormats: ['pdf', 'jpg', 'png'],
    hasExpiry: true,
  },
];

// Organization Account Documents (Reusable)
export const ORG_ACCOUNT_DOCUMENTS: DocumentTypeDefinition[] = [
  {
    id: 'org_cr_certificate',
    scope: 'account',
    ownerType: 'ORG',
    labelEn: 'Commercial Registration (CR)',
    labelAr: 'السجل التجاري',
    descriptionEn: 'Valid commercial registration certificate',
    descriptionAr: 'شهادة السجل التجاري سارية المفعول',
    isReusable: true,
    maxSize: 10,
    allowedFormats: ['pdf'],
    hasExpiry: true,
  },
  {
    id: 'org_articles_association',
    scope: 'account',
    ownerType: 'ORG',
    labelEn: 'Articles of Association',
    labelAr: 'عقد التأسيس',
    descriptionEn: 'Company articles of association or memorandum',
    descriptionAr: 'عقد تأسيس الشركة أو النظام الأساسي',
    isReusable: true,
    maxSize: 20,
    allowedFormats: ['pdf'],
    hasExpiry: false,
  },
  {
    id: 'org_ministry_license',
    scope: 'account',
    ownerType: 'ORG',
    labelEn: 'Ministry License',
    labelAr: 'ترخيص وزاري',
    descriptionEn: 'Government or ministry license',
    descriptionAr: 'ترخيص حكومي أو وزاري',
    isReusable: true,
    maxSize: 10,
    allowedFormats: ['pdf'],
    hasExpiry: true,
  },
  {
    id: 'org_structure',
    scope: 'account',
    ownerType: 'ORG',
    labelEn: 'Organizational Structure',
    labelAr: 'الهيكل التنظيمي',
    descriptionEn: 'Organization chart or structure document',
    descriptionAr: 'مخطط الهيكل التنظيمي للمنشأة',
    isReusable: true,
    maxSize: 10,
    allowedFormats: ['pdf', 'jpg', 'png'],
    hasExpiry: false,
  },
  {
    id: 'org_company_profile',
    scope: 'account',
    ownerType: 'ORG',
    labelEn: 'Company Profile',
    labelAr: 'ملف الشركة',
    descriptionEn: 'Company profile or brochure',
    descriptionAr: 'الملف التعريفي للشركة',
    isReusable: true,
    maxSize: 20,
    allowedFormats: ['pdf'],
    hasExpiry: false,
  },
  {
    id: 'org_insurance_certificate',
    scope: 'account',
    ownerType: 'ORG',
    labelEn: 'Insurance Certificate',
    labelAr: 'شهادة التأمين',
    descriptionEn: 'Valid insurance coverage certificate',
    descriptionAr: 'شهادة تغطية التأمين سارية المفعول',
    isReusable: true,
    maxSize: 10,
    allowedFormats: ['pdf'],
    hasExpiry: true,
  },
];

// Conditionally Reusable Documents
export const CONDITIONAL_REUSE_DOCUMENTS: DocumentTypeDefinition[] = [
  {
    id: 'ind_experience_certificate',
    scope: 'account',
    ownerType: 'IND',
    labelEn: 'Experience Certificate',
    labelAr: 'شهادة الخبرة',
    descriptionEn: 'Employment experience certificate (valid for 2 years)',
    descriptionAr: 'شهادة خبرة العمل (صالحة لمدة سنتين)',
    isReusable: true,
    maxSize: 10,
    allowedFormats: ['pdf', 'jpg', 'png'],
    hasExpiry: false,
    conditionalReuse: true,
  },
  {
    id: 'ind_training_certificate',
    scope: 'account',
    ownerType: 'IND',
    labelEn: 'Training Certificate',
    labelAr: 'شهادة التدريب',
    descriptionEn: 'Training completion certificate',
    descriptionAr: 'شهادة إتمام التدريب',
    isReusable: true,
    maxSize: 10,
    allowedFormats: ['pdf', 'jpg', 'png'],
    hasExpiry: true,
    conditionalReuse: true,
  },
  {
    id: 'org_compliance_report',
    scope: 'account',
    ownerType: 'ORG',
    labelEn: 'Compliance / Audit Report',
    labelAr: 'تقرير المطابقة / التدقيق',
    descriptionEn: 'Compliance or audit report (valid for 1 year)',
    descriptionAr: 'تقرير المطابقة أو التدقيق (صالح لمدة سنة)',
    isReusable: true,
    maxSize: 20,
    allowedFormats: ['pdf'],
    hasExpiry: false,
    conditionalReuse: true,
  },
  {
    id: 'org_product_certification',
    scope: 'account',
    ownerType: 'ORG',
    labelEn: 'Product Certification',
    labelAr: 'شهادة المنتج',
    descriptionEn: 'Product certification (version-specific)',
    descriptionAr: 'شهادة اعتماد المنتج (خاصة بالإصدار)',
    isReusable: true,
    maxSize: 10,
    allowedFormats: ['pdf'],
    hasExpiry: true,
    conditionalReuse: true,
  },
];

// Application-Specific Documents (Non-Reusable)
export const APPLICATION_DOCUMENTS: DocumentTypeDefinition[] = [
  {
    id: 'app_experience_letter',
    scope: 'application',
    ownerType: 'BOTH',
    labelEn: 'Experience Proof Letter',
    labelAr: 'خطاب إثبات الخبرة',
    descriptionEn: 'Application-specific experience verification letter',
    descriptionAr: 'خطاب التحقق من الخبرة الخاص بالطلب',
    isReusable: false,
    maxSize: 10,
    allowedFormats: ['pdf'],
  },
  {
    id: 'app_declaration',
    scope: 'application',
    ownerType: 'BOTH',
    labelEn: 'Track-Specific Declaration',
    labelAr: 'إقرار خاص بالمسار',
    descriptionEn: 'Declaration form specific to this application',
    descriptionAr: 'نموذج الإقرار الخاص بهذا الطلب',
    isReusable: false,
    maxSize: 5,
    allowedFormats: ['pdf'],
  },
  {
    id: 'app_assessment_result',
    scope: 'application',
    ownerType: 'BOTH',
    labelEn: 'Assessment / Exam Result',
    labelAr: 'نتيجة التقييم / الاختبار',
    descriptionEn: 'Assessment or examination result document',
    descriptionAr: 'وثيقة نتيجة التقييم أو الاختبار',
    isReusable: false,
    maxSize: 10,
    allowedFormats: ['pdf', 'jpg', 'png'],
  },
  {
    id: 'app_resubmission',
    scope: 'application',
    ownerType: 'BOTH',
    labelEn: 'Corrected / Resubmitted Document',
    labelAr: 'مستند مصحح / معاد تقديمه',
    descriptionEn: 'Document corrected after reviewer feedback',
    descriptionAr: 'مستند تم تصحيحه بناءً على ملاحظات المراجع',
    isReusable: false,
    maxSize: 10,
    allowedFormats: ['pdf', 'jpg', 'png'],
  },
  {
    id: 'app_review_notes',
    scope: 'application',
    ownerType: 'BOTH',
    labelEn: 'Reviewer Notes',
    labelAr: 'ملاحظات المراجع',
    descriptionEn: 'Internal reviewer notes and decisions',
    descriptionAr: 'ملاحظات وقرارات المراجع الداخلية',
    isReusable: false,
    maxSize: 5,
    allowedFormats: ['pdf'],
  },
];

// Helper functions
export function getAllAccountDocuments(ownerType: DocumentOwnerType): DocumentTypeDefinition[] {
  if (ownerType === 'IND') {
    return [
      ...IND_ACCOUNT_DOCUMENTS,
      ...CONDITIONAL_REUSE_DOCUMENTS.filter(d => d.ownerType === 'IND'),
    ];
  }
  return [
    ...ORG_ACCOUNT_DOCUMENTS,
    ...CONDITIONAL_REUSE_DOCUMENTS.filter(d => d.ownerType === 'ORG'),
  ];
}

export function getDocumentTypeDefinition(
  documentType: AccountDocumentType | ApplicationDocumentType
): DocumentTypeDefinition | undefined {
  const allDocuments = [
    ...IND_ACCOUNT_DOCUMENTS,
    ...ORG_ACCOUNT_DOCUMENTS,
    ...CONDITIONAL_REUSE_DOCUMENTS,
    ...APPLICATION_DOCUMENTS,
  ];
  return allDocuments.find(d => d.id === documentType);
}

export function isAccountDocument(documentType: string): boolean {
  const allAccountTypes = [
    ...IND_ACCOUNT_DOCUMENTS,
    ...ORG_ACCOUNT_DOCUMENTS,
    ...CONDITIONAL_REUSE_DOCUMENTS,
  ].map(d => d.id);
  return allAccountTypes.includes(documentType as AccountDocumentType);
}

export function isConditionalReuseDocument(documentType: string): boolean {
  return CONDITIONAL_REUSE_DOCUMENTS.some(d => d.id === documentType);
}

export function getDocumentLabel(
  documentType: AccountDocumentType | ApplicationDocumentType,
  language: 'en' | 'ar'
): string {
  const def = getDocumentTypeDefinition(documentType);
  if (!def) return documentType;
  return language === 'ar' ? def.labelAr : def.labelEn;
}
