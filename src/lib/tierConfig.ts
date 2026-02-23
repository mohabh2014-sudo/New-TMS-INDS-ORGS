export type TierName = 'PLATINUM' | 'GOLD' | 'SILVER';

export interface TierConfig {
  name: TierName;
  rank: number;
  color: string;
  labelEn: string;
  labelAr: string;
  textColor: string;
  gradient: string;
  badgeBg: string;
}

const tierConfigs: Record<TierName, TierConfig> = {
  PLATINUM: {
    name: 'PLATINUM',
    rank: 3,
    color: '#FFFFCC',
    labelEn: 'Platinum',
    labelAr: 'بلاتيني',
    textColor: '#1a1a1a',
    gradient: 'linear-gradient(135deg, #FFFFCC 0%, #FFFAAD 50%, #FFFFCC 100%)',
    badgeBg: '#FFFFCC',
  },
  GOLD: {
    name: 'GOLD',
    rank: 2,
    color: '#D4A841',
    labelEn: 'Gold',
    labelAr: 'ذهبي',
    textColor: '#1a1a1a',
    gradient: 'linear-gradient(135deg, #D4A841 0%, #F5D780 25%, #C8962E 45%, #F5E6A3 65%, #B8860B 85%, #D4A841 100%)',
    badgeBg: '#F5D780',
  },
  SILVER: {
    name: 'SILVER',
    rank: 1,
    color: '#C00000',
    labelEn: 'Silver',
    labelAr: 'فضي',
    textColor: '#ffffff',
    gradient: 'linear-gradient(135deg, #C00000 0%, #9A0000 50%, #C00000 100%)',
    badgeBg: '#C00000',
  },
};

const trackTierMap: Record<string, TierName> = {
  'occupational-physician': 'PLATINUM',
  'osh-expert': 'PLATINUM',
  'osh-consultant': 'PLATINUM',
  'ergonomic-specialist': 'PLATINUM',

  'occupational-nurse': 'GOLD',
  'osh-engineer': 'GOLD',
  'osh-supervisor': 'GOLD',
  'osh-ms-auditor': 'GOLD',
  'osh-inspector': 'GOLD',
  'loss-evaluator': 'GOLD',
  'actuarial-analyst': 'GOLD',
  'incidents-lead-investigator': 'GOLD',

  'osh-trainer': 'SILVER',
  'incidents-investigator': 'SILVER',
  'osh-technician': 'SILVER',
  'kawader-professional': 'SILVER',
  'kawader-practitioner': 'SILVER',
};

export function getTierForTrack(trackId: string): TierName | null {
  return trackTierMap[trackId] || null;
}

export function getTierConfig(tierName: TierName): TierConfig {
  return tierConfigs[tierName];
}

export function getTierRank(trackId: string): number {
  const tier = getTierForTrack(trackId);
  if (!tier) return 0;
  return tierConfigs[tier].rank;
}

export function getAllTierConfigs(): Record<TierName, TierConfig> {
  return tierConfigs;
}
