# @numerals/palmyrene

[![Version](https://img.shields.io/badge/version-0.0.1-blue.svg)](https://github.com/amerharb/numerals/tree/palmyrene/version/0.0.1)
[![License: GPLv3](https://img.shields.io/badge/License-ISC-blue.svg)](https://opensource.org/licenses/ISC)
![Coverage](https://raw.githubusercontent.com/amerharb/numerals/palmyrene/version/0.0.1/packages/palmyrene/badges/coverage.svg)
![Github workflow](https://github.com/amerharb/numerals/actions/workflows/lint-test.yaml/badge.svg?branch=palmyrene/version/0.0.1)

**@numerals/palmyrene** is a package for converting a number into Palmyrene numerals.

`123 -> 𐡹𐡾𐡿𐡻`

Palmyrene was written at Palmyra (Tadmur, تدمر) in the Syrian desert, from the first
century BCE to the third CE, in a script that grew out of Aramaic. Its numbers are added
up from signs for 1, 2, 3, 4, 5, 10 and 20, and they read right to left like its letters.

## How to use
npm:
```shell
npm i @numerals/palmyrene
```

Type Script:
```ts
import { convert } from '@numerals/palmyrene';
console.log(convert(4));   // 𐡼
console.log(convert(9));   // 𐡽𐡼
console.log(convert(45));  // 𐡿𐡿𐡽
console.log(convert(100)); // 𐡹𐡾
console.log(convert(123)); // 𐡹𐡾𐡿𐡻
console.log(convert(999)); // 𐡽𐡼𐡾𐡿𐡿𐡿𐡿𐡾𐡽𐡼
```

## Notes
- A number takes as few signs as it can, the largest first: 9 is 5 + 4, and 90 is
  20 + 20 + 20 + 20 + 10.
- Palmyrene's 10 and 100 share one glyph, `𐡾` (U+1087E), told apart by its place: the
  hundreds are counted by units written before it, as in Imperial Aramaic, so 100 is
  1 × 100 (`𐡹𐡾`) and 200 is 2 × 100 (`𐡺𐡾`).
- Palmyrene had no sign for a thousand, so numbers go up to 999; it had no zero either,
  so `convert(0)` throws.
- The result is in logical order, the hundreds first; Palmyrene is written right to
  left, so they show on the right. Rendering the glyphs needs a font with Palmyrene
  (e.g. Noto Sans Palmyrene).

## Demo
Try it: [khat.info/numerals](https://khat.info/numerals)

## Other Numerals packages
- [@numerals/eastern-arabic](https://www.npmjs.com/package/@numerals/eastern-arabic)
- [@numerals/mayan](https://www.npmjs.com/package/@numerals/mayan)
- [@numerals/hieroglyphic](https://www.npmjs.com/package/@numerals/hieroglyphic)
- [@numerals/roman](https://www.npmjs.com/package/@numerals/roman)
- [@numerals/aegean](https://www.npmjs.com/package/@numerals/aegean)
- [@numerals/thai](https://www.npmjs.com/package/@numerals/thai)
- [@numerals/hanifi-rohingya](https://www.npmjs.com/package/@numerals/hanifi-rohingya)
- [@numerals/kaktovik](https://www.npmjs.com/package/@numerals/kaktovik)
- [@numerals/babylonian](https://www.npmjs.com/package/@numerals/babylonian)
