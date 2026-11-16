import { Tier, TierConfig } from './types';

export const TIERS: Record<Tier, TierConfig> = {
  Bronze: {
    name: 'Bronze',
    minOvr: 0,
    maxOvr: 64,
    frameColor: '#C8956C',
    textColor: '#3a2717',
    glowColor: 'rgba(190, 120, 60, 0.45)',
    gradient: 'linear-gradient(135deg, #dfa87e 0%, #C8956C 35%, #9d6e42 70%, #704723 100%)',
    badgeBg: 'rgba(200, 149, 108, 0.18)',
  },
  Silver: {
    name: 'Silver',
    minOvr: 65,
    maxOvr: 74,
    frameColor: '#D6DCE6',
    textColor: '#242a32',
    glowColor: 'rgba(170, 188, 210, 0.5)',
    gradient: 'linear-gradient(135deg, #f0f4f8 0%, #D6DCE6 30%, #adb6c4 70%, #7b8594 100%)',
    badgeBg: 'rgba(214, 220, 230, 0.18)',
  },
  Gold: {
    name: 'Gold',
    minOvr: 75,
    maxOvr: 89,
    frameColor: '#F5D076',
    textColor: '#3e3208',
    glowColor: 'rgba(225, 185, 80, 0.55)',
    gradient: 'linear-gradient(135deg, #fce59e 0%, #F5D076 30%, #dba73b 70%, #aa771c 100%)',
    badgeBg: 'rgba(245, 208, 118, 0.18)',
  },
  Legend: {
    name: 'Legend',
    minOvr: 90,
    maxOvr: 99,
    frameColor: '#F3D680',
    textColor: '#362b08',
    glowColor: 'rgba(243, 213, 128, 0.65)',
    gradient: 'linear-gradient(135deg, #fff2be 0%, #F3D680 25%, #e5b842 50%, #C4962A 75%, #8c630e 100%)',
    badgeBg: 'rgba(243, 214, 128, 0.25)',
  },
};

export function getTier(ovr: number): TierConfig {
  if (ovr >= 90) return TIERS.Legend;
  if (ovr >= 75) return TIERS.Gold;
  if (ovr >= 65) return TIERS.Silver;
  return TIERS.Bronze;
}
