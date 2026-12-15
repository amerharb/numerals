import { Pm } from './numerals'

// Add up `value` from `signs`, the largest first, which takes the fewest signs.
function add(value: number, signs: readonly (keyof typeof Pm)[]): string {
	let result = ''
	let remainder = value
	for (const sign of signs) {
		while (remainder >= sign) {
			result += Pm[sign]
			remainder -= sign
		}
	}
	return result
}

const units = (value: number) => add(value, [5, 4, 3, 2, 1]) // 9 is 5 + 4
const tens = (value: number) => add(value, [20, 10]) // 90 is 20 + 20 + 20 + 20 + 10

/**
 * Convert a number from 1 to 999 into Palmyrene numerals, in logical order: the hundreds
 * (their count, then the hundred sign), then the tens, then the units. Palmyrene is
 * written right to left, so the hundreds show on the right
 */
export function convert(source: number): string {
	if (!Number.isFinite(source)) {
		throw new Error('Source is not a finite number')
	}
	if (source < 0) {
		throw new Error('Source is negative, only positive numbers are supported')
	}
	if (source === 0) {
		throw new Error('Source is zero, only positive numbers are supported')
	}
	if (source % 1 !== 0) {
		throw new Error('Source is not an integer, only integers are supported')
	}
	if (source > 999) {
		throw new Error('Source is too big, only numbers up to 999 are supported')
	}

	const hundreds = Math.floor(source / 100)
	return (hundreds > 0 ? units(hundreds) + Pm[100] : '')
		+ tens(source % 100)
		+ units(source % 10)
}
