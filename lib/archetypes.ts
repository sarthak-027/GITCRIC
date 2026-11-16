import { CardStats, PlayerArchetype } from './types';

export function determineArchetype(
  stats: CardStats,
  languageCount: number
): PlayerArchetype {
  const { bat, bwl, fld, fit, spd, exp, ovr } = stats;

  // Check from most specific/prestigious to general
  if (ovr >= 92) {
    return {
      name: 'Captain Cool',
      description: 'Leads from the front with unflappable calm and elite consistency under pressure.',
    };
  }

  if (fld >= bat && fld >= bwl && languageCount >= 6) {
    return {
      name: 'Magician',
      description: 'A polyglot magician pulling off impossible saves across repos and languages.',
    };
  }

  if (bat >= bwl && spd > 80) {
    return {
      name: 'Hitman',
      description: 'An explosive boundary-hitter turning every commit into high-impact maximums.',
    };
  }

  if (bat >= bwl && fit > 75) {
    return {
      name: 'The Wall',
      description: 'A patient, unyielding run accumulator who never gets out, defending the codebase.',
    };
  }

  if (bwl >= bat && exp > 80) {
    return {
      name: 'Spin Wizard',
      description: 'A veteran tactical master with deep knowledge who spins webs around complex bugs.',
    };
  }

  if (bat > 70 && bwl > 70) {
    return {
      name: 'All-rounder',
      description: 'Dominates with both bat and ball, winning matches in all conditions across formats.',
    };
  }

  if (spd >= bat && spd >= bwl && spd >= fld) {
    return {
      name: 'Express Pace',
      description: 'Blistering pace merchant who ships commits and features at lightning velocity.',
    };
  }

  if (fit >= bat && fit >= bwl) {
    return {
      name: 'The Anchor',
      description: 'Rock-solid stamina and unbroken streaks, holding the entire pipeline together.',
    };
  }

  if (bwl >= bat) {
    return {
      name: 'Spell Master',
      description: 'Dissects issues with surgical precision, taking wickets when the team needs it most.',
    };
  }

  return {
    name: 'Top Order Maestro',
    description: 'A disciplined craftsperson whose code anchors repositories and drives the team forward.',
  };
}
