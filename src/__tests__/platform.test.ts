import { describe, expect, it } from 'vitest';
import { DIAGRAM_REGISTRY } from '../components/diagrams/DiagramRenderer';
import { MathNode, parseMathExpression, validateMathSyntax } from '../components/math/mathParser';
import { PACK_94 } from '../data/packs/pack-94';
import { PACK_95 } from '../data/packs/pack-95';
import { PACK_96 } from '../data/packs/pack-96';
import { PACK_97 } from '../data/packs/pack-97';
import { PACK_100 } from '../data/packs/pack-100';
import { REGISTERED_PACKS } from '../data/registry';
import {
  buildWhatsAppRequestUrl,
  FREE_QUESTIONS_PER_PACK,
  isQuestionUnlocked,
} from '../utils/accessControl';
import {
  FOUNDATION_LESSONS,
  FOUNDATION_TRACKS,
  resolveLessonQuestions,
} from '../data/foundations';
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

function collectLeafTokens(nodes: MathNode[]): string[] {
  const out: string[] = [];
  for (const node of nodes) {
    if (node.type === 'var' || node.type === 'num') {
      out.push(node.value);
    } else if (node.type === 'frac') {
      out.push(...collectLeafTokens(node.num), ...collectLeafTokens(node.den));
    } else if (node.type === 'sqrt') {
      if (node.index) out.push(...collectLeafTokens(node.index));
      out.push(...collectLeafTokens(node.content));
    } else if (node.type === 'pow') {
      out.push(...collectLeafTokens(node.base), ...collectLeafTokens(node.exp));
    } else if (node.type === 'sub') {
      out.push(...collectLeafTokens(node.base), ...collectLeafTokens(node.index));
    } else if (node.type === 'paren' || node.type === 'bar' || node.type === 'deg') {
      out.push(...collectLeafTokens(node.content));
    }
  }
  return out;
}

describe('Mihwar Qudrat Platform - Packs 94, 95, 96, 97, 98, 99, 100 & Core Engines', () => {
  const BUILTIN_PACKS = REGISTERED_PACKS;

  it('contains exactly 48 verified questions numbered 1..48 in each registered pack', () => {
    expect(BUILTIN_PACKS).toHaveLength(7);
    expect(BUILTIN_PACKS.map((p) => p.code)).toContain(PACK_94.code);
    expect(BUILTIN_PACKS.map((p) => p.code)).toContain(PACK_95.code);
    expect(BUILTIN_PACKS.map((p) => p.code)).toContain(PACK_96.code);
    expect(BUILTIN_PACKS.map((p) => p.code)).toContain(PACK_97.code);
    for (const pack of BUILTIN_PACKS) {
      expect(pack.questions, `Pack ${pack.code} length`).toHaveLength(48);
      pack.questions.forEach((q, idx) => {
        expect(q.originalNumber).toBe(idx + 1);
      });
    }
  });

  it('validates all 4 choices (أ، ب، ج، د), correct answers, solutions, fastSolve, and diagrams across all packs', () => {
    for (const pack of BUILTIN_PACKS) {
      for (const q of pack.questions) {
        for (const key of CHOICE_KEYS) {
          expect(q.choices[key], `${pack.code} Q${q.originalNumber} choice ${key}`).toBeTruthy();
        }
        expect(CHOICE_KEYS).toContain(q.correctAnswer);
        expect(q.solutionSteps.length).toBeGreaterThan(0);
        expect(q.solutionSummary.trim().length).toBeGreaterThan(0);
        expect(q.fastSolve, `${pack.code} Q${q.originalNumber} fastSolve`).toBeDefined();
        expect(q.fastSolve?.strategyName.trim().length).toBeGreaterThan(0);
        expect(q.fastSolve?.estimatedSeconds).toBeGreaterThan(0);
        expect(q.fastSolve?.shortcut.trim().length).toBeGreaterThan(0);
        expect(q.fastSolve?.answerAnalysis.trim().length).toBeGreaterThan(0);

        if (q.diagramId) {
          expect(
            DIAGRAM_REGISTRY[q.diagramId],
            `Missing diagram "${q.diagramId}" in ${pack.code} Q${q.originalNumber}`
          ).toBeDefined();
        }
      }
    }
  });

  it('validates all embedded [[...]] Arabic RTL math expressions across all packs', () => {
    for (const pack of BUILTIN_PACKS) {
      for (const q of pack.questions) {
        const texts = [
          q.prompt,
          q.comparisonValues?.first ?? '',
          q.comparisonValues?.second ?? '',
          ...CHOICE_KEYS.map((k) => q.choices[k]),
          ...q.solutionSteps,
          q.solutionSummary,
          q.fastSolve?.shortcut ?? '',
          q.fastSolve?.answerAnalysis ?? '',
        ];

        for (const txt of texts) {
          for (const expr of extractMathExpressions(txt)) {
            const check = validateMathSyntax(expr);
            expect(
              check.valid,
              `Math syntax error in Pack ${pack.code} Q${q.originalNumber}: "${expr}" -> ${check.error}`
            ).toBe(true);
          }
        }
      }
    }
  });

  it('ensures zero exact duplicates inside each pack and builds unified multi-pack bank cleanly', () => {
    for (const pack of BUILTIN_PACKS) {
      const report = auditQuestionBank(pack.questions);
      expect(report.totalQuestions).toBe(48);
      expect(report.uniqueCount).toBe(48);
      expect(report.exactDuplicates).toHaveLength(0);
    }

    const unified = buildUnifiedBank(BUILTIN_PACKS);
    expect(unified.stats.totalPacks).toBe(7);
    expect(unified.stats.totalPackSlots).toBe(336);
    expect(unified.stats.uniqueQuestions).toBeGreaterThan(0);
    expect(unified.stats.uniqueQuestions).toBeLessThanOrEqual(336);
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

  it('validates comprehensive Foundations curriculum math syntax and 100% coverage of all registered packs', () => {
    const unified = buildUnifiedBank(BUILTIN_PACKS);
    const coveredIds = new Set<string>();
    const allKnownIds = new Set<string>();
    for (const q of unified.questions) {
      allKnownIds.add(q.id);
      for (const ap of q.appearances) {
        const prefix = ap.packId.replace(/^pack-/, 'p');
        allKnownIds.add(`${prefix}-q${String(ap.originalNumber).padStart(2, '0')}`);
      }
    }

    expect(FOUNDATION_LESSONS.length).toBeGreaterThanOrEqual(24);

    let foundationDiagramCount = 0;

    for (const lesson of FOUNDATION_LESSONS) {
      expect(FOUNDATION_TRACKS[lesson.trackId]).toBeDefined();
      expect(lesson.rules.length).toBeGreaterThan(0);

      for (const rule of lesson.rules) {
        if (rule.diagramId) {
          foundationDiagramCount++;
          expect(
            DIAGRAM_REGISTRY[rule.diagramId],
            `Missing foundation diagram "${rule.diagramId}" in ${lesson.id}`
          ).toBeDefined();
        }
      }

      const textsToValidate = [
        lesson.summary,
        ...lesson.rules.flatMap((r) => [
          r.title,
          r.formula ?? '',
          r.explanation,
          r.quickTip ?? '',
          r.workedExample?.problem ?? '',
          r.workedExample?.solution ?? '',
        ]),
      ];

      for (const txt of textsToValidate) {
        for (const expr of extractMathExpressions(txt)) {
          const check = validateMathSyntax(expr);
          expect(check.valid, `Foundation math error in ${lesson.id}: "${expr}" -> ${check.error}`).toBe(
            true
          );
        }
      }

      for (const qId of lesson.linkedQuestionIds) {
        expect(allKnownIds.has(qId), `Missing linked question "${qId}" in ${lesson.id}`).toBe(true);
      }

      const resolved = resolveLessonQuestions(lesson, unified.questions);
      resolved.forEach((q) => coveredIds.add(q.id));
    }

    expect(foundationDiagramCount).toBeGreaterThanOrEqual(15);

    const serializedFoundations = JSON.stringify({
      tracks: FOUNDATION_TRACKS,
      lessons: FOUNDATION_LESSONS,
    }).toLowerCase();
    for (const forbidden of [
      'المعاصر',
      'معاصر',
      'الجزيري',
      'عماد',
      'تليجرام',
      'almoaser',
      'tiqdr',
      'pinti',
      'klo store',
      'فيديو الشرح',
    ]) {
      expect(serializedFoundations.includes(forbidden)).toBe(false);
    }

    // Every single question in the unified bank must be linked to at least one Foundation unit
    for (const q of unified.questions) {
      expect(coveredIds.has(q.id), `Question "${q.id}" is missing from Foundations curriculum`).toBe(
        true
      );
    }
  });

  it('enforces first 10 free questions per pack gating and WhatsApp request URL', () => {
    expect(FREE_QUESTIONS_PER_PACK).toBe(10);
    const unified = buildUnifiedBank(BUILTIN_PACKS);

    for (const pack of unified.packs) {
      pack.questionRefs.forEach((ref) => {
        const q = unified.questionsById[ref.questionId];
        const unlockedFree = isQuestionUnlocked(q, false, pack);
        expect(unlockedFree).toBe(ref.slotNumber <= 10);
        expect(isQuestionUnlocked(q, true, pack)).toBe(true);
      });
    }

    const waUrl = buildWhatsAppRequestUrl({
      contextLabel: 'نموذج ٩٨',
      userEmail: 'student@example.com',
      userUid: 'uid123',
    });
    expect(waUrl).toContain('https://wa.me/966545841974?text=');
    expect(decodeURIComponent(waUrl)).toContain('نموذج ٩٨');
    expect(decodeURIComponent(waUrl)).toContain('uid123');
  });

  it('parses Arabic RTL subscripts cleanly without literal underscores or Unicode subscripts', () => {
    const samples = [
      'frac{1}{ز_1} + frac{1}{ز_2}',
      'أ_ن = أ_1 + paren{ن - 1} د',
      'sub{س}{كلية}',
      'ز_{تفريغ}',
    ];

    for (const expr of samples) {
      const ast = parseMathExpression(expr);
      const leaves = collectLeafTokens(ast);
      expect(leaves.some((v) => v.includes('_'))).toBe(false);
    }

    const firstFrac = parseMathExpression('frac{1}{ز_1}')[0];
    expect(firstFrac.type).toBe('frac');
    if (firstFrac.type === 'frac') {
      expect(firstFrac.den[0].type).toBe('sub');
    }

    const allTexts = [
      ...FOUNDATION_LESSONS.flatMap((l) => [
        l.title,
        l.subtitle,
        l.summary,
        ...l.rules.flatMap((r) => [
          r.title,
          r.formula ?? '',
          r.explanation,
          r.quickTip ?? '',
          r.workedExample?.problem ?? '',
          r.workedExample?.solution ?? '',
        ]),
      ]),
      ...REGISTERED_PACKS.flatMap((p) =>
        p.questions.flatMap((q) => [
          q.prompt,
          q.comparisonValues?.first ?? '',
          q.comparisonValues?.second ?? '',
          ...CHOICE_KEYS.map((k) => q.choices[k]),
          ...q.solutionSteps,
          q.solutionSummary,
          q.fastSolve?.shortcut ?? '',
          q.fastSolve?.answerAnalysis ?? '',
        ])
      ),
    ];

    for (const txt of allTexts) {
      expect(/[₀-₉]/.test(txt)).toBe(false);
      for (const expr of extractMathExpressions(txt)) {
        const leaves = collectLeafTokens(parseMathExpression(expr));
        expect(leaves.some((v) => v.includes('_')), `Literal '_' in "${expr}"`).toBe(false);
      }
    }
  });
});
