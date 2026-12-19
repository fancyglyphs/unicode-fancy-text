# unicode-fancy-text

**[Live demo](https://fancyglyphs.github.io/unicode-fancy-text/)**: try all 16 styles in your browser.

Turn plain text into Unicode "fancy" styles like 𝐛𝐨𝐥𝐝, 𝓈𝒸𝓇𝒾𝓅𝓉, 𝔣𝔯𝔞𝔨𝔱𝔲𝔯, 𝕕𝕠𝕦𝕓𝕝𝕖-𝕤𝕥𝕣𝕦𝕔𝕜, ⓑⓤⓑⓑⓛⓔ and ꜱᴍᴀʟʟ ᴄᴀᴘꜱ.

These are not fonts. Each styled letter is its own Unicode character, so the style survives copy and paste into Instagram, Discord, X, TikTok or a game name. One small file, no dependencies.

## Why another one?

Most converters do simple arithmetic on the Mathematical Alphanumeric Symbols block and forget that some letters are missing from it. Unicode left those positions empty because the letters already existed in the Letterlike Symbols block. Done naively, "Hello" in script becomes `H` + an empty box.

This library fills every gap:

| Style | Letters taken from Letterlike Symbols |
|---|---|
| italic | ℎ |
| script | ℬ ℰ ℱ ℋ ℐ ℒ ℳ ℛ ℯ ℊ ℴ |
| fraktur | ℭ ℌ ℑ ℜ ℨ |
| doubleStruck | ℂ ℍ ℕ ℙ ℚ ℝ ℤ |

It also loops with `for...of`, so emoji and other characters outside the Basic Multilingual Plane are never split in half.

## Usage

Copy `index.js` into your project, then:

```js
import { fancy, plain, styles } from './index.js';

fancy('Hello world', 'bold');      // 𝐇𝐞𝐥𝐥𝐨 𝐰𝐨𝐫𝐥𝐝
fancy('Hello', 'script');          // ℋℯ𝓁𝓁ℴ
fancy('abc 123', 'circled');       // ⓐⓑⓒ ①②③
fancy('Small caps', 'smallCaps');  // ꜱᴍᴀʟʟ ᴄᴀᴘꜱ

plain('𝓕𝓪𝓷𝓬𝔂 𝐁𝐨𝐥𝐝');              // "Fancy Bold" (NFKC)
styles;                            // list of all style names
```

Anything a style does not cover (emoji, accents, punctuation) is left as it is.

## Styles

| Name | Example | Digits |
|---|---|---|
| `bold` | 𝐅𝐚𝐧𝐜𝐲 | 𝟏𝟐𝟑 |
| `italic` | 𝐹𝑎𝑛𝑐𝑦 | no |
| `boldItalic` | 𝑭𝒂𝒏𝒄𝒚 | no |
| `script` | ℱ𝒶𝓃𝒸𝓎 | no |
| `boldScript` | 𝓕𝓪𝓷𝓬𝔂 | no |
| `fraktur` | 𝔉𝔞𝔫𝔠𝔶 | no |
| `boldFraktur` | 𝕱𝖆𝖓𝖈𝖞 | no |
| `doubleStruck` | 𝔽𝕒𝕟𝕔𝕪 | 𝟙𝟚𝟛 |
| `sans` | 𝖥𝖺𝗇𝖼𝗒 | 𝟣𝟤𝟥 |
| `sansBold` | 𝗙𝗮𝗻𝗰𝘆 | 𝟭𝟮𝟯 |
| `sansItalic` | 𝘍𝘢𝘯𝘤𝘺 | no |
| `sansBoldItalic` | 𝙁𝙖𝙣𝙘𝙮 | no |
| `monospace` | 𝙵𝚊𝚗𝚌𝚢 | 𝟷𝟸𝟹 |
| `circled` | Ⓕⓐⓝⓒⓨ | ①②③ |
| `fullwidth` | Ｆａｎｃｙ | １２３ |
| `smallCaps` | ꜰᴀɴᴄʏ | no |

## Caveats

- **Screen readers** read these characters as math symbols or skip them. Use fancy text for a short name or a decorative line, not for important information.
- **Search**: many search boxes will not match 𝐁𝐨𝐥𝐝 to "Bold". Run user input through `plain()` (NFKC) before comparing.
- **Small caps** are phonetic letters. There is no small capital X (a plain x is used), the small capital Q (ꞯ) is missing from some fonts, and NFKC does not fold small caps back to ASCII.

## Tests

```sh
node test.js
```

## See all styles live

The browser version with 187 styles is [Fancy Glyphs](https://fancyglyphs.com/), a free fancy text generator. A longer write-up of how this works is on [DEV](https://dev.to/fancyglyphs/how-fancy-text-generators-actually-work-its-just-unicode-60a).

## License

MIT
