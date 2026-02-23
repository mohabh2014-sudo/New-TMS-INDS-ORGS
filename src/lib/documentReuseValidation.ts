// Document Reuse Validation Logic
// Handles conditional reuse validation for account documents

import { AccountDocument } from '@/contexts/AccountDocumentsContext';

export interface ReuseValidationResult {
  isEligible: boolean;
  reason?: string;
  reasonAr?: string;
  requiresConfirmation: boolean;
  expiryWarning?: boolean;
  daysUntilExpiry?: number;
}

// Conditional reuse rules
interface ConditionalReuseRule {
  maxAge?: number; // days since upload
  checkExpiry?: boolean;
  requiresConfirmation: boolean;
  warningThreshold?: number; // days before expiry to show warning
  requiresVersionMatch?: boolean;
}

const CONDITIONAL_REUSE_RULES: Record<string, ConditionalReuseRule> = {
  // Experience certificates: valid for 2 years from upload
  'ind_experience_certificate': {
    maxAge: 730, // 2 years in days
    requiresConfirmation: true,
    warningThreshold: 60,
  },
  
  // Training certificates: check expiry date
  'ind_training_certificate': {
    checkExpiry: true,
    requiresConfirmation: true,
    warningThreshold: 90,
  },
  
  // Compliance reports: valid for 1 year from upload
  'org_compliance_report': {
    maxAge: 365,
    requiresConfirmation: true,
    warningThreshold: 30,
  },
  
  // Product certifications: require version match (handled separately)
  'org_product_certification': {
    checkExpiry: true,
    requiresVersionMatch: true,
    requiresConfirmation: true,
    warningThreshold: 60,
  },
};

// Documents that always require confirmation even if valid
const ALWAYS_CONFIRM_TYPES = [
  'ind_experience_certificate',
  'ind_training_certificate',
  'org_compliance_report',
  'org_product_certification',
];

/**
 * Calculate days between two dates
 */
function daysBetween(date1: Date, date2: Date): number {
  const oneDay = 24 * 60 * 60 * 1000;
  return Math.round(Math.abs((date1.getTime() - date2.getTime()) / oneDay));
}

/**
 * Validate if a document is eligible for reuse
 */
export function validateDocumentForReuse(
  document: AccountDocument,
  _applicationContext?: { trackId: string; productId?: string }
): ReuseValidationResult {
  const now = new Date();
  
  // Check if globally invalidated by admin
  if (document.globallyInvalidated) {
    return {
      isEligible: false,
      reason: 'This document has been invalidated by an administrator',
      reasonAr: 'تم إبطال هذا المستند من قبل المسؤول',
      requiresConfirmation: false,
    };
  }
  
  // Check if document has no file
  if (!document.file) {
    return {
      isEligible: false,
      reason: 'No file uploaded for this document',
      reasonAr: 'لم يتم رفع ملف لهذا المستند',
      requiresConfirmation: false,
    };
  }
  
  // Check expiry date if document has one
  if (document.expiryDate) {
    const expiryDate = new Date(document.expiryDate);
    if (now > expiryDate) {
      return {
        isEligible: false,
        reason: 'This document has expired',
        reasonAr: 'انتهت صلاحية هذا المستند',
        requiresConfirmation: false,
      };
    }
    
    // Check for expiry warning
    const daysUntilExpiry = daysBetween(now, expiryDate);
    const rule = CONDITIONAL_REUSE_RULES[document.documentType];
    const warningThreshold = rule?.warningThreshold || 60;
    
    if (daysUntilExpiry <= warningThreshold) {
      return {
        isEligible: true,
        reason: `Document expires in ${daysUntilExpiry} days`,
        reasonAr: `ينتهي المستند خلال ${daysUntilExpiry} يوماً`,
        requiresConfirmation: true,
        expiryWarning: true,
        daysUntilExpiry,
      };
    }
  }
  
  // Check conditional reuse rules
  const rule = CONDITIONAL_REUSE_RULES[document.documentType];
  if (rule) {
    // Check max age rule
    if (rule.maxAge) {
      const uploadDate = new Date(document.uploadedAt);
      const daysSinceUpload = daysBetween(now, uploadDate);
      
      if (daysSinceUpload > rule.maxAge) {
        return {
          isEligible: false,
          reason: `Document is too old (uploaded ${daysSinceUpload} days ago, max ${rule.maxAge} days)`,
          reasonAr: `المستند قديم جداً (تم رفعه منذ ${daysSinceUpload} يوماً، الحد الأقصى ${rule.maxAge} يوماً)`,
          requiresConfirmation: false,
        };
      }
      
      // Warning if approaching max age
      const daysRemaining = rule.maxAge - daysSinceUpload;
      if (daysRemaining <= (rule.warningThreshold || 60)) {
        return {
          isEligible: true,
          reason: `Document validity expires in ${daysRemaining} days`,
          reasonAr: `تنتهي صلاحية المستند خلال ${daysRemaining} يوماً`,
          requiresConfirmation: true,
          expiryWarning: true,
          daysUntilExpiry: daysRemaining,
        };
      }
    }
    
    // Require confirmation for conditional documents
    if (rule.requiresConfirmation) {
      return {
        isEligible: true,
        requiresConfirmation: true,
      };
    }
  }
  
  // Check if always requires confirmation
  if (ALWAYS_CONFIRM_TYPES.includes(document.documentType)) {
    return {
      isEligible: true,
      requiresConfirmation: true,
    };
  }
  
  // Document is eligible without special conditions
  return {
    isEligible: true,
    requiresConfirmation: false,
  };
}

/**
 * Get all documents that can be reused for a specific document type requirement
 */
export function getEligibleDocumentsForReuse(
  accountDocuments: AccountDocument[],
  requiredDocumentType: string,
  applicationContext?: { trackId: string; productId?: string }
): Array<{ document: AccountDocument; validation: ReuseValidationResult }> {
  return accountDocuments
    .filter(doc => doc.documentType === requiredDocumentType)
    .map(doc => ({
      document: doc,
      validation: validateDocumentForReuse(doc, applicationContext),
    }))
    .filter(result => result.validation.isEligible);
}

/**
 * Map legacy document types to new account document types
 */
export function mapLegacyToAccountDocumentType(legacyType: string): string | null {
  const mapping: Record<string, string> = {
    'national_id': 'ind_national_id',
    'cv': 'ind_cv',
    'training_certificate': 'ind_training_certificate',
    'kawader_certificate': 'ind_kawader_certificate',
    'educational_certificate': 'ind_academic_certificate',
    'experience_certificate': 'ind_experience_certificate',
    'nebosh_certificate': 'ind_nebosh_certificate',
  };
  return mapping[legacyType] || null;
}

/**
 * Check if a document type is conditionally reusable
 */
export function isConditionallyReusable(documentType: string): boolean {
  return Object.keys(CONDITIONAL_REUSE_RULES).includes(documentType);
}
