/*
 * Palmyrene numerals (U+10879–U+1087F), from Palmyra, written right to left.
 *
 * Numbers are added up from signs for 1, 2, 3, 4, 5, 10 and 20, with as few signs as
 * possible, the largest first. Palmyrene's 10 and 100 coalesced into one glyph, which
 * Unicode encodes once (U+1087E) for both; the hundreds are counted by units written
 * before it, as in Imperial Aramaic: 200 is 2 × 100, and 100 is 1 × 100.
 */
const numbers = [
	String.fromCodePoint(0x10879), /** #0 𐡹 U+10879 PALMYRENE NUMBER ONE */
	String.fromCodePoint(0x1087A), /** #1 𐡺 U+1087A PALMYRENE NUMBER TWO */
	String.fromCodePoint(0x1087B), /** #2 𐡻 U+1087B PALMYRENE NUMBER THREE */
	String.fromCodePoint(0x1087C), /** #3 𐡼 U+1087C PALMYRENE NUMBER FOUR */
	String.fromCodePoint(0x1087D), /** #4 𐡽 U+1087D PALMYRENE NUMBER FIVE */
	String.fromCodePoint(0x1087E), /** #5 𐡾 U+1087E PALMYRENE NUMBER TEN, also used for hundreds */
	String.fromCodePoint(0x1087F), /** #6 𐡿 U+1087F PALMYRENE NUMBER TWENTY */
] as const

export const Pm = {
	1: numbers[0],
	2: numbers[1],
	3: numbers[2],
	4: numbers[3],
	5: numbers[4],
	10: numbers[5],
	20: numbers[6],
	100: numbers[5],
} as const
