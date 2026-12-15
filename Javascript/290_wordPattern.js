/*
Given a pattern and a string s, find if s follows the same pattern.
Here follow means a full match, such that there is a bijection 
between a letter in pattern and a non-empty word in s. Specifically:
Each letter in pattern maps to exactly one unique word in s.
Each unique word in s maps to exactly one letter in pattern.
No two letters map to the same word, and no two words map to the
same letter.
*/

/**
 * @param {string} pattern
 * @param {string} s
 * @return {boolean}
 */
var wordPattern = function(pattern, s) {
    const obj = {}
    const sArr = s.split(' ')

    for (let i = 0; i < pattern.length; i++) {
        obj[pattern[i]] = sArr[i]
    }

    console.log(obj)

    const objVals = Object.values(obj)

    if (new Set(objVals).size !== objVals.length) return false

    const result = []
    for (const letter of pattern) {
        result.push(letter.replace(letter, obj[letter]))
    }

    return result.join(' ') === s
}

const pattern1 = "abba"
const s1 = "dog cat cat dog" // -> true

const pattern2 = "abba"
const s2 = "dog cat cat fish" // -> false

const pattern3 = "aaaa"
const s3 = "dog cat cat dog" // false

const pattern4 = "abba"
const s4 = "dog dog dog dog"

const pattern5 = "abc" // true
const s5 = "b c a"

console.log(wordPattern(pattern1, s1))
console.log(wordPattern(pattern2, s2))
console.log(wordPattern(pattern3, s3))
console.log(wordPattern(pattern4, s4))
console.log(wordPattern(pattern5, s5))