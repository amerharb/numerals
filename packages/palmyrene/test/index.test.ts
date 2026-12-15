import { convert } from '../src'
import { Pm } from '../src/numerals'
import { describe, expect, it } from '@jest/globals'

describe('convert()', () => {
	it.each([
		[1, Pm[1]],
		[2, Pm[2]],
		[3, Pm[3]],
		[4, Pm[4]],
		[5, Pm[5]],
		[6, Pm[5] + Pm[1]],
		[7, Pm[5] + Pm[2]],
		[8, Pm[5] + Pm[3]],
		[9, Pm[5] + Pm[4]],
	])('convert %i into its unit signs, 5 first', (source, expected) => {
		expect(convert(source)).toEqual(expected)
	})
	it.each([
		[10, Pm[10]],
		[20, Pm[20]],
		[30, Pm[20] + Pm[10]],
		[40, Pm[20] + Pm[20]],
		[90, Pm[20].repeat(4) + Pm[10]],
	])('convert %i into its tens, 20 first', (source, expected) => {
		expect(convert(source)).toEqual(expected)
	})
	it('convert 100 into 1 × 100, with the ten glyph as the hundred: 𐡹𐡾', () => {
		expect(convert(100)).toEqual('𐡹𐡾')
	})
	it('convert 200 into 2 × 100', () => {
		expect(convert(200)).toEqual(Pm[2] + Pm[100])
	})
	it('convert 900 into (5 + 4) × 100', () => {
		expect(convert(900)).toEqual(Pm[5] + Pm[4] + Pm[100])
	})
	it('convert 15 into 10 + 5', () => {
		expect(convert(15)).toEqual(Pm[10] + Pm[5])
	})
	it('convert 59 into 20 + 20 + 10 + 5 + 4', () => {
		expect(convert(59)).toEqual(Pm[20] + Pm[20] + Pm[10] + Pm[5] + Pm[4])
	})
	it('convert 110 into 1 × 100 + 10, the same glyph told apart by its place', () => {
		expect(convert(110)).toEqual(Pm[1] + Pm[100] + Pm[10])
	})
	it('convert 123 into 1 × 100 + 20 + 3', () => {
		expect(convert(123)).toEqual(Pm[1] + Pm[100] + Pm[20] + Pm[3])
	})
	it('convert 999, the largest, into (5 + 4) × 100 + 20 × 4 + 10 + 5 + 4', () => {
		expect(convert(999)).toEqual(Pm[5] + Pm[4] + Pm[100] + Pm[20].repeat(4) + Pm[10] + Pm[5] + Pm[4])
	})
	it('throw error when source is 1000', () => {
		expect(() => convert(1000)).toThrow('Source is too big, only numbers up to 999 are supported')
	})
	it('throw error when source is zero', () => {
		expect(() => convert(0)).toThrow('Source is zero, only positive numbers are supported')
	})
	it('throw error when source is negative', () => {
		expect(() => convert(-1)).toThrow('Source is negative, only positive numbers are supported')
	})
	it('throw error when source is not an integer', () => {
		expect(() => convert(1.5)).toThrow('Source is not an integer, only integers are supported')
	})
	it.each([NaN, Infinity, -Infinity])('throw error when source is %p', (source) => {
		expect(() => convert(source)).toThrow('Source is not a finite number')
	})
})
