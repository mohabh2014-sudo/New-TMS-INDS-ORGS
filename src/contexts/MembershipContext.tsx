import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { getTierForTrack, getTierConfig, TierName, TierConfig } from '@/lib/tierConfig';

export type AccreditationStatus = 'ACTIVE' | 'EXPIRED' | 'REVOKED';

export interface MemberAccreditation {
  trackId: string;
  status: AccreditationStatus;
  validityStart: string; // ISO date
  validityEnd: string;   // ISO date
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actor: string;
  entityType: 'accreditation' | 'tier';
  entityId: string;
  action: string;
  before: string | null;
  after: string | null;
}

interface MembershipContextType {
  membershipId: string;
  accreditations: MemberAccreditation[];
  displayCardTier: TierName | null;
  displayTierConfig: TierConfig | null;
  auditLog: AuditLogEntry[];
  updateAccreditationStatus: (trackId: string, newStatus: AccreditationStatus) => void;
}

const MembershipContext = createContext<MembershipContextType | undefined>(undefined);

// Mock data: demo user with 2 active accreditations
const initialAccreditations: MemberAccreditation[] = [
  {
    trackId: 'osh-engineer',
    status: 'ACTIVE',
    validityStart: '2024-06-01',
    validityEnd: '2027-06-01',
  },
  {
    trackId: 'kawader-professional',
    status: 'ACTIVE',
    validityStart: '2024-03-15',
    validityEnd: '2027-03-15',
  },
];

function generateId(): string {
  return Math.random().toString(36).substring(2, 10);
}

export function MembershipProvider({ children }: { children: ReactNode }) {
  const membershipId = 'MEM-A1B2C3';
  const [accreditations, setAccreditations] = useState<MemberAccreditation[]>(initialAccreditations);
  const [displayCardTier, setDisplayCardTier] = useState<TierName | null>(null);
  const [auditLog, setAuditLog] = useState<AuditLogEntry[]>([]);

  const recalculateDisplayTier = useCallback(() => {
    const now = new Date();
    const activeAccreditations = accreditations.filter(
      a => a.status === 'ACTIVE' && new Date(a.validityEnd) >= now
    );

    if (activeAccreditations.length === 0) {
      return null;
    }

    let highestTier: TierName | null = null;
    let highestRank = 0;

    for (const acc of activeAccreditations) {
      const tier = getTierForTrack(acc.trackId);
      if (tier) {
        const config = getTierConfig(tier);
        if (config.rank > highestRank) {
          highestRank = config.rank;
          highestTier = tier;
        }
      }
    }

    return highestTier;
  }, [accreditations]);

  useEffect(() => {
    const newTier = recalculateDisplayTier();
    if (newTier !== displayCardTier) {
      // Audit log tier change
      setAuditLog(prev => [
        ...prev,
        {
          id: generateId(),
          timestamp: new Date().toISOString(),
          actor: 'system',
          entityType: 'tier',
          entityId: membershipId,
          action: 'TIER_CHANGE',
          before: displayCardTier,
          after: newTier,
        },
      ]);
      setDisplayCardTier(newTier);
    }
  }, [recalculateDisplayTier, displayCardTier, membershipId]);

  const updateAccreditationStatus = useCallback((trackId: string, newStatus: AccreditationStatus) => {
    setAccreditations(prev => {
      const updated = prev.map(a => {
        if (a.trackId === trackId) {
          // Audit log
          setAuditLog(log => [
            ...log,
            {
              id: generateId(),
              timestamp: new Date().toISOString(),
              actor: 'system',
              entityType: 'accreditation',
              entityId: trackId,
              action: 'ACCREDITATION_UPDATE',
              before: a.status,
              after: newStatus,
            },
          ]);
          return { ...a, status: newStatus };
        }
        return a;
      });
      return updated;
    });
  }, []);

  const displayTierConfig = displayCardTier ? getTierConfig(displayCardTier) : null;

  return (
    <MembershipContext.Provider
      value={{
        membershipId,
        accreditations,
        displayCardTier,
        displayTierConfig,
        auditLog,
        updateAccreditationStatus,
      }}
    >
      {children}
    </MembershipContext.Provider>
  );
}

export function useMembership() {
  const context = useContext(MembershipContext);
  if (context === undefined) {
    throw new Error('useMembership must be used within a MembershipProvider');
  }
  return context;
}
