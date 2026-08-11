import {capitalize,reverseString, caesarCipher, Calculator, analyzeArray} from "./testing"
test("Capitalize Function", () => {
    expect(capitalize("diddy")).toBe("Diddy")
    expect(capitalize("DROPS")).toBe('Drops')
})

test("Reversing Strings", () => {
    expect(reverseString("Drop Your madness")).toBe('ssendam ruoY porD')
    expect(reverseString("dough")).toBe('hguod')
})

test("Calculator", () => {
    expect(Calculator.multiply(4,5)).toEqual(20)
    expect(Calculator.divide(10,5)).toEqual(2)
    expect(Calculator.sum(14,6)).toEqual(20)
    expect(Calculator.subtract(9,5)).toEqual(4)
})

test("Caesar Cipher", () => {
    expect(caesarCipher('xyz',3)).toBe('abc')
    expect(caesarCipher('heLLo',3)).toBe('khOOr')
    expect(caesarCipher('Hello, World!',3)).toBe('Khoor, Zruog!')
})

test("Analyzing Arrays", () => {
    expect(analyzeArray([1,8,4,3,6,2])).toEqual({
        average: 4,
        min: 1,
        max: 8,
        length: 6
    })
})