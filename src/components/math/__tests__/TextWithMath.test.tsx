import { render } from '@testing-library/react';
import katex from 'katex';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { TextWithMath } from '../TextWithMath';

const rendu = vi.spyOn(katex, 'renderToString');
afterEach(() => rendu.mockClear());

/** Les formules passées à KaTeX, dans l'ordre. */
function formules(): string[] {
  return rendu.mock.calls.map((c) => c[0]);
}

describe('TextWithMath', () => {
  it('affiche tel quel un « ** » sans pendant, sans se figer', () => {
    const { container } = render(<TextWithMath text="En Python, 2**10 vaut 1024." />);
    expect(container.textContent).toBe('En Python, 2**10 vaut 1024.');
  });

  it('affiche tel quel un « $ » sans pendant', () => {
    const { container } = render(<TextWithMath text="Prix : 5 $ environ" />);
    expect(container.textContent).toBe('Prix : 5 $ environ');
  });

  it('garde le gras et les formules autour d’un « ** » isolé', () => {
    const { container } = render(<TextWithMath text="**Gras** puis $x^2$ et a**b" />);
    expect(container.querySelector('strong')?.textContent).toBe('Gras');
    expect(container.textContent).toContain('a**b');
  });

  it('colle le point à la formule qui le précède', () => {
    const { container } = render(<TextWithMath text="f tend vers $+\infty$. Mais" />);
    expect(formules()[0]).toBe('{+\\infty}\\text{.}');
    expect(container.textContent).toMatch(/ Mais$/);
  });

  it('ne coupe pas une formule courte, et laisse les longues se couper', () => {
    const longue = 'f(x) = x^3 - 3x^2 + 2x - 7 + \\dfrac{1}{x}';
    render(<TextWithMath text={`Sur $]-\\infty ; 0[$ on a $${longue}$`} />);
    expect(formules()).toEqual(['{]-\\infty ; 0[}', longue]);
  });

  it('sort une équation chimique de son \\mathrm unique pour qu’elle puisse passer à la ligne', () => {
    render(
      <TextWithMath text="L'équation est $\mathrm{CH_3COOH(aq) + HO^-(aq) \rightarrow CH_3COO^-(aq) + H_2O(\ell)}$." />
    );
    expect(formules()[0]).toBe(
      '\\mathrm{CH_3COOH(aq)} + \\mathrm{HO^-(aq)} \\rightarrow \\mathrm{CH_3COO^-(aq)} + \\mathrm{H_2O(\\ell)}\\text{.}'
    );
  });

  it('ne coupe ni une charge ni un signe entre accolades', () => {
    render(<TextWithMath text="Le couple $\mathrm{CH_3{-}CH_2{-}COOH/CH_3{-}CH_2{-}COO^+}$ et" />);
    expect(formules()[0]).toBe('\\mathrm{CH_3{-}CH_2{-}COOH/CH_3{-}CH_2{-}COO^+}');
  });
});

