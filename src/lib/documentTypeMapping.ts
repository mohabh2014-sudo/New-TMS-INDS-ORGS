// Document Type Mapping Utility
// Maps application document types to account document types for reuse

/**
 * Mapping from individual (IND) application document types to account document types
 */
const IND_DOCUMENT_MAPPING: Record<string, string | null> = {
  // Standard reusable documents
  'national_id': 'ind_national_id',
  'cv': 'ind_cv',
  'kawader_certificate': 'ind_kawader_certificate',
  'educational_certificate': 'ind_academic_certificate',
  'experience_certificate': 'ind_experience_certificate',
  'nebosh_certificate': 'ind_nebosh_certificate',
  'training_certificate': 'ind_training_certificate',
  'other_training': 'ind_training_certificate',
  
  // Non-reusable documents (tied to application)
  'personal_photo': null, // Photos are application-specific
  'declaration': null, // Declarations are application-specific
};

/**
 * Mapping from organization (ORG) application document types to account document types
 */
const ORG_DOCUMENT_MAPPING: Record<string, string | null> = {
  // Standard reusable documents
  'cr_certificate': 'org_cr_certificate',
  'company_profile': 'org_company_profile',
  'insurance_certificate': 'org_insurance_certificate',
  'ministry_license': 'org_ministry_license',
  'articles_association': 'org_articles_association',
  'organizational_structure': 'org_structure',
  
  // Track-specific documents (not reusable across tracks)
  'cbahi_certificate': null,
  'saso_quality_mark': null,
  'moh_license': null,
  'sfda_license': null,
  'civil_defense_license': null,
  'mohrsd_license': null,
  'declaration': null,
};

/**
 * Get the corresponding account document type for an application document type
 * @param appDocType - The application document type (e.g., 'national_id')
 * @param ownerType - The owner type ('IND' or 'ORG')
 * @returns The account document type or null if not reusable
 */
export function getAccountDocumentType(
  appDocType: string,
  ownerType: 'IND' | 'ORG'
): string | null {
  const mapping = ownerType === 'IND' ? IND_DOCUMENT_MAPPING : ORG_DOCUMENT_MAPPING;
  return mapping[appDocType] ?? null;
}

/**
 * Check if a document type is reusable (can be linked from account documents)
 * @param appDocType - The application document type
 * @param ownerType - The owner type ('IND' or 'ORG')
 * @returns True if the document can be reused from account documents
 */
export function isDocumentReusable(
  appDocType: string,
  ownerType: 'IND' | 'ORG'
): boolean {
  return getAccountDocumentType(appDocType, ownerType) !== null;
}

/**
 * Get all reusable document types for an owner type
 * @param ownerType - The owner type ('IND' or 'ORG')
 * @returns Array of application document types that are reusable
 */
export function getReusableDocumentTypes(ownerType: 'IND' | 'ORG'): string[] {
  const mapping = ownerType === 'IND' ? IND_DOCUMENT_MAPPING : ORG_DOCUMENT_MAPPING;
  return Object.entries(mapping)
    .filter(([_, accountType]) => accountType !== null)
    .map(([appType]) => appType);
}

/**
 * Get the application document type from an account document type
 * @param accountDocType - The account document type (e.g., 'ind_national_id')
 * @param ownerType - The owner type ('IND' or 'ORG')
 * @returns The application document type or null if not found
 */
export function getAppDocumentType(
  accountDocType: string,
  ownerType: 'IND' | 'ORG'
): string | null {
  const mapping = ownerType === 'IND' ? IND_DOCUMENT_MAPPING : ORG_DOCUMENT_MAPPING;
  const entry = Object.entries(mapping).find(([_, accType]) => accType === accountDocType);
  return entry ? entry[0] : null;
}
