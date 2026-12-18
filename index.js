// unicode-fancy-text
// Turn plain text into Unicode "fancy" styles (bold, script, fraktur, bubble...)
// that survive copy and paste. No dependencies. MIT licence.

// Capital A of each style in the Mathematical Alphanumeric Symbols block.
// Small a is always 26 code points later.
const MATH = {
  bold: 0x1D400,
  italic: 0x1D434,
  boldItalic: 0x1D468,
  script: 0x1D49C,
  boldScript: 0x1D4D0,
  fraktur: 0x1D504,
  doubleStruck: 0x1D538,
  boldFraktur: 0x1D56C,
  sans: 0x1D5A0,
  sansBold: 0x1D5D4,
  sansItalic: 0x1D608,
  sansBoldItalic: 0x1D63C,
  monospace: 0x1D670,
};

// Digit 0 of the styles that have their own digits.
const DIGITS = {
  bold: 0x1D7CE,
  doubleStruck: 0x1D7D8,
  sans: 0x1D7E2,
  sansBold: 0x1D7EC,
  monospace: 0x1D7F6,
};

// Letters that Unicode left empty in the math block because they already
// existed in the Letterlike Symbols block (U+2100 to U+214F).
const HOLES = {
  italic: { h: 'ℎ' },
  script: { B: 'ℬ', E: 'ℰ', F: 'ℱ', H: 'ℋ', I: 'ℐ', L: 'ℒ', M: 'ℳ', R: 'ℛ', e: 'ℯ', g: 'ℊ', o: 'ℴ' },
  fraktur: { C: 'ℭ', H: 'ℌ', I: 'ℑ', R: 'ℜ', Z: 'ℨ' },
  doubleStruck: { C: 'ℂ', H: 'ℍ', N: 'ℕ', P: 'ℙ', Q: 'ℚ', R: 'ℝ', Z: 'ℤ' },
};

const SMALL_CAPS = 'ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘꞯʀꜱᴛᴜᴠᴡxʏᴢ'; // there is no small capital X

function isUpper(c) { return c >= 65 && c <= 90; }
function isLower(c) { return c >= 97 && c <= 122; }
function isDigit(c) { return c >= 48 && c <= 57; }

function mathChar(ch, style) {
  const holes = HOLES[style];
  if (holes && holes[ch]) return holes[ch];
  const c = ch.codePointAt(0);
  const base = MATH[style];
  if (isUpper(c)) return String.fromCodePoint(base + c - 65);
  if (isLower(c)) return String.fromCodePoint(base + 26 + c - 97);
  if (isDigit(c) && DIGITS[style]) return String.fromCodePoint(DIGITS[style] + c - 48);
  return ch;
}

function circledChar(ch) {
  const c = ch.codePointAt(0);
  if (isUpper(c)) return String.fromCodePoint(0x24B6 + c - 65);
  if (isLower(c)) return String.fromCodePoint(0x24D0 + c - 97);
  if (c === 48) return '⓪';
  if (isDigit(c)) return String.fromCodePoint(0x2460 + c - 49);
  return ch;
}

function fullwidthChar(ch) {
  const c = ch.codePointAt(0);
  if (c === 32) return '\u3000';
  if (c >= 33 && c <= 126) return String.fromCodePoint(0xFF01 + c - 33);
  return ch;
}

function smallCapsChar(ch) {
  const c = ch.codePointAt(0);
  if (isUpper(c)) return [...SMALL_CAPS][c - 65];
  if (isLower(c)) return [...SMALL_CAPS][c - 97];
  return ch;
}

const SPECIAL = {
  circled: circledChar,
  fullwidth: fullwidthChar,
  smallCaps: smallCapsChar,
};

/** Every style name this library supports. */
export const styles = [...Object.keys(MATH), ...Object.keys(SPECIAL)];

/**
 * Convert text to a Unicode style.
 * Characters a style does not cover (emoji, accents, punctuation) are kept.
 * @param {string} text
 * @param {string} style one of `styles`
 * @returns {string}
 */
export function fancy(text, style) {
  if (!styles.includes(style)) throw new Error(`Unknown style: ${style}`);
  const map = SPECIAL[style] || ((ch) => mathChar(ch, style));
  let out = '';
  for (const ch of String(text)) out += map(ch); // for...of keeps surrogate pairs whole
  return out;
}

/**
 * Turn styled text back into plain text, e.g. for search or user names.
 * Uses NFKC, which folds most of these characters to ASCII.
 * Small caps are phonetic letters and are not folded by NFKC.
 * @param {string} text
 * @returns {string}
 */
export function plain(text) {
  return String(text).normalize('NFKC');
}
