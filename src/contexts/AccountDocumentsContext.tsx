import { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import { 
  DocumentOwnerType, 
  AccountDocumentType,
  getAllAccountDocuments,
  getDocumentTypeDefinition,
} from '@/lib/documentClassification';
import { validateDocumentForReuse, ReuseValidationResult } from '@/lib/documentReuseValidation';

// ============= TYPES =============

export interface DocumentFile {
  id: string;
  name: string;
  type: string;
  size: number;
  url?: string;
}

export interface DocumentAuditEntry {
  id: string;
  action: 'uploaded' | 'replaced' | 'invalidated' | 'reused' | 'restored';
  timestamp: Date;
  details?: string;
  applicationId?: string;
  performedBy: 'user' | 'admin' | 'system';
}

export interface AccountDocument {
  id: string;
  userId: string;
  ownerType: DocumentOwnerType;
  documentType: AccountDocumentType;
  documentTypeEn: string;
  documentTypeAr: string;
  scope: 'account';
  
  // File metadata
  file: DocumentFile | null;
  
  // Versioning
  version: number;
  uploadedAt: Date;
  originalUploadedAt: Date;
  
  // Validity tracking
  expiryDate?: Date;
  globallyInvalidated: boolean;
  invalidatedAt?: Date;
  invalidationReason?: string;
  
  // Audit trail
  auditLog: DocumentAuditEntry[];
}

// Application document reference (for linking to account documents)
export interface ApplicationDocumentReference {
  id: string;
  accountDocumentId: string;
  attachedAt: Date;
  documentVersionAtAttach: number;
  source: 'account' | 'application';
  
  // Application-specific review state (NEVER shared across applications)
  reviewStatus?: 'pending' | 'approved' | 'rejected';
  reviewNotes?: string;
  reviewedAt?: Date;
}

// Application-specific document (non-reusable)
export interface ApplicationSpecificDocument {
  id: string;
  documentType: string;
  documentTypeEn: string;
  documentTypeAr: string;
  file: DocumentFile | null;
  uploadedAt: Date;
  sourceApplicationId: string;
  isReusable: false;
  
  // Application-specific review state
  reviewStatus?: 'pending' | 'approved' | 'rejected';
  reviewNotes?: string;
  reviewedAt?: Date;
}

// ============= CONTEXT TYPE =============

interface AccountDocumentsContextType {
  // State
  accountDocuments: AccountDocument[];
  isLoading: boolean;
  
  // Document Management
  uploadAccountDocument: (
    userId: string,
    ownerType: DocumentOwnerType,
    documentType: AccountDocumentType,
    file: DocumentFile,
    expiryDate?: Date
  ) => AccountDocument;
  
  replaceAccountDocument: (
    documentId: string,
    newFile: DocumentFile,
    newExpiryDate?: Date
  ) => AccountDocument | null;
  
  getAccountDocuments: (userId: string, ownerType?: DocumentOwnerType) => AccountDocument[];
  getDocumentById: (documentId: string) => AccountDocument | undefined;
  getDocumentsByType: (userId: string, documentType: AccountDocumentType) => AccountDocument[];
  
  // Reuse Validation
  validateForReuse: (
    document: AccountDocument,
    applicationContext?: { trackId: string; productId?: string }
  ) => ReuseValidationResult;
  
  getEligibleDocumentsForType: (
    userId: string,
    documentType: AccountDocumentType,
    applicationContext?: { trackId: string; productId?: string }
  ) => Array<{ document: AccountDocument; validation: ReuseValidationResult }>;
  
  // Reuse Recording
  recordReuse: (documentId: string, applicationId: string) => void;
  
  // Admin Actions
  invalidateDocument: (documentId: string, reason: string) => void;
  restoreDocument: (documentId: string) => void;
  
  // Audit
  getDocumentAuditLog: (documentId: string) => DocumentAuditEntry[];
  getDocumentReuseHistory: (documentId: string) => DocumentAuditEntry[];
}

// ============= CONTEXT =============

const AccountDocumentsContext = createContext<AccountDocumentsContextType | undefined>(undefined);

// ============= MOCK DATA =============

const createMockAuditEntry = (
  action: DocumentAuditEntry['action'],
  timestamp: Date,
  details?: string,
  applicationId?: string
): DocumentAuditEntry => ({
  id: `audit-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
  action,
  timestamp,
  details,
  applicationId,
  performedBy: 'user',
});

const mockIndAccountDocuments: AccountDocument[] = [
  {
    id: 'acc-doc-ind-001',
    userId: 'user-1',
    ownerType: 'IND',
    documentType: 'ind_national_id',
    documentTypeEn: 'National ID',
    documentTypeAr: 'الهوية الوطنية',
    scope: 'account',
    file: {
      id: 'file-001',
      name: 'national_id_2024.pdf',
      type: 'application/pdf',
      size: 1024000,
      url: '/mock/national_id.pdf',
    },
    version: 2,
    uploadedAt: new Date('2024-01-15'),
    originalUploadedAt: new Date('2023-06-01'),
    expiryDate: new Date('2029-06-01'),
    globallyInvalidated: false,
    auditLog: [
      createMockAuditEntry('uploaded', new Date('2023-06-01'), 'Initial upload'),
      createMockAuditEntry('replaced', new Date('2024-01-15'), 'Updated with new ID'),
    ],
  },
  {
    id: 'acc-doc-ind-002',
    userId: 'user-1',
    ownerType: 'IND',
    documentType: 'ind_cv',
    documentTypeEn: 'CV / Resume',
    documentTypeAr: 'السيرة الذاتية',
    scope: 'account',
    file: {
      id: 'file-002',
      name: 'cv_ahmed_hassan.pdf',
      type: 'application/pdf',
      size: 512000,
    },
    version: 1,
    uploadedAt: new Date('2023-12-10'),
    originalUploadedAt: new Date('2023-12-10'),
    globallyInvalidated: false,
    auditLog: [
      createMockAuditEntry('uploaded', new Date('2023-12-10'), 'Initial upload'),
    ],
  },
  {
    id: 'acc-doc-ind-003',
    userId: 'user-1',
    ownerType: 'IND',
    documentType: 'ind_kawader_certificate',
    documentTypeEn: 'Kawader Certificate',
    documentTypeAr: 'شهادة كوادر',
    scope: 'account',
    file: {
      id: 'file-003',
      name: 'kawader_cert.pdf',
      type: 'application/pdf',
      size: 768000,
    },
    version: 1,
    uploadedAt: new Date('2023-11-05'),
    originalUploadedAt: new Date('2023-11-05'),
    expiryDate: new Date('2026-11-05'),
    globallyInvalidated: false,
    auditLog: [
      createMockAuditEntry('uploaded', new Date('2023-11-05'), 'Initial upload'),
      createMockAuditEntry('reused', new Date('2024-01-10'), 'Attached to application', 'app-12345'),
    ],
  },
  {
    id: 'acc-doc-ind-004',
    userId: 'user-1',
    ownerType: 'IND',
    documentType: 'ind_academic_certificate',
    documentTypeEn: 'Academic Certificate',
    documentTypeAr: 'الشهادة الأكاديمية',
    scope: 'account',
    file: {
      id: 'file-004',
      name: 'bachelor_degree.pdf',
      type: 'application/pdf',
      size: 1536000,
    },
    version: 1,
    uploadedAt: new Date('2023-08-20'),
    originalUploadedAt: new Date('2023-08-20'),
    globallyInvalidated: false,
    auditLog: [
      createMockAuditEntry('uploaded', new Date('2023-08-20'), 'Initial upload'),
    ],
  },
];

const mockOrgAccountDocuments: AccountDocument[] = [
  {
    id: 'acc-doc-org-001',
    userId: 'user-1',
    ownerType: 'ORG',
    documentType: 'org_cr_certificate',
    documentTypeEn: 'Commercial Registration',
    documentTypeAr: 'السجل التجاري',
    scope: 'account',
    file: {
      id: 'file-org-001',
      name: 'CR_2024.pdf',
      type: 'application/pdf',
      size: 2048000,
    },
    version: 1,
    uploadedAt: new Date('2023-12-01'),
    originalUploadedAt: new Date('2023-12-01'),
    expiryDate: new Date('2027-12-30'),
    globallyInvalidated: false,
    auditLog: [
      createMockAuditEntry('uploaded', new Date('2023-12-01'), 'Initial upload'),
    ],
  },
  {
    id: 'acc-doc-org-002',
    userId: 'user-1',
    ownerType: 'ORG',
    documentType: 'org_company_profile',
    documentTypeEn: 'Company Profile',
    documentTypeAr: 'ملف الشركة',
    scope: 'account',
    file: {
      id: 'file-org-002',
      name: 'company_profile.pdf',
      type: 'application/pdf',
      size: 5120000,
    },
    version: 2,
    uploadedAt: new Date('2024-01-20'),
    originalUploadedAt: new Date('2023-06-15'),
    globallyInvalidated: false,
    auditLog: [
      createMockAuditEntry('uploaded', new Date('2023-06-15'), 'Initial upload'),
      createMockAuditEntry('replaced', new Date('2024-01-20'), 'Updated with new branding'),
    ],
  },
  {
    id: 'acc-doc-org-003',
    userId: 'user-1',
    ownerType: 'ORG',
    documentType: 'org_insurance_certificate',
    documentTypeEn: 'Insurance Certificate',
    documentTypeAr: 'شهادة التأمين',
    scope: 'account',
    file: {
      id: 'file-org-003',
      name: 'insurance_2024.pdf',
      type: 'application/pdf',
      size: 1024000,
    },
    version: 1,
    uploadedAt: new Date('2024-01-01'),
    originalUploadedAt: new Date('2024-01-01'),
    expiryDate: new Date('2025-01-01'),
    globallyInvalidated: false,
    auditLog: [
      createMockAuditEntry('uploaded', new Date('2024-01-01'), 'Initial upload'),
    ],
  },
];

// ============= PROVIDER =============

export function AccountDocumentsProvider({ children }: { children: ReactNode }) {
  const [accountDocuments, setAccountDocuments] = useState<AccountDocument[]>([
    ...mockIndAccountDocuments,
    ...mockOrgAccountDocuments,
  ]);
  const [isLoading] = useState(false);

  // Generate unique ID
  const generateId = () => `acc-doc-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

  // Upload new account document
  const uploadAccountDocument = useCallback((
    userId: string,
    ownerType: DocumentOwnerType,
    documentType: AccountDocumentType,
    file: DocumentFile,
    expiryDate?: Date
  ): AccountDocument => {
    const definition = getDocumentTypeDefinition(documentType);
    const now = new Date();
    
    const newDocument: AccountDocument = {
      id: generateId(),
      userId,
      ownerType,
      documentType,
      documentTypeEn: definition?.labelEn || documentType,
      documentTypeAr: definition?.labelAr || documentType,
      scope: 'account',
      file,
      version: 1,
      uploadedAt: now,
      originalUploadedAt: now,
      expiryDate,
      globallyInvalidated: false,
      auditLog: [
        createMockAuditEntry('uploaded', now, 'Initial upload'),
      ],
    };

    setAccountDocuments(prev => [...prev, newDocument]);
    return newDocument;
  }, []);

  // Replace existing document (new version)
  const replaceAccountDocument = useCallback((
    documentId: string,
    newFile: DocumentFile,
    newExpiryDate?: Date
  ): AccountDocument | null => {
    let updatedDoc: AccountDocument | null = null;
    
    setAccountDocuments(prev => prev.map(doc => {
      if (doc.id === documentId) {
        const now = new Date();
        updatedDoc = {
          ...doc,
          file: newFile,
          version: doc.version + 1,
          uploadedAt: now,
          expiryDate: newExpiryDate || doc.expiryDate,
          auditLog: [
            ...doc.auditLog,
            createMockAuditEntry('replaced', now, `Version ${doc.version + 1} uploaded`),
          ],
        };
        return updatedDoc;
      }
      return doc;
    }));

    return updatedDoc;
  }, []);

  // Get documents by user
  const getAccountDocuments = useCallback((
    userId: string,
    ownerType?: DocumentOwnerType
  ): AccountDocument[] => {
    return accountDocuments.filter(doc => {
      if (doc.userId !== userId) return false;
      if (ownerType && doc.ownerType !== ownerType) return false;
      return true;
    });
  }, [accountDocuments]);

  // Get document by ID
  const getDocumentById = useCallback((documentId: string): AccountDocument | undefined => {
    return accountDocuments.find(doc => doc.id === documentId);
  }, [accountDocuments]);

  // Get documents by type
  const getDocumentsByType = useCallback((
    userId: string,
    documentType: AccountDocumentType
  ): AccountDocument[] => {
    return accountDocuments.filter(
      doc => doc.userId === userId && doc.documentType === documentType
    );
  }, [accountDocuments]);

  // Validate document for reuse
  const validateForReuse = useCallback((
    document: AccountDocument,
    applicationContext?: { trackId: string; productId?: string }
  ): ReuseValidationResult => {
    return validateDocumentForReuse(document, applicationContext);
  }, []);

  // Get eligible documents for a type
  const getEligibleDocumentsForType = useCallback((
    userId: string,
    documentType: AccountDocumentType,
    applicationContext?: { trackId: string; productId?: string }
  ): Array<{ document: AccountDocument; validation: ReuseValidationResult }> => {
    const docs = getDocumentsByType(userId, documentType);
    return docs
      .map(doc => ({
        document: doc,
        validation: validateForReuse(doc, applicationContext),
      }))
      .filter(result => result.validation.isEligible);
  }, [getDocumentsByType, validateForReuse]);

  // Record document reuse
  const recordReuse = useCallback((documentId: string, applicationId: string) => {
    setAccountDocuments(prev => prev.map(doc => {
      if (doc.id === documentId) {
        return {
          ...doc,
          auditLog: [
            ...doc.auditLog,
            createMockAuditEntry('reused', new Date(), `Attached to application`, applicationId),
          ],
        };
      }
      return doc;
    }));
  }, []);

  // Admin: Invalidate document
  const invalidateDocument = useCallback((documentId: string, reason: string) => {
    const now = new Date();
    setAccountDocuments(prev => prev.map(doc => {
      if (doc.id === documentId) {
        return {
          ...doc,
          globallyInvalidated: true,
          invalidatedAt: now,
          invalidationReason: reason,
          auditLog: [
            ...doc.auditLog,
            {
              ...createMockAuditEntry('invalidated', now, reason),
              performedBy: 'admin' as const,
            },
          ],
        };
      }
      return doc;
    }));
  }, []);

  // Admin: Restore document
  const restoreDocument = useCallback((documentId: string) => {
    setAccountDocuments(prev => prev.map(doc => {
      if (doc.id === documentId) {
        return {
          ...doc,
          globallyInvalidated: false,
          invalidatedAt: undefined,
          invalidationReason: undefined,
          auditLog: [
            ...doc.auditLog,
            {
              ...createMockAuditEntry('restored', new Date(), 'Document restored by admin'),
              performedBy: 'admin' as const,
            },
          ],
        };
      }
      return doc;
    }));
  }, []);

  // Get audit log for document
  const getDocumentAuditLog = useCallback((documentId: string): DocumentAuditEntry[] => {
    const doc = getDocumentById(documentId);
    return doc?.auditLog || [];
  }, [getDocumentById]);

  // Get reuse history for document
  const getDocumentReuseHistory = useCallback((documentId: string): DocumentAuditEntry[] => {
    const doc = getDocumentById(documentId);
    return doc?.auditLog.filter(entry => entry.action === 'reused') || [];
  }, [getDocumentById]);

  const value: AccountDocumentsContextType = {
    accountDocuments,
    isLoading,
    uploadAccountDocument,
    replaceAccountDocument,
    getAccountDocuments,
    getDocumentById,
    getDocumentsByType,
    validateForReuse,
    getEligibleDocumentsForType,
    recordReuse,
    invalidateDocument,
    restoreDocument,
    getDocumentAuditLog,
    getDocumentReuseHistory,
  };

  return (
    <AccountDocumentsContext.Provider value={value}>
      {children}
    </AccountDocumentsContext.Provider>
  );
}

export function useAccountDocuments() {
  const context = useContext(AccountDocumentsContext);
  if (context === undefined) {
    throw new Error('useAccountDocuments must be used within an AccountDocumentsProvider');
  }
  return context;
}

// Re-export types for convenience
export type { ReuseValidationResult };
export { getAllAccountDocuments, getDocumentTypeDefinition };
