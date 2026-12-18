/**
 * Utility to convert raw LaTeX math markup, dollar signs, and awkward symbols
 * into clean, natural, human-readable plain text for questions, options, and explanations.
 */

const GREEK_AND_MATH_SYMBOLS: Record<string, string> = {
  '\\mu': 'µ',
  '\\alpha': 'α',
  '\\beta': 'β',
  '\\gamma': 'γ',
  '\\Delta': 'Δ',
  '\\delta': 'δ',
  '\\theta': 'θ',
  '\\lambda': 'λ',
  '\\pi': 'π',
  '\\sigma': 'σ',
  '\\omega': 'ω',
  '\\Omega': 'Ω',
  '\\phi': 'φ',
  '\\psi': 'ψ',
  '\\rho': 'ρ',
  '\\tau': 'τ',
  '\\epsilon': 'ε',
  '\\eta': 'η',
  '\\times': ' × ',
  '\\cdot': ' · ',
  '\\div': ' ÷ ',
  '\\pm': ' ± ',
  '\\mp': ' ∓ ',
  '\\approx': ' ≈ ',
  '\\neq': ' ≠ ',
  '\\leq': ' ≤ ',
  '\\le': ' ≤ ',
  '\\geq': ' ≥ ',
  '\\ge': ' ≥ ',
  '\\infty': '∞',
  '\\degree': '°',
  '\\rightarrow': ' → ',
  '\\to': ' → ',
  '\\leftarrow': ' ← ',
  '\\implies': ' ⟹ ',
};

export function formatCleanHumanText(input: string | undefined | null): string {
  if (!input) return '';

  let text = String(input);

  // 1. Remove display math blocks $$...$$ into clean text
  text = text.replace(/\$\$(.*?)\$\$/gs, '$1');

  // 2. Handle \frac{numerator}{denominator}
  // Repeat to handle nested fractions
  let prev = '';
  while (prev !== text) {
    prev = text;
    text = text.replace(/\\frac\s*\{([^{}]+)\}\s*\{([^{}]+)\}/g, '($1/$2)');
  }

  // 3. Handle \sqrt{content} or \sqrt[n]{content}
  text = text.replace(/\\sqrt\s*\{([^{}]+)\}/g, '√($1)');
  text = text.replace(/\\sqrt\s*\[(.*?)\]\s*\{([^{}]+)\}/g, '$1√($2)');

  // 4. Replace Greek and Math LaTeX symbols
  for (const [latex, unicode] of Object.entries(GREEK_AND_MATH_SYMBOLS)) {
    const escaped = latex.replace(/\\/g, '\\\\');
    text = text.replace(new RegExp(escaped, 'g'), unicode);
  }

  // 5. Remove text styling macros: \text{...}, \mathrm{...}, \mathbf{...}, \mathit{...}, \vec{...}
  text = text.replace(/\\(text|mathrm|mathbf|mathit|textbf|textit|mathbb|mathcal)\s*\{([^{}]+)\}/g, '$2');
  text = text.replace(/\\vec\s*\{([^{}]+)\}/g, '$1');
  text = text.replace(/\\vec\s*([a-zA-Z])/g, '$1');
  text = text.replace(/\\hat\s*\{([^{}]+)\}/g, '$1');

  // 6. Handle Superscripts and Exponents: ^{2} -> ², ^{3} -> ³, ^2 -> ²
  text = text.replace(/\^\{\s*2\s*\}/g, '²');
  text = text.replace(/\^2(?![0-9])/g, '²');
  text = text.replace(/\^\{\s*3\s*\}/g, '³');
  text = text.replace(/\^3(?![0-9])/g, '³');
  text = text.replace(/\^\{\s*0\s*\}/g, '⁰');
  text = text.replace(/\^\{\s*1\s*\}/g, '¹');
  text = text.replace(/\^\{\s*-1\s*\}/g, '⁻¹');
  text = text.replace(/\^\{\s*-\s*([0-9]+)\s*\}/g, '⁻$1');
  text = text.replace(/\^\{\s*([a-zA-Z0-9+\-_]+)\s*\}/g, '^$1');

  // 7. Handle common subscripts: v_0 -> v0, a_1 -> a1, t_0 -> t0, etc.
  text = text.replace(/([a-zA-Z])_\{([0-9])\}/g, '$1$2');
  text = text.replace(/([a-zA-Z])_([0-9])(?![0-9a-zA-Z])/g, '$1$2');
  text = text.replace(/_\{([^{}]+)\}/g, '_$1');

  // 8. Remove formatting spacing macros like \quad, \qquad, \left, \right, \,
  text = text.replace(/\\(quad|qquad|,|;|!)/g, ' ');
  text = text.replace(/\\(left|right)[(\[\]{})|.]?/g, '');
  text = text.replace(/\\displaystyle/g, '');

  // 9. Remove inline math delimiters: $...$
  text = text.replace(/\$([^\$]+)\$/g, '$1');
  text = text.replace(/\$/g, '');

  // 10. Clean up escaped symbols and stray backslashes
  text = text.replace(/\\([%_#&{}])/g, '$1');

  // Clean leading markdown hash headers if inside a single question or option
  text = text.replace(/^#+\s*/gm, '');

  // 11. Normalize multiple spaces and cleanup
  text = text.replace(/[ \t]+/g, ' ');
  text = text.replace(/ \/ /g, '/');
  text = text.replace(/\( +/g, '(');
  text = text.replace(/ +\)/g, ')');

  return text.trim();
}

/**
 * Sanitizes formatted text specifically for standard PDF fonts (e.g. WinAnsi Helvetica)
 * to prevent encoding errors while preserving clear, readable plain-text equivalents.
 */
export function formatPdfSafeText(input: string | undefined | null): string {
  if (!input) return '';
  let str = formatCleanHumanText(input);

  const replacements: Record<string, string> = {
    'µ': 'mu',
    '√': 'sqrt',
    '²': '^2',
    '³': '^3',
    '⁰': '^0',
    '¹': '^1',
    '⁻¹': '^-1',
    'α': 'alpha',
    'β': 'beta',
    'γ': 'gamma',
    'Δ': 'Delta',
    'δ': 'delta',
    'θ': 'theta',
    'λ': 'lambda',
    'π': 'pi',
    'σ': 'sigma',
    'ω': 'omega',
    'Ω': 'Ohm',
    'φ': 'phi',
    'ψ': 'psi',
    'ρ': 'rho',
    'τ': 'tau',
    'ε': 'epsilon',
    'η': 'eta',
    '×': 'x',
    '·': '*',
    '÷': '/',
    '±': '+/-',
    '∓': '-/+',
    '≈': '~=',
    '≠': '!=',
    '≤': '<=',
    '≥': '>=',
    '∞': 'infinity',
    '°': ' deg',
    '→': '->',
    '←': '<-',
    '⟹': '=>',
  };

  for (const [char, ascii] of Object.entries(replacements)) {
    str = str.split(char).join(ascii);
  }

  // Strip any remaining non-printable or unsupported characters
  str = str.replace(/[^\x20-\x7E\r\n\t]/g, '');
  return str.trim();
}

