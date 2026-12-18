import { fancy, plain, styles } from './index.js';
import assert from 'node:assert/strict';

const alpha = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
for (const s of styles) console.log(s.padEnd(15), fancy(alpha, s));

assert.equal(fancy('Hello', 'bold'), '𝐇𝐞𝐥𝐥𝐨');
assert.equal(fancy('Hello', 'script'), 'ℋℯ𝓁𝓁ℴ');
assert.equal(fancy('Hi 👋', 'bold'), '𝐇𝐢 👋');
assert.equal(fancy('abc 123', 'circled'), 'ⓐⓑⓒ ①②③');
assert.equal(fancy('Wide!', 'fullwidth'), 'Ｗｉｄｅ！');
assert.equal(fancy('Small caps', 'smallCaps'), 'ꜱᴍᴀʟʟ ᴄᴀᴘꜱ');
assert.equal(plain(fancy('Fancy Glyphs 2026', 'boldScript')), 'Fancy Glyphs 2026');
for (const s of styles.filter((x) => x !== 'smallCaps')) {
  assert.equal(plain(fancy(alpha, s)), alpha, s);
}
assert.throws(() => fancy('x', 'nope'));
console.log('\nAll tests passed:', styles.length, 'styles');
