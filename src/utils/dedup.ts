import {
  CHOICE_KEYS,
  NormalizedPackManifest,
  NormalizedQuestion,
  PackSlotRef,
  Question,
  QuestionAppearance,
  SimilarityRelationType,
  TestPack,
  UnifiedBankState,
} from '../types/qudrat';
import { normalizeArabic } from './arabicNumbers';

export interface DuplicatePair {
  primaryId: string;
  duplicateId: string;
  primaryNumber: number;
  duplicateNumber: number;
  similarity: number;
  reason: 'exact_fingerprint' | 'high_similarity';
}

export interface StimulusGroupSummary {
  groupId: string;
  diagramId?: string;
  questionIds: string[];
  questionNumbers: number[];
}

export interface BankAuditReport {
  totalQuestions: number;
  uniqueCount: number;
  exactDuplicates: DuplicatePair[];
  nearDuplicates: DuplicatePair[];
  stimulusGroups: StimulusGroupSummary[];
  categoryCounts: Record<string, number>;
  subSkillCount: number;
  dedupProtectionRate: number;
}

export interface IncomingMergeResult {
  accepted: Question[];
  blockedDuplicates: Array<{
    incoming: Question;
    matchedExistingId: string;
    originPackCode: string;
    originNumber: number;
    allAppearances: QuestionAppearance[];
    similarity: number;
    reason: 'exact_fingerprint' | 'high_similarity';
  }>;
  similarWarnings: Array<{
    incoming: Question;
    matchedExistingId: string;
    matchedOriginCode: string;
    matchedOriginNumber: number;
    similarity: number;
    relation: SimilarityRelationType;
    reasonAr: string;
  }>;
}

function fnv1aHash(str: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, '0');
}

function canonicalMathString(text: string): string {
  return normalizeArabic(text).replace(/\s+/g, ' ').trim();
}

/**
 * Masks all numeric values (integers and decimals) with `#` to reveal
 * structural / wording templates for detecting "changed numbers" variants.
 */
export function maskNumbers(text: string): string {
  return normalizeArabic(text)
    .replace(/\d+(\.\d+)?/g, '#')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Computes a deterministic canonical fingerprint for a Qudrat question
 * using normalized prompt, comparison values, diagram ID, and sorted normalized choices.
 */
export function getQuestionFingerprint(q: Question): string {
  const normPrompt = canonicalMathString(q.prompt);
  const normComp = q.comparisonValues
    ? `${canonicalMathString(q.comparisonValues.first)}|${canonicalMathString(q.comparisonValues.second)}`
    : '';
  const normChoices = CHOICE_KEYS.map((k) => canonicalMathString(q.choices[k] ?? ''))
    .sort()
    .join('||');
  const normDiagram = q.diagramId ?? '';
  const signature = `${normPrompt}##${normComp}##${normDiagram}##${normChoices}`;
  return `fp-${fnv1aHash(signature)}`;
}

function getTokens(text: string): Set<string> {
  const norm = normalizeArabic(text);
  const tokens = norm.split(' ').filter((t) => t.length > 0);
  return new Set(tokens);
}

function getBigrams(text: string): Set<string> {
  const compact = normalizeArabic(text).replace(/\s+/g, '');
  const set = new Set<string>();
  for (let i = 0; i < compact.length - 1; i++) {
    set.add(compact.slice(i, i + 2));
  }
  return set;
}

function jaccard(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 && b.size === 0) return 1;
  if (a.size === 0 || b.size === 0) return 0;
  let inter = 0;
  for (const item of a) {
    if (b.has(item)) inter++;
  }
  const union = a.size + b.size - inter;
  return union === 0 ? 0 : inter / union;
}

interface QuestionFeatures {
  tokens: Set<string>;
  bigrams: Set<string>;
  choices: Set<string>;
  maskedTokens: Set<string>;
  maskedBigrams: Set<string>;
}

const FEATURES_CACHE = new WeakMap<Question, QuestionFeatures>();

function getQuestionFeatures(q: Question): QuestionFeatures {
  const cached = FEATURES_CACHE.get(q);
  if (cached) return cached;

  const rawText = `${q.prompt} ${q.comparisonValues?.first ?? ''} ${q.comparisonValues?.second ?? ''}`;
  const tokens = getTokens(rawText);
  const bigrams = getBigrams(rawText);
  const choices = new Set(CHOICE_KEYS.map((k) => normalizeArabic(q.choices[k] ?? '')));

  const masked = maskNumbers(rawText);
  const maskedTokens = new Set(masked.split(' ').filter(Boolean));
  const maskedBigrams = new Set<string>();
  const compactMasked = masked.replace(/\s+/g, '');
  for (let i = 0; i < compactMasked.length - 1; i++) {
    maskedBigrams.add(compactMasked.slice(i, i + 2));
  }

  const features: QuestionFeatures = {
    tokens,
    bigrams,
    choices,
    maskedTokens,
    maskedBigrams,
  };
  FEATURES_CACHE.set(q, features);
  return features;
}

/**
 * Computes weighted similarity [0..1] between two questions combining
 * token overlap, character bigrams, and choice set overlap.
 */
export function computeQuestionSimilarity(a: Question, b: Question): number {
  const fA = getQuestionFeatures(a);
  const fB = getQuestionFeatures(b);

  const tokenSim = jaccard(fA.tokens, fB.tokens);
  const bigramSim = jaccard(fA.bigrams, fB.bigrams);
  const choiceSim = jaccard(fA.choices, fB.choices);

  const diagramBonus = a.diagramId && b.diagramId && a.diagramId === b.diagramId ? 0.08 : 0;
  const raw = tokenSim * 0.48 + bigramSim * 0.34 + choiceSim * 0.18 + diagramBonus;
  return Math.min(1, Number(raw.toFixed(3)));
}

/**
 * Computes wording/template similarity ignoring numeric values so questions
 * with changed numbers (e.g. different speed/time/angles) are recognized.
 */
export function computeTemplateSimilarity(a: Question, b: Question): number {
  const fA = getQuestionFeatures(a);
  const fB = getQuestionFeatures(b);
  return Number(
    (jaccard(fA.maskedTokens, fB.maskedTokens) * 0.55 + jaccard(fA.maskedBigrams, fB.maskedBigrams) * 0.45).toFixed(3)
  );
}

function classifySimilarityRelation(
  a: Question,
  b: Question
): { relation: SimilarityRelationType; similarity: number; reasonAr: string } | null {
  const sameDiagram =
    Boolean(a.diagramId && b.diagramId && a.diagramId === b.diagramId) ||
    Boolean(a.stimulusGroupId && b.stimulusGroupId && a.stimulusGroupId === b.stimulusGroupId);
  const rawSim = computeQuestionSimilarity(a, b);
  const templateSim = computeTemplateSimilarity(a, b);

  if (sameDiagram) {
    return {
      relation: 'same_diagram',
      similarity: Math.max(rawSim, 0.78),
      reasonAr: 'يشتركان في نفس الرسم الهندسي/البياني',
    };
  }

  if (a.category === b.category && templateSim >= 0.78 && rawSim < 0.92) {
    return {
      relation: 'changed_numbers',
      similarity: Math.max(rawSim, Number((templateSim * 0.92).toFixed(3))),
      reasonAr: 'نفس الفكرة والصياغة بتغيير الأرقام',
    };
  }

  if (a.category === b.category && a.subSkill === b.subSkill && rawSim >= 0.52) {
    return {
      relation: 'similar_concept',
      similarity: rawSim,
      reasonAr: `مسألة مشابهة في مهارة (${a.subSkill})`,
    };
  }

  return null;
}

function comparePackCode(a: TestPack, b: TestPack): number {
  const numA = Number.parseInt(a.code.replace(/\D+/g, ''), 10);
  const numB = Number.parseInt(b.code.replace(/\D+/g, ''), 10);
  if (!Number.isNaN(numA) && !Number.isNaN(numB) && numA !== numB) {
    return numA - numB;
  }
  return a.code.localeCompare(b.code);
}

function hasIdenticalChoiceSet(a: Question, b: Question): boolean {
  const aChoices = CHOICE_KEYS.map((k) => canonicalMathString(a.choices[k] ?? '')).sort();
  const bChoices = CHOICE_KEYS.map((k) => canonicalMathString(b.choices[k] ?? '')).sort();
  return aChoices.every((v, idx) => v === bChoices[idx]);
}

function isNearExactDuplicate(a: Question, b: Question): boolean {
  if (a.correctAnswer !== b.correctAnswer) return false;
  if (!hasIdenticalChoiceSet(a, b)) return false;
  if ((a.diagramId ?? '') !== (b.diagramId ?? '')) return false;
  return computeQuestionSimilarity(a, b) >= 0.92;
}

/**
 * Builds the normalized single-source-of-truth bank across an open-ended number of test packs (130+ and beyond):
 * - Deduplicates identical/near-identical questions while recording origin + all appearances
 * - Links similar questions (same diagram, changed numbers, or similar concept)
 */
export function buildUnifiedBank(rawPacks: TestPack[]): UnifiedBankState {
  const sortedPacks = [...rawPacks].sort(comparePackCode);
  const questionsById: Record<string, NormalizedQuestion> = {};
  const orderedIds: string[] = [];
  const fingerprintIndex: Record<string, string> = {};
  const manifests: NormalizedPackManifest[] = [];

  let totalPackSlots = 0;
  let totalReusedOccurrences = 0;

  for (const pack of sortedPacks) {
    const slotRefs: PackSlotRef[] = [];
    let uniqueToThisPack = 0;
    let reusedFromEarlierPacks = 0;

    for (const q of pack.questions) {
      totalPackSlots++;
      const fp = getQuestionFingerprint(q);
      const appearance: QuestionAppearance = {
        packId: pack.id,
        packCode: pack.code,
        originalNumber: q.originalNumber,
      };

      let matchedId = fingerprintIndex[fp];

      if (!matchedId) {
        for (const existingId of orderedIds) {
          const existingQ = questionsById[existingId];
          if (isNearExactDuplicate(existingQ, q)) {
            matchedId = existingId;
            break;
          }
        }
      }

      if (matchedId) {
        const canonical = questionsById[matchedId];
        const alreadyListed = canonical.appearances.some(
          (ap) => ap.packId === pack.id && ap.originalNumber === q.originalNumber
        );
        if (!alreadyListed) {
          canonical.appearances.push(appearance);
        }
        reusedFromEarlierPacks++;
        totalReusedOccurrences++;
        slotRefs.push({
          slotNumber: q.originalNumber,
          questionId: canonical.id,
          isDuplicateOfOrigin: true,
          originCode: canonical.origin.packCode,
          originNumber: canonical.origin.originalNumber,
        });
      } else {
        const normalized: NormalizedQuestion = {
          ...q,
          fingerprint: fp,
          origin: appearance,
          appearances: [appearance],
          similarLinks: [],
        };
        questionsById[normalized.id] = normalized;
        orderedIds.push(normalized.id);
        fingerprintIndex[fp] = normalized.id;
        uniqueToThisPack++;
        slotRefs.push({
          slotNumber: q.originalNumber,
          questionId: normalized.id,
          isDuplicateOfOrigin: false,
          originCode: appearance.packCode,
          originNumber: appearance.originalNumber,
        });
      }
    }

    manifests.push({
      id: pack.id,
      code: pack.code,
      title: pack.title,
      description: pack.description,
      sourceLabel: pack.sourceLabel,
      createdAt: pack.createdAt,
      status: pack.status ?? 'published',
      storageSource: pack.storageSource ?? 'builtin',
      questionRefs: slotRefs,
      stats: {
        totalSlots: pack.questions.length,
        uniqueToThisPack,
        reusedFromEarlierPacks,
      },
    });
  }

  // Cross-link similar unique questions
  let similarPairsCount = 0;
  for (let i = 0; i < orderedIds.length; i++) {
    const qA = questionsById[orderedIds[i]];
    for (let j = i + 1; j < orderedIds.length; j++) {
      const qB = questionsById[orderedIds[j]];
      const rel = classifySimilarityRelation(qA, qB);
      if (rel) {
        similarPairsCount++;
        qA.similarLinks.push({
          questionId: qB.id,
          targetOriginCode: qB.origin.packCode,
          targetOriginNumber: qB.origin.originalNumber,
          similarity: rel.similarity,
          relation: rel.relation,
          reasonAr: rel.reasonAr,
        });
        qB.similarLinks.push({
          questionId: qA.id,
          targetOriginCode: qA.origin.packCode,
          targetOriginNumber: qA.origin.originalNumber,
          similarity: rel.similarity,
          relation: rel.relation,
          reasonAr: rel.reasonAr,
        });
      }
    }
  }

  const questions = orderedIds.map((id) => questionsById[id]);
  const duplicateSavingsPct =
    totalPackSlots === 0 ? 0 : Math.round((totalReusedOccurrences / totalPackSlots) * 100);

  return {
    packs: manifests,
    questions,
    questionsById,
    fingerprintIndex,
    stats: {
      totalPacks: manifests.length,
      scalabilityMode: 'unlimited',
      totalPackSlots,
      uniqueQuestions: questions.length,
      totalReusedOccurrences,
      duplicateSavingsPct,
      similarPairsCount,
    },
  };
}

export function auditQuestionBank(questions: Question[]): BankAuditReport {
  const seenFingerprints = new Map<string, Question>();
  const exactDuplicates: DuplicatePair[] = [];
  const nearDuplicates: DuplicatePair[] = [];
  const duplicateIds = new Set<string>();

  for (let i = 0; i < questions.length; i++) {
    const q = questions[i];
    const fp = getQuestionFingerprint(q);
    const existing = seenFingerprints.get(fp);
    if (existing) {
      duplicateIds.add(q.id);
      exactDuplicates.push({
        primaryId: existing.id,
        duplicateId: q.id,
        primaryNumber: existing.originalNumber,
        duplicateNumber: q.originalNumber,
        similarity: 1,
        reason: 'exact_fingerprint',
      });
      continue;
    }
    seenFingerprints.set(fp, q);

    for (let j = 0; j < i; j++) {
      const prev = questions[j];
      const sim = computeQuestionSimilarity(prev, q);
      if (isNearExactDuplicate(prev, q)) {
        duplicateIds.add(q.id);
        exactDuplicates.push({
          primaryId: prev.id,
          duplicateId: q.id,
          primaryNumber: prev.originalNumber,
          duplicateNumber: q.originalNumber,
          similarity: sim,
          reason: 'high_similarity',
        });
        break;
      } else if (sim >= 0.72 || computeTemplateSimilarity(prev, q) >= 0.78) {
        nearDuplicates.push({
          primaryId: prev.id,
          duplicateId: q.id,
          primaryNumber: prev.originalNumber,
          duplicateNumber: q.originalNumber,
          similarity: Math.max(sim, computeTemplateSimilarity(prev, q)),
          reason: 'high_similarity',
        });
      }
    }
  }

  const groupMap = new Map<string, StimulusGroupSummary>();
  const categoryCounts: Record<string, number> = {};
  const subSkills = new Set<string>();

  for (const q of questions) {
    categoryCounts[q.category] = (categoryCounts[q.category] ?? 0) + 1;
    subSkills.add(`${q.category}:${q.subSkill}`);
    if (q.stimulusGroupId) {
      const grp = groupMap.get(q.stimulusGroupId) ?? {
        groupId: q.stimulusGroupId,
        diagramId: q.diagramId,
        questionIds: [],
        questionNumbers: [],
      };
      grp.questionIds.push(q.id);
      grp.questionNumbers.push(q.originalNumber);
      groupMap.set(q.stimulusGroupId, grp);
    }
  }

  const total = questions.length;
  const uniqueCount = total - duplicateIds.size;

  return {
    totalQuestions: total,
    uniqueCount,
    exactDuplicates,
    nearDuplicates,
    stimulusGroups: Array.from(groupMap.values()),
    categoryCounts,
    subSkillCount: subSkills.size,
    dedupProtectionRate: total === 0 ? 100 : Math.round((uniqueCount / total) * 100),
  };
}

/**
 * Evaluates incoming questions against an existing question bank,
 * automatically blocking exact/near-exact duplicates (reporting original pack source)
 * and flagging similar items (changed numbers, same diagram, or similar concept).
 */
export function mergeIncomingPack(
  existing: Array<Question | NormalizedQuestion>,
  incoming: Question[]
): IncomingMergeResult {
  const accepted: Question[] = [];
  const blockedDuplicates: IncomingMergeResult['blockedDuplicates'] = [];
  const similarWarnings: IncomingMergeResult['similarWarnings'] = [];

  const pool = [...existing];
  const fpMap = new Map<string, Question | NormalizedQuestion>();
  for (const q of pool) {
    fpMap.set(getQuestionFingerprint(q), q);
  }

  const extractOrigin = (q: Question | NormalizedQuestion): QuestionAppearance => {
    if ('origin' in q && q.origin) return q.origin;
    return {
      packId: q.packId,
      packCode: q.packId.replace(/^pack-/, ''),
      originalNumber: q.originalNumber,
    };
  };

  const extractAppearances = (q: Question | NormalizedQuestion): QuestionAppearance[] => {
    if ('appearances' in q && Array.isArray(q.appearances) && q.appearances.length > 0) {
      return q.appearances;
    }
    return [extractOrigin(q)];
  };

  for (const item of incoming) {
    const fp = getQuestionFingerprint(item);
    const exactFpMatch = fpMap.get(fp);
    if (exactFpMatch) {
      const origin = extractOrigin(exactFpMatch);
      blockedDuplicates.push({
        incoming: item,
        matchedExistingId: exactFpMatch.id,
        originPackCode: origin.packCode,
        originNumber: origin.originalNumber,
        allAppearances: extractAppearances(exactFpMatch),
        similarity: 1,
        reason: 'exact_fingerprint',
      });
      continue;
    }

    let highestSim = 0;
    let bestMatch: (Question | NormalizedQuestion) | null = null;
    for (const candidate of pool) {
      if (!isNearExactDuplicate(candidate, item)) continue;
      const sim = computeQuestionSimilarity(candidate, item);
      if (sim > highestSim) {
        highestSim = sim;
        bestMatch = candidate;
      }
    }

    if (bestMatch) {
      const origin = extractOrigin(bestMatch);
      blockedDuplicates.push({
        incoming: item,
        matchedExistingId: bestMatch.id,
        originPackCode: origin.packCode,
        originNumber: origin.originalNumber,
        allAppearances: extractAppearances(bestMatch),
        similarity: highestSim,
        reason: 'high_similarity',
      });
      continue;
    }

    // Check for similar questions (changed numbers, same diagram, or similar concept)
    let bestRel: {
      candidate: Question | NormalizedQuestion;
      relation: SimilarityRelationType;
      similarity: number;
      reasonAr: string;
    } | null = null;

    for (const candidate of pool) {
      const rel = classifySimilarityRelation(candidate, item);
      if (rel && (!bestRel || rel.similarity > bestRel.similarity)) {
        bestRel = { candidate, ...rel };
      }
    }

    if (bestRel) {
      const origin = extractOrigin(bestRel.candidate);
      similarWarnings.push({
        incoming: item,
        matchedExistingId: bestRel.candidate.id,
        matchedOriginCode: origin.packCode,
        matchedOriginNumber: origin.originalNumber,
        similarity: bestRel.similarity,
        relation: bestRel.relation,
        reasonAr: bestRel.reasonAr,
      });
    }

    accepted.push(item);
    pool.push(item);
    fpMap.set(fp, item);
  }

  return {
    accepted,
    blockedDuplicates,
    similarWarnings,
  };
}
