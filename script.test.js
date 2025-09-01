import { sum, capitalise, reverseString, calculator, caesarCipher, analyseArray} from "./script.js";

// tutorial
test('adds 1 + 2 to equal 3', () => {
  expect(sum(1, 2)).toBe(3);
})

// exercise A: capitalise
test('capitalises hello to HELLO', () => {
  expect(capitalise('hello')).toBe('HELLO')
})

// exercise B: reverseString
test('reverses How are you? to ?uoy era woH', () => {
  expect(reverseString('How are you?')).toBe('?uoy era woH')
})

// exercise C: calculator
test('adding function', () => {
  expect(calculator.add(6, 3)).toBe(9)
})

test('subtracting function', () => {
  expect(calculator.subtract(6, 3)).toBe(3)
})

test('multiplying function', () => {
  expect(calculator.multiply(6, 3)).toBe(18)
})

test('dividing function', () => {
  expect(calculator.divide(6, 3)).toBe(2)
})

// exercise D: caesar cipher
test('Caesar Cipher: simple encryption', () => {
  expect(caesarCipher('xyz', 3)).toBe('abc')
})

test('Caesar Cipher: preserves case', () => {
  expect(caesarCipher('HeLLo', 3)).toBe('KhOOr')
})

test('Caesar Cipher: preserves punctuation', () => {
  expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!')
})

// exercise E: analyse array
test('analyse array', () => {
  expect(analyseArray([1,8,3,4,2,6])).toStrictEqual({average: 4, min: 1, max: 8, length: 6})
})