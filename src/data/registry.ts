import { Question, TestPack } from '../types/qudrat';
import { PACK_94 } from './packs/pack-94';
import { PACK_95 } from './packs/pack-95';
import { PACK_96 } from './packs/pack-96';
import { PACK_97 } from './packs/pack-97';
import { PACK_98 } from './packs/pack-98';
import { PACK_99 } from './packs/pack-99';
import { PACK_100 } from './packs/pack-100';

export const REGISTERED_PACKS: TestPack[] = [PACK_94, PACK_95, PACK_96, PACK_97, PACK_98, PACK_99, PACK_100];

const CUSTOM_PACKS_KEY = 'qudrat_custom_packs_v1';

export function loadCustomPacks(): TestPack[] {
  try {
    const raw = localStorage.getItem(CUSTOM_PACKS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCustomPacks(packs: TestPack[]): void {
  try {
    localStorage.setItem(CUSTOM_PACKS_KEY, JSON.stringify(packs));
  } catch {
    // Ignore storage quota errors
  }
}

export function flattenPacksQuestions(packs: TestPack[]): Question[] {
  return packs.flatMap((p) => p.questions);
}
