import { describe, expect, it } from 'vitest';
import { DIAGRAM_REGISTRY } from '../components/diagrams/DiagramRenderer';
import { validateMathSyntax } from '../components/math/mathParser';
import { PACK_100 } from '../data/packs/pack-100';
import { CHOICE_KEYS, Question, TestPack } from '../types/qudrat';
import {
  auditQuestionBank,
  buildUnifiedBank,
  getQuestionFingerprint,
  mergeIncomingPack,
} from '../utils/dedup';

function extractMathExpressions(text: string): string[] {
  const matches = text.match(/\[\[([\s\S]*?)\]\]/g) ?? [];
  return matches.map((m) => m.slice(2, -2));
}

describe('Mihwar Qudrat Platform - Pack 100 & Core Engines', () => {
  it('contains exactly 48 verified questions numbered 1..48', () => {
    expect(PACK_100.questions).toHaveLength(48);
    PACK_100.questions.forEach((q, idx) => {
      expect(q.originalNumber).toBe(idx + 1);
    });
  });

  it('validates all 4 choices (أ، ب، ج، د), correct answers, solutions, and diagrams', () => {
    for (const q of PACK_100.questions) {
      for (const key of CHOICE_KEYS) {
        expect(q.choices[key]).toBeTruthy();
      }
      expect(CHOICE_KEYS).toContain(q.correctAnswer);
      expect(q.solutionSteps.length).toBeGreaterThan(0);
      expect(q.solutionSummary.trim().length).toBeGreaterThan(0);

      if (q.diagramId) {
        expect(DIAGRAM_REGISTRY[q.diagramId]).toBeDefined();
      }
    }
  });

  it('validates all embedded [[...]] Arabic RTL math expressions across all 48 questions', () => {
    for (const q of PACK_100.questions) {
      const texts = [
        q.prompt,
        q.comparisonValues?.first ?? '',
        q.comparisonValues?.second ?? '',
        ...CHOICE_KEYS.map((k) => q.choices[k]),
        ...q.solutionSteps,
        q.solutionSummary,
      ];

      for (const txt of texts) {
        for (const expr of extractMathExpressions(txt)) {
          const check = validateMathSyntax(expr);
          expect(check.valid, `Math syntax error in Q${q.originalNumber}: "${expr}" -> ${check.error}`).toBe(
            true
          );
        }
      }
    }
  });

  it('ensures zero exact duplicates inside Pack 100 via canonical deduplication audit', () => {
    const report = auditQuestionBank(PACK_100.questions);
    expect(report.totalQuestions).toBe(48);
    expect(report.uniqueCount).toBe(48);
    expect(report.exactDuplicates).toHaveLength(0);
    expect(report.stimulusGroups.length).toBeGreaterThanOrEqual(5);
  });

  it('blocks duplicate incoming questions with origin tracking and detects changed-numbers similarity', () => {
    const duplicateClone: Question = {
      ...PACK_100.questions[3], // Q4
      id: 'p101-clone-q4',
      packId: 'pack-101',
      originalNumber: 1,
    };

    const changedNumbersQ12: Question = {
      ...PACK_100.questions[11], // Q12: 18 كم/س في ساعة و 40 دقيقة
      id: 'p101-sim-q12',
      packId: 'pack-101',
      originalNumber: 2,
      prompt: 'سيارة تسير بسرعة ٢٤ كم / س كم كيلومتراً تسير في ساعة و ٢٠ دقيقة؟',
      choices: {
        أ: '[[28]]',
        ب: '[[32]]',
        ج: '[[36]]',
        د: '[[40]]',
      },
      correctAnswer: 'ب',
    };

    const brandNew: Question = {
      id: 'p101-unique-q3',
      packId: 'pack-101',
      originalNumber: 3,
      section: 'quantitative',
      category: 'algebra',
      subSkill: 'الجذور والأسس',
      difficulty: 'medium',
      prompt: 'إذا كان [[sqrt{س + 9} = 5]] فما قيمة [[pow{س}{2}]]؟',
      choices: {
        أ: '[[16]]',
        ب: '[[64]]',
        ج: '[[256]]',
        د: '[[400]]',
      },
      correctAnswer: 'ج',
      solutionSteps: ['[[س + 9 = 25]] ومنها [[س = 16]] ثم [[pow{16}{2} = 256]].'],
      solutionSummary: '٢٥٦ (ج).',
      keywords: ['جذر', 'أسس'],
    };

    expect(getQuestionFingerprint(duplicateClone)).toBe(
      getQuestionFingerprint(PACK_100.questions[3])
    );

    const mergeResult = mergeIncomingPack(PACK_100.questions, [
      duplicateClone,
      changedNumbersQ12,
      brandNew,
    ]);
    expect(mergeResult.blockedDuplicates).toHaveLength(1);
    expect(mergeResult.blockedDuplicates[0].originPackCode).toBe('100');
    expect(mergeResult.blockedDuplicates[0].originNumber).toBe(4);
    expect(mergeResult.accepted).toHaveLength(2);
    expect(mergeResult.similarWarnings.some((w) => w.relation === 'changed_numbers')).toBe(true);
  });

  it('builds a normalized unified bank across multiple packs tracking origin, appearances, and similar links', () => {
    const pack101: TestPack = {
      id: 'pack-101',
      code: '101',
      title: 'نموذج ١٠١',
      description: 'اختبار متعدد النماذج',
      sourceLabel: 'اختبار',
      createdAt: '2026-01-01',
      questions: [
        {
          ...PACK_100.questions[3], // duplicate of Q4 in pack-100
          id: 'p101-q01',
          packId: 'pack-101',
          originalNumber: 1,
        },
        {
          ...PACK_100.questions[11], // changed numbers of Q12 in pack-100
          id: 'p101-q02',
          packId: 'pack-101',
          originalNumber: 2,
          prompt: 'سيارة تسير بسرعة ٢٤ كم / س كم كيلومتراً تسير في ساعة و ٢٠ دقيقة؟',
          choices: { أ: '[[28]]', ب: '[[32]]', ج: '[[36]]', د: '[[40]]' },
          correctAnswer: 'ب',
        },
      ],
    };

    const bank = buildUnifiedBank([pack101, PACK_100]);
    expect(bank.stats.totalPacks).toBe(2);
    expect(bank.stats.scalabilityMode).toBe('unlimited');
    expect(bank.stats.totalPackSlots).toBe(50);
    expect(bank.stats.uniqueQuestions).toBe(49);
    expect(bank.stats.totalReusedOccurrences).toBe(1);

    const canonicalQ4 = bank.questionsById[PACK_100.questions[3].id];
    expect(canonicalQ4.origin.packCode).toBe('100');
    expect(canonicalQ4.origin.originalNumber).toBe(4);
    expect(canonicalQ4.appearances).toHaveLength(2);
    expect(canonicalQ4.appearances[1].packCode).toBe('101');
    expect(canonicalQ4.appearances[1].originalNumber).toBe(1);

    const p101Manifest = bank.packs.find((p) => p.code === '101')!;
    expect(p101Manifest.questionRefs[0].isDuplicateOfOrigin).toBe(true);
    expect(p101Manifest.questionRefs[0].originCode).toBe('100');

    const simQ12 = bank.questionsById['p101-q02'];
    expect(
      simQ12.similarLinks.some(
        (l) => l.relation === 'changed_numbers' && l.targetOriginCode === '100' && l.targetOriginNumber === 12
      )
    ).toBe(true);

    // Same-diagram similarity between Q2 & Q3
    const q2 = bank.questionsById[PACK_100.questions[1].id];
    expect(
      q2.similarLinks.some(
        (l) => l.relation === 'same_diagram' && l.targetOriginNumber === 3
      )
    ).toBe(true);
  });
});
