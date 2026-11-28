export type MathNode =
  | { type: 'num'; value: string }
  | { type: 'var'; value: string }
  | { type: 'op'; value: string }
  | { type: 'frac'; num: MathNode[]; den: MathNode[] }
  | { type: 'sqrt'; index?: MathNode[]; content: MathNode[] }
  | { type: 'pow'; base: MathNode[]; exp: MathNode[] }
  | { type: 'sub'; base: MathNode[]; index: MathNode[] }
  | { type: 'paren'; content: MathNode[] }
  | { type: 'bar'; content: MathNode[] }
  | { type: 'deg'; content: MathNode[] };

const OPERATORS = new Set(['+', '-', '−', '×', '÷', '=', '≈', '<', '>', '≤', '≥', '%', '،', ':', '°', '⊠']);

interface ParserState {
  src: string;
  pos: number;
}

function skipWhitespace(state: ParserState): void {
  while (state.pos < state.src.length && /\s/.test(state.src[state.pos])) {
    state.pos++;
  }
}

function readBracedGroup(state: ParserState): MathNode[] {
  skipWhitespace(state);
  if (state.src[state.pos] !== '{') {
    throw new Error(`Expected '{' at position ${state.pos} in "${state.src}"`);
  }
  state.pos++; // consume '{'
  const nodes = parseSequence(state, '}');
  if (state.src[state.pos] !== '}') {
    throw new Error(`Unclosed '{' in "${state.src}"`);
  }
  state.pos++; // consume '}'
  return nodes;
}

function isDigitChar(ch: string): boolean {
  return /[0-9٠-٩]/.test(ch);
}

function readNumber(state: ParserState): string {
  let out = '';
  while (state.pos < state.src.length) {
    const ch = state.src[state.pos];
    if (isDigitChar(ch) || ch === '٫' || ch === '.') {
      out += ch === '.' ? '٫' : ch;
      state.pos++;
    } else {
      break;
    }
  }
  return out;
}

function readIdentifier(state: ParserState): string {
  let out = '';
  while (state.pos < state.src.length) {
    const ch = state.src[state.pos];
    if (
      /\s/.test(ch) ||
      ch === '{' ||
      ch === '}' ||
      ch === '_' ||
      OPERATORS.has(ch) ||
      isDigitChar(ch)
    ) {
      break;
    }
    out += ch;
    state.pos++;
  }
  return out;
}

function parseSequence(state: ParserState, stopChar?: string): MathNode[] {
  const nodes: MathNode[] = [];

  while (state.pos < state.src.length) {
    skipWhitespace(state);
    if (state.pos >= state.src.length) break;
    const ch = state.src[state.pos];
    if (stopChar && ch === stopChar) break;

    if (ch === '}') {
      throw new Error(`Unexpected '}' at position ${state.pos} in "${state.src}"`);
    }

    if (ch === '{') {
      throw new Error(`Unexpected '{' without command at position ${state.pos} in "${state.src}"`);
    }

    if (ch === '_') {
      const baseNode = nodes.pop();
      if (!baseNode) {
        throw new Error(`Unexpected '_' without base at position ${state.pos} in "${state.src}"`);
      }
      state.pos++; // consume '_'
      skipWhitespace(state);
      let index: MathNode[];
      if (state.src[state.pos] === '{') {
        index = readBracedGroup(state);
      } else if (state.pos < state.src.length && isDigitChar(state.src[state.pos])) {
        index = [{ type: 'num', value: readNumber(state) }];
      } else {
        const subIdent = readIdentifier(state);
        if (!subIdent) {
          throw new Error(`Expected subscript after '_' at position ${state.pos} in "${state.src}"`);
        }
        index = [{ type: 'var', value: subIdent }];
      }
      nodes.push({ type: 'sub', base: [baseNode], index });
      continue;
    }

    if (isDigitChar(ch)) {
      nodes.push({ type: 'num', value: readNumber(state) });
      continue;
    }

    if (OPERATORS.has(ch)) {
      state.pos++;
      nodes.push({ type: 'op', value: ch === '-' ? '−' : ch });
      continue;
    }

    // Read word/command
    const ident = readIdentifier(state);
    if (!ident) {
      // Fallback single char
      nodes.push({ type: 'var', value: state.src[state.pos++] });
      continue;
    }

    skipWhitespace(state);
    const hasBraceNext = state.pos < state.src.length && state.src[state.pos] === '{';

    if (hasBraceNext) {
      if (ident === 'frac') {
        const num = readBracedGroup(state);
        const den = readBracedGroup(state);
        nodes.push({ type: 'frac', num, den });
        continue;
      }
      if (ident === 'sqrt') {
        const content = readBracedGroup(state);
        nodes.push({ type: 'sqrt', content });
        continue;
      }
      if (ident === 'root') {
        const index = readBracedGroup(state);
        const content = readBracedGroup(state);
        nodes.push({ type: 'sqrt', index, content });
        continue;
      }
      if (ident === 'pow') {
        const base = readBracedGroup(state);
        const exp = readBracedGroup(state);
        nodes.push({ type: 'pow', base, exp });
        continue;
      }
      if (ident === 'sub') {
        const base = readBracedGroup(state);
        const index = readBracedGroup(state);
        nodes.push({ type: 'sub', base, index });
        continue;
      }
      if (ident === 'paren') {
        const content = readBracedGroup(state);
        nodes.push({ type: 'paren', content });
        continue;
      }
      if (ident === 'bar') {
        const content = readBracedGroup(state);
        nodes.push({ type: 'bar', content });
        continue;
      }
      if (ident === 'deg') {
        const content = readBracedGroup(state);
        nodes.push({ type: 'deg', content });
        continue;
      }
      throw new Error(`Unknown math command "${ident}" at position ${state.pos} in "${state.src}"`);
    }

    nodes.push({ type: 'var', value: ident });
  }

  return nodes;
}

export function parseMathExpression(expr: string): MathNode[] {
  const state: ParserState = { src: expr.trim(), pos: 0 };
  const ast = parseSequence(state);
  if (state.pos < state.src.length) {
    throw new Error(`Trailing characters at position ${state.pos} in "${expr}"`);
  }
  return ast;
}

export function validateMathSyntax(expr: string): { valid: boolean; error?: string } {
  try {
    parseMathExpression(expr);
    return { valid: true };
  } catch (err) {
    return {
      valid: false,
      error: err instanceof Error ? err.message : String(err),
    };
  }
}
