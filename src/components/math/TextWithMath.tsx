import { Fragment, memo, type ReactNode } from 'react';
import { MathBlock } from './MathBlock';
import { MathInline } from './MathInline';

type TextWithMathProps = {
  text: string;
  className?: string;
};

// Unified token type: bold can contain math, math lives inside or outside bold.
type Token =
  | { kind: 'text'; value: string }
  | { kind: 'inline'; value: string }
  | { kind: 'block'; value: string }
  | { kind: 'bold'; children: Token[] };

function nextSpecialPos(input: string, from: number): number {
  const candidates: number[] = [];
  const dd = input.indexOf('$$', from);
  if (dd !== -1) candidates.push(dd);
  const star = input.indexOf('**', from);
  if (star !== -1) candidates.push(star);
  const d = input.indexOf('$', from);
  if (d !== -1) candidates.push(d);
  return candidates.length > 0 ? Math.min(...candidates) : -1;
}

function tokenize(input: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  while (i < input.length) {
    if (input.startsWith('$$', i)) {
      const end = input.indexOf('$$', i + 2);
      if (end !== -1) {
        tokens.push({ kind: 'block', value: input.slice(i + 2, end) });
        i = end + 2;
        continue;
      }
    }
    if (input.startsWith('**', i)) {
      const end = input.indexOf('**', i + 2);
      if (end !== -1) {
        tokens.push({ kind: 'bold', children: tokenize(input.slice(i + 2, end)) });
        i = end + 2;
        continue;
      }
    }
    if (input[i] === '$') {
      const end = input.indexOf('$', i + 1);
      if (end !== -1) {
        tokens.push({ kind: 'inline', value: input.slice(i + 1, end) });
        i = end + 1;
        continue;
      }
    }
    const next = nextSpecialPos(input, i);
    if (next === i) {
      // Marqueur sans pendant (« ** » d'une puissance Python, « $ » isolé) :
      // il s'affiche tel quel. Sans cette avance, la boucle ne finirait pas.
      const len = input.startsWith('**', i) || input.startsWith('$$', i) ? 2 : 1;
      tokens.push({ kind: 'text', value: input.slice(i, i + len) });
      i += len;
      continue;
    }
    if (next === -1) {
      tokens.push({ kind: 'text', value: input.slice(i) });
      break;
    }
    tokens.push({ kind: 'text', value: input.slice(i, next) });
    i = next;
  }
  return tokens;
}

// Une formule courte ne se coupe pas : KaTeX ne coupe une formule en ligne
// qu'après un opérateur ou une relation au premier niveau, et un groupe {…} n'en
// a pas. Sans cela, un intervalle « ]−∞ ; 0[ » se casse après son « − ».
const FORMULE_COURTE = 20;

// Opérateurs où une équation chimique peut passer à la ligne.
const COUPURES_MATHRM = /\s*(\+|=|\\(?:long)?rightarrow|\\rightleftarrows|\\rightleftharpoons)\s*/y;

/**
 * Une équation écrite tout entière dans un seul \mathrm{…} (chimie) ne se coupe
 * jamais : KaTeX n'y voit qu'un bloc. On la sort en morceaux, \mathrm{A} + \mathrm{B}
 * \rightarrow \mathrm{C} : même rendu, et des coupures possibles après + et →.
 * Une charge (^+, _+) ou un signe entre accolades ({-}) ne coupe pas.
 */
function couperMathrm(expr: string): string {
  const m = /^\s*\\mathrm\{([\s\S]*)\}\s*$/.exec(expr);
  const contenu = m?.[1];
  if (contenu === undefined) return expr;
  const morceaux: string[] = [];
  const operateurs: string[] = [];
  let profondeur = 0;
  let debut = 0;
  for (let i = 0; i < contenu.length; i++) {
    const c = contenu[i];
    if (c === '\\' && profondeur === 0) {
      COUPURES_MATHRM.lastIndex = i;
      const op = COUPURES_MATHRM.exec(contenu);
      if (op && op[0].trim().startsWith('\\')) {
        morceaux.push(contenu.slice(debut, i));
        operateurs.push(op[1] ?? '');
        debut = i + op[0].length;
        i = debut - 1;
        continue;
      }
      i++;
      continue;
    }
    if (c === '{') profondeur++;
    else if (c === '}') {
      profondeur--;
      if (profondeur < 0) return expr; // accolades déséquilibrées : on n'y touche pas
    } else if ((c === '+' || c === '=') && profondeur === 0) {
      const avant = contenu.slice(0, i).trimEnd();
      if (avant.endsWith('^') || avant.endsWith('_') || avant === '') continue;
      morceaux.push(contenu.slice(debut, i));
      operateurs.push(c);
      debut = i + 1;
    }
  }
  if (profondeur !== 0 || operateurs.length === 0) return expr;
  morceaux.push(contenu.slice(debut));
  if (morceaux.some((x) => x.trim() === '')) return expr;
  return morceaux
    .map((x, k) => `\\mathrm{${x.trim()}}${k < operateurs.length ? ` ${operateurs[k]} ` : ''}`)
    .join('');
}

// Ponctuation collée à la formule qui la précède : elle passe dans la formule
// (\text{…}, même boîte que le dernier symbole) et ne peut plus partir seule en
// début de ligne.
const PONCTUATION_COLLEE = /^[.,)…]+/;

function preparerFormules(tokens: Token[]): Token[] {
  const out: Token[] = [];
  for (let idx = 0; idx < tokens.length; idx++) {
    const token = tokens[idx];
    if (token === undefined) continue;
    if (token.kind === 'bold') {
      out.push({ kind: 'bold', children: preparerFormules(token.children) });
      continue;
    }
    if (token.kind !== 'inline') {
      out.push(token);
      continue;
    }
    let expr = token.value.trim().length <= FORMULE_COURTE ? `{${token.value}}` : couperMathrm(token.value);
    const next = tokens[idx + 1];
    if (next !== undefined && next.kind === 'text') {
      const m = PONCTUATION_COLLEE.exec(next.value);
      if (m) {
        expr = `${expr}\\text{${m[0]}}`;
        tokens[idx + 1] = { kind: 'text', value: next.value.slice(m[0].length) };
      }
    }
    out.push({ kind: 'inline', value: expr });
  }
  return out;
}

function renderTokens(tokens: Token[], keyPrefix: string): ReactNode[] {
  return renderPrepared(preparerFormules([...tokens]), keyPrefix);
}

function renderPrepared(tokens: Token[], keyPrefix: string): ReactNode[] {
  const out: ReactNode[] = [];
  tokens.forEach((token, idx) => {
    const key = `${keyPrefix}-${idx}`;
    if (token.kind === 'text') {
      if (token.value) out.push(<Fragment key={key}>{token.value}</Fragment>);
    } else if (token.kind === 'inline') {
      out.push(<MathInline key={key} expr={token.value} />);
    } else if (token.kind === 'block') {
      out.push(<MathBlock key={key} expr={token.value} />);
    } else {
      out.push(<strong key={key}>{renderPrepared(token.children, key)}</strong>);
    }
  });
  return out;
}

function isTableSeparatorRow(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed.startsWith('|')) return false;
  const inner = trimmed.replace(/^\|/, '').replace(/\|$/, '');
  return inner.split('|').every((cell) => /^[\s\-:]+$/.test(cell));
}

function isMarkdownTable(block: string): boolean {
  const lines = block.split('\n').filter((l) => l.trim().length > 0);
  if (lines.length < 3) return false;
  const separator = lines[1];
  if (separator === undefined) return false;
  return (
    lines.every((l) => l.trim().startsWith('|')) &&
    isTableSeparatorRow(separator)
  );
}

function parseTableCells(line: string): string[] {
  const trimmed = line.trim();
  const inner = trimmed.startsWith('|') ? trimmed.slice(1) : trimmed;
  const withoutTrailing = inner.endsWith('|') ? inner.slice(0, -1) : inner;
  return withoutTrailing.split('|').map((c) => c.trim());
}

function renderMarkdownTable(block: string, keyPrefix: string): ReactNode {
  const lines = block.split('\n').filter((l) => l.trim().length > 0);
  const headerLine = lines[0];
  if (headerLine === undefined) return null;
  const headers = parseTableCells(headerLine);
  const rows = lines.slice(2).map(parseTableCells);
  return (
    <div key={keyPrefix} className="my-3 overflow-x-auto first:mt-0 last:mb-0">
      <table className="min-w-full border-collapse text-sm">
        <thead>
          <tr>
            {headers.map((cell, i) => (
              <th
                key={i}
                className="border border-slate-300 bg-slate-100 px-3 py-2 text-center font-semibold text-slate-700"
              >
                {renderTokens(tokenize(cell), `${keyPrefix}-h${i}`)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rIdx) => (
            <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
              {row.map((cell, cIdx) => (
                <td
                  key={cIdx}
                  className="border border-slate-300 px-3 py-2 text-center text-slate-700"
                >
                  {renderTokens(
                    tokenize(cell),
                    `${keyPrefix}-r${rIdx}-c${cIdx}`
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function hasBlockMarkdown(text: string): boolean {
  if (text.includes('\n\n')) return true;
  return text
    .split('\n')
    .some((line) => /^\s*- /.test(line) || line.trim().startsWith('|'));
}

type ListItem = {
  content: string;
  children: ListItem[];
};

function getIndent(line: string): number {
  const m = /^(\s*)/.exec(line);
  return m && m[1] !== undefined ? m[1].length : 0;
}

function isListLine(line: string): boolean {
  return /^\s*- /.test(line);
}

function parseListItems(lines: string[], baseIndent: number): ListItem[] {
  const items: ListItem[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (line === undefined) break;
    const indent = getIndent(line);
    if (indent < baseIndent || !isListLine(line)) break;
    if (indent !== baseIndent) {
      i++;
      continue;
    }
    const content = line.slice(baseIndent + 2);
    i++;
    const childLines: string[] = [];
    while (i < lines.length) {
      const next = lines[i];
      if (next === undefined || getIndent(next) <= baseIndent) break;
      childLines.push(next);
      i++;
    }
    let children: ListItem[] = [];
    if (childLines.length > 0) {
      const first = childLines[0];
      if (first !== undefined) {
        children = parseListItems(childLines, getIndent(first));
      }
    }
    items.push({ content, children });
  }
  return items;
}

function renderList(items: ListItem[], keyPrefix: string): ReactNode {
  return (
    <ul
      key={keyPrefix}
      className="my-2 ml-5 list-disc space-y-1 first:mt-0 last:mb-0"
    >
      {items.map((item, idx) => (
        <li key={`l${idx}`}>
          {renderTokens(
            tokenize(item.content),
            `${keyPrefix}-l${idx}`
          )}
          {item.children.length > 0 &&
            renderList(item.children, `${keyPrefix}-l${idx}-c`)}
        </li>
      ))}
    </ul>
  );
}

function TextWithMathImpl({ text, className }: TextWithMathProps) {
  if (!hasBlockMarkdown(text)) {
    return (
      <span className={className}>{renderTokens(tokenize(text), 'i')}</span>
    );
  }

  const blocks = text.split(/\n\n+/);
  return (
    <div className={className}>
      {blocks.map((block, bIdx) => {
        if (isMarkdownTable(block)) {
          return renderMarkdownTable(block, `b${bIdx}`);
        }
        const lines = block.split('\n').filter((line) => line.length > 0);
        const isList = lines.length > 0 && lines.every(isListLine);
        if (isList) {
          const firstLine = lines[0];
          if (firstLine !== undefined) {
            const items = parseListItems(lines, getIndent(firstLine));
            return renderList(items, `b${bIdx}`);
          }
        }
        return (
          <div
            key={`b${bIdx}`}
            className="my-2 first:mt-0 last:mb-0"
          >
            {renderTokens(tokenize(block), `b${bIdx}`)}
          </div>
        );
      })}
    </div>
  );
}

export const TextWithMath = memo(TextWithMathImpl);
