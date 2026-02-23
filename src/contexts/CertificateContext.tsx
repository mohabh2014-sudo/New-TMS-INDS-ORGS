import { createContext, useContext, useState, ReactNode } from 'react';

export interface OrganizationCertificateInfo {
  nameEn: string;
  nameAr: string;
  crNumber: string;
  crExpiry: string;
  region: string;
  city: string;
}

export interface AuthorizedPersonInfo {
  name: string;
  nameAr?: string;
  position: string;
  positionAr?: string;
  email?: string;
}

export interface Certificate {
  id: string;
  applicationId: string;
  userId: string;
  trackId: string;
  holderName: string;
  holderNameAr: string;
  certificateNumber: string;
  issueDate: Date;
  expiryDate: Date;
  status: 'active' | 'expired' | 'revoked';
  verificationCode: string;
  qrCodeUrl?: string;
  
  // Organization-specific fields
  certificateType: 'individual' | 'organization';
  organizationInfo?: OrganizationCertificateInfo;
  authorizedPerson?: AuthorizedPersonInfo;
  organizationTrackId?: string;
  organizationTrackNameEn?: string;
  organizationTrackNameAr?: string;
  
  // Renewal tracking fields
  renewalCount?: number;
  renewedAt?: Date;
  previousCertificateNumbers?: string[];
}

interface CertificateContextType {
  certificates: Certificate[];
  createCertificate: (applicationId: string, userId: string, trackId: string, holderName: string, holderNameAr: string) => Certificate;
  createOrganizationCertificate: (
    applicationId: string,
    userId: string,
    organizationTrackId: string,
    organizationInfo: OrganizationCertificateInfo,
    authorizedPerson: AuthorizedPersonInfo,
    trackNameEn: string,
    trackNameAr: string,
    validityYears?: number
  ) => Certificate;
  getCertificateByApplication: (applicationId: string) => Certificate | undefined;
  getCertificatesByUser: (userId: string) => Certificate[];
  getIndividualCertificatesByUser: (userId: string) => Certificate[];
  getCertificateById: (id: string) => Certificate | undefined;
  verifyCertificate: (verificationCode: string) => Certificate | undefined;
  downloadCertificate: (id: string) => void;
  renewCertificate: (certificateId: string, validityYears?: number) => Certificate | null;
  getOrgCertificateByTrackId: (trackId: string) => Certificate | undefined;
}

const CertificateContext = createContext<CertificateContextType | undefined>(undefined);

export function CertificateProvider({ children }: { children: ReactNode }) {
  const [certificates, setCertificates] = useState<Certificate[]>([
    // Mock organization certificate with approaching expiry for testing renewal flow
    {
      id: 'cert-org-expiring',
      applicationId: 'app-org-mock',
      userId: 'user-1',
      trackId: 'consulting-firm',
      holderName: 'Al-Salama Safety Consulting Co.',
      holderNameAr: 'شركة السلامة للاستشارات',
      certificateNumber: 'NCOSH-ORG-2023-0042',
      issueDate: new Date('2023-02-15'),
      expiryDate: new Date('2026-02-15'), // ~34 days from now (approaching expiry)
      status: 'active',
      verificationCode: 'NCOSH-ORG-VERIFY-2023',
      certificateType: 'organization',
      organizationInfo: {
        nameEn: 'Al-Salama Safety Consulting Co.',
        nameAr: 'شركة السلامة للاستشارات',
        crNumber: '1012345678',
        crExpiry: '2027-06-30',
        region: 'Riyadh',
        city: 'Riyadh',
      },
      authorizedPerson: {
        name: 'Eng. Ahmed Al-Qahtani',
        nameAr: 'م. أحمد القحطاني',
        position: 'CEO',
        positionAr: 'الرئيس التنفيذي',
        email: 'ahmed@alsalama.sa',
      },
      organizationTrackId: 'consulting-firm',
      organizationTrackNameEn: 'OSH Consulting Firm Accreditation',
      organizationTrackNameAr: 'اعتماد شركات استشارات السلامة والصحة المهنية',
      renewalCount: 0,
    },
    // Mock individual certificate with approaching expiry for testing renewal flow
    {
      id: 'cert-individual-expiring',
      applicationId: 'app-individual-mock',
      userId: 'user-1',
      trackId: 'osh-engineer',
      holderName: 'Mohammed Abdullah Al-Rashid',
      holderNameAr: 'محمد عبدالله الراشد',
      certificateNumber: 'NCOSH-2023-0156',
      issueDate: new Date('2023-02-20'),
      expiryDate: new Date('2026-02-20'), // ~39 days from now (approaching expiry)
      status: 'active',
      verificationCode: 'NCOSH-IND-VERIFY-2023',
      certificateType: 'individual',
      renewalCount: 0,
    },
    // Mock Kawader certificate for demo
    {
      id: 'cert-kawader-demo',
      applicationId: 'app-kawader-mock',
      userId: 'user-1',
      trackId: 'kawader-professional',
      holderName: 'Mohammed Abdullah Al-Rashid',
      holderNameAr: 'محمد عبدالله الراشد',
      certificateNumber: 'NCOSH-KWD-2024-0078',
      issueDate: new Date('2024-06-01'),
      expiryDate: new Date('2027-06-01'),
      status: 'active',
      verificationCode: 'NCOSH-KWD-VERIFY-2024',
      certificateType: 'individual',
      renewalCount: 0,
    }
  ]);

  const generateVerificationCode = () => {
    return `NCOSH-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
  };

  const generateCertificateNumber = (isOrganization: boolean = false) => {
    const year = new Date().getFullYear();
    const sequence = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return isOrganization ? `NCOSH-ORG-${year}-${sequence}` : `NCOSH-${year}-${sequence}`;
  };

  const createCertificate = (
    applicationId: string, 
    userId: string, 
    trackId: string, 
    holderName: string,
    holderNameAr: string
  ): Certificate => {
    const issueDate = new Date();
    const expiryDate = new Date();
    expiryDate.setFullYear(expiryDate.getFullYear() + 3); // 3 years validity

    const certificate: Certificate = {
      id: `cert-${Date.now()}`,
      applicationId,
      userId,
      trackId,
      holderName,
      holderNameAr,
      certificateNumber: generateCertificateNumber(false),
      issueDate,
      expiryDate,
      status: 'active',
      verificationCode: generateVerificationCode(),
      certificateType: 'individual',
    };
    
    setCertificates(prev => [...prev, certificate]);
    return certificate;
  };

  const createOrganizationCertificate = (
    applicationId: string,
    userId: string,
    organizationTrackId: string,
    organizationInfo: OrganizationCertificateInfo,
    authorizedPerson: AuthorizedPersonInfo,
    trackNameEn: string,
    trackNameAr: string,
    validityYears: number = 3
  ): Certificate => {
    const issueDate = new Date();
    const expiryDate = new Date();
    expiryDate.setFullYear(expiryDate.getFullYear() + validityYears);

    const certificate: Certificate = {
      id: `cert-org-${Date.now()}`,
      applicationId,
      userId,
      trackId: organizationTrackId,
      holderName: organizationInfo.nameEn,
      holderNameAr: organizationInfo.nameAr,
      certificateNumber: generateCertificateNumber(true),
      issueDate,
      expiryDate,
      status: 'active',
      verificationCode: generateVerificationCode(),
      certificateType: 'organization',
      organizationInfo,
      authorizedPerson,
      organizationTrackId,
      organizationTrackNameEn: trackNameEn,
      organizationTrackNameAr: trackNameAr,
    };
    
    setCertificates(prev => [...prev, certificate]);
    return certificate;
  };

  const getCertificateByApplication = (applicationId: string) => {
    return certificates.find(c => c.applicationId === applicationId);
  };

  const getCertificatesByUser = (userId: string) => {
    return certificates.filter(c => c.userId === userId);
  };

  const getIndividualCertificatesByUser = (userId: string) => {
    return certificates.filter(c => c.userId === userId && c.certificateType === 'individual');
  };

  const getCertificateById = (id: string) => {
    return certificates.find(c => c.id === id);
  };

  const verifyCertificate = (verificationCode: string) => {
    return certificates.find(c => c.verificationCode === verificationCode);
  };

  const downloadCertificate = (id: string) => {
    const certificate = getCertificateById(id);
    if (!certificate) return;

    // In a real app, this would generate a PDF
    console.log('Downloading certificate:', certificate.certificateNumber);
    
    // Mock download - create a simple text file for demo
    const content = `
NCOSH Certificate
=================
Certificate Number: ${certificate.certificateNumber}
Holder: ${certificate.holderName}
Issue Date: ${certificate.issueDate.toLocaleDateString()}
Expiry Date: ${certificate.expiryDate.toLocaleDateString()}
Verification Code: ${certificate.verificationCode}
    `;
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `certificate-${certificate.certificateNumber}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const renewCertificate = (certificateId: string, validityYears: number = 3): Certificate | null => {
    const certificate = getCertificateById(certificateId);
    if (!certificate) return null;
    
    const newExpiryDate = new Date(certificate.expiryDate);
    newExpiryDate.setFullYear(newExpiryDate.getFullYear() + validityYears);
    
    const renewalCount = (certificate.renewalCount || 0) + 1;
    const previousNumbers = [...(certificate.previousCertificateNumbers || []), certificate.certificateNumber];
    const newCertNumber = `${certificate.certificateNumber.split('-R')[0]}-R${renewalCount}`;
    
    const updatedCertificate: Certificate = {
      ...certificate,
      certificateNumber: newCertNumber,
      expiryDate: newExpiryDate,
      renewedAt: new Date(),
      renewalCount,
      previousCertificateNumbers: previousNumbers,
      status: 'active',
    };
    
    setCertificates(prev => prev.map(c => 
      c.id === certificateId ? updatedCertificate : c
    ));
    
    return updatedCertificate;
  };

  const getOrgCertificateByTrackId = (trackId: string): Certificate | undefined => {
    return certificates.find(
      c => c.certificateType === 'organization' && c.organizationTrackId === trackId && c.status === 'active'
    );
  };

  return (
    <CertificateContext.Provider value={{
      certificates,
      createCertificate,
      createOrganizationCertificate,
      getCertificateByApplication,
      getCertificatesByUser,
      getIndividualCertificatesByUser,
      getCertificateById,
      verifyCertificate,
      downloadCertificate,
      renewCertificate,
      getOrgCertificateByTrackId,
    }}>
      {children}
    </CertificateContext.Provider>
  );
}

export function useCertificate() {
  const context = useContext(CertificateContext);
  if (context === undefined) {
    throw new Error('useCertificate must be used within a CertificateProvider');
  }
  return context;
}
